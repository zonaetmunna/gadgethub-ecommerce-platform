import { prisma } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";
import { NextRequest, NextResponse } from "next/server";

// Force dynamic rendering due to request.url usage
export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query || query.trim().length < 2) {
      return NextResponse.json([]);
    }

    const searchTerm = query.trim();

    // Search products by name, description, and category/brand names
    const products = await prisma.product.findMany({
      where: {
        AND: [
          { isActive: true },
          {
            OR: [
              {
                name: {
                  contains: searchTerm,
                  mode: "insensitive",
                },
              },
              {
                description: {
                  contains: searchTerm,
                  mode: "insensitive",
                },
              },
              {
                category: {
                  name: {
                    contains: searchTerm,
                    mode: "insensitive",
                  },
                },
              },
              {
                brand: {
                  name: {
                    contains: searchTerm,
                    mode: "insensitive",
                  },
                },
              },
            ],
          },
        ],
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        images: {
          where: { isPrimary: true },
          take: 1,
          select: {
            url: true,
            alt: true,
          },
        },
        category: {
          select: {
            name: true,
          },
        },
        brand: {
          select: {
            name: true,
          },
        },
      },
      take: 10, // Limit results for autocomplete
      orderBy: [{ isFeatured: "desc" }, { name: "asc" }],
    });

    // Format results for frontend
    const results = products.map(
      (product: {
        id: string;
        name: string;
        slug: string;
        price: Decimal;
        images: { url: string; alt: string | null }[];
        category: { name: string };
        brand: { name: string };
      }) => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: Number(product.price),
        image: product.images[0]?.url || null,
        category: product.category.name,
        brand: product.brand.name,
      })
    );

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to perform search" },
      { status: 500 }
    );
  }
}
