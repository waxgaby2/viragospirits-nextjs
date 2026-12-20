"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { oswald } from "./fonts";
import { NavBar } from "./navbar";
import { CartCounter } from "./cartCounter";

const links = [
  { name: "Home", href: "/" },
  { name: "Spirits", href: "/products" },
  { name: "Our Story", href: "/about" },
  { name: "Tasting Room", href: "/tasting-room" },
  { name: "Our Process", href: "/process" },
  { name: "Find Us", href: "/where-to-buy" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-[100] w-full border-b border-white/10 bg-[#171310]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,.18)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[70px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-7 lg:min-h-[82px] lg:px-10">
        <Link href="/" aria-label="Virago Spirits home" className="shrink-0">
          <Image src="/logo/viragologo.webp" alt="Virago Spirits" width={170} height={75} priority className="h-auto w-[112px] sm:w-[132px] lg:w-[150px]" />
        </Link>

        <nav aria-label="Main navigation" className={`${oswald.className} hidden items-center gap-4 2xl:flex`}>
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-3 text-[11px] font-medium uppercase tracking-[.14em] transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:bg-[#c18b80] after:transition-all ${active ? "text-[#d7a69b] after:w-full" : "text-white/65 after:w-0 hover:text-white hover:after:w-full"}`}>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5">
          <Link href="/tasting-room" className="hidden border border-[#9b6260] bg-[#71343a] px-4 py-3 text-[10px] font-semibold uppercase tracking-[.16em] transition hover:bg-[#87434a] xl:inline-flex">Plan your visit</Link>
          <CartCounter />
          <NavBar />
        </div>
      </div>
    </header>
  );
}