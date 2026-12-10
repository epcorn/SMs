import { useEffect, useState } from "react";

let deferredInstallPrompt = null;

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.dispatchEvent(new Event("pwa:prompt-ready"));
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch((err) => {
        console.error("PWA SW registration failed:", err);
      });
    });
  }
}

export function usePWAInstall() {
  const [canInstall, setCanInstall] = useState(Boolean(deferredInstallPrompt));

  useEffect(() => {
    const onPromptReady = () => setCanInstall(Boolean(deferredInstallPrompt));
    const onInstalled = () => {
      deferredInstallPrompt = null;
      setCanInstall(false);
    };

    window.addEventListener("pwa:prompt-ready", onPromptReady);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("pwa:prompt-ready", onPromptReady);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const installApp = async () => {
    if (!deferredInstallPrompt) return;

    await deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;

    deferredInstallPrompt = null;
    setCanInstall(false);
  };

  return { canInstall, installApp };
}