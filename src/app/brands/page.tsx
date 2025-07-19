import { BrandGrid } from "@/components/brands/brand-grid";
import { Spotlight } from "@/components/ui/aceternity/spotlight";
import { prisma } from "@/lib/prisma";

async function getBrands() {
  const brands = await prisma.brand.findMany({
    where: { isActive: true },
    include: {
      _count: {
        select: {
          products: {
            where: { isActive: true },
          },
        },
      },
    },
    orderBy: { sortOrder: "asc" },
  });

  return brands;
}

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <div className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Shop by Brand</h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Discover products from your favorite trusted brands
          </p>
        </div>

        <BrandGrid brands={brands} />
      </div>
    </div>
  );
}
