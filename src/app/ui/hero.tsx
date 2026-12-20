import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] w-full min-w-0 items-center overflow-hidden bg-[#120f0e] text-white sm:min-h-[740px] lg:min-h-[calc(100svh-84px)]">
      <div className="absolute inset-0 -z-20 bg-[url('/images/hero-bottles.png')] bg-cover bg-[center_55%] sm:bg-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/75 to-black/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
      <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20">
        <div className="max-w-3xl">
          <p className="mb-7 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[.34em] text-[#d5a69a] sm:text-xs">
            <span className="h-px w-10 bg-[#b36b65]" /> Small batch. Distinctive by nature.
          </p>
          <h1 className="font-serif text-[clamp(3.25rem,8vw,7rem)] font-normal leading-[.98] tracking-[-.045em] text-[#fbf7f0]">
            Crafted with<br /><span className="italic text-[#d5a69a]">character.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-8 text-white/75 sm:text-base sm:leading-9">
            Discover thoughtfully made spirits shaped by bold ideas, careful craftsmanship, and a belief that the best moments are meant to be shared.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/products" className="inline-flex min-h-14 items-center justify-center border border-[#9b5558] bg-[#762e36] px-8 text-[10px] font-semibold uppercase tracking-[.2em] text-white transition hover:bg-[#8a3b43]">
              Explore our spirits <span className="ml-5 text-base">↗</span>
            </Link>
            <Link href="/about" className="inline-flex min-h-14 items-center justify-center border border-white/35 bg-black/20 px-8 text-[10px] font-semibold uppercase tracking-[.2em] text-white transition hover:border-white hover:bg-white/10">
              Discover our story
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 flex w-full items-center justify-between border-t border-white/15 px-6 py-4 text-[9px] uppercase tracking-[.25em] text-white/55 sm:px-10 lg:px-20">
        <span>Character distilled</span><span className="hidden sm:block">Crafted to be remembered</span><span>Virginia · USA</span>
      </div>
    </section>
  );
}

export function ProductsHero() {
  return (
    <section className="relative isolate flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-[#120f0e] px-6 py-24 text-center text-white sm:min-h-[620px]">
      <div className="absolute inset-0 -z-20 bg-[url('/images/products/hero.png')] bg-cover bg-center" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="max-w-3xl">
        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[.4em] text-[#d5a69a]">The collection</p>
        <h1 className="font-serif text-5xl leading-tight sm:text-7xl">Spirits with <span className="italic text-[#d5a69a]">character.</span></h1>
        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/75 sm:text-base">Small-batch expressions, made with intention and crafted for the moments worth remembering.</p>
        <Link href="#spirits" className="mt-9 inline-flex min-h-14 items-center border border-[#9b5558] bg-[#762e36] px-8 text-[10px] font-semibold uppercase tracking-[.2em] transition hover:bg-[#8a3b43]">Explore the collection <span className="ml-4">↓</span></Link>
      </div>
    </section>
  );
}