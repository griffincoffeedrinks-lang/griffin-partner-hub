import Link from "next/link";
import CopyCaptionButton from "./CopyCaptionButton";

const readyPosts = [
  {
    label: "Morning Post",
    title: "Start Strong",
    caption:
      "A great day starts with a great cup. ☕ Starting mine with Griffin Coffee. What’s in your cup this morning?",
    cta: "Ask your audience a question.",
  },
  {
    label: "Discovery Post",
    title: "Try Something Different",
    caption:
      "Your coffee routine doesn't have to stay the same. Discover a cup worth gathering for with Griffin Coffee. ☕",
    cta: "Invite someone to discover Griffin.",
  },
  {
    label: "Community Post",
    title: "Coffee Worth Gathering For",
    caption:
      "Some conversations just happen over coffee. Some moments are better because there's coffee involved. Coffee Worth Gathering For. ☕",
    cta: "Tag someone you'd share a cup with.",
  },
  {
    label: "Personal Post",
    title: "My Griffin",
    caption:
      "This is my kind of coffee moment. I'm enjoying Griffin Coffee today because ________. What's your coffee moment?",
    cta: "Make the post personal.",
  },
];

const reelTemplates = [
  {
    number: "01",
    title: "The Morning Routine",
    time: "10–15 seconds",
    steps: [
      "Film yourself getting your Griffin coffee ready.",
      "Show the bag, pods, or beans.",
      "Film the brew or pour.",
      "Take the first sip.",
      "End with the Griffin package or cup.",
    ],
    screenText: "How I start strong.",
    caption:
      "Some mornings need a little Griffin. ☕ Start strong. Keep going. Move forward.",
  },
  {
    number: "02",
    title: "Which One Are You?",
    time: "10–15 seconds",
    steps: [
      "Show Evanston Reserve.",
      "Show Bronzeville Roast.",
      "Show Humboldt Blend.",
      "Show Riverdale Decaf.",
      "Point viewers to the one that fits them.",
    ],
    screenText: "Which Griffin are you?",
    caption:
      "Bright and lively? Smooth and comforting? Bold and rich? Or full-bodied without the caffeine? Which Griffin fits your cup?",
  },
  {
    number: "03",
    title: "Coffee Moment",
    time: "10–20 seconds",
    steps: [
      "Film a real moment with your coffee.",
      "Show the environment around you.",
      "Capture the cup in the moment.",
      "Take a sip or continue the conversation.",
      "Finish with Griffin visible.",
    ],
    screenText: "Coffee worth gathering for.",
    caption:
      "It's not always about the coffee. Sometimes it's about the moment happening around it. ☕",
  },
];

const storyTemplates = [
  {
    number: "01",
    title: "The Simple Introduction",
    frames: [
      "GOOD MORNING ☕",
      "What's in your cup today?",
      "Mine is Griffin Coffee.",
      "Want to try it?",
    ],
  },
  {
    number: "02",
    title: "The Coffee Question",
    frames: [
      "COFFEE QUESTION ☕",
      "Bright & fruity?",
      "Smooth & comforting?",
      "Bold & rich?",
    ],
  },
  {
    number: "03",
    title: "The Griffin Moment",
    frames: [
      "TODAY'S COFFEE MOMENT",
      "Coffee + ________",
      "That's what keeps me going.",
      "Coffee Worth Gathering For.",
    ],
  },
];

const engagementPosts = [
  {
    question: "How do you take your coffee?",
    followUp:
      "After they respond: “You might have to try Griffin sometime.”",
  },
  {
    question: "What's the first thing you need in the morning?",
    followUp:
      "Follow with: “Mine starts with Griffin Coffee. ☕”",
  },
  {
    question: "Are you a light, medium, dark, or decaf coffee person?",
    followUp:
      "Use the answer to introduce the Griffin roast that fits.",
  },
  {
    question: "Who would you share a cup of coffee with today?",
    followUp:
      "Tag someone and invite them into the conversation.",
  },
];

