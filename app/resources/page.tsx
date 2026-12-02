import Link from "next/link";

const resources = [
  { title: "Know Griffin", description: "Our story, values, and what makes the Griffin experience distinctive.", image: "/brand-moment.webp", icon: "☕", href: "/resources/know-griffin", tag: "The brand" },
  { title: "Sharing Griffin", description: "Natural conversation starters and thoughtful ways to introduce Griffin.", image: "/hero-gathering.png", icon: "↗", href: "/resources/sharing-griffin", tag: "Start a conversation" },
  { title: "Social Toolkit", description: "Ready-to-use captions, content ideas, and creative inspiration.", image: "/web-hero.png", icon: "◎", href: "/resources/social-toolkit", tag: "Content & ideas" },
  { title: "Experiences & Events", description: "Tastings, gatherings, and simple ways to bring people together.", image: "/hero-gathering.png", icon: "✦", href: "/resources/experiences-events", tag: "Gather together" },
  { title: "Partner Help", description: "Find answers, get familiar with your Hub, and get support.", image: "/brand-moment.webp", icon: "?", href: "/resources/partner-help", tag: "Guidance & support" },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] pb-24 text-[#171717]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="Griffin Partner Hub" className="flex items-center"><img src="/griffin-logo.png" alt="Griffin Coffee" className="h-10 w-auto object-contain" /></Link>
          <span className="text-[10px] font-bold uppercase tracking-[.22em] text-[#c96b1d]">Partner resources</span>
        </div>
      </header>
      <section className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute inset-0"><img src="/brand-moment.webp" alt="" aria-hidden="true" className="h-full w-full object-cover opacity-25" /><div className="absolute inset-0 bg-gradient-to-r from-[#111]/95 via-[#111]/85 to-[#111]/65" /></div>
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#f28c28]">Your partner toolkit</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-5xl">Everything you need to share Griffin.</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 sm:text-base">A practical home for the story, tools, ideas, and support that help you share the Griffin Coffee experience.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#c96b1d]">Explore the library</p><h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Made for Griffin Partners.</h2></div><span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black/45 sm:inline-flex">5 resources</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => <Link key={resource.title} href={resource.href} className="group flex min-h-[150px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_5px_20px_rgba(0,0,0,.035)] transition hover:-translate-y-0.5 hover:border-[#c96b1d]/40 hover:shadow-lg">
            <div className="relative w-[104px] shrink-0 overflow-hidden bg-[#e8e3da] sm:w-[118px]"><img src={resource.image} alt="" aria-hidden="true" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-black/15" /><span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#f28c28] text-lg text-[#171717] shadow">{resource.icon}</span></div>
            <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5"><p className="text-[9px] font-bold uppercase tracking-[.17em] text-[#c96b1d]">{resource.tag}</p><h3 className="mt-1 text-base font-semibold leading-tight sm:text-lg">{resource.title}</h3><p className="mt-2 text-xs leading-5 text-black/55 sm:text-sm">{resource.description}</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#174f8f]">Open resource <span className="transition group-hover:translate-x-1">→</span></span></div>
          </Link>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8"><div className="rounded-2xl bg-[#eee9df] px-6 py-7 text-center sm:px-10"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#c96b1d]">Coffee worth gathering for</p><h2 className="mt-2 text-xl font-semibold sm:text-2xl">A stronger community, one cup at a time.</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-black/55">Use these resources at your own pace. Start with the story, find your own way to share, and make every introduction feel personal.</p></div></section>
      <footer className="border-t border-black/10 bg-white px-5 py-6 text-center text-xs text-black/40">© 2026 Griffin Coffee · Coffee Worth Gathering For.</footer>
      <nav className="app-tabbar fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur-xl"><div className="mx-auto grid max-w-lg grid-cols-3"><a href="/" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55 transition hover:text-[#c96b1d]"><span className="text-xl">⌂</span><span className="text-[10px] font-semibold">Home</span></a><a href="/#partners" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55 transition hover:text-[#c96b1d]"><span className="text-xl">♙</span><span className="text-[10px] font-semibold">Partners</span></a><a href="/resources" aria-current="page" className="flex min-h-16 flex-col items-center justify-center gap-1 text-[#c96b1d]"><span className="text-xl">▤</span><span className="text-[10px] font-semibold">Resources</span></a></div></nav>
    </main>
  );
}
