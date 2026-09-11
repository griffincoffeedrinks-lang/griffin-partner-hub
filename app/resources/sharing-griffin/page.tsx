import Link from "next/link";

const moments = [
  {
    title: "Start With the Moment",
    description:
      "Ask about the person's day, routine, or what they enjoy. The best conversations start with people—not products.",
  },
  {
    title: "Make It Personal",
    description:
      "Listen for what they like. Bright and lively? Smooth and comforting? Bold and rich? Looking for decaf?",
  },
  {
    title: "Introduce the Right Coffee",
    description:
      "Use what you learn to point them toward the Griffin roast that fits their taste.",
  },
];

const conversations = [
  {
    question: "“What kind of coffee do you usually drink?”",
    use: "A natural way to discover their preferences.",
  },
  {
    question:
      "“Do you like your coffee bright and fruity, smooth and rich, or bold?”",
    use: "A simple way to narrow down roast preferences.",
  },
  {
    question: "“Have you ever tried a coffee from Griffin?”",
    use: "An easy opening when introducing the brand.",
  },
  {
    question: "“Want to try something different?”",
    use: "A natural invitation to experience Griffin.",
  },
];

const roastMatches = [
  {
    name: "Evanston Reserve",
    description:
      "For someone who enjoys bright, lively, fruit-forward coffee.",
    href: "/resources/know-griffin",
    accent: "bg-[#1a4f8f]",
  },
  {
    name: "Bronzeville Roast",
    description:
      "For someone looking for smooth, comforting, full-bodied coffee.",
    href: "/resources/know-griffin",
    accent: "bg-[#b99a6b]",
  },
  {
    name: "Humboldt Blend",
    description:
      "For someone who prefers bold, rich, deep coffee.",
    href: "/resources/know-griffin",
    accent: "bg-[#111111]",
  },
  {
    name: "Riverdale Decaf",
    description:
      "For someone who wants full-bodied flavor without caffeine.",
    href: "/resources/know-griffin",
    accent: "bg-[#315f91]",
  },
];

