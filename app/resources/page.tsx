import Link from "next/link";

const resources = [
  { title: "Know Griffin", description: "Our story, signature roasts, and what makes Griffin special.", image: "/brand-moment.webp", icon: "☕", href: "/resources/know-griffin", label: "Brand & coffee" },
  { title: "Sharing Griffin", description: "Conversation starters and natural ways to introduce Griffin.", image: "/hero-gathering.png", icon: "↗", href: "/resources/sharing-griffin", label: "Start a conversation" },
  { title: "Social Toolkit", description: "Captions, graphics, video ideas, and shareable content.", image: "/web-hero.png", icon: "◎", href: "/resources/social-toolkit", label: "Content & inspiration" },
  { title: "Experiences & Events", description: "Tastings, gatherings, and ways to bring people together.", image: "/hero-gathering.png", icon: "✦", href: "/resources/experiences-events", label: "Gather together" },
  { title: "Partner Help", description: "Quick answers, Hub guidance, and troubleshooting.", image: "/brand-moment.webp", icon: "?", href: "/resources/partner-help", label: "Guidance & support" },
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
      <section className="bg-[#eee9df]">
        <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#c96b1d]">Your partner toolkit</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-5xl">Everything you need to share Griffin.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-black/60 sm:text-base">Tools, knowledge, and inspiration to help you discover, share, and be part of something bigger.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#c96b1d]">Explore the library</p><h2 className="mt-1 text-xl font-semibold sm:text-2xl">Made for Griffin Partners</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black/45">5 resources</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((item) => <Link key={item.title} href={item.href} className="group flex min-h-[142px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_4px_18px_rgba(0,0,0,.04)] transition hover:-translate-y-0.5 hover:border-[#c96b1d]/40 hover:shadow-md">
            <div className="relative w-[108px] shrink-0 overflow-hidden bg-[#e8e3da] sm:w-[124px]"><img src={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-black/15" /><span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#f28c28] text-lg">{item.icon}</span></div>
            <div className="flex min-w-0 flex-1 flex-col justify-center p-4"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#c96b1d]">{item.label}</p><h3 className="mt-1 text-base font-semibold leading-tight">{item.title}</h3><p className="mt-2 text-xs leading-5 text-black/55">{item.description}</p><span className="mt-3 text-xs font-bold text-[#174f8f]">Open resource →</span></div>
          </Link>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8"><div className="rounded-2xl bg-[#eee9df] px-6 py-7 text-center"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#c96b1d]">Coffee worth gathering for</p><h2 className="mt-2 text-xl font-semibold sm:text-2xl">A stronger community, one cup at a time.</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-black/55">Start with the story, find your own way to share, and make every introduction feel personal.</p></div></section>
      <footer className="border-t border-black/10 bg-white px-5 py-6 text-center text-xs text-black/40">© 2026 Griffin Coffee · Coffee Worth Gathering For.</footer>
      <nav className="app-tabbar fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur-xl"><div className="mx-auto grid max-w-lg grid-cols-3"><a href="/" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55"><span className="text-xl">⌂</span><span className="text-[10px] font-semibold">Home</span></a><a href="/#partners" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55"><span className="text-xl">♙</span><span className="text-[10px] font-semibold">Partners</span></a><a href="/resources" aria-current="page" className="flex min-h-16 flex-col items-center justify-center gap-1 text-[#c96b1d]"><span className="text-xl">▤</span><span className="text-[10px] font-semibold">Resources</span></a></div></nav>
    </main>
  );
}