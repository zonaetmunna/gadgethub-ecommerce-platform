import { ProductDetails } from "@/components/products/product-details";
import { ProductReviews } from "@/components/products/product-reviews";
import { RelatedProducts } from "@/components/products/related-products";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: {
    slug: string;
  };
}

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: true,
      brand: true,
      images: {
        orderBy: { sortOrder: "asc" },
      },
      reviews: {
        include: {
          user: true,
        },
        orderBy: { createdAt: "desc" },
      },
      _count: {
        select: { reviews: true },
      },
    },
  });

  return product;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <main className="flex-1 bg-black">
        <div className="container mx-auto px-4 py-8">
          <ProductDetails product={product} />
          <div className="mt-16">
            <ProductReviews productId={product.id} reviews={product.reviews} />
          </div>
          <div className="mt-16">
            <RelatedProducts
              categoryId={product.categoryId}
              currentProductId={product.id}
            />
          </div>
        </div>
      </main>
    </>
  );
}

export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { slug: true },
  });

  return products?.map((product: { slug: string }) => ({
    slug: product.slug,
  }));
}
