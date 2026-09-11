import Link from "next/link";

const experienceTypes = [
  {
    number: "01",
    title: "Coffee Tasting",
    description:
      "Give people an opportunity to taste Griffin and discover which roast fits them.",
    bestFor: "Small gatherings • Friends • Family • Community",
  },
  {
    number: "02",
    title: "Coffee & Conversation",
    description:
      "Build a gathering around conversation, connection, and a great cup of coffee.",
    bestFor: "Church • Work • Community • Social gatherings",
  },
  {
    number: "03",
    title: "Griffin Pop-Up",
    description:
      "Create a simple Griffin presence at an event, gathering, or community activity.",
    bestFor: "Markets • Events • Celebrations • Community days",
  },
];

const tastingSteps = [
  {
    title: "Welcome",
    description:
      "Introduce yourself and let people know they're invited to experience Griffin.",
  },
  {
    title: "Ask",
    description:
      "Find out what kind of coffee they normally enjoy before choosing a roast.",
  },
  {
    title: "Taste",
    description:
      "Let them experience the coffee without overwhelming them with information.",
  },
  {
    title: "Talk",
    description:
      "Ask what they noticed. Was it bright? Smooth? Bold? What did they enjoy?",
  },
  {
    title: "Invite",
    description:
      "Give them a simple next step if they want to discover more Griffin.",
  },
];

const eventChecklist = [
  "Griffin coffee",
  "Cups",
  "Napkins",
  "Water",
  "Serving supplies",
  "Griffin product or packaging",
  "QR code / Partner page",
  "Phone for sharing",
];

const conversationPrompts = [
  "What kind of coffee do you normally drink?",
  "Which one would you reach for first?",
  "What do you notice about this cup?",
  "Would you drink this every day?",
  "Which Griffin roast sounds most like you?",
  "Who would you share this coffee with?",
];

const eventFlow = [
  {
    time: "Before",
    title: "Create the invitation",
    description:
      "Let people know Griffin will be part of the experience. Keep the invitation simple and personal.",
  },
  {
    time: "During",
    title: "Create the moment",
    description:
      "Focus on people first. Welcome them, ask questions, and let the coffee become part of the conversation.",
  },
  {
    time: "After",
    title: "Keep the connection",
    description:
      "Thank people for experiencing Griffin and give interested guests an easy way to discover more.",
  },
];

