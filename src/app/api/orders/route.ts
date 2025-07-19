import { prisma } from "@/lib/prisma"
import { generateOrderNumber } from "@/lib/utils"
import { auth } from "@clerk/nextjs/server"
import { Decimal } from "@prisma/client/runtime/library"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const orderData = await request.json()

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: {
        cart: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!user || user.cart.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
    }

    // Calculate totals
    const subtotal = user.cart.reduce((total: number, item: { quantity: number; product: { price: Decimal } }) => {
      return total + Number(item.product.price) * item.quantity
    }, 0)

    const shipping = subtotal > 50 ? 0 : 9.99
    const tax = subtotal * 0.08
    const total = subtotal + shipping + tax

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: user.id,
        status: "PENDING",
        total,
        subtotal,
        tax,
        shipping,
        paymentStatus: "PENDING",
        paymentMethod: orderData.paymentMethod || "card",
        shippingName: orderData.shippingAddress.name,
        shippingEmail: orderData.shippingAddress.email,
        shippingPhone: orderData.shippingAddress.phone,
        shippingAddress: orderData.shippingAddress.address,
        shippingCity: orderData.shippingAddress.city,
        shippingState: orderData.shippingAddress.state,
        shippingZip: orderData.shippingAddress.zip,
        shippingCountry: orderData.shippingAddress.country || "US",
        items: {
          createMany: {
            data: user.cart.map((item: { productId: string; quantity: number; product: { price: Decimal } }) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: Number(item.product.price),
            })),
          },
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    // Clear cart after creating order
    await prisma.cartItem.deleteMany({
      where: { userId: user.id },
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
