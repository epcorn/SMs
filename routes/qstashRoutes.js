import { Router } from "express";
import {
  dailySyncWebhook,
  checkinReminderWebhook,
  checkoutReminderWebhook,
  autoCheckoutWebhook,
} from "../controllers/qstash.js";

const qstashRoutes = Router();

qstashRoutes.post("/webhook/daily-sync", dailySyncWebhook);
qstashRoutes.post("/webhook/checkin-reminder", checkinReminderWebhook);
qstashRoutes.post("/webhook/checkout-reminder", checkoutReminderWebhook);
qstashRoutes.post("/webhook/auto-checkout", autoCheckoutWebhook);

export default qstashRoutes;