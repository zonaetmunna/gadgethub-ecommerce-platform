import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Headphones",
        slug: "headphones",
        description: "Premium audio devices for the best listening experience",
        imageUrl: "/placeholder.svg?height=300&width=300",
        sortOrder: 1,
      },
    }),
    prisma.category.create({
      data: {
        name: "Chargers",
        slug: "chargers",
        description: "Fast and reliable charging solutions",
        imageUrl: "/placeholder.svg?height=300&width=300",
        sortOrder: 2,
      },
    }),
    prisma.category.create({
      data: {
        name: "Cables",
        slug: "cables",
        description: "High-quality cables for all your connectivity needs",
        imageUrl: "/placeholder.svg?height=300&width=300",
        sortOrder: 3,
      },
    }),
    prisma.category.create({
      data: {
        name: "LED Lights",
        slug: "led-lights",
        description: "Smart LED lighting solutions",
        imageUrl: "/placeholder.svg?height=300&width=300",
        sortOrder: 4,
      },
    }),
    prisma.category.create({
      data: {
        name: "Mini Printers",
        slug: "mini-printers",
        description: "Portable printing solutions",
        imageUrl: "/placeholder.svg?height=300&width=300",
        sortOrder: 5,
      },
    }),
  ])

  // Create brands
  const brands = await Promise.all([
    prisma.brand.create({
      data: {
        name: "TechPro",
        slug: "techpro",
        logoUrl: "/placeholder.svg?height=100&width=100",
        sortOrder: 1,
      },
    }),
    prisma.brand.create({
      data: {
        name: "GadgetMax",
        slug: "gadgetmax",
        logoUrl: "/placeholder.svg?height=100&width=100",
        sortOrder: 2,
      },
    }),
    prisma.brand.create({
      data: {
        name: "EliteGear",
        slug: "elitegear",
        logoUrl: "/placeholder.svg?height=100&width=100",
        sortOrder: 3,
      },
    }),
    prisma.brand.create({
      data: {
        name: "SmartTech",
        slug: "smarttech",
        logoUrl: "/placeholder.svg?height=100&width=100",
        sortOrder: 4,
      },
    }),
  ])

  // Create products
  const products = [
    {
      name: "Wireless Bluetooth Headphones",
      slug: "wireless-bluetooth-headphones",
      description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
      price: 199.99,
      comparePrice: 249.99,
      sku: "WBH-001",
      stock: 50,
      isFeatured: true,
      categoryId: categories[0].id,
      brandId: brands[0].id,
      images: [
        { url: "/placeholder.svg?height=400&width=400", alt: "Wireless Headphones", isPrimary: true, sortOrder: 0 },
        { url: "/placeholder.svg?height=400&width=400", alt: "Headphones Side View", isPrimary: false, sortOrder: 1 },
      ],
    },
    {
      name: "Fast Wireless Charger",
      slug: "fast-wireless-charger",
      description: "15W fast wireless charging pad compatible with all Qi-enabled devices.",
      price: 39.99,
      comparePrice: 59.99,
      sku: "FWC-001",
      stock: 100,
      isFeatured: true,
      categoryId: categories[1].id,
      brandId: brands[1].id,
      images: [
        { url: "/placeholder.svg?height=400&width=400", alt: "Wireless Charger", isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: "USB-C to Lightning Cable",
      slug: "usb-c-to-lightning-cable",
      description: "MFi certified cable for fast charging and data transfer.",
      price: 24.99,
      sku: "UCL-001",
      stock: 200,
      categoryId: categories[2].id,
      brandId: brands[0].id,
      images: [{ url: "/placeholder.svg?height=400&width=400", alt: "USB-C Cable", isPrimary: true, sortOrder: 0 }],
    },
    {
      name: "Smart LED Strip Lights",
      slug: "smart-led-strip-lights",
      description: "16 million colors, voice control, and app connectivity.",
      price: 49.99,
      comparePrice: 69.99,
      sku: "SLS-001",
      stock: 75,
      isFeatured: true,
      categoryId: categories[3].id,
      brandId: brands[2].id,
      images: [
        { url: "/placeholder.svg?height=400&width=400", alt: "LED Strip Lights", isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: "Portable Mini Printer",
      slug: "portable-mini-printer",
      description: "Compact thermal printer for photos and labels.",
      price: 89.99,
      sku: "PMP-001",
      stock: 30,
      categoryId: categories[4].id,
      brandId: brands[3].id,
      images: [{ url: "/placeholder.svg?height=400&width=400", alt: "Mini Printer", isPrimary: true, sortOrder: 0 }],
    },
  ]

  for (const productData of products) {
    const { images, ...product } = productData
    const createdProduct = await prisma.product.create({
      data: product,
    })

    await Promise.all(
      images.map((image) =>
        prisma.productImage.create({
          data: {
            ...image,
            productId: createdProduct.id,
          },
        }),
      ),
    )
  }

  console.log("Database seeded successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
