import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '@/hooks/usePWAInstall';

export default function InstallButton({ show = true }) {
  const { isInstallable, promptInstall } = usePWAInstall();
  const [isInstalling, setIsInstalling] = useState(false);

  // Do not render anything if the app cannot be installed
  if (!isInstallable) return null;

  const handleInstallClick = async () => {
    if (isInstalling) return;
    setIsInstalling(true);
    try {
      await promptInstall();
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
      <Download className="w-4 h-4" aria-hidden="true" />
      <span className={show ? "" : "hidden"}>
        {isInstalling ? "Installing..." : "Install App"}
      </span>
    </button>
  );
}