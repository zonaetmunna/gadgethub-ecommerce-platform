"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { X, Filter } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { Category, Brand } from "@prisma/client"

async function fetchFiltersData(): Promise<{ categories: Category[]; brands: Brand[] }> {
  const [categoriesRes, brandsRes] = await Promise.all([fetch("/api/categories"), fetch("/api/brands")])

  const [categories, brands] = await Promise.all([categoriesRes.json(), brandsRes.json()])

  return { categories, brands }
}

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 500])

  const { data } = useQuery({
    queryKey: ["filters-data"],
    queryFn: fetchFiltersData,
  })

  const selectedCategory = searchParams.get("category")
  const selectedBrand = searchParams.get("brand")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")

  const updateFilters = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }

    // Reset to first page when filters change
    params.delete("page")

    router.push(`/products?${params.toString()}`)
  }

  const clearAllFilters = () => {
    router.push("/products")
  }

  const applyPriceFilter = () => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("minPrice", priceRange[0].toString())
    params.set("maxPrice", priceRange[1].toString())
    params.delete("page")
    router.push(`/products?${params.toString()}`)
  }

  const hasActiveFilters = selectedCategory || selectedBrand || minPrice || maxPrice

  if (!data) {
    return (
      <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
        <div className="space-y-4">
          <div className="h-6 bg-neutral-800 rounded animate-pulse" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 bg-neutral-800 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          className="w-full bg-neutral-900 border-neutral-700 text-white hover:bg-neutral-800"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
          {hasActiveFilters && (
            <span className="ml-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">Active</span>
          )}
        </Button>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <FilterContent
          categories={data.categories}
          brands={data.brands}
          selectedCategory={selectedCategory}
          selectedBrand={selectedBrand}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          updateFilters={updateFilters}
          applyPriceFilter={applyPriceFilter}
          clearAllFilters={clearAllFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="w-80 h-full bg-neutral-900 p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Filters</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <FilterContent
                categories={data.categories}
                brands={data.brands}
                selectedCategory={selectedCategory}
                selectedBrand={selectedBrand}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                updateFilters={updateFilters}
                applyPriceFilter={applyPriceFilter}
                clearAllFilters={clearAllFilters}
                hasActiveFilters={hasActiveFilters}
                onFilterChange={() => setIsOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

interface FilterContentProps {
  categories: Category[]
  brands: Brand[]
  selectedCategory: string | null
  selectedBrand: string | null
  priceRange: number[]
  setPriceRange: (range: number[]) => void
  updateFilters: (key: string, value: string | null) => void
  applyPriceFilter: () => void
  clearAllFilters: () => void
  hasActiveFilters: boolean
  onFilterChange?: () => void
}

function FilterContent({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  priceRange,
  setPriceRange,
  updateFilters,
  applyPriceFilter,
  clearAllFilters,
  hasActiveFilters,
  onFilterChange,
}: FilterContentProps) {
  return (
    <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Filters</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              clearAllFilters()
              onFilterChange?.()
            }}
            className="text-blue-400 hover:text-blue-300"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h4 className="font-medium text-white mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category.id}`}
                checked={selectedCategory === category.slug}
                onCheckedChange={(checked) => {
                  updateFilters("category", checked ? category.slug : null)
                  onFilterChange?.()
                }}
              />
              <Label
                htmlFor={`category-${category.id}`}
                className="text-sm text-neutral-300 hover:text-white cursor-pointer"
              >
                {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-neutral-800 mb-6" />

      {/* Brands */}
      <div className="mb-6">
        <h4 className="font-medium text-white mb-3">Brands</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.id}`}
                checked={selectedBrand === brand.slug}
                onCheckedChange={(checked) => {
                  updateFilters("brand", checked ? brand.slug : null)
                  onFilterChange?.()
                }}
              />
              <Label htmlFor={`brand-${brand.id}`} className="text-sm text-neutral-300 hover:text-white cursor-pointer">
                {brand.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-neutral-800 mb-6" />

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-medium text-white mb-3">Price Range</h4>
        <div className="px-2">
          <Slider value={priceRange} onValueChange={setPriceRange} max={500} min={0} step={10} className="mb-4" />
          <div className="flex items-center justify-between text-sm text-neutral-400 mb-3">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
          <Button
            onClick={() => {
              applyPriceFilter()
              onFilterChange?.()
            }}
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="sm"
          >
            Apply Price Filter
          </Button>
        </div>
      </div>
    </div>
  )
}
