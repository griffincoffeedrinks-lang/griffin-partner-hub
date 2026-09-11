"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
  }>;
};

export default function InstallHubButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [isIPhone, setIsIPhone] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;

    setIsIPhone(/iPhone/i.test(userAgent));

    const handler = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async (
    event: React.MouseEvent<HTMLElement>
  ) => {
    if (!deferredPrompt) {
      return;
    }

    event.preventDefault();

    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;

    setDeferredPrompt(null);
  };

  return (
    <details className="relative">
      <summary
        onClick={handleInstall}
        className="cursor-pointer list-none rounded-full border border-white/15 bg-black/30 px-4 py-2 backdrop-blur"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
          Install Hub
        </span>
      </summary>

      <div className="absolute right-0 top-full z-[100] mt-3 w-[300px] rounded-2xl bg-white p-6 text-[#111111] shadow-2xl">
        <h2 className="text-xl font-semibold">
          Install Griffin Hub
        </h2>

        <p className="mt-3 text-sm leading-6 text-black/70">
          Add Griffin Hub to your home screen for quick access.
        </p>

        {isIPhone ? (
          <div className="mt-5 text-sm leading-6">
            <p>
              <strong>On iPhone:</strong>
            </p>

            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>Tap the Safari Share button.</li>
              <li>Choose <strong>Add to Home Screen</strong>.</li>
              <li>Tap <strong>Add</strong>.</li>
            </ol>
          </div>
        ) : (
          <div className="mt-5 text-sm leading-6">
            <p>
              Use your browser&apos;s install or
              <strong> Add to Home Screen</strong> option to
              add Griffin Hub for quick access.
            </p>
          </div>
        )}
      </div>
    </details>
  );
}