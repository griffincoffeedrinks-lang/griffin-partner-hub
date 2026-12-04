import Link from "next/link";

const roasts = [
  {
    name: "Evanston Reserve",
    type: "Light Roast",
    image: "/evanston-reserve.webp",
    origin: "Ethiopia · Mexico · Brazil",
    profile: "Fresh fruit · Citrus · Bright · Vibrant",
    description:
      "Light-bodied, bright, and lively, with fresh fruit and citrus. Ethiopian beans lead the fruit-forward taste, balanced by Mexico and Brazil.",
    partnerTip:
      "Recommend it to someone who enjoys a bright, crisp cup with fresh fruit and citrus notes.",
  },
  {
    name: "Bronzeville Roast",
    type: "Medium Roast",
    image: "/bronzeville-roast.webp",
    origin: "Brazil · Cerrado",
    profile: "Roasted Peanut · Honey · Milk Chocolate",
    description:
      "Smooth and full-bodied, with mild acidity and roasted peanut, honey, and milk chocolate notes.",
    partnerTip:
      "A comforting everyday choice for someone who enjoys a smooth, rich, chocolate-and-nut profile.",
  },
  {
    name: "Humboldt Blend",
    type: "Dark Roast",
    image: "/humboldt-blend.webp",
    origin: "Brazil · Mexico · Guatemala",
    profile: "Baker's Chocolate · Caramelized Sugar · Deep Body",
    description:
      "Bold, dark, and full-bodied, with baker's chocolate and caramelized sugar in a smooth, velvety cup.",
    partnerTip:
      "Highlight its deep body and the balance of rich chocolate flavor with caramel-like sweetness.",
  },
  {
    name: "Riverdale Decaf",
    type: "Medium Roast · Decaf",
    image: "/riverdale-decaf.webp",
    origin: "Indonesia · Mandhelingo",
    profile: "Earthy · Herbal · Dark Chocolate · Full Body",
    description:
      "A smooth, full-bodied Indonesian coffee with rich earthy, herbal, and dark chocolate notes and low acidity.",
  },
];



