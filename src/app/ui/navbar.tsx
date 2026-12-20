"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { oswald } from "./fonts";

const links = [
  { name: "Home", href: "/" },
  { name: "Spirits", href: "/products" },
  { name: "Our Story", href: "/about" },
  { name: "Tasting Room", href: "/tasting-room" },
  { name: "Our Process", href: "/process" },
  { name: "Find Us", href: "/where-to-buy" },
  { name: "Contact", href: "/contact" },
];

export function NavBar() {
  const [isOpen, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button type="button" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen} aria-controls="virago-mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="relative z-[112] inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#c18b80] hover:bg-white/10 2xl:hidden">
        {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
      </button>

      <div aria-hidden={!isOpen} onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[105] bg-black/65 backdrop-blur-sm transition-opacity duration-300 2xl:hidden ${isOpen ? "visible opacity-100" : "invisible opacity-0"}`} />

      <nav id="virago-mobile-navigation" aria-label="Mobile navigation" aria-hidden={!isOpen}
        className={`${oswald.className} fixed right-0 top-0 z-[110] flex h-[100dvh] w-[min(88vw,390px)] flex-col overflow-y-auto border-l border-white/10 bg-[#171310] px-7 pb-10 pt-28 text-white shadow-2xl transition-transform duration-300 ease-out 2xl:hidden ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <p className="mb-7 text-[10px] uppercase tracking-[.35em] text-[#c18b80]">Explore Virago</p>
        {links.map((item, index) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}
              tabIndex={isOpen ? 0 : -1}
              className={`flex items-center justify-between border-b border-white/10 py-4 text-sm uppercase tracking-[.17em] transition-colors ${active ? "text-[#d7a69b]" : "text-white/75 hover:text-white"}`}>
              <span>{item.name}</span><span className="text-xs text-white/30">0{index + 1}</span>
            </Link>
          );
        })}
        <Link href="/tasting-room" tabIndex={isOpen ? 0 : -1}
          className="mt-8 flex min-h-14 items-center justify-center bg-[#71343a] px-5 text-center text-xs font-semibold uppercase tracking-[.18em] transition hover:bg-[#87434a]">
          Plan your visit <span className="ml-3">↗</span>
        </Link>
        <p className="mt-auto pt-12 text-[10px] uppercase tracking-[.2em] text-white/35">Character distilled · Virginia</p>
      </nav>
    </>
  );
}