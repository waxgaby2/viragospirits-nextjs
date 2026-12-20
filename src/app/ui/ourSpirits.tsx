import Image from "next/image";
import Link from "next/link";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { inter } from "./fonts";
import { productsQuery } from "../lib/queries";
import { client } from "../lib/sanity";
import { urlFor } from "../lib/image";

export async function OurSpirits() {
  const products = await client.fetch(productsQuery);
  const featured = (products ?? []).filter((product: any) => product.inStock).slice(0, 3);

  return (
    <section className="relative mt-0 w-full overflow-hidden bg-[#f7f3ed] px-5 pb-20 pt-20 text-[#211b18] sm:px-8 lg:pb-28 lg:pt-28">
      <div className="pointer-events-none absolute right-[-8%] top-[10%] h-80 w-80 rounded-full bg-[#8a4247]/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.38em] text-[#956c65]">The collection</p>
        <h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-7xl">Made with care.<br /><span className="italic text-[#87464b]">Enjoyed together.</span></h2>
        <p className={`mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#71665e] sm:text-base ${inter.className}`}>Explore our collection of crafted spirits, each with its own unique flavor, character, and story.</p>
      </div>

      <div className={`relative z-10 mx-auto mt-14 grid w-full max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 ${inter.className}`}>
        {featured.map((product: any) => (
          <article key={product._id} className="group flex min-w-0 flex-col border border-[#e4dbd0] bg-[#fcfaf7] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(35,24,20,.1)] sm:p-6">
            <Link href={`/products/${product.slug?.current ?? product.slug}`} className="block">
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#f0ebe4] p-6 sm:h-80">
                {product.image && <Image src={urlFor(product.image).width(700).url()} width={280} height={600} alt={product.name} className="relative z-10 h-full w-auto object-contain transition duration-500 group-hover:scale-[1.04]" />}
              </div>
              <div className="px-2 pb-2 pt-6">
                <p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#9a7770]">Virago spirits</p>
                <h3 className="mt-2 font-serif text-2xl text-[#211b18]">{product.name}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#71665e]">{product.description ?? product.shortDescription ?? "Discover this expression from the Virago collection."}</p>
                <span className="mt-6 inline-flex items-center text-[10px] font-semibold uppercase tracking-[.2em] text-[#79383f]">Discover this spirit <ArrowLongRightIcon className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" /></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="relative z-10 mt-14 flex justify-center"><Link href="/products" className="inline-flex min-h-14 items-center justify-center bg-[#71343a] px-9 text-[10px] font-semibold uppercase tracking-[.22em] text-white transition hover:bg-[#87434a]">View all spirits <span className="ml-4">↗</span></Link></div>
    </section>
  );
}