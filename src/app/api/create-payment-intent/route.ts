import { prisma } from "@/lib/prisma";
import { generateOrderNumber } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { Decimal } from "@prisma/client/runtime/library";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-06-30.basil",
});

interface CartItemWithProduct {
  id: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: Decimal;
    images: {
      url: string;
      alt: string | null;
    }[];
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
            product: {
              include: {
                images: {
                  where: { isPrimary: true },
                  take: 1,
                },
              },
            },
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

    const shippingCost = subtotal > 100 ? 0 : 15.99;
    const taxRate = 0.08;
    const tax = subtotal * taxRate;
    const total = subtotal + shippingCost + tax;

    // Create order in database first
    const orderNumber = generateOrderNumber();
    const order = await prisma.order.create({
      data: {
        orderNumber,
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
        shippingPhone: shippingAddress.phone || "",
        shippingAddress: shippingAddress.address,
        shippingCity: shippingAddress.city,
        shippingState: shippingAddress.state,
        shippingZip: shippingAddress.zip,
        shippingCountry: shippingAddress.country || "US",

        // Billing Address
        billingFirstName: useShippingAsBilling
          ? shippingAddress.firstName
          : billingAddress?.firstName || shippingAddress.firstName,
        billingLastName: useShippingAsBilling
          ? shippingAddress.lastName
          : billingAddress?.lastName || shippingAddress.lastName,
        billingEmail: useShippingAsBilling
          ? shippingAddress.email
          : billingAddress?.email || shippingAddress.email,
        billingPhone: useShippingAsBilling
          ? shippingAddress.phone || ""
          : billingAddress?.phone || "",
        billingAddress: useShippingAsBilling
          ? shippingAddress.address
          : billingAddress?.address || shippingAddress.address,
        billingCity: useShippingAsBilling
          ? shippingAddress.city
          : billingAddress?.city || shippingAddress.city,
        billingState: useShippingAsBilling
          ? shippingAddress.state
          : billingAddress?.state || shippingAddress.state,
        billingZip: useShippingAsBilling
          ? shippingAddress.zip
          : billingAddress?.zip || shippingAddress.zip,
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
    });

    // Create Stripe line items
    const lineItems = user.cart.map((item: CartItemWithProduct) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name,
          images: item.product.images[0] ? [item.product.images[0].url] : [],
        },
        unit_amount: Math.round(Number(item.product.price) * 100), // Convert to cents
      },
      quantity: item.quantity,
    }));

    // Add shipping as line item if applicable
    if (shippingCost > 0) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Shipping",
            
          },
          unit_amount: Math.round(shippingCost * 100),
        },
        quantity: 1,
      });
    }

    // Add tax as line item
    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Tax",
        },
        unit_amount: Math.round(tax * 100),
      },
      quantity: 1,
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}&order_id=${order.id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel?order_id=${order.id}`,
      metadata: {
        orderId: order.id,
        userId: user.id,
      },
      customer_email: shippingAddress.email,
      shipping_address_collection: {
        allowed_countries: ["US", "CA"],
      },
    });

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
      orderId: order.id,
    });
  } catch (error) {
    console.error("Payment intent creation error:", error);
    return NextResponse.json(
      { error: "Failed to create payment session" },
      { status: 500 }
    );
  }
}
