import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/app/lib/image";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: any;
  slug: { current: string } | string;
  shortDescription?: string;
  description?: string;
};

export function ProductCard({ product }: { product: Product }) {
  const slug = typeof product.slug === "string" ? product.slug : product.slug?.current;
  const imageUrl = product.image ? urlFor(product.image).width(700).url() : null;

  return (
    <article className="group flex min-w-0 flex-col border border-[#e3dacf] bg-[#fcfaf7] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(35,24,20,.1)] sm:p-5">
      <Link href={slug ? `/products/${slug}` : "/products"} className="flex h-full flex-col">
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-[#f0ebe4] p-7 sm:h-80">
          {imageUrl && <Image src={imageUrl} width={420} height={650} alt={product.name} className="h-full w-auto object-contain transition duration-500 group-hover:scale-[1.04]" />}
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
          <p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#9a7770]">Virago spirits</p>
          <h3 className="mt-2 font-serif text-2xl text-[#211b18]">{product.name}</h3>
          <p className="mt-3 line-clamp-2 text-sm leading-7 text-[#71665e]">{product.shortDescription ?? product.description ?? "Discover this expression from the Virago collection."}</p>
          <div className="mt-auto flex items-center justify-between border-t border-[#e8dfd5] pt-5 mt-6">
            <span className="font-serif text-2xl text-[#71343a]">${Number(product.price).toFixed(2)}</span>
            <span className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#71343a]">Explore ↗</span>
          </div>
        </div>
      </Link>
    </article>
  );
}