"use client"

import { useQuery } from "@tanstack/react-query"
import { ProductCard } from "@/components/products/product-card"
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ProductsResponse } from "@/lib/types"

async function fetchFeaturedProducts(): Promise<ProductsResponse> {
  const response = await fetch("/api/products?featured=true&limit=8")
  if (!response.ok) {
    throw new Error("Failed to fetch featured products")
  }
  return response.json()
}

export function FeaturedProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["featured-products"],
    queryFn: fetchFeaturedProducts,
  })

  if (error) {
    return null
  }

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Products</h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium accessories that combine style, functionality, and innovation.
          </p>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {data?.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center">
              <Link href="/products">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  View All Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
