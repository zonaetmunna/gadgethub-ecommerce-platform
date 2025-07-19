"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { WishlistButton } from "@/components/wishlist/wishlist-button"
import { useCartStore } from "@/lib/store/cart-store"
import type { ProductWithDetails } from "@/lib/types"
import { calculateAverageRating, formatPrice } from "@/lib/utils"
import { motion } from "framer-motion"
import { ShoppingCart, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProductCardProps {
  product: ProductWithDetails
}

interface ProductImage {
  url: string
  alt: string | null
  isPrimary: boolean
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0]
  const averageRating = calculateAverageRating(product.reviews)
  const hasDiscount = product.comparePrice && product.comparePrice > product.price

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: primaryImage?.url || "/placeholder.svg?height=300&width=300",
      quantity: 1,
      slug: product.slug,
      product: {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        stock: product.stock,
        images: product.images.map((img: ProductImage) => ({
          url: img.url,
          alt: img.alt || undefined,
          isPrimary: img.isPrimary,
        })),
        brand: product.brand,
        category: product.category,
      },
    })

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="group">
      <Link href={`/products/${product.slug}`}>
        <div className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800 hover:border-neutral-700 transition-all duration-300">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={primaryImage?.url || "/placeholder.svg?height=300&width=300"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Top Left - Discount Badge */}
            {hasDiscount && (
              <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                Save{" "}
                {Math.round(
                  ((Number(product.comparePrice) - Number(product.price)) / Number(product.comparePrice)) * 100,
                )}
                %
              </Badge>
            )}
            
            {/* Top Right - Featured Badge and Wishlist Button */}
            <div className="absolute top-2 right-2 flex flex-col gap-2">
              {product.isFeatured && (
                <Badge className="bg-blue-600 text-white">Featured</Badge>
              )}
              <div onClick={(e) => e.preventDefault()}>
                <WishlistButton 
                  productId={product.id}
                  className="bg-black/50 hover:bg-black/70 backdrop-blur-sm"
                />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <div className="mb-2">
              <h3 className="text-white font-semibold line-clamp-2 group-hover:text-blue-400 transition-colors">
                {product.name}
              </h3>
              <p className="text-neutral-400 text-sm">{product.brand.name}</p>
            </div>

            {/* Rating */}
            {product.reviews.length > 0 && (
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(averageRating) ? "text-yellow-400 fill-current" : "text-neutral-600"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-neutral-400 text-sm ml-2">({product.reviews.length})</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-white font-bold text-lg">{formatPrice(product.price)}</span>
                {hasDiscount && (
                  <span className="text-neutral-400 line-through text-sm">{formatPrice(product.comparePrice!)}</span>
                )}
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? (
                "Out of Stock"
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
