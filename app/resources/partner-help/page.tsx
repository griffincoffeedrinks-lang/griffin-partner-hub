import Link from "next/link";

const quickHelp = [
  {
    number: "01",
    title: "My Partner Page",
    description:
      "Your personal Griffin page is where people can learn about you, discover Griffin, and follow your referral path.",
    href: "/",
    action: "Go to Partner Hub",
  },
  {
    number: "02",
    title: "Share Griffin",
    description:
      "Use your personal referral link whenever you're introducing someone to Griffin online or in person.",
    href: "/resources/sharing-griffin",
    action: "Learn How to Share",
  },
  {
    number: "03",
    title: "Resources",
    description:
      "Find brand information, social content, experience ideas, and other partner resources.",
    href: "/resources",
    action: "Open Resources",
  },
];

const faqs = [
  {
    question: "What is my Partner Page?",
    answer:
      "Your Partner Page is your personal place inside the Griffin Partner Hub. It gives people an easy way to learn about you, discover Griffin Coffee, and connect with the brand through your referral path.",
  },
  {
    question: "How do I share my Partner Page?",
    answer:
      "Open your Partner Page and use the sharing tools provided there. You can share your page directly or use your QR code when you're introducing Griffin in person.",
  },
  {
    question: "What happens when someone uses my link?",
    answer:
      "Your referral link routes the person through the Griffin Partner Hub before taking them to the Griffin experience. The Hub records the appropriate referral activity associated with your code.",
  },
  {
    question: "What does my QR code do?",
    answer:
      "Your QR code provides another simple way for someone to access your referral path. They can scan it with their phone and continue into the Griffin experience.",
  },
  {
    question: "What are the activity numbers on the Hub?",
    answer:
      "The Partner Hub tracks referral activity such as clicks, scans, and shares. These numbers help Griffin understand how people are discovering and sharing the brand.",
  },
  {
    question: "How do I learn about the different Griffin coffees?",
    answer:
      "Visit Know Griffin in the Resources section. You'll find the roast profiles, flavor characteristics, origins, and the Griffin brand story there.",
  },
  {
    question: "What should I post on social media?",
    answer:
      "Visit Social Toolkit. It includes ready-to-use captions, post ideas, Reel templates, Story sequences, engagement questions, and a simple weekly content plan.",
  },
  {
    question: "How can I host a Griffin experience?",
    answer:
      "Visit Experiences & Events for tasting ideas, event formats, checklists, conversation prompts, and a simple before/during/after framework.",
  },
];

const troubleshooting = [
  {
    problem: "My Partner Page isn't loading.",
    solution:
      "Refresh the page first. If the problem continues, close and reopen your browser. If you still can't access your page, contact Griffin support.",
  },
  {
    problem: "My QR code isn't working.",
    solution:
      "Make sure the entire QR code is visible and isn't being cropped or covered. Try scanning it from another phone. If it still doesn't work, contact Griffin support.",
  },
  {
    problem: "My referral activity isn't showing.",
    solution:
      "Activity may take a little time to appear. Make sure the person used your Partner Page, referral link, or QR code rather than going directly to the Griffin website.",
  },
  {
    problem: "I can't install the Partner Hub.",
    solution:
      "On iPhone, use Safari's Share menu and select Add to Home Screen. On supported desktop browsers, use the browser's install option when available.",
  },
];

const supportSteps = [
  "Tell us your name.",
  "Tell us what you were trying to do.",
  "Describe what happened.",
  "Include a screenshot if you can.",
];

