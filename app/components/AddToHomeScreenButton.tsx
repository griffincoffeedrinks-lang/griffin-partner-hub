"use client";

import { useState } from "react";

export default function AddToHomeScreenButton() {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowInstructions(true)}
        className="rounded-full border border-white/15 bg-black/30 px-4 py-2 backdrop-blur"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
          APPLE
        </span>
      </button>

      {showInstructions && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-6">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-[#111111] shadow-2xl">
            <h2 className="text-xl font-semibold">
              Add Griffin Hub to Your Home Screen
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-6">
              <p>
                <strong>1.</strong> Tap the{" "}
                <strong>Share</strong> button in Safari.
              </p>

              <p>
                <strong>2.</strong> Select{" "}
                <strong>APPLE</strong>.
              </p>

              <p>
                <strong>3.</strong> Tap{" "}
                <strong>Add</strong>.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="mt-6 w-full rounded-full bg-[#111111] px-4 py-3 text-sm font-semibold text-white"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}