export default function KnowGriffinPage() {
  return (
    <main className="min-h-screen bg-[#f7f5f0] pb-24 text-[#171717]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f5f0]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-4 sm:h-[76px] sm:px-8">
          <Link
            href="/resources"
            className="flex min-h-[44px] items-center gap-3"
          >
            <img
              src="/griffin-logo-wht.png"
              alt="Griffin Coffee"
              className="h-10 w-auto object-contain sm:h-10"
            />

            <div className="hidden border-l border-black/10 pl-3 sm:block">
              <div className="text-[11px] font-semibold uppercase tracking-[0.28em]">
                Griffin
              </div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-black/50">
                Partner Hub
              </div>
            </div>
          </Link>

          <Link
            href="/resources"
            className="flex min-h-[42px] items-center rounded-full border border-black/10 bg-black/[0.03] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/80"
          >
            Resources
          </Link>
        </div>
      </header>

      {/* The Coffee */}
      <section className="mx-auto max-w-5xl px-4 pt-9 sm:px-8 sm:pt-12">
        <div className="mb-7 px-1 text-center">
          <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c96b1d]">
            The Coffee
          </p>

          <h2 className="mt-2 text-center text-[clamp(1.15rem,3.2vw,2rem)] font-semibold tracking-[-0.035em]">
            Know the coffee. Know the why.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-black/55">
            Four distinct coffee experiences. Knowing the
            difference helps you introduce the right Griffin
            coffee to the right person.
          </p>
        </div>
      </section>

      {/* Roast Profiles */}
      <section className="mx-auto mt-8 max-w-6xl px-4 sm:mt-12 sm:px-8">
        <div className="mb-7 px-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c96b1d]">
            Roast Profiles
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            The four Griffin coffees.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {roasts.map((roast, index) => (
            <article
              key={roast.name}
              className="overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_3px_14px_rgba(0,0,0,.035)]"
            >
              <div className="flex min-h-[190px] flex-row">
                {/* Image */}
                <div className="relative w-[34%] min-w-[104px] shrink-0 self-stretch overflow-hidden bg-[#e9d8c4] sm:w-[38%]">
                  <img
                    src={roast.image}
                    alt={roast.name}
                    className="absolute inset-0 h-full w-full object-contain p-2 sm:p-3"
                  />

                  

                  <div className="absolute bottom-3 left-2 sm:left-3">
                    <span className="rounded-full border border-black/10 bg-white/90 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.12em] text-black/70 sm:px-3 sm:text-[8px]">
                      {roast.type}
                    </span>
                  </div>

                  <div className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[9px] font-semibold text-black/70 sm:left-3 sm:top-3 sm:h-8 sm:w-8">
                    0{index + 1}
                  </div>
                </div>

                {/* Information */}
                <div className="flex min-w-0 flex-1 flex-col justify-center gap-0 p-2.5 sm:p-4">
                  <h3 className="text-[15px] font-semibold leading-tight tracking-tight sm:text-lg">
                    {roast.name}
                  </h3>

                  <p className="mt-1 text-[9px] font-semibold uppercase leading-4 tracking-[0.08em] text-[#c96b1d] sm:text-[9px] sm:tracking-[0.18em]">
                    {roast.origin}
                  </p>

                  <p className="mt-2 text-[11px] leading-[1.4] text-black/65 sm:mt-3 sm:text-xs sm:leading-5">
                    {roast.description}
                  </p>

                  <div className="mt-2 border-t border-black/10 pt-2 sm:mt-3 sm:pt-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-black/45 sm:text-[8px] sm:tracking-[0.25em]">
                      Tasting Notes
                    </p>
                    <p className="mt-1 text-[10px] leading-[1.35] text-black/70 sm:text-[11px] sm:leading-5">
                      {roast.profile}
                    </p>
                    {roast.partnerTip && (
                      <div className="mt-2 rounded-md bg-[#f7f1e8] px-2 py-1.5">
                        <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#c96b1d]">Partner talking point</p>
                        <p className="mt-1 text-[10px] leading-[1.35] text-black/75 sm:text-[11px]">{roast.partnerTip}</p>
                      </div>
                    )}
                  </div>

                  {roast.name === "Riverdale Decaf" && (
                    <div className="mt-2 rounded-lg border border-[#f28c28]/15 bg-[#f28c28]/[0.05] px-2 py-2 sm:mt-3 sm:px-3">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c96b1d]">
                        Decaf
                      </p>

                      <p className="mt-1 text-[11px] leading-4 text-black/60 sm:text-[10px] sm:leading-5">
                        Swiss Water Process removes 99.9% of
                        caffeine while preserving the coffee&apos;s
                        natural flavors and characteristics.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Griffin story */}
      <section className="mx-auto mt-12 max-w-6xl px-5 sm:mt-16 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-12 sm:gap-5">
          {/* WHY — the anchor of the story */}
          <article className="relative overflow-hidden rounded-[26px] border border-[#f28c28]/25 bg-white sm:col-span-12">
            <div className="relative z-10 max-w-4xl px-6 py-7 sm:px-10 sm:py-9">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                <span className="mr-2 font-extrabold tracking-[0.08em] text-[#c96b1d]">WHY</span>
                Griffin exists.
              </h2>
              <p className="mt-4 max-w-3xl text-lg font-medium leading-8 tracking-tight text-[#171717] sm:text-2xl sm:leading-[1.4]">
                We believe a great cup of coffee helps you start strong, keep going, and move forward.
              </p>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-2 bottom-0 top-0 hidden w-[30%] items-center justify-center opacity-[0.16] sm:flex">
              <svg viewBox="0 0 240 220" className="h-[90%] max-h-56 w-full" fill="none">
                <path d="M58 22h124l-13 42-15 31-13 68h-42l-13-68-15-31-13-42Z" stroke="#c96b1d" strokeWidth="5" strokeLinejoin="round"/>
                <path d="M70 64h100M91 95h58M105 163h30l15 27H90l15-27Z" stroke="#c96b1d" strokeWidth="5" strokeLinejoin="round"/>
                <path d="M83 42c13-10 25-10 38 0s25 10 38 0" stroke="#c96b1d" strokeWidth="4" strokeLinecap="round"/>
                <circle cx="100" cy="50" r="3" fill="#c96b1d"/><circle cx="120" cy="47" r="3" fill="#c96b1d"/><circle cx="140" cy="51" r="3" fill="#c96b1d"/>
                <path d="M120 8v25m-9-9 9 9 9-9" stroke="#c96b1d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </article>

          {/* HOW */}
          <article className="rounded-[24px] border border-black/10 bg-white px-6 py-6 sm:col-span-7 sm:px-8 sm:py-8">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              <span className="mr-2 font-extrabold tracking-[0.08em] text-[#c96b1d]">HOW</span>
              we make it happen.
            </h2>
            <p className="mt-4 text-sm leading-6 text-black/60 sm:text-base sm:leading-7">
              We make premium coffee part of the moments that matter—from the first cup of the morning to the conversations, challenges, and celebrations that shape your day.
            </p>
          </article>

          {/* WHAT */}
          <article className="rounded-[24px] border border-black/10 bg-white px-6 py-6 sm:col-span-5 sm:px-8 sm:py-8">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              <span className="mr-2 font-extrabold tracking-[0.08em] text-[#c96b1d]">WHAT</span>
              we do.
            </h2>
            <p className="mt-4 text-sm leading-6 text-black/60 sm:text-base sm:leading-7">
              We roast and deliver premium coffee through retail, subscriptions, wholesale, corporate, and community partnerships.
            </p>
          </article>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="mx-auto mt-10 max-w-5xl px-5 text-center sm:mt-12 sm:px-8">
        <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#c96b1d]">
          Brand Promise
        </p>

        <h2 className="mt-4 text-[2rem] font-semibold uppercase leading-[1.05] tracking-[-0.03em] sm:text-5xl">
          Where every cup
          <br />
          moves you forward.
        </h2>

        <div className="mx-auto mt-8 h-px w-16 bg-[#f28c28]/60" />
      </section>

      {/* Emotional Invitations */}
      <section className="mx-auto mt-8 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-black/10 bg-white p-6 text-center sm:p-8">
            <p className="text-lg font-medium italic text-[#171717]/85 sm:text-xl">
              Life Begins After Coffee.
            </p>
          </div>

          <div className="rounded-[22px] border border-black/10 bg-white p-6 text-center sm:p-8">
            <p className="text-lg font-medium italic text-[#171717]/85 sm:text-xl">
              Coffee Worth Gathering For.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto mt-10 max-w-5xl px-5 sm:mt-12 sm:px-8">
        <div className="rounded-[24px] border border-black/10 bg-white p-6 sm:p-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#c96b1d]">
            Mission
          </p>

          <blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight text-[#171717] sm:text-3xl sm:leading-[1.4]">
            “We make premium coffee that helps people start
            strong, keep going, and move forward through the
            moments that matter.”
          </blockquote>
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto mt-3 max-w-5xl px-5 sm:px-8">
        <div className="rounded-[24px] border border-black/10 bg-white p-6 sm:p-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#c96b1d]">
            Vision
          </p>

          <blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight text-[#171717] sm:text-3xl sm:leading-[1.4]">
            “To make Griffin Coffee the cup people reach for
            when they&apos;re ready for what&apos;s next.”
          </blockquote>
        </div>
      </section>

      {/* Partner Takeaway */}
      <section className="mx-auto mt-10 max-w-5xl px-5 sm:mt-12 sm:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#f28c28] px-6 py-8 text-black sm:px-10 sm:py-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.35em]">
            Remember This
          </p>

          <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
            You&apos;re not just sharing coffee.
            <br />
            You&apos;re sharing what it represents.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-6 text-black/70">
            A great cup can help someone start strong, keep
            going, and move forward.
          </p>
        </div>
      </section>

      {/* Back */}
      <section className="px-5 py-12 text-center sm:py-16">
        <Link
          href="/resources"
          className="inline-flex min-h-[48px] items-center rounded-full bg-[#f28c28] px-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition active:scale-[0.98] hover:bg-[#ff8b32]"
        >
          Back to Resources
        </Link>
      </section>

      {/* Mobile Navigation */}
      <nav className="app-tabbar fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 backdrop-blur-xl"><div className="mx-auto grid max-w-lg grid-cols-3"><a href="/" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55 transition hover:text-[#c96b1d]"><span className="text-xl">⌂</span><span className="text-[10px] font-semibold">Home</span></a><a href="/#partners" className="flex min-h-16 flex-col items-center justify-center gap-1 text-black/55 transition hover:text-[#c96b1d]"><span className="text-xl">♙</span><span className="text-[10px] font-semibold">Partners</span></a><a href="/resources" aria-current="page" className="flex min-h-16 flex-col items-center justify-center gap-1 text-[#c96b1d]"><span className="text-xl">▤</span><span className="text-[10px] font-semibold">Resources</span></a></div></nav>
    </main>
  );
}