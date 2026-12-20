import Image from "next/image";
import Link from "next/link";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { inter } from "./fonts";
import { productsQuery } from "../lib/queries";
import { client } from "../lib/sanity";
import { urlFor } from "../lib/image";

export async function OurSpirits() {
  const products = await client.fetch(productsQuery);
  const availableProducts = (products || []).filter((product: any) => product.inStock).slice(0, 3);

  return (
    <section id="spirits" className="relative overflow-hidden bg-[#f7f4ef] px-5 py-24 text-[#211b18] sm:px-8 lg:py-32">
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#8b3941]/[0.07] blur-[110px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#8a4145]">The collection</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Made with care.
            <br />
            <span className="italic text-[#8a4145]">Shared with pleasure.</span>
          </h2>
          <p className={`mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#71665e] sm:text-base ${inter.className}`}>
            Explore a collection of distinctive spirits, each with its own
            character, flavor, and story to tell.
          </p>
        </div>

        {availableProducts.length > 0 ? (
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {availableProducts.map((product: any, index: number) => (
              <article key={product._id} className="group flex flex-col border border-[#e4ddd3] bg-white/75 p-4 transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_24px_55px_rgba(40,28,20,0.1)] sm:p-5">
                <Link href={`/products/${product.slug}`} className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#f0ece5] px-8 py-7 sm:min-h-[370px]" aria-label={`View ${product.name}`}>
                  <span className="absolute left-5 top-5 text-[9px] font-semibold tracking-[0.25em] text-[#9a7770]">0{index + 1} / VIRAGO</span>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95),transparent_68%)]" />
                  {product.image && (
                    <Image
                      src={urlFor(product.image).width(700).url()}
                      width={320}
                      height={520}
                      alt={product.name || "Virago spirit bottle"}
                      className="relative z-10 h-[250px] w-auto max-w-full object-contain transition duration-700 group-hover:scale-[1.06] sm:h-[315px]"
                    />
                  )}
                  <span className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full border border-[#d8cfc3] bg-white/80 text-[#762b32] transition duration-300 group-hover:border-[#762b32] group-hover:bg-[#762b32] group-hover:text-white">
                    <ArrowLongRightIcon className="h-5 w-5" />
                  </span>
                </Link>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-7">
                  <h3 className="font-serif text-2xl tracking-tight text-[#211b18]">{product.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#71665e]">
                    {product.description
                      ? product.description.length > 115
                        ? product.description.slice(0, 112) + "..."
                        : product.description
                      : "Discover the character and craft behind this Virago expression."}
                  </p>
                  <Link href={`/products/${product.slug}`} className="mt-7 inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#823b42] transition-colors hover:text-[#211b18]">
                    Discover this spirit <ArrowLongRightIcon className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-14 text-center text-sm text-[#71665e]">Our next collection is being prepared. Check back soon.</p>
        )}

        <div className="mt-14 flex justify-center">
          <Link href="/products" className="inline-flex min-h-14 items-center border border-[#762b32] bg-[#762b32] px-9 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#8b3941]">
            View all spirits <span className="ml-5 text-base">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}