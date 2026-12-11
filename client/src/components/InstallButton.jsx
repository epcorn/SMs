import { useState } from "react";
import { Download } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";

export default function InstallButton({ show = true, showLabel = true }) {
  const { canInstall, installApp } = usePWAInstall();
  const [isInstalling, setIsInstalling] = useState(false);

  if (!show || !canInstall) return null;

  const handleInstallClick = async () => {
    if (isInstalling) return;
    setIsInstalling(true);
    try {
      await installApp();
    } finally {
      setIsInstalling(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleInstallClick}
      disabled={isInstalling}
      className="btn bg-theme-bg-hard border-0 text-white gap-2 disabled:opacity-60"
      aria-label="Install App"
    >
      <Download className="w-5 h-5" aria-hidden="true" />
      {showLabel && <span>{isInstalling ? "Installing..." : "Install App"}</span>}
    </button>
  );
}