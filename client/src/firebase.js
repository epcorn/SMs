import { initializeApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage,
  isSupported,
} from "firebase/messaging";

const VAPID_KEY =
  "BFvAIhcFnJUO37L-1cu7dG2Igj_GIiWvqMxQyoK_6FQiJhR2M9E0Fn0Iq7aRmjPNwjdIpECli1MCNTYhuhl9ZCo";

const EXPECTED_KEY_B64 =
  "BFvAIhcFnJUO37L-1cu7dG2Igj_GIiWvqMxQyoK_6FQiJhR2M9E0Fn0Iq7aRmjPNwjdIpECli1MCNTYhuhl9ZCo";

const app = initializeApp({
  apiKey: "AIzaSyDhXRpuajlyPLuWN5uZbbMM20YrWs3FGlY",
  authDomain: "project-587c6976-454c-43a7-8f3.firebaseapp.com",
  projectId: "project-587c6976-454c-43a7-8f3",
  storageBucket: "project-587c6976-454c-43a7-8f3.firebasestorage.app",
  messagingSenderId: "236797180014",
  appId: "1:236797180014:web:fcbba90bb4e35afcb30e7f",
  measurementId: "G-P6RMZYW83F",
});

const messaging = getMessaging(app);

const toBase64 = (buffer) =>
  buffer ? btoa(String.fromCharCode(...new Uint8Array(buffer))) : null;

export const requestForToken = async () => {
  try {
    if (!(await isSupported())) return null;

    if (!("serviceWorker" in navigator)) return null;

    if (Notification.permission !== "granted") {
      const permission = await Notification.requestPermission();

      if (permission !== "granted") return null;
    }

    // Keep the existing root service worker.
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });

    await navigator.serviceWorker.ready;

    let existingSub = await registration.pushManager.getSubscription();

    // Remove an old subscription if its VAPID key differs.
    if (
      existingSub &&
      toBase64(existingSub.options?.applicationServerKey) !== EXPECTED_KEY_B64
    ) {
      await existingSub.unsubscribe();
      existingSub = null;
    }

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    return token || null;
  } catch (error) {
    console.error("FCM token generation error:", error);
    return null;
  }
};

export const onForegroundMessage = (callback) => {
  return onMessage(messaging, callback);
};
