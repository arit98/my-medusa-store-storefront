import { Text } from "@medusajs/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PreviewPrice from "./price"
import { ShoppingBag, Star } from "lucide-react"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group product-card block">
      <div data-testid="product-wrapper">
        <div className="aspect-[4/5] relative overflow-hidden bg-zinc-100">
          <img
            src={product.thumbnail || product.images?.[0]?.url || "https://placehold.co/600x800"}
            alt={product.title}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <button className="absolute bottom-6 right-6 bg-white p-4 rounded-2xl shadow-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <ShoppingBag size={22} className="text-black" />
          </button>
          {!!product.metadata?.badge && (
            <div className="absolute top-6 left-6 px-3 py-1 rounded-full glass text-[9px] font-bold uppercase tracking-widest text-black">
              {String(product.metadata.badge)}
            </div>
          )}
        </div>
        <div className="p-8 space-y-4 bg-white">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-xl leading-tight text-balance group-hover:text-blue-500 transition-colors" data-testid="product-title">
              {product.title}
            </h3>
            <div className="flex items-center gap-1.5 px-2 py-1 bg-zinc-100 rounded-lg text-[10px] font-black text-black">
              <Star size={12} className="fill-yellow-400 text-yellow-400 border-none" />
              4.9
            </div>
          </div>
          <div className="flex items-center justify-between">
            {cheapestPrice ? (
              <div className="text-zinc-500 font-medium">
                <PreviewPrice price={cheapestPrice} />
              </div>
            ) : (
              <p className="text-zinc-500 font-medium">Contact for Price</p>
            )}
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
