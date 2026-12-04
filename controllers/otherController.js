import { getMessaging } from "firebase-admin/messaging";
import User from "../models/userModel.js";
import otherServices from "../services/other.service.js";

export const sendNotification = async (req, res, next) => {
  try {
    const notification = await otherServices.reminderNotification(req);
    res.send(notification);
  } catch (error) {
    next(error);
  }
};

export const testNotification = async (req, res, next) => {
  try {
    const { userId } = req.query;

    const user = await User.findById(userId).select("firstname +fcmTokens");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const devices = (user.fcmTokens || []).filter((item) => item?.token);

    if (!devices.length) {
      return res.status(404).json({
        success: false,
        message: "No registered FCM devices found",
      });
    }

    const tokens = devices.map((item) => item.token);

    const response = await getMessaging().sendEachForMulticast({
      tokens,
      notification: {
        title: "Test Notification 🔔",
        body: `Hello ${user.firstname}, your FCM notification is working!`,
      },
      data: {
        type: "test_notification",
        userId: user._id.toString(),
      },
    });

    // Remove invalid FCM tokens
    const invalidTokens = response.responses
      .map((result, index) =>
        !result.success &&
        [
          "messaging/registration-token-not-registered",
          "messaging/invalid-registration-token",
        ].includes(result.error?.code)
          ? tokens[index]
          : null,
      )
      .filter(Boolean);

    if (invalidTokens.length) {
      user.fcmTokens = user.fcmTokens.filter(
        (device) => !invalidTokens.includes(device.token),
      );

      await user.save();
    }

    console.log("FCM Result:", {
      successCount: response.successCount,
      failureCount: response.failureCount,
      invalidTokensRemoved: invalidTokens.length,
    });

    return res.status(200).json({
      success: response.successCount > 0,
      successCount: response.successCount,
      failureCount: response.failureCount,
      invalidTokensRemoved: invalidTokens.length,
    });
  } catch (error) {
    next(error);
  }
};

export const midEveReminder = async (req, res, next) => {
  try {
    const checkpoint = req.query.checkpoint || "MID_EVE";
    const data = await otherServices.midEveReminder(checkpoint);
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const dutyStartReminder = async (req, res, next) => {
  try {
    const users = await otherServices.dutyStartNotifications();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};
