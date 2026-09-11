"use client";

import { useEffect, useState } from "react";

export default function InstallHubButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIPhone, setIsIPhone] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;

    setIsIPhone(/iPhone/i.test(userAgent));

    const handler = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      return;
    }

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    setDeferredPrompt(null);
  };

  if (isIPhone) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      className="rounded-full border border-white/15 bg-black/30 px-4 py-2 backdrop-blur"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
        ANDROID
      </span>
    </button>
  );
}