"use client";

import { useAppContext } from "../context/userContext";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { CartMenu } from "./cart/displayProduct";
import { useState } from "react";

export function CartCounter() {
  const { cart } = useAppContext();
  const totalItems = cart === null ? "" : cart.reduce((sum, item) => sum + item.quantity, 0);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button type="button" aria-label={`Open shopping bag, ${totalItems || 0} items`} aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#c18b80] hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d5a69a]">
        <ShoppingBagIcon className="h-5 w-5" />
        {Boolean(totalItems) && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8a4148] px-1 text-[10px] font-semibold text-white">{totalItems}</span>}
      </button>
      <CartMenu open={open} setOpen={setOpen} />
    </div>
  );
}