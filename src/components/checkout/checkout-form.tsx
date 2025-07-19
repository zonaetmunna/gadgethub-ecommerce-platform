"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/components/ui/use-toast"
import { useCartStore } from "@/lib/store/cart-store"
import { formatPrice } from "@/lib/utils"
import { CreditCard, Truck } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function CheckoutForm() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    // Shipping Information
    shippingName: "",
    shippingEmail: "",
    shippingPhone: "",
    shippingAddress: "",
    shippingCity: "",
    shippingState: "",
    shippingZip: "",
    shippingCountry: "US",
    // Payment Information
    paymentMethod: "card",
  })

  const subtotal = getTotalPrice()
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // TODO: Implement actual payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Clear cart and redirect to success page
      clearCart()
      toast({
        title: "Order placed successfully!",
        description: "You will receive a confirmation email shortly.",
      })
      router.push("/order-success")
    } catch (error) {
      toast({
        title: "Error",
        description: "There was an error processing your order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Checkout Form */}
      <div className="space-y-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Shipping Information */}
          <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
            <div className="flex items-center gap-2 mb-6">
              <Truck className="h-5 w-5 text-blue-400" />
              <h2 className="text-xl font-semibold text-white">Shipping Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shippingName" className="text-white">
                  Full Name *
                </Label>
                <Input
                  id="shippingName"
                  name="shippingName"
                  value={formData.shippingName}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div>
                <Label htmlFor="shippingEmail" className="text-white">
                  Email *
                </Label>
                <Input
                  id="shippingEmail"
                  name="shippingEmail"
                  type="email"
                  value={formData.shippingEmail}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="shippingPhone" className="text-white">
                  Phone Number
                </Label>
                <Input
                  id="shippingPhone"
                  name="shippingPhone"
                  type="tel"
                  value={formData.shippingPhone}
                  onChange={handleInputChange}
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="shippingAddress" className="text-white">
                  Address *
                </Label>
                <Input
                  id="shippingAddress"
                  name="shippingAddress"
                  value={formData.shippingAddress}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div>
                <Label htmlFor="shippingCity" className="text-white">
                  City *
                </Label>
                <Input
                  id="shippingCity"
                  name="shippingCity"
                  value={formData.shippingCity}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div>
                <Label htmlFor="shippingState" className="text-white">
                  State *
                </Label>
                <Input
                  id="shippingState"
                  name="shippingState"
                  value={formData.shippingState}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
              <div>
                <Label htmlFor="shippingZip" className="text-white">
                  ZIP Code *
                </Label>
                <Input
                  id="shippingZip"
                  name="shippingZip"
                  value={formData.shippingZip}
                  onChange={handleInputChange}
                  required
                  className="bg-neutral-800 border-neutral-700 text-white"
                />
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="h-5 w-5 text-blue-400" />
              <h2 className="text-xl font-semibold text-white">Payment Method</h2>
            </div>

            <RadioGroup
              value={formData.paymentMethod}
              onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2 p-4 border border-neutral-700 rounded-lg">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="text-white flex-1 cursor-pointer">
                  Credit/Debit Card
                </Label>
                <div className="flex gap-2">
                  <div className="w-8 h-5 bg-blue-600 rounded text-xs text-white flex items-center justify-center">
                    VISA
                  </div>
                  <div className="w-8 h-5 bg-red-600 rounded text-xs text-white flex items-center justify-center">
                    MC
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-4 border border-neutral-700 rounded-lg">
                <RadioGroupItem value="paypal" id="paypal" />
                <Label htmlFor="paypal" className="text-white flex-1 cursor-pointer">
                  PayPal
                </Label>
              </div>
            </RadioGroup>

            {formData.paymentMethod === "card" && (
              <div className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="cardNumber" className="text-white">
                    Card Number *
                  </Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    className="bg-neutral-800 border-neutral-700 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate" className="text-white">
                      Expiry Date *
                    </Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      className="bg-neutral-800 border-neutral-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-white">
                      CVV *
                    </Label>
                    <Input id="cvv" placeholder="123" className="bg-neutral-800 border-neutral-700 text-white" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
          >
            {isLoading ? "Processing..." : `Place Order - ${formatPrice(total)}`}
          </Button>
        </form>
      </div>

      {/* Order Summary */}
      <div className="space-y-6">
        <div className="bg-neutral-900 rounded-lg p-6 border border-neutral-800">
          <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>

          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-neutral-800">
                  <Image
                    src={
                      item?.product?.images.find((img) => img.isPrimary)?.url ||
                      item?.product?.images[0]?.url ||
                      "/placeholder.svg?height=64&width=64" ||
                      "/placeholder.svg"
                    }
                    fill
                    alt={item?.product?.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-white text-sm">{item?.product?.name}</h3>
                  <p className="text-neutral-400 text-sm">Qty: {item?.quantity}</p>
                </div>
                <p className="font-semibold text-white">{formatPrice(Number(item?.product?.price) * item?.quantity)}</p>
              </div>
            ))}
          </div>

          <Separator className="bg-neutral-800 my-6" />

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
        </div>

        {/* Security Notice */}
        <div className="bg-green-600/10 border border-green-600/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-400 mb-2">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Secure Checkout</span>
          </div>
          <p className="text-green-300 text-sm">
            Your payment information is encrypted and secure. We never store your credit card details.
          </p>
        </div>
      </div>
    </div>
  )
}
