"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

const TOPICS = [
  "Launch Updates & Early Access",
  "Custom / Personalised Gift Inquiry",
  "Artisan & Women Craft Collaboration",
  "Wholesale & Boutique Partnerships",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-[#D4E6F1] bg-[#ECF5FA] p-8 text-center sm:p-10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#2F5C78]" />
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#2F5C78]">
          Thank you, {name}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#465764]">
          We&apos;ve noted your inquiry under{" "}
          <span className="font-semibold text-[#2F5C78]">{topic}</span>. As LILSKY prepares to launch, we&apos;ll reach out to{" "}
          <span className="font-medium text-[#2F5C78]">{email}</span> with warmth and care.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-6 rounded-full border border-[#2F5C78]/30 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2F5C78] hover:bg-[#2F5C78] hover:text-white"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-[#D4E6F1] bg-white p-7 shadow-xs sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="lilsky-name"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5C78]"
          >
            Your Name *
          </label>
          <input
            id="lilsky-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className="mt-2 w-full rounded-xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1F2D37] placeholder:text-[#8A99A4] focus:border-[#2F5C78] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lilsky-email"
            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5C78]"
          >
            Email Address *
          </label>
          <input
            id="lilsky-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1F2D37] placeholder:text-[#8A99A4] focus:border-[#2F5C78] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="lilsky-topic"
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5C78]"
        >
          How Can We Connect?
        </label>
        <select
          id="lilsky-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1F2D37] focus:border-[#2F5C78] focus:bg-white focus:outline-none"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="lilsky-message"
          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5C78]"
        >
          Your Note or Little One&apos;s Age / Interest
        </label>
        <textarea
          id="lilsky-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what collections caught your eye, custom gifting ideas, or how you'd like to collaborate..."
          className="mt-2 w-full rounded-xl border border-[#D4E6F1] bg-[#FAF7F2]/60 px-4 py-3 text-sm text-[#1F2D37] placeholder:text-[#8A99A4] focus:border-[#2F5C78] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2F5C78] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#24485E] sm:w-auto"
      >
        Send Note to LILSKY
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
