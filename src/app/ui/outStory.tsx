"use client";

import Image from "next/image";
import Link from "next/link";
import { workSans } from "./fonts";

export function Story() {
  return (
    <section className="relative isolate overflow-hidden bg-[#171412] px-6 py-24 text-[#f7f2eb] sm:py-28 lg:px-12">
      <div className="absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-[#762b32]/20 blur-[110px]" />
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">
        <div>
          <p className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#c18c83]">
            <span className="h-px w-9 bg-[#a85a5c]" /> Our story
          </p>
          <h2 className="mt-7 font-serif text-5xl leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            Strength of spirit.
            <br />
            <span className="italic text-[#c18c83]">Made tangible.</span>
          </h2>
          <div className="my-8 h-px w-16 bg-white/20" />
          <p className={`max-w-xl text-sm leading-8 text-white/65 sm:text-base sm:leading-9 ${workSans.className}`}>
            Virago is inspired by a spirit of strength, courage, determination,
            and vision. We bring those qualities into everything we do and
            everything we make — celebrating individuality, resilience, and
            the confidence to pursue what matters.
          </p>
          <Link href="/about" className="mt-9 inline-flex min-h-13 items-center border border-[#9d4a4c] px-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition duration-300 hover:bg-[#762b32]">
            Get to know Virago <span className="ml-5 text-base">↗</span>
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-2xl">
          <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 border border-[#b77b70]/50" />
          <div className="relative overflow-hidden bg-[#29221e] p-3 sm:p-4">
            <Image
              src="/images/founders.webp"
              alt="The people and story behind Virago Spirits"
              width={900}
              height={650}
              className="relative z-10 aspect-[5/4] w-full object-cover transition duration-700 hover:scale-[1.02]"
            />
          </div>
          <p className="mt-5 text-right text-[9px] uppercase tracking-[0.3em] text-white/40">The people behind the spirit</p>
        </div>
      </div>
    </section>
  );
}