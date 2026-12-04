import { Receiver } from "@upstash/qstash";
import { getMessaging } from "firebase-admin/messaging";
import User from "../models/userModel.js";
import Attendence from "../models/attendenceModel.js";
import { startEndDate } from "../services/emp.service.js";
import { receiver } from "../server.js";

const DEAD_TOKEN_CODES = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token",
]);

function toMinutes(timeStr) {
  if (typeof timeStr !== "string") return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(timeStr.trim());
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours <= 23 && minutes <= 59 ? hours * 60 + minutes : null;
}

function getISTMinutes(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const hours = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minutes = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return hours * 60 + minutes;
}

function getSignedMinutesUntil(targetMin, nowMin) {
  let diff = targetMin - nowMin;
  if (diff < -720) diff += 1440;
  if (diff > 720) diff -= 1440;
  return diff;
}

async function lockDailyReminder(userId, reminderKey, startOfDay, now) {
  const field = `reminders.${reminderKey}`;
  const result = await User.updateOne(
    {
      _id: userId,
      $or: [
        { [field]: { $exists: false } },
        { [field]: null },
        { [field]: { $lt: startOfDay } },
      ],
    },
    { $set: { [field]: now } },
  );
  return result.modifiedCount > 0;
}

async function notifyUser(user, { title, body, data }) {
  const tokens = [
    ...new Set((user.fcmTokens || []).map((t) => t?.token).filter(Boolean)),
  ];
  if (!tokens.length) return 0;

  const response = await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title, body },
    data: { ...data, userId: String(user._id), url: process.env.URL },
  });

  const deadTokens = response.responses
    .map((item, idx) =>
      !item.success && DEAD_TOKEN_CODES.has(item.error?.code)
        ? tokens[idx]
        : null,
    )
    .filter(Boolean);

  if (deadTokens.length) {
    await User.updateOne(
      { _id: user._id },
      { $pull: { fcmTokens: { token: { $in: deadTokens } } } },
    );
  }

  return response.successCount;
}

export async function runCheckinReminders() {
  const { startOfDay, endOfDay } = startEndDate();
  const now = new Date();
  const nowMin = getISTMinutes(now);

  const checkedInIds = await Attendence.distinct("user", {
    createdAt: { $gte: startOfDay, $lte: endOfDay },
  });

  const users = await User.find({
    active: true,
    _id: { $nin: checkedInIds },
    "fcmTokens.0": { $exists: true },
  }).select("+fcmTokens duty firstname");

  let sent = 0;

  for (const user of users) {
    const start = toMinutes(user.duty?.startTime);
    const end = toMinutes(user.duty?.endTime);
    if (start === null || end === null) continue;

    const shiftDuration = (end - start + 1440) % 1440;
    const elapsed = (nowMin - start + 1440) % 1440;
    if (shiftDuration === 0 || elapsed >= shiftDuration || elapsed < 10) {
      continue;
    }

    const locked = await lockDailyReminder(
      user._id,
      "checkin",
      startOfDay,
      now,
    );
    if (!locked) continue;

    sent += await notifyUser(user, {
      title: "Duty Check-in Reminder",
      body: `${user.firstname}, your duty started at ${user.duty.startTime}. Please mark your attendance.`,
      data: { type: "DUTY_REMINDER" },
    });
  }

  return { sent };
}

export async function runCheckoutReminders() {
  const { startOfDay } = startEndDate();
  const now = new Date();
  const nowMin = getISTMinutes(now);

  const openRecords = await Attendence.find({
    status: { $in: ["Present", "Half-day"] },
    checkInTime: { $gte: new Date(startOfDay.getTime() - 86400000) },
    checkOutTime: null,
  }).populate({
    path: "user",
    select: "firstname active duty +fcmTokens",
  });

  let sentCount = 0;

  for (const rec of openRecords) {
    const user = rec.user;
    if (!user?.active || !user.fcmTokens?.length) continue;

    const end = toMinutes(user.duty?.endTime);
    if (end === null) continue;

    const minutesUntilEnd = getSignedMinutesUntil(end, nowMin);

    // Allowed anytime from 15 minutes before duty.endTime up to duty.endTime
    if (minutesUntilEnd < 0 || minutesUntilEnd > 15) continue;

    const locked = await lockDailyReminder(
      user._id,
      "checkout",
      startOfDay,
      now,
    );
    if (!locked) continue;

    sentCount += await notifyUser(user, {
      title: `Hello ${user.firstname || "there"}, Time to Check Out Soon!`,
      body:
        minutesUntilEnd === 0
          ? `Your duty ends now (${user.duty.endTime}). Please remember to clock out.`
          : `Your duty ends in ${minutesUntilEnd} minutes (${user.duty.endTime}). Please remember to clock out.`,
      data: { type: "checkout_reminder" },
    });
  }

  return { sentCount };
}

export async function autoCheckOut() {
  const { startOfDay } = startEndDate();
  const now = new Date();
  const nowMin = getISTMinutes(now);

  const attRecords = await Attendence.find({
    status: { $in: ["Present", "Half-day"] },
    checkInTime: { $gte: new Date(startOfDay.getTime() - 86400000) },
    checkOutTime: null,
  }).populate({
    path: "user",
    select: "duty.endTime",
  });

  let updatedCount = 0;

  for (const rec of attRecords) {
    const endTime = rec.user?.duty?.endTime;
    const endMin = toMinutes(endTime);
    if (endMin === null) continue;

    const minsAfterEnd = (nowMin - endMin + 1440) % 1440;
    if (minsAfterEnd < 10 || minsAfterEnd > 720) continue;

    const hoursWorked = (now - new Date(rec.checkInTime)) / (1000 * 60 * 60);

    rec.checkOutTime = now;
    rec.totalWorkingHours =
      hoursWorked > 0 ? Number(hoursWorked.toFixed(2)) : 0;
    rec.history.push({
      action: "CHECK_OUT",
      status: rec.status,
      changedBy: rec.user._id,
      reason: `Automatic checked out 10m after duty end (${endTime})`,
      date: now,
    });

    await rec.save();
    updatedCount++;
  }

  return {
    success: true,
    updatedCount,
    message:
      updatedCount > 0
        ? `Auto-checked out ${updatedCount} users successfully.`
        : "No active attendance records eligible for auto-checkout.",
  };
}

export async function dutyStartWebhook(req, res) {
  try {
    if (process.env.NODE_ENV === "production") {
      const signature = req.get("Upstash-Signature");
      if (
        !signature ||
        typeof req.rawBody !== "string" ||
        !(await receiver.verify({ signature, body: req.rawBody }))
      ) {
        return res.status(401).json({ error: "Invalid QStash signature" });
      }
    }

    const jobs = [
      ["checkinReminder", runCheckinReminders],
      ["checkoutReminder", runCheckoutReminders],
      ["autoCheckout", autoCheckOut],
    ];

    const settled = await Promise.allSettled(jobs.map(([, fn]) => fn()));
    const results = Object.fromEntries(
      jobs.map(([name], i) => [
        name,
        settled[i].status === "fulfilled"
          ? { ok: true, data: settled[i].value }
          : { ok: false, error: settled[i].reason?.message || "Job failed" },
      ]),
    );

    const hasError = settled.some((s) => s.status === "rejected");
    return res.status(hasError ? 207 : 200).json({ ok: !hasError, results });
  } catch (error) {
    console.error("Duty webhook error:", error);
    return res.status(500).json({ error: "Failed to execute duty jobs" });
  }
}
