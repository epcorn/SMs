
import { useEffect } from "react";
import { onForegroundMessage, requestForToken } from "@/firebase";
import { fetchFn } from "@/utils/queryClient";
import { getCreateDeviceId, getDeviceLabel } from "@/utils/device";

const notificationSound = new Audio("/audio/notification1.mp3");

export default function useNotifications(userId) {
  // Register FCM token
  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    const registerToken = async () => {
      try {
        const token = await requestForToken();
        console.log(token)
        if (!token || cancelled) {
          console.log('no fcm token')
          return;
        }

        await fetchFn("token/fcm-token", {
          method: "POST",
          body: {
            token,
            deviceId: getCreateDeviceId(),
            deviceName: getDeviceLabel(),
          },
        });

        console.log("FCM token registered successfully");
      } catch (error) {
        console.error("FCM token registration failed:", error);
      }
    };

    registerToken();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Listen for foreground notifications
  useEffect(() => {
    if (!userId) return;

    const unsubscribe = onForegroundMessage(async (payload) => {
      console.log("Foreground notification:", payload);

      notificationSound.currentTime = 0;
      notificationSound.play().catch((error) => {
        console.warn("Notification sound blocked:", error);
      });

      if (Notification.permission !== "granted") return;

      const title =
        payload?.notification?.title ||
        payload?.data?.title ||
        "Duty Updated";

      const body =
        payload?.notification?.body ||
        payload?.data?.body ||
        "Your shift has been updated.";

      const url = payload?.data?.url || "/";

      // Use the existing combined service worker
      const registration = await navigator.serviceWorker.getRegistration("/");

      if (!registration) {
        console.error("Service worker not registered");
        return;
      }

      await registration.showNotification(title, {
        body,
        icon: "/vite.svg",
        silent: true,
        data: { url },
      });
    });

    return unsubscribe;
  }, [userId]);
}
