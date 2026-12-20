import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate min-h-[690px] w-full overflow-hidden bg-[#100e0d] text-white sm:min-h-[760px] lg:min-h-[min(850px,calc(100svh-88px))]">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-[center_58%] md:bg-[center_52%]"
        style={{ backgroundImage: "url('/images/hero-bottles.png')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,9,8,0.96)_0%,rgba(10,9,8,0.82)_42%,rgba(10,9,8,0.22)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100e0d]/90 via-transparent to-black/20" />
      <div className="absolute -left-32 top-1/4 -z-10 h-80 w-80 rounded-full bg-[#7b2630]/20 blur-[110px]" />

      <div className="mx-auto flex min-h-[690px] max-w-[1600px] items-center px-6 py-24 sm:min-h-[760px] sm:px-10 lg:min-h-[min(850px,calc(100svh-88px))] lg:px-20">
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#d7aaa0] sm:text-xs">
            <span className="h-px w-10 bg-[#b66b65]" />
            Small batch. Distinctive by nature.
          </p>
          <h1 className="font-serif text-[clamp(3.5rem,8vw,7.4rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#fbf7f0]">
            Crafted with
            <br />
            <span className="italic text-[#d7aaa0]">character.</span>
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-8 text-white/70 sm:text-base sm:leading-9">
            Discover thoughtfully made spirits shaped by bold ideas, careful
            craftsmanship, and a belief that the best moments are meant to be
            shared.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-14 items-center justify-center border border-[#9d4a4c] bg-[#762b32] px-9 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_12px_35px_rgba(80,20,28,0.3)] transition duration-300 hover:-translate-y-1 hover:border-[#d7aaa0] hover:bg-[#8b3941]"
            >
              Explore our spirits <span className="ml-5 text-lg">↗</span>
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-14 items-center justify-center border border-white/25 bg-black/15 px-9 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-sm transition duration-300 hover:border-white/70 hover:bg-white/10"
            >
              Discover our story
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-white/10 px-6 py-5 text-[9px] uppercase tracking-[0.28em] text-white/45 sm:px-10 lg:px-20">
        <span>Character distilled</span>
        <span className="hidden sm:block">Crafted to be remembered</span>
        <span>Virginia · USA</span>
      </div>
    </section>
  );
}

export function ProductsHero() {
  return (
    <section className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden bg-[#100e0d] px-6 py-28 text-center text-white sm:min-h-[620px]">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/products/hero.png')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <div className="max-w-3xl">
        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#d7aaa0] sm:text-xs">The collection</p>
        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-7xl">
          Spirits with <span className="italic text-[#d7aaa0]">character.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70 sm:text-base">
          Small-batch expressions, made with intention and crafted for the moments worth remembering.
        </p>
        <Link href="#spirits" className="mt-9 inline-flex min-h-14 items-center border border-[#a65b5e] bg-[#762b32] px-9 text-[11px] font-semibold uppercase tracking-[0.22em] transition hover:bg-[#8b3941]">
          Explore the collection <span className="ml-5">↓</span>
        </Link>
      </div>
    </section>
  );
}