export default function PartnerHelpPage() {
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
            className="flex min-h-[42px] items-center rounded-full border border-white/15 bg-white/[0.04] px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:border-white/25"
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

          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/50 via-[#090909]/80 to-[#090909]" />

          <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#174f8f]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Partner Help
          </p>

          <h1 className="mt-4 max-w-3xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Need a hand?
            <br />
            <span className="text-[#d8c4a4]">
              Start here.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/65 sm:text-lg sm:leading-7">
            Quick answers, troubleshooting, and guidance for
            getting the most out of your Griffin Partner Hub.
          </p>
        </div>
      </section>

      {/* Quick Help */}
      <section className="bg-[#d8c4a4] px-5 py-10 text-[#111111] sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Quick Help
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Go straight to what you need.
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {quickHelp.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="group rounded-[22px] border border-black/10 bg-[#eadfcf] p-5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174f8f] text-[10px] font-bold text-white">
                    {item.number}
                  </div>

                  <span className="text-xl text-[#174f8f]/50 transition group-hover:translate-x-1 group-hover:text-[#174f8f]">
                    →
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-[12px] leading-5 text-black/50">
                  {item.description}
                </p>

                <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#174f8f]">
                  {item.action}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f1e8da] px-4 py-12 text-[#111111] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              The things partners ask most.
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-[20px] border border-black/10 bg-white shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#174f8f] text-[9px] font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span className="flex-1 text-sm font-semibold">
                    {faq.question}
                  </span>

                  <span className="text-xl text-[#174f8f] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <div className="border-t border-black/5 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                  <p className="pl-13 text-[13px] leading-6 text-black/55">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="bg-[#090909] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f47b20]">
              Troubleshooting
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Something not working?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">
              Try these quick fixes before reaching out for help.
            </p>
          </div>

          <div className="space-y-3">
            {troubleshooting.map((item, index) => (
              <div
                key={item.problem}
                className="rounded-[22px] border border-white/10 bg-[#151515] p-5 sm:p-6"
              >
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f47b20] text-[10px] font-bold text-black">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold sm:text-base">
                      {item.problem}
                    </h3>

                    <p className="mt-2 text-[12px] leading-5 text-white/50 sm:text-sm sm:leading-6">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Help */}
      <section className="bg-[#174f8f] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f5d9ae]">
                Partner Hub App
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Keep Griffin close.
              </h2>

              <p className="mt-4 text-sm leading-6 text-white/65">
                The Partner Hub can be added to your device for
                quick access to your Partner Page, resources, and
                Griffin tools.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex min-h-[46px] items-center rounded-full bg-[#f47b20] px-5 text-[9px] font-bold uppercase tracking-[0.18em] text-black"
              >
                Return to Hub
              </Link>
            </div>

            <div className="rounded-[22px] border border-white/15 bg-white/[0.09] p-5 sm:p-6">
              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#f5d9ae]">
                iPhone
              </p>

              <div className="mt-4 space-y-3 text-sm leading-6 text-white/70">
                <p>
                  <strong className="text-white">1.</strong> Open
                  the Partner Hub in Safari.
                </p>

                <p>
                  <strong className="text-white">2.</strong> Tap the
                  Share button.
                </p>

                <p>
                  <strong className="text-white">3.</strong> Choose
                  Add to Home Screen.
                </p>

                <p>
                  <strong className="text-white">4.</strong> Tap Add.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="bg-[#e4d5bd] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[26px] border border-black/10 bg-white/80 p-6 shadow-sm sm:p-10">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Still Need Help?
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Tell us what happened.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-black/55">
              If the answer isn't here, Griffin is here to help.
              Giving us a few details helps us get you an answer
              faster.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {supportSteps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-xl bg-[#f1e8da] p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#174f8f] text-[9px] font-bold text-white">
                    0{index + 1}
                  </div>

                  <p className="text-[12px] font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-l-4 border-[#f47b20] bg-[#f1e8da] px-5 py-4">
              <p className="text-[12px] leading-5 text-black/60">
                Support contact information can be added here
                once Griffin's preferred partner support channel
                is finalized.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final */}
      <section className="bg-[#090909] px-5 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto h-px w-16 bg-[#174f8f]" />

          <p className="mt-7 text-2xl font-medium italic tracking-tight text-[#d8c4a4] sm:text-3xl">
            You're part of the Griffin community.
          </p>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/40">
            We're here to help you share the coffee, create
            experiences, and keep moving forward.
          </p>

          <Link
            href="/resources"
            className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-[#f47b20] px-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition active:scale-[0.98] hover:bg-[#ff8b32]"
          >
            Back to Resources
          </Link>
        </div>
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