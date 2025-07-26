"use client"

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Link from "next/link";

type Brand = {
  id: string;
  name: string;
  slug: string;
  // Add other fields if needed
};

async function fetchBrands(): Promise<Brand[]> {
  const response = await fetch("/api/brands")
  if (!response.ok) {
    throw new Error("Failed to fetch brands")
  }
  return response.json()
}

export function BrandShowcase() {
  const { data: brands, isLoading } = useQuery({
    queryKey: ["brands"],
    queryFn: fetchBrands,
  })

  if (isLoading) {
    return (
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-8 bg-neutral-800 rounded w-64 mx-auto mb-4 animate-pulse" />
            <div className="h-4 bg-neutral-800 rounded w-96 mx-auto animate-pulse" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-32 bg-neutral-800 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trusted Brands</h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            We partner with the world&apos;s leading technology brands to bring you the highest quality products.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands?.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/products?brand=${brand.slug}`}>
                <div className="group bg-neutral-900 rounded-lg p-6 hover:bg-neutral-800 transition-all duration-300 border border-neutral-800 hover:border-neutral-700">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-xl font-bold text-white">{brand.name.charAt(0)}</span>
                    </div>
                    <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                      {brand.name}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
