
import { useState, useEffect } from "react";

// Store installation event globally
let globalDeferredPrompt = null;

// Capture install prompt before React components mount
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    globalDeferredPrompt = e;
  });
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(
    globalDeferredPrompt
  );

  const [isInstallable, setIsInstallable] = useState(
    !!globalDeferredPrompt
  );

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();

      globalDeferredPrompt = e;
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      globalDeferredPrompt = null;
      setDeferredPrompt(null);
      setIsInstallable(false);
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );

    window.addEventListener(
      "appinstalled",
      handleAppInstalled
    );

    if (globalDeferredPrompt) {
      setDeferredPrompt(globalDeferredPrompt);
      setIsInstallable(true);
    }

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );

      window.removeEventListener(
        "appinstalled",
        handleAppInstalled
      );
    };
  }, []);

  const promptInstall = async () => {
    const promptEvent = deferredPrompt || globalDeferredPrompt;

    if (!promptEvent) return;

    await promptEvent.prompt();

    const { outcome } = await promptEvent.userChoice;

    if (outcome === "accepted") {
      setIsInstallable(false);
    }

    globalDeferredPrompt = null;
    setDeferredPrompt(null);
  };

  return {
    isInstallable,
    promptInstall,
  };
}

// Register PWA service worker
if (
  typeof window !== "undefined" &&
  "serviceWorker" in navigator
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        console.log("PWA SW registered:", reg.scope);
      })
      .catch((err) => {
        console.error("PWA SW registration failed:", err);
      });
  });
}
