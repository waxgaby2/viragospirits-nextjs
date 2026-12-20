"use client";

import { useState } from "react";

export function StayInLoop() {
  const [email, setEmail] = useState("");
  return (
    <section className="w-full border-y border-[#e3d9cf] bg-[#eee7dd] px-5 py-16 text-[#211b18] sm:px-8 lg:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.34em] text-[#956c65]">Notes from the distillery</p>
          <h2 className="font-serif text-4xl sm:text-5xl">Stay in the loop.</h2>
          <p className="mt-4 text-sm leading-7 text-[#71665e] sm:text-base">Be the first to hear about new releases, exclusive tastings, and curated events from the distillery.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-xl">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-14 min-w-0 flex-1 border border-[#d5c9bd] bg-[#faf8f4] px-5 text-sm text-[#211b18] outline-none transition placeholder:text-[#93877e] focus:border-[#8b4b50] focus:ring-2 focus:ring-[#8b4b50]/15" />
          <button type="button" className="min-h-14 shrink-0 bg-[#71343a] px-7 text-[10px] font-semibold uppercase tracking-[.18em] text-white transition hover:bg-[#87434a]">Join the circle</button>
        </div>
      </div>
    </section>
  );
}