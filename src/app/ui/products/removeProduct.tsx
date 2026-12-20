'use client'
import { TrashIcon } from "@heroicons/react/24/outline"
import { useEffect, useState } from "react";
import { useAppContext } from "@/app/context/userContext";
import { luxuryToast } from "@/app/lib/sonnerToast";
type Product = {
  slug: string;
  name: string;
  price: number;
  image: string;
};


export function Remove({ product, loading }: { product: Product,loading:boolean }){
      const { cart,setCart } = useAppContext();

function handleRemove(item: Product){
const filter = cart?.filter(p => p.slug !== product.slug) || [];
setCart(filter);
if(loading===false){
luxuryToast.success("Item removed")}
}
    return (<div className={`flex
     h-full lg:justify-center
     lg:items-center `}>
<button type="button" aria-label="delete product from cart"
className="m-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#ead8d5] text-[#9a454b] transition hover:border-[#9a454b] hover:bg-[#9a454b] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a454b]"
onClick={()=>handleRemove((product))}>
<TrashIcon className={`w-6 h-6 lg:w-7 lg:h-7
 active:scale-95 text-red-500
 hover:text-gray-400 transition`} />
</button>
    </div>)
}