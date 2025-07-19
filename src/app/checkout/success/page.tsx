"use client"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useCartStore } from "@/lib/store/cart-store"
import { formatPrice } from "@/lib/utils"
import { ArrowRight, CheckCircle, Home, Package, XCircle } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"

interface Order {
  id: string
  orderNumber: string
  total: number
  status: string
  paymentStatus: string
}

function CheckoutSuccessContent() {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  const router = useRouter()
  const { clearCart } = useCartStore()

  const sessionId = searchParams.get("session_id")
  const orderId = searchParams.get("order_id")

  useEffect(() => {
    const processSuccess = async () => {
      if (!sessionId || !orderId) {
        router.push("/")
        return
      }

      try {
        // Verify payment and update order
        const response = await fetch("/api/verify-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sessionId,
            orderId,
          }),
        })

        if (response.ok) {
          const result = await response.json()
          setOrder(result.order)
          clearCart()
        } else {
          console.error("Failed to verify payment")
          router.push("/checkout/cancel")
        }
      } catch (error) {
        console.error("Error processing payment success:", error)
        setLoading(false)
      }
    }

    processSuccess()
  }, [sessionId, orderId, router, clearCart])

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-black py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Package className="h-12 w-12 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Processing...
                </h1>
                <p className="text-neutral-400">
                  We&apos;re confirming your payment. Please wait.
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-black py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <XCircle className="h-12 w-12 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Something went wrong
                </h1>
                <p className="text-neutral-400 mb-6">
                  We couldn&apos;t process your payment. Please contact support.
                </p>
                <Button asChild>
                  <Link href="/">Return Home</Link>
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Success Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Order Confirmed!
              </h1>
              <p className="text-neutral-400">
                Thank you for your purchase. Your order has been confirmed and
                will be processed shortly.
              </p>
            </div>

            {/* Order Details */}
            <Card className="bg-neutral-900 border-neutral-800 mb-8">
              <CardHeader>
                <CardTitle className="text-white">Order Details</CardTitle>
                <CardDescription>
                  Order #{order.orderNumber}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Order Total</span>
                  <span className="text-2xl font-bold text-white">
                    {formatPrice(order.total)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Payment Status</span>
                  <Badge variant="default" className="bg-green-600">
                    {order.paymentStatus}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400">Order Status</span>
                  <Badge variant="secondary" className="bg-blue-600">
                    {order.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* What's Next */}
            <Card className="bg-neutral-900 border-neutral-800 mb-8">
              <CardHeader>
                <CardTitle className="text-white">What&apos;s Next?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Package className="h-5 w-5 text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium">Processing</h4>
                    <p className="text-neutral-400 text-sm">
                      We&apos;re preparing your order for shipment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <ArrowRight className="h-5 w-5 text-neutral-600 mt-0.5" />
                  <div>
                    <h4 className="text-neutral-400 font-medium">Shipping</h4>
                    <p className="text-neutral-500 text-sm">
                      You&apos;ll receive tracking information once shipped.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button asChild variant="default" className="flex-1">
                <Link href="/orders">
                  <Package className="mr-2 h-4 w-4" />
                  View Orders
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
      <Footer />
    </>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    }>
      <CheckoutSuccessContent />
    </Suspense>
  )
} 