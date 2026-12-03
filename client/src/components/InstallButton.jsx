import { usePWAInstall } from '@/hooks/usePWAInstall';
import { Download } from 'lucide-react';

export default function InstallButton({ show = true }) {
  const { isInstallable, promptInstall } = usePWAInstall();

  // Do not render anything if the app cannot be installed
  if (!isInstallable) return null;

  return (
    <button
      onClick={promptInstall}
      className="btn bg-theme-bg-hard border-0 text-white gap-2"
      aria-label="Install App"
    >
      <Download className="w-4 h-4" />
      <span className={show ? "" : "hidden"}>Install App</span>
    </button>
  );
}