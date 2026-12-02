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
  const [stats, setStats] = useState({ clicks: 0, scans: 0, shares: 0 });

  useEffect(() => {
    if (!partner) return;
    fetch(`/api/partners/${partner.slug}/stats`)
      .then((response) => response.json())
      .then((data) => setStats({
        clicks: Number(data.clicks ?? 0),
        scans: Number(data.scans ?? 0),
        shares: Number(data.shares ?? 0),
      }))
      .catch((error) => console.error("GRIFFIN PARTNER STATS ERROR:", error));
  }, [partner]);

  if (!partner) {
    return <main className="flex min-h-screen items-center justify-center bg-[#f7f5f0] px-6 text-[#171717]"><div className="text-center"><p>Partner not found.</p><button type="button" onClick={() => router.push("/")} className="mt-5 rounded-full bg-[#f28c28] px-6 py-3 text-sm font-bold">Back to Partner Hub</button></div></main>;
  }

  const partnerName = partner.name;
  const referralCode = partner.referralCode;
  const referralPath = `/r/${referralCode}`;
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const trackedLink = `${baseUrl}${referralPath}`;
  const scanLink = `${baseUrl}${referralPath}?source=scan`;
  const shareLink = `${baseUrl}${referralPath}?source=share`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(trackedLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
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
      // The visitor may cancel the native share sheet.
    } finally {
      setSharing(false);
    }
  }

  function downloadQR() {
    const svg = qrRef.current?.querySelector("svg");
    if (!svg) return;
    const svgString = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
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
    <main className="min-h-screen bg-[#f7f5f0] pb-24 text-[#171717]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <button type="button" onClick={() => router.push("/")} aria-label="Return to Griffin Partner Hub" className="flex items-center">
            <img src="/griffin-logo.png" alt="Griffin Coffee" className="h-10 w-auto object-contain sm:h-12" />
          </button>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c96b1d]">Partner code</p>
            <p className="mt-0.5 text-sm font-bold tracking-[.2em]">{referralCode}</p>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute inset-0"><img src="/web-hero.png" alt="" aria-hidden="true" className="h-full w-full object-cover opacity-25" /><div className="absolute inset-0 bg-gradient-to-r from-[#111]/95 via-[#111]/85 to-[#111]/65" /></div>
        <div className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
            <div>
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#f28c28] bg-white/10 sm:h-20 sm:w-20"><img src={partner.image} alt={partnerName} className="h-full w-full object-cover" /></div>
                <div><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#f28c28]">Griffin Coffee Partner</p><h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{partnerName}</h1><p className="mt-1 text-sm text-white/55">Your personal sharing page</p></div>
              </div>
              <h2 className="mt-8 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">Share something worth discovering.</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/70 sm:text-base">Introduce Griffin Coffee to your friends, family, and community. Your personal link and QR code make it easy to share the experience.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={referralPath} className="inline-flex min-h-12 items-center rounded-full bg-[#f28c28] px-6 text-sm font-bold text-[#171717] transition hover:bg-[#ffad5b]">Discover Griffin Coffee <span className="ml-2">→</span></a>
                <button type="button" onClick={shareGriffin} disabled={sharing} className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-50">{sharing ? "Sharing…" : "Share Griffin"}</button>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white p-5 text-[#171717] shadow-2xl sm:p-6">
              <div className="text-center"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#c96b1d]">Your personal QR code</p><h3 className="mt-1 text-xl font-semibold">Scan to discover</h3><p className="mt-1 text-xs text-black/50">Opens the Griffin Coffee catalog through your partner link.</p></div>
              <div ref={qrRef} className="mx-auto mt-4 flex w-fit rounded-xl border border-black/5 bg-white p-2"><QRCodeSVG value={scanLink} size={190} bgColor="#ffffff" fgColor="#111111" level="H" includeMargin={false} /></div>
              <p className="mt-3 text-center text-xs font-bold tracking-[.22em] text-[#c96b1d]">{referralCode}</p>
              <button type="button" onClick={downloadQR} className="mt-4 min-h-11 w-full rounded-full bg-[#171717] px-4 text-sm font-semibold text-white transition hover:bg-[#c96b1d]">Download QR code</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
          <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#c96b1d]">Your personal Griffin link</p><p className="mt-2 break-all text-sm text-black/60">{trackedLink}</p></div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:flex sm:shrink-0">
            <button type="button" onClick={copyLink} className="min-h-11 rounded-full border border-black/15 px-5 text-sm font-semibold transition hover:bg-[#f7f5f0]">{copied ? "Copied ✓" : "Copy link"}</button>
            <button type="button" onClick={shareGriffin} disabled={sharing} className="min-h-11 rounded-full bg-[#f28c28] px-5 text-sm font-bold text-[#171717] transition hover:bg-[#ffad5b] disabled:opacity-50">{sharing ? "Sharing…" : "Share link"}</button>
            <button type="button" onClick={() => setShowQR(true)} className="min-h-11 rounded-full border border-black/15 px-5 text-sm font-semibold transition hover:bg-[#f7f5f0]">View QR</button>
            <button type="button" onClick={downloadQR} className="min-h-11 rounded-full border border-black/15 px-5 text-sm font-semibold transition hover:bg-[#f7f5f0]">Download</button>
          </div>
        </div>
      </section>

      <section className="border-y border-black/5 bg-white px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#c96b1d]">Your activity</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your Griffin in motion.</h2><p className="mt-2 text-sm text-black/55">A look at activity recorded through your personal link and QR code.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Link visits", value: stats.clicks, note: "Visits through your partner link" },
              { label: "QR scans", value: stats.scans, note: "Visits that began with your QR code" },
              { label: "Shares", value: stats.shares, note: "Tracked shares from your page" },
            ].map((item, index) => <div key={item.label} className={`rounded-2xl border border-black/10 bg-[#faf9f6] p-6 ${index === 1 ? "sm:border-t-2 sm:border-t-[#174f8f]" : ""}`}><p className="text-xs font-bold uppercase tracking-[.18em] text-black/45">{item.label}</p><p className="mt-3 text-4xl font-semibold tracking-tight">{item.value.toLocaleString()}</p><p className="mt-2 text-sm text-black/45">{item.note}</p></div>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 rounded-3xl bg-[#eee9df] p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#c96b1d]">Coffee worth gathering for</p><h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">The best moments are better shared.</h2><p className="mt-3 text-sm leading-6 text-black/60">Griffin Coffee is about more than what’s in the cup. It’s about the conversations, connections, and everyday moments that bring people together.</p></div>
          <a href="/resources" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#171717] px-6 text-sm font-semibold text-white transition hover:bg-[#c96b1d]">Explore partner resources →</a>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white px-5 py-6 text-center text-xs text-black/45">© 2026 Griffin Coffee · Coffee Worth Gathering For.</footer>

      <nav className="app-tabbar fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur-xl sm:hidden"><div className="mx-auto grid max-w-lg grid-cols-3"><a href="/" className="flex min-h-14 flex-col items-center justify-center gap-1 text-black/55"><span className="text-lg">⌂</span><span className="text-[10px] font-semibold">Home</span></a><span className="flex min-h-14 flex-col items-center justify-center gap-1 text-[#c96b1d]"><span className="text-lg">♙</span><span className="text-[10px] font-semibold">My Page</span></span><a href="/resources" className="flex min-h-14 flex-col items-center justify-center gap-1 text-black/55"><span className="text-lg">▢</span><span className="text-[10px] font-semibold">Resources</span></a></div></nav>

      {showQR && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm"><div className="w-full max-w-sm rounded-3xl bg-white p-6 text-[#171717] shadow-2xl"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#c96b1d]">Your QR code</p><h2 className="mt-1 text-2xl font-semibold">{partnerName}</h2></div><button type="button" onClick={() => setShowQR(false)} className="text-2xl text-black/40" aria-label="Close">×</button></div><div className="mt-5 flex justify-center rounded-2xl border border-black/5 bg-white p-4"><QRCodeSVG value={scanLink} size={240} bgColor="#ffffff" fgColor="#111111" level="H" includeMargin={false} /></div><p className="mt-3 text-center text-xs font-bold tracking-[.22em] text-[#c96b1d]">{referralCode}</p><button type="button" onClick={downloadQR} className="mt-5 min-h-12 w-full rounded-full bg-[#f28c28] text-sm font-bold">Download QR code</button></div></div>}
    </main>
  );
}
