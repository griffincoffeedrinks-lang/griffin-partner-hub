import Link from "next/link";
import InstallHubButton from "./components/InstallHubButton";
import AddToHomeScreenButton from "./components/AddToHomeScreenButton";
import { partners } from "@/data/partners";
import { getAllPartnerStats } from "@/lib/tracking";

export const dynamic = "force-dynamic";

const resources = [
  { title: "Know Griffin", detail: "The story, values, and experience behind the brand.", href: "/resources/know-griffin", number: "01" },
  { title: "Sharing Griffin", detail: "Simple ways to introduce Griffin Coffee naturally.", href: "/resources/sharing-griffin", number: "02" },
  { title: "Partner Help", detail: "Answers and guidance for using your Hub.", href: "/resources/partner-help", number: "03" },
  { title: "Experiences & Events", detail: "Gatherings, tastings, and ways to connect.", href: "/resources/experiences-events", number: "04" },
  { title: "Social Toolkit", detail: "Ideas and ready-to-use content for sharing.", href: "/resources/social-toolkit", number: "05" },
];

export default async function PartnerHubPage() {
  const stats = await getAllPartnerStats();
  return (
    <main className="min-h-screen bg-[#f7f5f0] pb-20 text-[#171717] sm:pb-0">
      <section className="relative h-[35vh] min-h-[300px] overflow-hidden bg-[#151515] text-white max-md:h-auto max-md:min-h-[400px]">
        <div className="absolute inset-0">
          <img src="/hero-gathering.png" alt="" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111]/95 via-[#111]/75 to-[#111]/45" />
        </div>
        <div className="relative mx-auto flex h-full min-h-[300px] max-w-7xl flex-col px-5 pb-5 pt-3 sm:px-8 sm:pb-6 max-md:min-h-[400px]">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" aria-label="Griffin Partner Hub">
              <img src="/gc-bird-name.png" alt="Griffin Coffee" className="h-10 w-auto sm:h-12" />
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <InstallHubButton />
              <AddToHomeScreenButton />
            </div>
          </header>
          <div className="my-auto max-w-5xl py-3 sm:py-4">
            <p className="text-xs font-bold uppercase tracking-[.28em] text-[#f28c28]">The Griffin Partner Hub</p>
            <h1 className="mt-2 max-w-5xl text-3xl font-semibold leading-[1.02] tracking-[-.045em] sm:text-4xl lg:text-[42px]">Share Griffin.<br />Create moments worth gathering for.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-5 text-white/75 sm:text-base sm:leading-6">Your home for sharing the Griffin Coffee experience, connecting with your community, and finding the tools you need along the way.</p>

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#c96b1d]">Partner activity</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Griffin in motion.</h2></div>
          <p className="max-w-lg text-sm leading-6 text-black/55">A snapshot of tracked partner link visits, QR scans, and shares across the Hub.</p>
        </div>
        <div className="mt-7 grid overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_12px_40px_rgba(0,0,0,.04)] sm:grid-cols-3">
          {[
            { label: "Link visits", value: stats.clicks, note: "Tracked partner link clicks" },
            { label: "QR scans", value: stats.scans, note: "Visits that began with a QR scan" },
            { label: "Shares", value: stats.shares, note: "Tracked partner shares" },
          ].map((item, i) => <div key={item.label} className={`p-6 sm:p-8 ${i ? "border-t border-black/10 sm:border-l sm:border-t-0" : ""}`}><p className="text-xs font-bold uppercase tracking-[.18em] text-black/45">{item.label}</p><p className="mt-3 text-5xl font-semibold tracking-[-.05em]">{item.value.toLocaleString()}</p><p className="mt-2 text-sm text-black/45">{item.note}</p></div>)}
        </div>
      </section>

      <section id="partners" className="border-y border-black/5 bg-white px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.25em] text-[#c96b1d]">Your people. Your page.</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Meet the Griffin Partners.</h2><p className="mt-4 text-base leading-7 text-black/55">Choose a partner page to access its personal QR code, referral link, sharing tools, and activity.</p></div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {partners.map((partner) => <article key={partner.id} className="group overflow-hidden rounded-2xl border border-black/10 bg-[#faf9f6] transition hover:-translate-y-1 hover:shadow-xl">
              <div className="aspect-[5/4] overflow-hidden bg-[#e8e3da]"><img src={partner.image} alt={partner.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]" /></div>
              <div className="p-5"><p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#c96b1d]">Griffin Coffee Partner</p><h3 className="mt-2 text-xl font-semibold">{partner.name}</h3><p className="mt-1 text-sm text-black/45">Partner code · {partner.referralCode}</p><Link href={`/partners/${partner.slug}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#171717] px-4 text-sm font-semibold text-white transition hover:bg-[#c96b1d]">Open partner page <span className="ml-2">→</span></Link></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#c96b1d]">Your partner toolkit</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to share.</h2></div><Link href="/resources" className="text-sm font-bold underline decoration-[#c96b1d] underline-offset-4">All resources →</Link></div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{resources.map((resource) => <Link key={resource.number} href={resource.href} className="rounded-2xl border border-black/10 bg-white p-6 transition hover:border-[#c96b1d]/50 hover:shadow-md"><span className="text-xs font-bold tracking-[.2em] text-[#c96b1d]">{resource.number}</span><h3 className="mt-4 text-xl font-semibold">{resource.title}</h3><p className="mt-2 text-sm leading-6 text-black/55">{resource.detail}</p><span className="mt-5 inline-block text-sm font-semibold">Explore resource →</span></Link>)}</div>
      </section>
      <nav className="app-tabbar fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur-xl sm:hidden"><div className="mx-auto grid max-w-lg grid-cols-3"><a href="/" aria-current="page" className="flex min-h-16 flex-col items-center justify-center gap-1 text-[#c96b1d]"><span className="text-xl">⌂</span><span className="text-[10px] font-semibold">Home</span></a><a href="#partners" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55"><span className="text-xl">♙</span><span className="text-[10px] font-semibold">Partners</span></a><Link href="/resources" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55"><span className="text-xl">▤</span><span className="text-[10px] font-semibold">Resources</span></Link></div></nav>\n      <footer className="border-t border-black/10 bg-white px-5 py-7 pb-24 sm:px-8 sm:pb-7"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 text-sm text-black/45 sm:flex-row"><span>© 2026 Griffin Coffee. All rights reserved.</span><span>Coffee Worth Gathering For.</span></div></footer>
    </main>
  );
}