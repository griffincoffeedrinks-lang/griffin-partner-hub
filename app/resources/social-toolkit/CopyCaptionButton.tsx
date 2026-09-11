"use client";

import { useState } from "react";

export default function CopyCaptionButton({
  caption,
}: {
  caption: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(caption);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-5 min-h-[44px] w-full rounded-full bg-[#174f8f] px-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#123f73]"
    >
      {copied ? "Copied!" : "Copy Caption"}
    </button>
  );
}