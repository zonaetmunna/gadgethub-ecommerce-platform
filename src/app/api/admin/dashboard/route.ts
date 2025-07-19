import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { Decimal } from "@prisma/client/runtime/library";
import { NextResponse } from "next/server";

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

    const [totalProducts, totalOrders, totalUsers, recentOrders, topProducts] =
      await Promise.all([
        prisma.product.count(),
        prisma.order.count(),
        prisma.user.count(),
        prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          include: {
            user: true,
          },
        }),
        prisma.product.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
          include: {
            category: true,
          },
        }),
      ]);

    // Calculate total revenue
    const orders = await prisma.order.findMany({
      where: { paymentStatus: "PAID" },
      select: { total: true },
    });

    const totalRevenue = orders.reduce(
      (sum: number, order: { total: Decimal }) => sum + Number(order.total),
      0
    );

    return NextResponse.json({
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue,
      recentOrders,
      topProducts,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
}
