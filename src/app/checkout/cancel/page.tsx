"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Home, ShoppingCart, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function CheckoutCancelContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");

  useEffect(() => {
    // Optionally, you could clean up the pending order here
    if (orderId) {
      // Could call an API to cancel/cleanup the pending order
      console.log("Payment cancelled for order:", orderId);
    }
  }, [orderId]);

  return (
    <>
      <main className="min-h-screen bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Cancel Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Payment Cancelled
              </h1>
              <p className="text-neutral-400">
                Your payment was cancelled. No charges were made to your
                account.
              </p>
            </div>

            {/* Information Card */}
            <Card className="bg-neutral-900 border-neutral-800 mb-8">
              <CardHeader>
                <CardTitle className="text-white">What happened?</CardTitle>
                <CardDescription className="text-neutral-400">
                  Your payment was not processed for one of these reasons:
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-neutral-300 text-sm">
                    You closed the payment window before completing the transaction
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-neutral-300 text-sm">
                    There was an issue with your payment method
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                  <p className="text-neutral-300 text-sm">
                    The session expired due to inactivity
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card className="bg-neutral-900 border-neutral-800 mb-8">
              <CardHeader>
                <CardTitle className="text-white">What can you do?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-neutral-400">
                  Don&apos;t worry! Your items are still in your cart. You can:
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="h-4 w-4 text-blue-400" />
                    <span className="text-neutral-300 text-sm">
                      Return to your cart and try again
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Home className="h-4 w-4 text-blue-400" />
                    <span className="text-neutral-300 text-sm">
                      Continue shopping for more items
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button asChild variant="default" className="flex-1">
                <Link href="/cart">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Return to Cart
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  Continue Shopping
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default function CheckoutCancelPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    }>
      <CheckoutCancelContent />
    </Suspense>
  );
}
