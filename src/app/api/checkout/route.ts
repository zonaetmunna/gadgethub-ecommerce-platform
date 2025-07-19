import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { Decimal } from "@prisma/client/runtime/library";
import { NextRequest, NextResponse } from "next/server";

interface CartItemWithProduct {
  id: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    price: Decimal;
  };
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      shippingAddress,
      billingAddress,
      useShippingAsBilling = true,
    } = body;

    // Validate required fields
    if (
      !shippingAddress ||
      !shippingAddress.firstName ||
      !shippingAddress.email
    ) {
      return NextResponse.json(
        { error: "Shipping address is required" },
        { status: 400 }
      );
    }

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: {
        cart: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!user?.cart || user?.cart?.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    // Calculate totals
    const subtotal = user.cart.reduce(
      (total: number, item: CartItemWithProduct) => {
        return total + Number(item.product.price) * item.quantity;
      },
      0
    );

    const shippingCost = subtotal > 100 ? 0 : 15.99; // Free shipping over $100
    const taxRate = 0.08; // 8% tax
    const tax = subtotal * taxRate;
    const total = subtotal + shippingCost + tax;

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: user.id,
        status: "PENDING",
        paymentStatus: "PENDING",
        subtotal,
        shipping: shippingCost,
        tax,
        total,

        // Shipping Address
        shippingFirstName: shippingAddress.firstName,
        shippingLastName: shippingAddress.lastName,
        shippingEmail: shippingAddress.email,
        shippingPhone: shippingAddress.phone,
        shippingAddress: shippingAddress.address,
        shippingCity: shippingAddress.city,
        shippingState: shippingAddress.state,
        shippingZip: shippingAddress.zip,
        shippingCountry: shippingAddress.country || "US",

        // Billing Address
        billingFirstName: useShippingAsBilling
          ? shippingAddress.firstName
          : billingAddress?.firstName,
        billingLastName: useShippingAsBilling
          ? shippingAddress.lastName
          : billingAddress?.lastName,
        billingEmail: useShippingAsBilling
          ? shippingAddress.email
          : billingAddress?.email,
        billingPhone: useShippingAsBilling
          ? shippingAddress.phone
          : billingAddress?.phone,
        billingAddress: useShippingAsBilling
          ? shippingAddress.address
          : billingAddress?.address,
        billingCity: useShippingAsBilling
          ? shippingAddress.city
          : billingAddress?.city,
        billingState: useShippingAsBilling
          ? shippingAddress.state
          : billingAddress?.state,
        billingZip: useShippingAsBilling
          ? shippingAddress.zip
          : billingAddress?.zip,
        billingCountry: useShippingAsBilling
          ? shippingAddress.country || "US"
          : billingAddress?.country || "US",

        // Order Items
        items: {
          createMany: {
            data: user.cart.map((item: CartItemWithProduct) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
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
    });

    // Clear user's cart
    await prisma.cartItem.deleteMany({
      where: { userId: user.id },
    });

    // Here you would integrate with a payment processor (Stripe, PayPal, etc.)
    // For now, we'll simulate payment processing

    // Simulate payment success and update order
    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: "CONFIRMED",
        paymentStatus: "PAID",
      },
    });

    return NextResponse.json(
      {
        success: true,
        order: {
          id: order.id,
          orderNumber: order.orderNumber,
          total: order.total,
          status: order.status,
          paymentStatus: order.paymentStatus,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to process checkout" },
      { status: 500 }
    );
  }
}
