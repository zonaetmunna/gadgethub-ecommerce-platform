"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import type { Brand } from "@prisma/client"

interface BrandWithCount extends Brand {
  _count: {
    products: number
  }
}

interface BrandGridProps {
  brands: BrandWithCount[]
}

export function BrandGrid({ brands }: BrandGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
      {brands.map((brand, index) => (
        <motion.div
          key={brand.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link href={`/products?brand=${brand.slug}`}>
            <Card className="bg-neutral-900 border-neutral-800 hover:border-neutral-700 transition-all duration-300 group">
              <CardContent className="p-6">
                <div className="aspect-square relative mb-4 bg-white rounded-lg p-4">
                  <Image
                    src={brand.logoUrl || "/placeholder.svg?height=100&width=100"}
                    alt={brand.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-white mb-1">{brand.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {brand._count.products} products
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
