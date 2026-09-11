"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getPartnerBySlug } from "@/data/partners";
import { QRCodeSVG } from "qrcode.react";

export default function PartnerPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const partner = getPartnerBySlug(params.slug);

  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const [stats, setStats] = useState({
    clicks: 0,
    scans: 0,
    shares: 0,
  });

  useEffect(() => {
    if (!partner) return;

    fetch(`/api/partners/${partner.slug}/stats`)
      .then((response) => response.json())
      .then((data) => {
        setStats({
          clicks: Number(data.clicks ?? 0),
          scans: Number(data.scans ?? 0),
          shares: Number(data.shares ?? 0),
        });
      })
      .catch((error) => {
        console.error("GRIFFIN PARTNER STATS ERROR:", error);
      });
  }, [partner]);

  if (!partner) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-white">
        <div className="text-center">
          <p className="text-sm text-white/50">Partner not found.</p>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="mt-5 rounded-full bg-[#f28c28] px-6 py-3 text-sm font-bold text-black"
          >
            Back to Partner Hub
          </button>
        </div>
      </main>
    );
  }

  const partnerName = partner.name;
  const referralCode = partner.referralCode;
  const referralPath = `/r/${referralCode}`;

  const productionBaseUrl =
    "https://griffin-partner-hub.vercel.app";

  const trackedLink = `${productionBaseUrl}${referralPath}`;
  const scanLink = `${productionBaseUrl}${referralPath}?source=scan`;
  const shareLink = `${productionBaseUrl}${referralPath}?source=share`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(trackedLink);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy referral link.", error);
    }
  }

  async function shareGriffin() {
    setSharing(true);

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Griffin Coffee",
          text: `${partnerName} shared Griffin Coffee with you. Come experience it.`,
          url: shareLink,
        });
      } else {
        await copyLink();
      }
    } catch {
      // User cancelled sharing.
    } finally {
      setSharing(false);
    }
  }

  function downloadQR() {
    const svg = qrRef.current?.querySelector("svg");

    if (!svg) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);

    const blob = new Blob([svgString], {
      type: "image/svg+xml;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${referralCode}-griffin-qr.svg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#080808] pb-24 text-white">

      {/* =========================================================
          HEADER
      ========================================================== */}

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/95 backdrop-blur-xl">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">

          <button
            type="button"
            onClick={() => router.push("/")}
            className="flex items-center"
            aria-label="Return to Griffin Partner Hub"
          >
            <img
              src="/griffin-logo.png"
              alt="Griffin Coffee"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </button>

          <div className="text-right">
            <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-[#f28c28]">
              Partner Code
            </p>

            <p className="mt-1 text-sm font-bold tracking-[0.22em] text-white">
              {referralCode}
            </p>
          </div>

        </div>

      </header>


      {/* =========================================================
          PARTNER HERO
      ========================================================== */}

      <section className="relative overflow-hidden border-b border-white/10">

        <div className="absolute inset-0">

          <img
            src="/web-hero.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-[0.13]"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/95 via-[#080808]/90 to-[#080808]" />

        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-16">

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">

            {/* Partner information */}

            <div>

              <div className="flex items-center gap-4">

                <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-[#f28c28]/70 bg-[#111111] shadow-xl sm:h-24 sm:w-24">

                  <img
                    src={partner.image}
                    alt={partnerName}
                    className="h-full w-full object-cover"
                  />

                </div>

                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f28c28]">
                    Griffin Partner
                  </p>

                  <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-5xl">
                    {partnerName}
                  </h1>

                  <p className="mt-1 text-sm text-white/45">
                    Growth Partner
                  </p>

                </div>

              </div>


              <p className="mt-8 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Share something worth discovering.
              </p>

              <p className="mt-5 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
                Share the Griffin Coffee experience with the people
                around you — one conversation, one recommendation,
                and one shared experience at a time.
              </p>


              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href={referralPath}
                  className="inline-flex items-center justify-center rounded-full bg-[#f28c28] px-7 py-3.5 text-sm font-bold text-black transition hover:bg-[#ff9d3f]"
                >
                  Discover Griffin Coffee
                  <span className="ml-2">→</span>
                </a>

                <button
                  type="button"
                  onClick={shareGriffin}
                  disabled={sharing}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/[0.08] disabled:opacity-50"
                >
                  {sharing ? "Sharing..." : "Share Griffin"}
                </button>

              </div>

            </div>


            {/* QR */}

            <div className="flex justify-center lg:justify-end">

              <div
                ref={qrRef}
                className="w-full max-w-[310px] rounded-[1.75rem] border border-white/10 bg-[#111111]/90 p-6 shadow-2xl backdrop-blur-xl"
              >

                <div className="text-center">

                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f28c28]">
                    Your QR Code
                  </p>

                  <h2 className="mt-2 text-xl font-semibold">
                    Share Griffin
                  </h2>

                  <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-white/40">
                    Scan to discover Griffin Coffee through{" "}
                    {partnerName}'s partner link.
                  </p>

                </div>

                <div className="mx-auto mt-5 flex w-fit rounded-xl bg-white p-3">

                  <QRCodeSVG
                    value={scanLink}
                    size={190}
                    bgColor="#ffffff"
                    fgColor="#111111"
                    level="H"
                    includeMargin={false}
                  />

                </div>

                <div className="mt-4 text-center">

                  <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/30">
                    Referral Code
                  </p>

                  <p className="mt-1 text-base font-bold tracking-[0.25em] text-[#f28c28]">
                    {referralCode}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          SHARE TOOLS
      ========================================================== */}

      <section className="border-b border-white/10 bg-[#111111]">

        <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="min-w-0">

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f28c28]">
                Your Griffin Link
              </p>

              <p className="mt-2 break-all text-xs text-white/35 sm:text-sm">
                {trackedLink}
              </p>

            </div>


            <div className="grid grid-cols-2 gap-2 sm:flex">

              <button
                type="button"
                onClick={copyLink}
                className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold transition hover:bg-white/[0.08] sm:text-sm"
              >
                {copied ? "Copied ✓" : "Copy Link"}
              </button>

              <button
                type="button"
                onClick={shareGriffin}
                disabled={sharing}
                className="rounded-full bg-[#f28c28] px-5 py-3 text-xs font-bold text-black transition hover:bg-[#ff9d3f] disabled:opacity-50 sm:text-sm"
              >
                {sharing ? "Sharing..." : "Share"}
              </button>

              <button
                type="button"
                onClick={() => setShowQR(true)}
                className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold transition hover:bg-white/[0.08] sm:text-sm"
              >
                My QR Code
              </button>

              <button
                type="button"
                onClick={downloadQR}
                className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold transition hover:bg-white/[0.08] sm:text-sm"
              >
                Download
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          YOUR IMPACT
      ========================================================== */}

      <section className="bg-[#080808] px-5 py-14 sm:px-8 sm:py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-8">

            <div className="flex items-end justify-between gap-4">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f28c28]">
                  Your Impact
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Share. Discover. Connect.
                </h2>

              </div>

              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hidden text-sm font-semibold text-[#f28c28] sm:block"
              >
                Back to Top ↑
              </button>

            </div>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/35">
              Your Griffin activity is tracked through your partner link.
            </p>

          </div>


          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

            {/* Clicks */}

            <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 sm:p-7">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06]">

                <span className="text-xl text-[#f28c28]">↗</span>

              </div>

              <p className="mt-6 text-3xl font-semibold sm:text-4xl">
                {stats.clicks}
              </p>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-white/35">
                Clicks
              </p>

              <p className="mt-3 text-xs leading-5 text-white/30">
                People who opened your Griffin link.
              </p>

            </div>


            {/* Scans */}

            <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 sm:p-7">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06]">

                <span className="text-lg text-[#f28c28]">⌗</span>

              </div>

              <p className="mt-6 text-3xl font-semibold sm:text-4xl">
                {stats.scans}
              </p>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-white/35">
                Scans
              </p>

              <p className="mt-3 text-xs leading-5 text-white/30">
                People who discovered Griffin through your QR code.
              </p>

            </div>


            {/* Shares */}

            <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 sm:p-7">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06]">

                <span className="text-lg text-[#f28c28]">⌯</span>

              </div>

              <p className="mt-6 text-3xl font-semibold sm:text-4xl">
                {stats.shares}
              </p>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-white/35">
                Shares
              </p>

              <p className="mt-3 text-xs leading-5 text-white/30">
                Griffin links shared through your partner experience.
              </p>

            </div>


            {/* Experiences */}

            <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 sm:p-7">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.06]">

                <span className="text-lg text-[#f28c28]">✦</span>

              </div>

              <p className="mt-6 text-3xl font-semibold sm:text-4xl">
                —
              </p>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-white/35">
                New Experiences
              </p>

              <p className="mt-3 text-xs leading-5 text-white/30">
                Experience tracking is coming next.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          ABOUT GRIFFIN
      ========================================================== */}

      <section className="relative overflow-hidden border-t border-white/10">

        <div className="absolute inset-0">

          <img
            src="/brand-moment.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-[0.18]"
          />

          <div className="absolute inset-0 bg-[#111111]/90" />

        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">

          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">

            <div className="max-w-2xl">

              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#f28c28]">
                About Griffin Coffee
              </p>

              <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Coffee worth
                <br />
                gathering for.
              </h2>

              <p className="mt-5 text-sm leading-6 text-white/45 sm:text-base">
                Griffin Coffee was created around a simple idea:
                coffee is more than what is in the cup. It is the
                conversations, connections, and moments we create
                around it. From thoughtfully crafted roasts to the
                experiences they inspire, Griffin Coffee exists to
                bring people together — one cup, one conversation,
                and one moment at a time.
              </p>

              <a
                href="/resources"
                className="mt-7 inline-flex items-center rounded-full bg-[#f28c28] px-7 py-3.5 text-sm font-bold text-black transition hover:bg-[#ff9d3f]"
              >
                Explore Partner Resources
                <span className="ml-2">→</span>
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          FINAL CTA
      ========================================================== */}

      <section className="border-t border-white/10 bg-[#111111] px-5 py-14 text-center sm:px-8 sm:py-20">

        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#f28c28]">
          Keep Sharing
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Give someone their next Griffin moment.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/40 sm:text-base">
          One link can start a discovery, a conversation,
          or a moment worth gathering for.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

          <a
            href={referralPath}
            className="rounded-full bg-[#f28c28] px-7 py-3.5 text-sm font-bold text-black"
          >
            Discover Griffin Coffee
          </a>

          <button
            type="button"
            onClick={shareGriffin}
            disabled={sharing}
            className="rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {sharing ? "Sharing..." : "Share Griffin"}
          </button>

        </div>

      </section>


      {/* =========================================================
          MOBILE NAV
      ========================================================== */}

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#090909]/95 backdrop-blur-xl">

        <div className="mx-auto grid max-w-lg grid-cols-4">

          <a
            href="/"
            className="flex flex-col items-center gap-1 px-2 py-3 text-white/45 transition hover:text-white"
          >
            <span className="text-lg">⌂</span>
            <span className="text-[9px] font-semibold">
              Home
            </span>
          </a>

          <div className="flex flex-col items-center gap-1 px-2 py-3 text-[#f28c28]">
            <span className="text-lg">♙</span>
            <span className="text-[9px] font-semibold">
              My Page
            </span>
          </div>

          <a
            href="/"
            className="flex flex-col items-center gap-1 px-2 py-3 text-white/45 transition hover:text-white"
          >
            <span className="text-lg">♧</span>
            <span className="text-[9px] font-semibold">
              Partners
            </span>
          </a>

          <a
            href="/resources"
            className="flex flex-col items-center gap-1 px-2 py-3 text-white/45 transition hover:text-white"
          >
            <span className="text-lg">▢</span>
            <span className="text-[9px] font-semibold">
              Resources
            </span>
          </a>

        </div>

      </nav>


      {/* =========================================================
          QR MODAL
      ========================================================== */}

      {showQR && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-[#111111] p-7 shadow-2xl">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#f28c28]">
                  Your QR Code
                </p>

                <h2 className="mt-2 text-2xl font-semibold">
                  {partnerName}
                </h2>

              </div>

              <button
                type="button"
                onClick={() => setShowQR(false)}
                className="text-xl text-white/40 hover:text-white"
                aria-label="Close"
              >
                ×
              </button>

            </div>

            <div className="mt-6 flex justify-center rounded-2xl bg-white p-4">

              <QRCodeSVG
                value={scanLink}
                size={240}
                bgColor="#ffffff"
                fgColor="#111111"
                level="H"
                includeMargin={false}
              />

            </div>

            <p className="mt-4 text-center text-xs text-white/35">
              {referralCode}
            </p>

            <button
              type="button"
              onClick={downloadQR}
              className="mt-5 w-full rounded-full bg-[#f28c28] px-5 py-3.5 text-sm font-bold text-black"
            >
              Download QR Code
            </button>

          </div>

        </div>
      )}

    </main>
  );
}