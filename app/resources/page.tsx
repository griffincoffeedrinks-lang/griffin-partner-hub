import Link from "next/link";

const resources = [
  {
    title: "Know Griffin",
    description:
      "Our story, roasts, and what makes Griffin special.",
    image: "/brand-moment.webp",
    icon: "☕",
    href: "/resources/know-griffin",
  },
  {
    title: "Sharing Griffin",
    description:
      "Conversation starters and simple ways to introduce Griffin.",
    image: "/hero-gathering.png",
    icon: "💬",
    href: "/resources/sharing-griffin",
  },
  {
    title: "Social Toolkit",
    description:
      "Graphics, captions, video ideas, and shareable content.",
    image: "/web-hero.png",
    icon: "◎",
    href: "/resources/social-toolkit",
  },
  {
    title: "Experiences & Events",
    description:
      "Tastings, gatherings, event ideas, and planning resources.",
    image: "/hero-gathering.png",
    icon: "▣",
    href: "/resources/experiences-events",
  },
  {
    title: "Partner Help",
    description:
      "FAQs, troubleshooting, and contact support.",
    image: "/brand-moment.webp",
    icon: "?",
    href: "/resources/partner-help",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#090909] pb-20 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:h-[76px] sm:px-8">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-3"
          >
            <img
              src="/griffin-logo-wht.png"
              alt="Griffin Coffee"
              className="h-10 w-auto object-contain sm:h-12"
            />

            <div className="hidden border-l border-white/20 pl-3 sm:block">
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em]">
                Griffin
              </div>

              <div className="text-[9px] uppercase tracking-[0.3em] text-white/50">
                Partner Hub
              </div>
            </div>
          </Link>

          <Link
            href="/"
            className="flex min-h-[42px] items-center rounded-full border border-white/15 bg-white/[0.03] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 transition active:scale-[0.98] hover:border-white/30 hover:text-white"
          >
            Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/brand-moment.webp"
            alt=""
            className="h-full w-full object-cover opacity-35"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/55 via-[#090909]/75 to-[#090909]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.38em] text-[#f47b20] sm:text-[10px]">
            Partner Resources
          </p>

          <h1 className="mt-4 max-w-2xl text-[2.65rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Everything you need
            <br />
            to share Griffin.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/60 sm:mt-6 sm:text-lg sm:leading-7">
            Tools, knowledge, and inspiration to help you
            discover, share, and be part of something bigger.
          </p>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <Link
              key={resource.title}
              href={resource.href}
              className="group relative min-h-[220px] overflow-hidden rounded-[22px] border border-white/10 bg-[#111111] active:scale-[0.99] sm:min-h-[245px] sm:transition sm:duration-300 sm:hover:-translate-y-1 sm:hover:border-white/20"
            >
              <img
                src={resource.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-45 sm:transition sm:duration-500 sm:group-hover:scale-105 sm:group-hover:opacity-60"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/20" />

              <div className="relative flex min-h-[220px] flex-col justify-between p-5 sm:min-h-[245px] sm:p-6">
                {/* Card top */}
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f47b20] text-xl shadow-lg">
                    {resource.icon}
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/20 text-xl text-white/65 backdrop-blur-sm sm:h-auto sm:w-auto sm:border-0 sm:bg-transparent sm:text-2xl">
                    →
                  </span>
                </div>

                {/* Card bottom */}
                <div>
                  <h2 className="text-[1.2rem] font-semibold tracking-[-0.02em] sm:text-xl">
                    {resource.title}
                  </h2>

                  <p className="mt-2 max-w-[300px] text-[13px] leading-5 text-white/60 sm:text-sm">
                    {resource.description}
                  </p>

                  <div className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f47b20]">
                    Explore
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing Statement */}
      <section className="border-t border-white/10 px-5 py-12 text-center sm:mt-6 sm:py-20">
        <p className="text-sm italic text-white/55">
          “A stronger community, one cup at a time.”
        </p>

        <div className="mx-auto mt-6 flex max-w-[310px] items-center justify-center gap-3">
          <div className="h-px flex-1 bg-[#f47b20]/40" />

          <span className="whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.25em] text-white/55">
            The Griffin Partner Tribe
          </span>

          <div className="h-px flex-1 bg-[#f47b20]/40" />
        </div>
      </section>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition active:text-white hover:text-white"
          >
            <span className="text-xl leading-none">⌂</span>

            <span className="text-[8px] uppercase tracking-[0.14em]">
              Home
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition active:text-white hover:text-white"
          >
            <span className="text-xl leading-none">♙</span>

            <span className="text-[8px] uppercase tracking-[0.14em]">
              My Page
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition active:text-white hover:text-white"
          >
            <span className="text-xl leading-none">♧</span>

            <span className="text-[8px] uppercase tracking-[0.14em]">
              Partners
            </span>
          </Link>

          <div className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-[#f47b20]">
            <span className="text-xl leading-none">▤</span>

            <span className="text-[8px] font-semibold uppercase tracking-[0.14em]">
              Resources
            </span>
          </div>
        </div>
      </nav>
    </main>
  );
}