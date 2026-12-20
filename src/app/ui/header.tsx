"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { oswald } from "./fonts";
import { NavBar } from "./navbar";
import { CartCounter } from "./cartCounter";

const navLinks = [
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
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#11100f]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-7 lg:min-h-[88px] lg:px-12">
        <Link href="/" aria-label="Virago Spirits home" className="shrink-0">
          <Image
            src="/logo/viragologo.webp"
            alt="Virago Spirits"
            width={150}
            height={66}
            priority
            className="h-auto w-[112px] sm:w-[135px] lg:w-[150px]"
          />
        </Link>

        <nav aria-label="Main navigation" className={`${oswald.className} hidden items-center gap-5 xl:flex 2xl:gap-7`}>
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-3 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 after:absolute after:bottom-1 after:left-0 after:h-px after:bg-[#b66b65] after:transition-all after:duration-300 ${active ? "text-[#d49a91] after:w-full" : "text-white/65 after:w-0 hover:text-white hover:after:w-full"}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-6">
          <Link
            href="/tasting-room"
            className="hidden border border-[#9d4a4c] bg-[#762b32] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:border-[#d5b2a2] hover:bg-[#8a3940] lg:inline-flex"
          >
            Plan Your Visit
          </Link>
          <CartCounter />
          <NavBar />
        </div>
      </div>
    </header>
  );
}