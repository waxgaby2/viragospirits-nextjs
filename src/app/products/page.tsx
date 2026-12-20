import { ProductsHero } from "../ui/hero";
import { Product } from "../ui/products/product";
import { Suspense } from "react";
import { ProductCardSkeleton } from "../ui/products/productCardSkeleton";

export default function Page() {
  return (
    <div className="w-full min-w-0 bg-[#f5f1eb] pb-20">
      <ProductsHero />
      <section id="spirits" className="w-full px-5 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-4 border-b border-[#ded5ca] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.34em] text-[#956c65]">Find your expression</p>
              <h2 className="font-serif text-4xl text-[#211b18] sm:text-5xl">The Virago collection</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#71665e]">Distinctive spirits, made with care and built around character.</p>
          </div>
          <Suspense fallback={<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <ProductCardSkeleton key={index} />)}</div>}>
            <Product />
          </Suspense>
        </div>
      </section>
    </div>
  );
}