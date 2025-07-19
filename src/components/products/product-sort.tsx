"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
  { value: "rating", label: "Highest Rated" },
]

export function ProductSort() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentSort = searchParams.get("sort") || "newest"

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", value)
    params.delete("page") // Reset to first page when sorting changes
    router.push(`/products?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-between">
      <p className="text-neutral-400 text-sm">Sort by:</p>
      <Select value={currentSort} onValueChange={handleSortChange}>
        <SelectTrigger className="w-48 bg-neutral-900 border-neutral-700 text-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-neutral-900 border-neutral-700">
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value} className="text-white hover:bg-neutral-800">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
