"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#151210]/95 text-white shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-7 lg:min-h-[84px] lg:px-12">
        <Link href="/" aria-label="Virago Spirits home" className="shrink-0">
          <Image src="/logo/viragologo.webp" alt="Virago Spirits" width={150} height={66} priority className="h-auto w-[108px] sm:w-[130px] lg:w-[145px]" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`relative py-3 text-[11px] font-medium uppercase tracking-[.13em] transition after:absolute after:bottom-1 after:left-0 after:h-px after:bg-[#c1847b] after:transition-all ${active ? "text-[#d5a69a] after:w-full" : "text-white/65 after:w-0 hover:text-white hover:after:w-full"}`}>{link.name}</Link>;
          })}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-5">
          <Link href="/tasting-room" className="hidden border border-[#98545a] bg-[#762e36] px-4 py-3 text-[10px] font-semibold uppercase tracking-[.15em] transition hover:bg-[#8a3b43] lg:inline-flex">Plan your visit</Link>
          <CartCounter />
          <NavBar />
        </div>
      </div>
    </header>
  );
}