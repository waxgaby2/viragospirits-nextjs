import Image from "next/image";
import Link from "next/link";
import { bodoni, workSans } from "./fonts";

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#171310] px-5 py-14 text-white sm:px-8 lg:px-12 lg:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#71343a]/20 blur-3xl" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1fr_1fr]">
        <div className={`flex flex-col gap-10 ${workSans.className}`}>
          <Link href="/" className="flex items-center gap-4">
            <Image src="/images/logo2.webp" alt="Virago Spirits logo" width={76} height={76} className="object-contain" />
            <span><span className={`block text-2xl tracking-wide ${bodoni.className}`}>VIRAGO SPIRITS</span><span className="mt-1 block text-[10px] uppercase tracking-[.3em] text-white/45">Character distilled</span></span>
          </Link>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="flex flex-col gap-4"><p className="mb-1 text-[10px] uppercase tracking-[.25em] text-white/40">Explore</p><Link href="/products" className="text-white/70 transition hover:text-[#d5a69a]">Our Spirits</Link><Link href="/about" className="text-white/70 transition hover:text-[#d5a69a]">Our Story</Link><Link href="/process" className="text-white/70 transition hover:text-[#d5a69a]">Production Process</Link><Link href="/contact" className="text-white/70 transition hover:text-[#d5a69a]">Contact</Link></div>
            <div className="flex flex-col gap-4"><p className="mb-1 text-[10px] uppercase tracking-[.25em] text-white/40">Visit</p><Link href="/tasting-room" className="text-white/70 transition hover:text-[#d5a69a]">Tasting Room</Link><Link href="/where-to-buy" className="text-white/70 transition hover:text-[#d5a69a]">Where to buy</Link><Link href="/cart" className="text-white/70 transition hover:text-[#d5a69a]">Your cart</Link></div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-10">
          <div><p className="mb-4 text-[10px] uppercase tracking-[.35em] text-white/40">A note on responsibility</p><h2 className={`max-w-xl text-4xl leading-tight text-white sm:text-5xl ${bodoni.className}`}>Please enjoy responsibly.</h2><div className="my-7 h-px w-16 bg-[#a66a68]" /><p className={`max-w-xl text-sm leading-8 text-white/60 ${workSans.className}`}>Virago Spirits supports responsible practices for beverage alcohol advertising and marketing, including the guidance of the Distilled Spirits Council and the American Craft Spirits Association.</p></div>
          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Virago Spirits. All rights reserved.</p><p>Made with character in Virginia.</p></div>
        </div>
      </div>
    </footer>
  );
}