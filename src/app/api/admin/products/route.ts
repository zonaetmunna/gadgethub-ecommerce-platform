import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

// Force dynamic rendering due to headers usage in auth()
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const products = await prisma.product.findMany({
      include: {
        category: true,
        brand: true,
        images: {
          orderBy: { sortOrder: "asc" },
        },
        reviews: true,
        _count: {
          select: { reviews: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is admin
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const data = await request.json();

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        comparePrice: data.comparePrice,
        sku: data.sku,
        stock: data.stock,
        categoryId: data.categoryId,
        brandId: data.brandId,
        isActive: data.isActive,
        isFeatured: data.isFeatured,
        weight: data.weight,
        dimensions: data.dimensions,
        warranty: data.warranty,
      },
      include: {
        category: true,
        brand: true,
        images: true,
        reviews: true,
        _count: {
          select: { reviews: true },
        },
      },
    });

    // Create default product images
    await prisma.productImage.createMany({
      data: [
        {
          url: "/placeholder.svg?height=400&width=400",
          alt: `${product.name} - Main Image`,
          isPrimary: true,
          sortOrder: 1,
          productId: product.id,
        },
        {
          url: "/placeholder.svg?height=400&width=400",
          alt: `${product.name} - Secondary Image`,
          isPrimary: false,
          sortOrder: 2,
          productId: product.id,
        },
      ],
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
