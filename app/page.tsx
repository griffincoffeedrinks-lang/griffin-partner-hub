import InstallHubButton from "./components/InstallHubButton";
import AddToHomeScreenButton from "./components/AddToHomeScreenButton";
import { partners } from "@/data/partners";
import { getAllPartnerStats } from "@/lib/tracking";

export const dynamic = "force-dynamic";

export default async function CoffeePage() {
  const stats = await getAllPartnerStats();
  return (
    <main className="min-h-screen bg-[#f5f3ef] text-[#111111]">

      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="relative min-h-[52vh] overflow-hidden bg-[#111111] text-white">

        <img
          src="/hero-gathering.png"
          alt="Griffin Coffee"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 mx-auto flex min-h-[52vh] max-w-7xl flex-col px-6 py-4">

          <header className="relative w-full">
  <a href="/" aria-label="Griffin Coffee home" className="block">
    <img
      src="/gc-bird-name.png"
      alt="Griffin Coffee"
      className="h-24 w-auto sm:h-28"
    />
  </a>

  <div className="mt-4 flex flex-wrap items-center justify-end gap-2 sm:absolute sm:right-0 sm:top-0 sm:mt-0">
    <InstallHubButton />
    <AddToHomeScreenButton />
  </div>
</header>

          {/* Hero Copy */}

          <div className="mt-auto max-w-4xl pb-10 pt-12">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f28c28] sm:text-base sm:tracking-[0.3em]">
              The Griffin Partner Tribe
            </p>

            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Share Griffin.
              <br />
              Create moments worth gathering for.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
              Griffin Partners help introduce more people to Griffin Coffee —
              one conversation, one recommendation, and one shared experience
              at a time.
            </p>

          </div>
        </div>
      </section>

      {/* =========================================================
          PARTNER TRACKING
      ========================================================= */}

      <section className="bg-[#f5f3ef] px-6 py-10 sm:py-12">

        <div className="mx-auto max-w-5xl">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f28c28]">
                Partner Activity
              </p>

              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Griffin in motion.
              </h2>
            </div>

            <p className="max-w-md text-xl leading-5 text-black/45 sm:text-right">
              Every click, scan, and share helps more people discover the
              Griffin Coffee experience.
            </p>

          </div>

          {/* Tracking Grid */}

          <div className="mt-7 grid overflow-hidden rounded-[22px] border border-black/10 bg-white sm:grid-cols-3">

            {/* Clicks */}

            <div className="p-6 sm:border-r sm:border-black/10">

              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                Clicks
              </p>

              <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-[#111111]">
                {stats.clicks}
              </p>

              <p className="mt-1 text-[10px] text-black/35">
                Partner link visits
              </p>

            </div>

            {/* Scans */}

            <div className="border-t border-black/10 p-6 sm:border-r sm:border-t-0">

              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                Scans
              </p>

              <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-[#111111]">
                {stats.scans}
              </p>

              <p className="mt-1 text-[10px] text-black/35">
                QR code scans
              </p>

            </div>

            {/* Shares */}

            <div className="border-t border-black/10 p-6 sm:border-t-0">

              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/40">
                Shares
              </p>

              <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-[#111111]">
                {stats.shares}
              </p>

              <p className="mt-1 text-[10px] text-black/35">
                Griffin shares
              </p>

            </div>

          </div>

        </div>

      </section>

   {/* =========================================================
    PARTNER INTRO
========================================================= */}

{/* Partner Profiles */}

<div className="mx-auto mt-10 w-full max-w-[300px] sm:max-w-5xl">
  <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">

    {partners.map((partner) => (
      <article
        key={partner.slug}
        className="group overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >

        {/* Profile Image */}

        <div className="relative h-[190px] overflow-hidden bg-[#111111] sm:h-[160px]">

          <img
            src={partner.image}
            alt={`${partner.name} Griffin Partner`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />

          <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
            PARTNER
          </div>

        </div>

        {/* Partner Information */}

        <div className="p-4">

          <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#f28c28]">
            GRIFFIN PARTNER
          </p>

          <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.03em]">
            {partner.name}
          </h3>

          <p className="mt-1.5 text-[11px] font-medium text-black/55">
            Griffin Growth Partner
          </p>

          <a
            href={`/partners/${partner.slug}`}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#111111] px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#f28c28] hover:text-[#111111]"
          >
            View Profile
            <span className="ml-1.5">→</span>
          </a>

        </div>

      </article>
    ))}

  </div>
</div>

      {/* =========================================================
          BRAND MOMENT
      ========================================================= */}

      <section className="bg-[#111111] px-6 py-24 text-white sm:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-4xl">

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f28c28]">
              Coffee Worth Gathering For
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
              Some moments call for coffee.
              <br />
              Some moments become better because of it.
            </h2>

          </div>

          <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">

            <div>
              <p className="text-lg font-semibold">
                Start strong.
              </p>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Make the first cup count.
              </p>
            </div>

            <div>
              <p className="text-lg font-semibold">
                Keep going.
              </p>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Find your rhythm and stay in motion.
              </p>
            </div>

            <div>
              <p className="text-lg font-semibold">
                Gather together.
              </p>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Because the best moments are often shared.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================
          FINAL CTA
      ========================================================= */}

      <section className="bg-[#f5f3ef] px-6 py-20 sm:py-28">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f28c28]">
            Griffin Coffee
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Make room for the moment.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-black/55">
            Explore the collection and bring Griffin Coffee into your next
            morning, conversation, celebration, or quiet moment.
          </p>

          <a
            href="#collection"
            className="mt-8 inline-flex rounded-full bg-[#111111] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#f28c28] hover:text-[#111111]"
          >
            Shop Griffin Coffee
          </a>

        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}

      <footer className="border-t border-black/10 bg-[#f5f3ef] px-6 py-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-black/45 sm:flex-row">

          <span>
            © 2026 Griffin Coffee. All rights reserved.
          </span>

          <span>
            Coffee worth gathering for.
          </span>

        </div>

      </footer>

    </main>
  );
}