export default function SharingGriffinPage() {
  return (
    <main className="min-h-screen bg-[#090909] pb-20 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:h-[76px] sm:px-8">
          <Link
            href="/resources"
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
            href="/resources"
            className="flex min-h-[42px] items-center rounded-full border border-white/15 bg-white/[0.04] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:border-white/25 hover:bg-white/[0.07]"
          >
            Resources
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-gathering.png"
            alt=""
            className="h-full w-full object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/55 via-[#090909]/75 to-[#090909]" />

          <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#164f91]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Sharing Griffin
          </p>

          <h1 className="mt-4 max-w-3xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Share the coffee.
            <br />
            <span className="text-[#d8c4a4]">Start the conversation.</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/65 sm:text-lg sm:leading-7">
            Sharing Griffin is about creating an invitation—not
            making a pitch.
          </p>
        </div>
      </section>

      {/* Core Principle */}
      <section className="bg-[#c8b18d] px-5 py-10 text-[#111111] sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[24px] border border-black/10 bg-[#d5c2a5] p-6 shadow-xl sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#174f8f] text-lg text-white shadow-md">
                ☕
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#174f8f]">
                  The Griffin Approach
                </p>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  People first. Coffee second.
                </h2>
              </div>
            </div>

            <p className="mt-6 max-w-3xl text-sm leading-6 text-black/70 sm:text-base sm:leading-7">
              The goal isn't to convince someone to buy coffee.
              The goal is to create a genuine connection and give
              someone an opportunity to experience Griffin.
            </p>

            <div className="mt-7 rounded-xl border-l-4 border-[#f47b20] bg-white/30 px-5 py-4">
              <p className="text-sm font-semibold tracking-wide text-[#111111]">
                Listen. Discover. Introduce. Invite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Share */}
      <section className="bg-[#f1e8da] px-4 py-12 text-[#111111] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              How To Share
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Keep it natural.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              There's no perfect pitch. Just a better way to
              start a conversation.
            </p>
          </div>

          <div className="space-y-3">
            {moments.map((moment, index) => (
              <div
                key={moment.title}
                className="rounded-[20px] border border-black/10 bg-white/70 p-5 shadow-sm sm:p-6"
              >
                <div className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#174f8f] text-[10px] font-bold text-white">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-base font-semibold">
                      {moment.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-5 text-black/55 sm:text-sm sm:leading-6">
                      {moment.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation Starters */}
      <section className="bg-[#090909] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f5d9ae]">
              Conversation Starters
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              You don't need a script.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
              Use simple questions to let the conversation
              develop naturally.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {conversations.map((conversation) => (
              <div
                key={conversation.question}
                className="rounded-[20px] border border-white/15 bg-white/[0.10] p-5 backdrop-blur-sm sm:p-6"
              >
                <div className="mb-4 h-1 w-10 rounded-full bg-[#f47b20]" />

                <p className="text-sm font-medium leading-6 text-white/95">
                  {conversation.question}
                </p>

                <p className="mt-3 text-[11px] leading-5 text-white/55">
                  {conversation.use}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Match the Coffee */}
      <section className="bg-[#e4d5bd] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Match The Coffee
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Help them find their Griffin.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              Listen for what they enjoy, then point them toward
              the coffee that fits.
            </p>
          </div>

          <div className="space-y-3">
            {roastMatches.map((roast, index) => (
              <Link
                key={roast.name}
                href={roast.href}
                className="group flex items-center gap-4 rounded-[20px] border border-black/10 bg-white/75 p-4 shadow-sm transition active:scale-[0.99] sm:p-5 sm:hover:-translate-y-0.5 sm:hover:bg-white"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${roast.accent} text-[9px] font-bold text-white shadow-sm`}
                >
                  0{index + 1}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold">
                    {roast.name}
                  </h3>

                  <p className="mt-1 text-[11px] leading-5 text-black/50">
                    {roast.description}
                  </p>
                </div>

                <span className="text-xl text-[#174f8f]/55 transition group-hover:translate-x-1 group-hover:text-[#174f8f]">
                  →
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-4 px-1 text-[10px] leading-5 text-black/45">
            Need more detail? Visit Know Griffin for the full
            roast profiles.
          </p>
        </div>
      </section>

      {/* Invitation */}
      <section className="bg-[#090909] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-[28px] bg-[#f47b20] px-6 py-9 text-black shadow-2xl sm:px-10 sm:py-12">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-black/10" />

            <div className="relative">
              <p className="text-[9px] font-bold uppercase tracking-[0.35em]">
                The Invitation
              </p>

              <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                Don't sell the coffee.
                <br />
                Share the experience.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-6 text-black/70">
                A conversation can lead to a cup. A cup can lead
                to a connection. And a connection can become part
                of the Griffin community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Connection */}
      <section className="bg-[#090909] px-5 pb-12 text-center text-white sm:pb-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-8 h-px w-20 bg-[#174f8f]" />

          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Remember
          </p>

          <p className="mt-4 text-2xl font-medium italic tracking-tight text-[#d8c4a4] sm:text-3xl">
            Coffee Worth Gathering For.
          </p>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#174f8f]/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#f47b20]" />
            <div className="h-px w-10 bg-[#174f8f]/60" />
          </div>

          <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-white/45">
            Every interaction is an opportunity to help someone
            discover something worth sharing.
          </p>
        </div>
      </section>

      {/* Back */}
      <section className="bg-[#090909] px-5 pb-12 text-center sm:pb-16">
        <Link
          href="/resources"
          className="inline-flex min-h-[48px] items-center rounded-full bg-[#f47b20] px-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition active:scale-[0.98] hover:bg-[#ff8b32]"
        >
          Back to Resources
        </Link>
      </section>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#090909]/95 backdrop-blur-xl">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition hover:text-white"
          >
            <span className="text-xl leading-none">⌂</span>
            <span className="text-[8px] uppercase tracking-[0.14em]">
              Home
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition hover:text-white"
          >
            <span className="text-xl leading-none">♙</span>
            <span className="text-[8px] uppercase tracking-[0.14em]">
              My Page
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45 transition hover:text-white"
          >
            <span className="text-xl leading-none">♧</span>
            <span className="text-[8px] uppercase tracking-[0.14em]">
              Partners
            </span>
          </Link>

          <Link
            href="/resources"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-[#f47b20]"
          >
            <span className="text-xl leading-none">▤</span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.14em]">
              Resources
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}