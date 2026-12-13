import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

const DISMISS_KEY = "guma-install-dismissed";

export default function InstallPwa() {
  const [promptEvent, setPromptEvent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) return;
    if (localStorage.getItem(DISMISS_KEY) === "1") return;

    const onPrompt = (event) => {
      event.preventDefault();
      setPromptEvent(event);
      setVisible(true);
    };
    const onInstalled = () => {
      setVisible(false);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!promptEvent) return;
    promptEvent.prompt();
    await promptEvent.userChoice;
    setPromptEvent(null);
    setVisible(false);
  };

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  };

  if (!visible || !promptEvent) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-tone-3 bg-white px-3 py-2 shadow-lg">
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 text-sm font-semibold text-night"
      >
        <Download size={16} aria-hidden="true" />
        I-install ang GUMA OS
      </button>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Isara ang install prompt"
        className="grid size-6 place-items-center rounded-full text-slate2 hover:bg-tone"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
