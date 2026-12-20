import { ProductCard } from "./productCard";
import { productsQuery } from "@/app/lib/queries";
import { client } from "@/app/lib/sanity";

export async function Product() {
  const products = await client.fetch(productsQuery);
  const availableProducts = (products ?? []).filter((product: any) => product.inStock !== false);

  if (availableProducts.length === 0) {
    return <p className="py-20 text-center text-sm text-[#71665e]">Our collection is being updated. Please check back soon.</p>;
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {availableProducts.map((product: any) => <ProductCard key={product._id} product={product} />)}
    </div>
  );
}