"use client"

import type { ProductWithDetails } from "@/lib/types"
import { useQuery } from "@tanstack/react-query"
import { ProductCard } from "./product-card"
import { ProductGridSkeleton } from "./product-grid-skeleton"

interface RelatedProductsProps {
  categoryId: string
  currentProductId: string
}

async function fetchRelatedProducts(categoryId: string, currentProductId: string): Promise<ProductWithDetails[]> {
  const response = await fetch(`/api/products?category=${categoryId}&limit=8`)
  if (!response.ok) {
    throw new Error("Failed to fetch related products")
  }
  const data = await response.json()
  
  // Filter out the current product and return up to 4 related products
  return data.products
    .filter((product: ProductWithDetails) => product.id !== currentProductId)
    .slice(0, 4)
}

export function RelatedProducts({ categoryId, currentProductId }: RelatedProductsProps) {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["related-products", categoryId, currentProductId],
    queryFn: () => fetchRelatedProducts(categoryId, currentProductId),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  })

  if (error) {
    console.error("Error loading related products:", error)
    return null // Fail silently for related products
  }

  if (isLoading) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-white mb-8">Related Products</h2>
        <ProductGridSkeleton count={4} />
      </div>
    )
  }

  if (!products?.length) {
    return null
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Related Products</h2>
        <p className="text-neutral-400 text-sm">
          {products?.length} product{products?.length !== 1 ? "s" : ""} found
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
