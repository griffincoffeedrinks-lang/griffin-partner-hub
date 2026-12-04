"use client";

import { FormEvent, useState } from "react";

export default function PartnerSupportForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Question");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Griffin Partner Hub — ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply email: ${email || "Not provided"}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:support@griffincoffeedrinks.com?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-black/15 bg-[#faf9f6] px-4 py-3 text-base text-[#171717] outline-none transition placeholder:text-black/35 focus:border-[#c96b1d] focus:ring-2 focus:ring-[#c96b1d]/15";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name *
          <input required value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} placeholder="Name" autoComplete="name" />
        </label>
        <label className="block text-sm font-semibold">
          Email address
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} placeholder="Where we can reach you" autoComplete="email" />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        What would you like to contact us about? *
        <select required value={topic} onChange={(event) => setTopic(event.target.value)} className={fieldClass}>
          <option>Question</option>
          <option>Concern</option>
          <option>Suggestion</option>
          <option>Technical issue</option>
          <option>Partner experience</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Tell us more *
        <textarea required minLength={10} rows={6} value={message} onChange={(event) => setMessage(event.target.value)} className={fieldClass} placeholder="Share your question, concern, suggestion, or what happened." />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f28c28] px-7 text-sm font-bold text-[#171717] transition hover:bg-[#ff9a3d] active:scale-[0.98]">
          Email Griffin Support
        </button>
        <p className="text-xs leading-5 text-black/50">
          This opens your email app with your message addressed to support@griffincoffeedrinks.com. Review and send it there.
        </p>
      </div>
    </form>
  );
}
