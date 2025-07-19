"use client"

import { useQuery } from "@tanstack/react-query"
import { ProductCard } from "./product-card"
import { ProductGridSkeleton } from "./product-grid-skeleton"
import { Pagination } from "@/components/ui/pagination"
import type { ProductsResponse, SearchParams } from "@/lib/types"

interface ProductGridProps {
  searchParams: SearchParams
}

async function fetchProducts(searchParams: SearchParams): Promise<ProductsResponse> {
  const params = new URLSearchParams()

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value) {
      params.append(key, value)
    }
  })

  const response = await fetch(`/api/products?${params.toString()}`)
  if (!response.ok) {
    throw new Error("Failed to fetch products")
  }
  return response.json()
}

export function ProductGrid({ searchParams }: ProductGridProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", searchParams],
    queryFn: () => fetchProducts(searchParams),
  })

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-white mb-2">Error loading products</h3>
          <p className="text-neutral-400">Please try again later</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return <ProductGridSkeleton count={12} />
  }

  if (!data?.products.length) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
          <p className="text-neutral-400 mb-4">Try adjusting your search criteria or browse our categories</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {data.pagination.pages > 1 && (
        <div className="mt-12 flex justify-center">
          <Pagination
            currentPage={data.pagination.page}
            totalPages={data.pagination.pages}
            baseUrl="/products"
            searchParams={searchParams}
          />
        </div>
      )}
    </div>
  )
}
