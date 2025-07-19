import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { formatDate, formatPrice } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { Decimal } from "@prisma/client/runtime/library";
import { Calendar, CreditCard, Eye, Package, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

// Type definitions
type OrderItem = {
  id: string;
  quantity: number;
  price: Decimal;
  product: {
    id: string;
    name: string;
    images: {
      url: string;
      alt: string | null;
    }[];
  };
};

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  total: Decimal;
  subtotal: Decimal;
  shipping: Decimal;
  tax: Decimal;
  trackingNumber: string | null;
  createdAt: Date;
  items: OrderItem[];
};

async function getUserOrders() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect=/orders");
  }

  // Get user from database
  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) {
    // Create user if doesn't exist
    const newUser = await prisma.user.create({
      data: {
        clerkId: userId,
        email: "",
        role: "USER",
      },
    });
    return { orders: [], user: newUser };
  }

  // Get user's orders
  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: {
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
    orderBy: { createdAt: "desc" },
  });

  return { orders, user };
}

function getStatusColor(status: string) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-600";
    case "CONFIRMED":
      return "bg-blue-600";
    case "PROCESSING":
      return "bg-purple-600";
    case "SHIPPED":
      return "bg-indigo-600";
    case "DELIVERED":
      return "bg-green-600";
    case "CANCELLED":
      return "bg-red-600";
    default:
      return "bg-neutral-600";
  }
}

function getPaymentStatusColor(status: string) {
  switch (status) {
    case "PAID":
      return "bg-green-600";
    case "PENDING":
      return "bg-yellow-600";
    case "FAILED":
      return "bg-red-600";
    case "REFUNDED":
      return "bg-gray-600";
    default:
      return "bg-neutral-600";
  }
}

export default async function OrdersPage() {
  const { orders } = await getUserOrders();

  return (
    <>
      <main className="min-h-screen bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">My Orders</h1>
              <p className="text-neutral-400">
                Track and manage your order history
              </p>
            </div>

            {orders.length === 0 ? (
              /* Empty State */
              <Card className="bg-neutral-900 border-neutral-800">
                <CardContent className="text-center py-12">
                  <Package className="h-16 w-16 text-neutral-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    No orders yet
                  </h3>
                  <p className="text-neutral-400 mb-6">
                    You haven&apos;t placed any orders yet. Start shopping to
                    see your orders here.
                  </p>
                  <Link href="/products">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Start Shopping
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              /* Orders List */
              <div className="space-y-6">
                {orders.map((order: Order) => (
                  <Card
                    key={order.id}
                    className="bg-neutral-900 border-neutral-800"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-white flex items-center gap-2">
                            <Package className="h-5 w-5" />
                            Order #{order.orderNumber}
                          </CardTitle>
                          <CardDescription className="text-neutral-400 flex items-center gap-4 mt-2">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {formatDate(order.createdAt)}
                            </span>
                            <span className="flex items-center gap-1">
                              <CreditCard className="h-4 w-4" />
                              {formatPrice(Number(order.total))}
                            </span>
                          </CardDescription>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge
                            className={`${getStatusColor(
                              order.status
                            )} text-white`}
                          >
                            {order.status}
                          </Badge>
                          <Badge
                            className={`${getPaymentStatusColor(
                              order.paymentStatus
                            )} text-white`}
                          >
                            {order.paymentStatus}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Order Items */}
                      <div className="space-y-3 mb-4">
                        {order.items.map((item: OrderItem) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-3 bg-neutral-800 rounded-lg"
                          >
                            <div className="w-12 h-12 bg-neutral-700 rounded-lg flex items-center justify-center">
                              {item.product.images[0] ? (
                                <Image
                                  src={item.product.images[0].url}
                                  alt={item.product.name}
                                  className="w-12 h-12 object-cover rounded-lg"
                                  width={48}
                                  height={48}
                                />
                              ) : (
                                <Package className="h-6 w-6 text-neutral-400" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium text-white">
                                {item.product.name}
                              </h4>
                              <p className="text-sm text-neutral-400">
                                Quantity: {item.quantity} ×{" "}
                                {formatPrice(Number(item.price))}
                              </p>
                            </div>
                            <div className="text-white font-semibold">
                              {formatPrice(Number(item.price) * item.quantity)}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Summary */}
                      <div className="border-t border-neutral-700 pt-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-neutral-400">Subtotal:</span>
                            <p className="text-white font-medium">
                              {formatPrice(Number(order?.subtotal))}
                            </p>
                          </div>
                          <div>
                            <span className="text-neutral-400">Shipping:</span>
                            <p className="text-white font-medium">
                              {formatPrice(Number(order?.shipping))}
                            </p>
                          </div>
                          <div>
                            <span className="text-neutral-400">Tax:</span>
                            <p className="text-white font-medium">
                              {formatPrice(Number(order.tax))}
                            </p>
                          </div>
                          <div>
                            <span className="text-neutral-400">Total:</span>
                            <p className="text-white font-semibold text-lg">
                              {formatPrice(Number(order.total))}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Shipping Info */}
                      {order.status === "SHIPPED" && order.trackingNumber && (
                        <div className="mt-4 p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
                          <div className="flex items-center gap-2 text-blue-400">
                            <Truck className="h-4 w-4" />
                            <span className="font-medium">
                              Tracking Information
                            </span>
                          </div>
                          <p className="text-white mt-1">
                            Tracking Number: {order.trackingNumber}
                          </p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex gap-3 mt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-neutral-700 text-neutral-300"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        {order.status === "DELIVERED" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-neutral-700 text-neutral-300"
                          >
                            Reorder
                          </Button>
                        )}
                        {order.status === "PENDING" && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-red-700 text-red-400"
                          >
                            Cancel Order
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
