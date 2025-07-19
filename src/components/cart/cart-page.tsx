"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } =
    useCartStore();

  const subtotal = getTotalPrice();
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 text-neutral-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">
            Your cart is empty
          </h1>
          <p className="text-neutral-400 mb-6">
            Looks like you haven&apos;t added any items to your cart yet.
          </p>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">
        Shopping Cart ({getTotalItems()} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-neutral-900 rounded-lg p-6 border border-neutral-800"
              >
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-neutral-800">
                    <Image
                      src={
                        item?.product?.images.find((img) => img.isPrimary)
                          ?.url ||
                        item?.product?.images[0]?.url ||
                        "/placeholder.svg?height=80&width=80" ||
                        "/placeholder.svg"
                      }
                      alt={item?.product?.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1">
                    <Link
                      href={`/products/${item?.product?.id}`}
                      className="font-medium text-white hover:text-blue-400 transition-colors"
                    >
                      {item?.product?.name}
                    </Link>
                    <p className="text-sm text-neutral-400 mt-1">
                      {item?.product?.brand?.name} •{" "}
                      {item?.product?.category?.name}
                    </p>
                    <p className="text-lg font-semibold text-white mt-2">
                      {formatPrice(item?.product?.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-neutral-700 rounded-lg">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="p-2 text-white hover:bg-neutral-800 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 py-2 text-white border-x border-neutral-700 min-w-[3rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="p-2 text-white hover:bg-neutral-800 transition-colors"
                        disabled={item.quantity >= item?.product?.stock}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.productId)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <p className="text-sm text-neutral-400">
                    {item?.product?.stock > 0
                      ? `${item?.product?.stock} in stock`
                      : "Out of stock"}
                  </p>
                  <p className="text-lg font-semibold text-white">
                    {formatPrice(Number(item?.product?.price) * item.quantity)}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800 sticky top-8">
            <h2 className="text-xl font-semibold text-white mb-4">
              Order Summary
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between text-neutral-300">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-neutral-300">
                <span>Tax</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <Separator className="bg-neutral-800" />
              <div className="flex justify-between text-lg font-semibold text-white">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {shipping > 0 && (
              <div className="mt-4 p-3 bg-blue-600/10 border border-blue-600/20 rounded-lg">
                <p className="text-sm text-blue-400">
                  Add {formatPrice(50 - subtotal)} more for free shipping!
                </p>
              </div>
            )}

            <div className="mt-6 space-y-3">
              <Button
                asChild
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
              <Button
                variant="outline"
                className="w-full border-neutral-700 text-white hover:bg-neutral-800 bg-transparent"
                asChild
              >
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>

            {/* Security Features */}
            <div className="mt-6 pt-6 border-t border-neutral-800">
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Secure checkout with SSL encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
