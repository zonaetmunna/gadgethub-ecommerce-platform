import { ProductFilters } from "@/components/products/product-filters";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";
import { ProductSort } from "@/components/products/product-sort";
import type { SearchParams } from "@/lib/types";
import { Suspense } from "react";

interface ProductsPageProps {
  searchParams: SearchParams;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <>
      <main className="flex-1 bg-black">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Products</h1>
            <p className="text-neutral-400">
              Discover our premium collection of mobile accessories
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <ProductFilters />
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Sort Controls */}
              <div className="mb-6">
                <ProductSort />
              </div>

              {/* Products Grid */}
              <Suspense fallback={<ProductGridSkeleton count={12} />}>
                <ProductGrid searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
