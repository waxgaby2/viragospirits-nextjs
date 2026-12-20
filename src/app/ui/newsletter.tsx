"use client";

import { useState } from "react";

export function StayInLoop() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative isolate overflow-hidden bg-[#eee8df] px-6 py-20 text-[#211b18] sm:py-24">
      <div className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-[#8b3941]/10 blur-[90px]" />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#8a4145]">The Virago circle</p>
          <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">A little more character in your inbox.</h2>
          <p className="mt-5 max-w-xl text-sm leading-8 text-[#655b53] sm:text-base">
            Be first to hear about new releases, tasting experiences, and stories from the distillery.
          </p>
        </div>

        <form
          className="flex w-full flex-col gap-3 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="min-h-14 min-w-0 flex-1 border border-[#d2c7bc] bg-white/75 px-5 text-sm text-[#211b18] outline-none transition placeholder:text-[#95877c] focus:border-[#8a4145] focus:ring-2 focus:ring-[#8a4145]/15"
          />
          <button
            type="submit"
            className="min-h-14 border border-[#762b32] bg-[#762b32] px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#8b3941] active:scale-[0.98]"
          >
            Join the circle <span className="ml-3">↗</span>
          </button>
        </form>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-[10px] uppercase tracking-[0.16em] text-[#93877e]">Occasional notes from Virago. No noise.</p>
    </section>
  );
}