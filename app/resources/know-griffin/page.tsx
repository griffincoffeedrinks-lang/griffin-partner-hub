import Link from "next/link";

const roasts = [
  {
    name: "Evanston Reserve",
    type: "Light Roast",
    image: "/evanston-reserve.webp",
    origin: "Ethiopia · Mexico · Brazil",
    profile: "Fresh fruit · Citrus · Bright · Vibrant",
    description:
      "A lively, light-bodied coffee with fresh fruit and citrus flavors and exceptional brightness and complexity.",
  },
  {
    name: "Bronzeville Roast",
    type: "Medium Roast",
    image: "/bronzeville-roast.webp",
    origin: "Brazil · Cerrado",
    profile: "Roasted Peanut · Honey · Milk Chocolate",
    description:
      "A smooth, comforting coffee with heavy body, mild acidity, and classic Brazilian character.",
  },
  {
    name: "Humboldt Blend",
    type: "Dark Roast",
    image: "/humboldt-blend.webp",
    origin: "Brazil · Mexico · Guatemala",
    profile: "Baker's Chocolate · Caramelized Sugar · Deep Body",
    description:
      "A bold, smooth, full-bodied coffee where sweetness and depth come together in a velvety cup.",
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

const roastLevels = [
  {
    label: "LIGHT",
    roast: "Evanston Reserve",
    description: "Bright, lively, fruit-forward",
  },
  {
    label: "MEDIUM",
    roast: "Bronzeville Roast",
    description: "Smooth, comforting, full-bodied",
  },
  {
    label: "DARK",
    roast: "Humboldt Blend",
    description: "Bold, rich, deep, velvety",
  },
  {
    label: "DECAF",
    roast: "Riverdale Decaf",
    description: "Full-bodied flavor without caffeine",
  },
];

export default function KnowGriffinPage() {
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
            className="flex min-h-[42px] items-center rounded-full border border-white/15 bg-white/[0.03] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80"
          >
            Resources
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/brand-moment.webp"
            alt=""
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/65 via-[#090909]/85 to-[#090909]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Know Griffin
          </p>

          <h1 className="mt-4 max-w-3xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Know the coffee.
            <br />
            Know the why.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/60 sm:text-lg sm:leading-7">
            Everything a Griffin Partner needs to know about
            our coffee, our purpose, and the experience we are
            creating.
          </p>
        </div>
      </section>

      {/* The Coffee */}
      <section className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mb-7 px-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f47b20]">
            The Coffee
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Know your options.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
            Four distinct coffee experiences. Knowing the
            difference helps you introduce the right Griffin
            coffee to the right person.
          </p>
        </div>

        {/* Roast Quick Reference */}
        <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#111111]">
          {roastLevels.map((item, index) => (
            <div
              key={item.roast}
              className={`flex items-center gap-4 px-4 py-4 sm:px-6 ${
                index !== roastLevels.length - 1
                  ? "border-b border-white/10"
                  : ""
              }`}
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f47b20]/30 bg-[#f47b20]/10">
                <span className="text-[8px] font-bold tracking-[0.08em] text-[#f47b20]">
                  {item.label}
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {item.roast}
                </p>
                <p className="mt-0.5 text-[11px] text-white/45">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Roast Profiles */}
      <section className="mx-auto mt-12 max-w-5xl px-4 sm:mt-16 sm:px-8">
        <div className="mb-7 px-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f47b20]">
            Roast Profiles
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            The four Griffin coffees.
          </h2>
        </div>

        <div className="space-y-4">
          {roasts.map((roast, index) => (
            <article
              key={roast.name}
              className="overflow-hidden rounded-[22px] border border-white/10 bg-[#111111]"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <div className="relative h-[185px] shrink-0 overflow-hidden sm:h-auto sm:min-h-[245px] sm:w-[36%]">
                  <img
                    src={roast.image}
                    alt={roast.name}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/20" />

                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
                      {roast.type}
                    </span>
                  </div>

                  <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-[10px] font-semibold text-white/70 backdrop-blur-sm">
                    0{index + 1}
                  </div>
                </div>

                {/* Information */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {roast.name}
                  </h3>

                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f47b20]">
                    {roast.origin}
                  </p>

                  <p className="mt-4 text-[13px] leading-5 text-white/60 sm:text-sm sm:leading-6">
                    {roast.description}
                  </p>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/35">
                      Flavor Character
                    </p>

                    <p className="mt-1.5 text-xs leading-5 text-white/70">
                      {roast.profile}
                    </p>
                  </div>

                  {roast.name === "Riverdale Decaf" && (
                    <div className="mt-4 rounded-xl border border-[#f47b20]/15 bg-[#f47b20]/[0.05] px-4 py-3">
                      <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#f47b20]">
                        Decaf
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-white/55">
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

      {/* Why */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:mt-24 sm:px-8">
        <div className="overflow-hidden rounded-[24px] border border-[#f47b20]/20 bg-[#111111]">
          <div className="border-b border-white/10 px-5 py-6 sm:px-8 sm:py-8">
            <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
              Our Why
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Why Griffin exists.
            </h2>
          </div>

          <div className="px-5 py-7 sm:px-8 sm:py-10">
            <p className="text-xl font-medium leading-8 tracking-tight text-white sm:text-3xl sm:leading-[1.35]">
              We believe a great cup of coffee helps you start
              strong, keep going, and move forward.
            </p>
          </div>
        </div>
      </section>

      {/* How */}
      <section className="mx-auto mt-5 max-w-5xl px-5 sm:px-8">
        <div className="rounded-[24px] border border-white/10 bg-[#111111] p-5 sm:p-8">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
            Our How
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            How we bring it to life.
          </h2>

          <p className="mt-5 text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
            We make premium coffee part of the moments that
            matter—from the first cup of the morning to the
            conversations, challenges, and celebrations that
            shape your day.
          </p>
        </div>
      </section>

      {/* What */}
      <section className="mx-auto mt-5 max-w-5xl px-5 sm:px-8">
        <div className="rounded-[24px] border border-white/10 bg-[#111111] p-5 sm:p-8">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
            Our What
          </p>

          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            What we do.
          </h2>

          <p className="mt-5 text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
            We roast and deliver premium coffee through retail,
            subscriptions, wholesale, corporate, and community
            partnerships.
          </p>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="mx-auto mt-16 max-w-5xl px-5 text-center sm:mt-24 sm:px-8">
        <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
          Brand Promise
        </p>

        <h2 className="mt-4 text-[2rem] font-semibold uppercase leading-[1.05] tracking-[-0.03em] sm:text-5xl">
          Where every cup
          <br />
          moves you forward.
        </h2>

        <div className="mx-auto mt-8 h-px w-16 bg-[#f47b20]/60" />
      </section>

      {/* Emotional Invitations */}
      <section className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-white/10 bg-[#111111] p-6 text-center sm:p-8">
            <p className="text-lg font-medium italic text-white/85 sm:text-xl">
              Life Begins After Coffee.
            </p>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-[#111111] p-6 text-center sm:p-8">
            <p className="text-lg font-medium italic text-white/85 sm:text-xl">
              Coffee Worth Gathering For.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:mt-24 sm:px-8">
        <div className="rounded-[24px] border border-white/10 bg-[#111111] p-6 sm:p-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
            Mission
          </p>

          <blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight text-white sm:text-3xl sm:leading-[1.4]">
            “We make premium coffee that helps people start
            strong, keep going, and move forward through the
            moments that matter.”
          </blockquote>
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto mt-5 max-w-5xl px-5 sm:px-8">
        <div className="rounded-[24px] border border-white/10 bg-[#111111] p-6 sm:p-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
            Vision
          </p>

          <blockquote className="mt-5 text-xl font-medium leading-8 tracking-tight text-white sm:text-3xl sm:leading-[1.4]">
            “To make Griffin Coffee the cup people reach for
            when they&apos;re ready for what&apos;s next.”
          </blockquote>
        </div>
      </section>

      {/* Partner Takeaway */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:mt-24 sm:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#f47b20] px-6 py-8 text-black sm:px-10 sm:py-10">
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
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45"
          >
            <span className="text-xl leading-none">⌂</span>
            <span className="text-[8px] uppercase tracking-[0.14em]">
              Home
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45"
          >
            <span className="text-xl leading-none">♙</span>
            <span className="text-[8px] uppercase tracking-[0.14em]">
              My Page
            </span>
          </Link>

          <Link
            href="/"
            className="flex min-h-[64px] flex-col items-center justify-center gap-1 text-white/45"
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