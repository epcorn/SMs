import { originalConsoleError } from "./utils/redErrorConsole.js";
originalConsoleError();

import cookieParser from "cookie-parser";
import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import dns from "node:dns";

import connectDB from "./conn/connectDB.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import userRouter from "./routes/userRoutes.js";
import authRoute, { dashRoute } from "./routes/authRoutes.js";
import { authentication } from "./middleware/authMiddleware.js";
import empRouter from "./routes/empRoutes.js";
import siteRouter from "./routes/siteRoutes.js";
import otherRouter from "./routes/otherRoutes.js";
import { autoCheckoutUser, cronService } from "./services/cron.service.js";
import { saveFCMToken } from "./controllers/userController.js";
import {
  dutyStartReminder,
  midEveReminder,
  testNotification,
} from "./controllers/otherController.js";
import { Receiver } from "@upstash/qstash";
import { getMessaging } from "firebase-admin/messaging";
import { dutyStartWebhook } from "./controllers/qstash.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();

export const receiver = new Receiver({
  currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY,
  nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY,
});


if (!getApps().length) {
  try {
    const serviceAccount = JSON.parse(
      Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_B64, "base64").toString(
        "utf8",
      ),
    );

    initializeApp({ credential: cert(serviceAccount) });
  } catch (err) {
    console.error("Firebase init failed:", err.message);
  }
}

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || [
      "http://localhost:3000",
      "https://s-ms.vercel.app",
    ],
    credentials: true,
  }),
);

app.use(morgan("dev"));
app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf.toString("utf8");
    },
  }),
);
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload({ createParentPath: true }));

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_KEY,
  api_secret: process.env.CLOUD_SECRET,
});

const mongoUri =
  process.env.NODE_ENV === "production"
    ? process.env.MONGO_URI
    : process.env.MONGO_LOCAL;

if (!mongoUri) {
  throw new Error("MongoDB connection string is missing");
}

app.use(async (req, res, next) => {
  try {
    await connectDB(mongoUri);
    next();
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable",
    });
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "API is running" });
});

app.use("/api/auth", authRoute);
app.use("/api/dash", dashRoute);
app.use("/api/user", userRouter);
app.use("/api/emp", authentication, empRouter);
app.use("/api/site", authentication, siteRouter);
app.use("/api/fcm", otherRouter);

//save token
app.post("/api/token/fcm-token", authentication, saveFCMToken);

app.get("/api/testreminders", testNotification);
app.get("/api/cron/send-reminders", cronService);

app.get("/api/cron/auto-checkout", autoCheckoutUser);
app.get("/api/checkInreminder", dutyStartReminder);
app.post("/api/qstash/duty-start", dutyStartWebhook);
app.get("/api/reminder-checkin", midEveReminder);

app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    if (process.env.NODE_ENV !== "production") {
      await connectDB(mongoUri);
      app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
      });
    }
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();

export default app;