const weeklyPlan = [
  {
    day: "MON",
    title: "Start Strong",
    type: "Morning Post",
  },
  {
    day: "TUE",
    title: "Ask the Question",
    type: "Engagement",
  },
  {
    day: "WED",
    title: "Meet a Roast",
    type: "Product",
  },
  {
    day: "THU",
    title: "Share the Moment",
    type: "Lifestyle",
  },
  {
    day: "FRI",
    title: "Coffee Worth Gathering For",
    type: "Community",
  },
  {
    day: "SAT",
    title: "Your Griffin",
    type: "Personal",
  },
  {
    day: "SUN",
    title: "Keep Going",
    type: "Reflection",
  },
];

export default function SocialToolkitPage() {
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
            src="/web-hero.png"
            alt=""
            className="h-full w-full object-cover opacity-25"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/55 via-[#090909]/80 to-[#090909]" />

          <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#174f8f]/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-24">
          <p className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#f47b20]">
            Social Toolkit
          </p>

          <h1 className="mt-4 max-w-3xl text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Don't just share Griffin.
            <br />
            <span className="text-[#d8c4a4]">
              Know what to post.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-6 text-white/65 sm:text-lg sm:leading-7">
            Ready-to-use posts, captions, story sequences, and
            video templates so you can share Griffin without
            having to figure it out yourself.
          </p>
        </div>
      </section>

      {/* Start Here */}
      <section className="bg-[#d8c4a4] px-5 py-10 text-[#111111] sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[24px] border border-black/10 bg-[#eadfcf] p-6 shadow-xl sm:p-10">
            <p className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#174f8f]">
              Start Here
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Pick a method. Make it yours. Post it.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-black/60 sm:text-base sm:leading-7">
              You don't need a perfect photo, a large following,
              or a complicated strategy. Start with one of the
              templates below and make it personal.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-4">
              {[
                ["01", "Post"],
                ["02", "Story"],
                ["03", "Reel"],
                ["04", "Question"],
              ].map(([number, label]) => (
                <div
                  key={number}
                  className="rounded-2xl bg-white/65 p-4"
                >
                  <div className="text-[9px] font-bold text-[#174f8f]">
                    {number}
                  </div>

                  <div className="mt-2 text-sm font-semibold">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Post */}
      <section className="bg-[#f1e8da] px-4 py-12 text-[#111111] sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Ready To Post
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Copy. Personalize. Post.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              Use these captions exactly as written or change a
              few words to make them sound like you.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {readyPosts.map((post) => (
              <div
                key={post.title}
                className="rounded-[22px] border border-black/10 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#174f8f]">
                    {post.label}
                  </p>

                  <span className="rounded-full bg-[#f47b20]/15 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-[#a64d0c]">
                    Ready
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  {post.title}
                </h3>

                <div className="mt-4 rounded-xl bg-[#f1e8da] p-4">
                  <p className="text-sm leading-6 text-black/75">
                    {post.caption}
                  </p>
                </div>

                <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-black/40">
                  {post.cta}
                </p>

               <CopyCaptionButton caption={post.caption} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reels */}
      <section className="bg-[#090909] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f47b20]">
              Reels & Short Video
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Film it with your phone.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">
              No production team required. Follow the shot list,
              add the text, and post.
            </p>
          </div>

          <div className="space-y-4">
            {reelTemplates.map((reel) => (
              <div
                key={reel.title}
                className="overflow-hidden rounded-[24px] border border-white/10 bg-[#151515]"
              >
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f47b20] text-[10px] font-bold text-black">
                      {reel.number}
                    </div>

                    <div>
                      <h3 className="text-base font-semibold">
                        {reel.title}
                      </h3>

                      <p className="mt-0.5 text-[9px] uppercase tracking-[0.16em] text-white/35">
                        {reel.time}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#d8c4a4]">
                      Shot List
                    </p>

                    <div className="mt-4 space-y-3">
                      {reel.steps.map((step, index) => (
                        <div
                          key={step}
                          className="flex gap-3"
                        >
                          <span className="text-[10px] font-bold text-[#174f8f]">
                            0{index + 1}
                          </span>

                          <p className="text-[12px] leading-5 text-white/60">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#d8c4a4]">
                      On-Screen Text
                    </p>

                    <div className="mt-3 rounded-xl border border-[#174f8f]/30 bg-[#174f8f]/10 p-4">
                      <p className="text-sm font-semibold text-white">
                        {reel.screenText}
                      </p>
                    </div>

                    <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.25em] text-[#d8c4a4]">
                      Caption
                    </p>

                    <div className="mt-3 rounded-xl bg-white/[0.05] p-4">
                      <p className="text-[12px] leading-5 text-white/60">
                        {reel.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-[#e4d5bd] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Instagram & Facebook Stories
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Four frames. One easy story.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              Use a photo, video, or plain background for each
              frame. Keep it simple.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {storyTemplates.map((story) => (
              <div
                key={story.title}
                className="rounded-[22px] border border-black/10 bg-white/80 p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174f8f] text-[10px] font-bold text-white">
                    {story.number}
                  </div>

                  <h3 className="text-sm font-semibold">
                    {story.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-2">
                  {story.frames.map((frame, index) => (
                    <div
                      key={frame}
                      className="rounded-xl border border-black/5 bg-[#f1e8da] p-3"
                    >
                      <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#174f8f]">
                        Frame {index + 1}
                      </p>

                      <p className="mt-1 text-[12px] font-medium leading-5">
                        {frame}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="bg-[#174f8f] px-4 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f5d9ae]">
              Engagement Posts
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Start a conversation.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
              Questions create conversations. Conversations create
              opportunities to introduce Griffin naturally.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {engagementPosts.map((post, index) => (
              <div
                key={post.question}
                className="rounded-[20px] border border-white/15 bg-white/[0.09] p-5 sm:p-6"
              >
                <div className="text-[9px] font-bold text-[#f5d9ae]">
                  QUESTION 0{index + 1}
                </div>

                <p className="mt-4 text-base font-semibold leading-6">
                  “{post.question}”
                </p>

                <div className="mt-4 border-l-2 border-[#f47b20] pl-3">
                  <p className="text-[11px] leading-5 text-white/55">
                    {post.followUp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Plan */}
      <section className="bg-[#f1e8da] px-4 py-14 text-[#111111] sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 px-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#174f8f]">
              Simple Weekly Plan
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Never wonder what to post.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-black/55">
              One simple Griffin post each day. Use the templates
              above and make them your own.
            </p>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-black/10 bg-white shadow-sm">
            {weeklyPlan.map((item, index) => (
              <div
                key={item.day}
                className={`flex items-center gap-4 px-4 py-4 sm:px-6 ${
                  index !== weeklyPlan.length - 1
                    ? "border-b border-black/5"
                    : ""
                }`}
              >
                <div className="w-10 text-[9px] font-bold tracking-[0.15em] text-[#174f8f]">
                  {item.day}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {item.title}
                  </p>

                  <p className="mt-0.5 text-[10px] text-black/40">
                    {item.type}
                  </p>
                </div>

                <span className="text-lg text-[#174f8f]/50">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Reminder */}
      <section className="bg-[#090909] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[28px] border border-white/10 bg-[#111111] px-6 py-9 sm:px-10 sm:py-12">
            <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
              The Griffin Way
            </p>

            <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              Use the template.
              <br />
              Make it yours.
              <br />
              Share the moment.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-white/50">
              Your voice matters. These tools give you a starting
              point—not a script. The best Griffin content is
              authentic to the person sharing it.
            </p>

            <div className="mt-7 border-l-2 border-[#f47b20] pl-4">
              <p className="text-sm font-medium text-[#d8c4a4]">
                Coffee Worth Gathering For.
              </p>
            </div>
          </div>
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