export default function ExperiencesEventsPage() {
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
            src="/hero-gathering.png"
            alt=""
            className="h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/50 via-[#090909]/75 to-[#090909]" />

          <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#174f8f]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Experiences & Events
          </p>

          <h1 className="mt-4 max-w-3xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Create a moment.
            <br />
            <span className="text-[#d8c4a4]">
              Let Griffin be part of it.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/65 sm:text-lg sm:leading-7">
            Simple playbooks, checklists, and conversation ideas
            to help you bring Griffin into gatherings and
            community experiences.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#d8c4a4] px-5 py-10 text-[#111111] sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[24px] border border-black/10 bg-[#eadfcf] p-6 shadow-xl sm:p-10">
            <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#174f8f]">
              The Griffin Experience
            </p>

            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
              The coffee brings people together.
              <br />
              The experience makes it memorable.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-6 text-black/60 sm:text-base sm:leading-7">
              A Griffin experience doesn't need to be complicated.
              It can be a tasting, a conversation, a gathering, or
              simply a moment where people discover a coffee they
              want to share.
            </p>

            <div className="mt-7 border-l-4 border-[#f47b20] bg-white/30 px-5 py-4">
              <p className="text-sm font-semibold">
                Create the moment. Share the coffee. Build the connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Types */}
      <section className="bg-[#f1e8da] px-4 py-12 text-[#111111] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Choose Your Experience
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Start with what fits.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              You don't need to create a formal event. Choose a
              simple way to bring Griffin into a moment.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {experienceTypes.map((experience) => (
              <div
                key={experience.number}
                className="rounded-[22px] border border-black/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#174f8f] text-[10px] font-bold text-white">
                  {experience.number}
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {experience.title}
                </h3>

                <p className="mt-3 text-[12px] leading-5 text-black/55">
                  {experience.description}
                </p>

                <div className="mt-5 border-t border-black/5 pt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#174f8f]">
                    Best For
                  </p>

                  <p className="mt-1 text-[10px] leading-5 text-black/45">
                    {experience.bestFor}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tasting Playbook */}
      <section className="bg-[#090909] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f47b20]">
              Tasting Playbook
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Five steps. No script required.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">
              Use this flow whenever you're introducing someone
              to Griffin for the first time.
            </p>
          </div>

          <div className="space-y-3">
            {tastingSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[20px] border border-white/10 bg-[#151515] p-5 sm:p-6"
              >
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f47b20] text-[10px] font-bold text-black">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-base font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[12px] leading-5 text-white/50 sm:text-sm sm:leading-6">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Checklist */}
      <section className="bg-[#e4d5bd] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Event Checklist
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Don't forget the basics.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              Use this quick checklist before you leave for your
              gathering.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {eventChecklist.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-[18px] border border-black/10 bg-white/75 p-4 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#174f8f] text-white">
                  <span className="text-sm">✓</span>
                </div>

                <p className="text-sm font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Flow */}
      <section className="bg-[#174f8f] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f5d9ae]">
              Event Flow
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Before. During. After.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              A simple framework keeps the experience intentional
              without making it complicated.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {eventFlow.map((item, index) => (
              <div
                key={item.time}
                className="rounded-[22px] border border-white/15 bg-white/[0.09] p-5 sm:p-6"
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#f5d9ae]">
                  0{index + 1} • {item.time}
                </p>

                <h3 className="mt-4 text-base font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-[12px] leading-5 text-white/60">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation Prompts */}
      <section className="bg-[#f1e8da] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Conversation Prompts
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Keep the coffee talking.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              When people start tasting, use questions like these
              to keep the experience conversational.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {conversationPrompts.map((prompt, index) => (
              <div
                key={prompt}
                className="rounded-[20px] border border-black/10 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f47b20] text-[10px] font-bold text-black">
                  0{index + 1}
                </div>

                <p className="text-sm font-semibold leading-6">
                  “{prompt}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Host Guide */}
      <section className="bg-[#090909] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#111111]">
            <div className="border-b border-white/10 bg-[#151515] px-6 py-6 sm:px-10">
              <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
                Host Guide
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                What do I say?
              </h2>
            </div>

            <div className="px-6 py-7 sm:px-10 sm:py-9">
              <div className="rounded-2xl bg-[#d8c4a4] p-5 text-[#111111] sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#174f8f]">
                  Simple Introduction
                </p>

                <p className="mt-4 text-base font-medium leading-7 sm:text-lg sm:leading-8">
                  “I want you to try Griffin Coffee. Don't worry
                  about knowing anything about coffee. Just tell me
                  what you normally like, and we'll find something
                  that fits you.”
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
                  Then Ask
                </p>

                <p className="mt-3 text-sm leading-6 text-white/55">
                  “What kind of coffee do you usually drink?”
                </p>

                <p className="mt-2 text-sm leading-6 text-white/55">
                  “Do you like it bright, smooth, or bold?”
                </p>

                <p className="mt-2 text-sm leading-6 text-white/55">
                  “Want to see which Griffin fits you?”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#090909] px-5 pb-12 text-center sm:pb-16">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto h-px w-16 bg-[#174f8f]" />

          <p className="mt-7 text-2xl font-medium italic tracking-tight text-[#d8c4a4] sm:text-3xl">
            Coffee Worth Gathering For.
          </p>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/40">
            The best Griffin experiences don't feel like
            marketing. They feel like people enjoying coffee
            together.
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
