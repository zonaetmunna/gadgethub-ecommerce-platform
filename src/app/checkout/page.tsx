"use client";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { useUser } from "@clerk/nextjs";
import { CreditCard, Lock, Package, ShoppingCart, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(true);
  const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });
  const [billingAddress, setBillingAddress] = useState<ShippingAddress>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
  });

  const { isSignedIn, isLoaded, user } = useUser();
  const router = useRouter();
  const {
    items,
    getTotalPrice,
    syncCartFromServer,
    setSyncWithServer,
  } = useCartStore();
  const { toast } = useToast();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in?redirect=/checkout");
      return;
    }

    if (isSignedIn) {
      // Sync cart with server when user is signed in
      const syncCart = async () => {
        setSyncing(true);
        setSyncWithServer(true);
        await syncCartFromServer();
        setSyncing(false);
      };
      syncCart();
    }

    // Pre-fill with user data if available
    if (user) {
      setShippingAddress((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.emailAddresses[0]?.emailAddress || "",
      }));
    }
  }, [
    isSignedIn,
    isLoaded,
    user,
    router,
    syncCartFromServer,
    setSyncWithServer,
  ]);

  // Check if cart is empty after syncing
  useEffect(() => {
    if (!syncing && isLoaded && isSignedIn && items.length === 0) {
      router.push("/cart");
      return;
    }
  }, [syncing, isLoaded, isSignedIn, items.length, router]);

  const subtotal = getTotalPrice();
  const shippingCost = subtotal > 100 ? 0 : 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate form
      if (
        !shippingAddress.firstName ||
        !shippingAddress.lastName ||
        !shippingAddress.email ||
        !shippingAddress.address
      ) {
        throw new Error("Please fill in all required shipping address fields");
      }

      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shippingAddress,
          billingAddress: useShippingAsBilling
            ? shippingAddress
            : billingAddress,
          useShippingAsBilling,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        // Redirect to Stripe checkout
        if (result.url) {
          window.location.href = result.url;
        } else {
          throw new Error("No payment URL received");
        }
      } else {
        throw new Error(result.error || "Failed to create payment session");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Error",
        description:
          error instanceof Error
            ? error.message
            : "Failed to create payment session",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const handleShippingChange = (
    field: keyof ShippingAddress,
    value: string
  ) => {
    setShippingAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleBillingChange = (field: keyof ShippingAddress, value: string) => {
    setBillingAddress((prev) => ({ ...prev, [field]: value }));
  };

  if (!isLoaded || syncing) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-black py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="animate-pulse">
                <div className="h-8 bg-neutral-800 rounded w-64 mb-8"></div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="h-96 bg-neutral-800 rounded-lg"></div>
                    <div className="h-96 bg-neutral-800 rounded-lg"></div>
                  </div>
                  <div className="h-96 bg-neutral-800 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="min-h-screen bg-black py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <ShoppingCart className="h-8 w-8 text-blue-500" />
                Checkout
              </h1>
              <p className="text-neutral-400">Complete your order</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Forms */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Shipping Address */}
                  <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Truck className="h-5 w-5" />
                        Shipping Address
                      </CardTitle>
                      <CardDescription className="text-neutral-400">
                        Where should we deliver your order?
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-neutral-300">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          value={shippingAddress.firstName}
                          onChange={(e) =>
                            handleShippingChange("firstName", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-neutral-300">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          value={shippingAddress.lastName}
                          onChange={(e) =>
                            handleShippingChange("lastName", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="email" className="text-neutral-300">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={shippingAddress.email}
                          onChange={(e) =>
                            handleShippingChange("email", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="phone" className="text-neutral-300">
                          Phone
                        </Label>
                        <Input
                          id="phone"
                          value={shippingAddress.phone}
                          onChange={(e) =>
                            handleShippingChange("phone", e.target.value)
                          }
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="address" className="text-neutral-300">
                          Address *
                        </Label>
                        <Input
                          id="address"
                          value={shippingAddress.address}
                          onChange={(e) =>
                            handleShippingChange("address", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-neutral-300">
                          City *
                        </Label>
                        <Input
                          id="city"
                          value={shippingAddress.city}
                          onChange={(e) =>
                            handleShippingChange("city", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state" className="text-neutral-300">
                          State *
                        </Label>
                        <Input
                          id="state"
                          value={shippingAddress.state}
                          onChange={(e) =>
                            handleShippingChange("state", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="zip" className="text-neutral-300">
                          ZIP Code *
                        </Label>
                        <Input
                          id="zip"
                          value={shippingAddress.zip}
                          onChange={(e) =>
                            handleShippingChange("zip", e.target.value)
                          }
                          required
                          className="bg-neutral-800 border-neutral-700 text-white"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Billing Address */}
                  <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Billing Address
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="sameAsShipping"
                          checked={useShippingAsBilling}
                          onCheckedChange={(checked) =>
                            setUseShippingAsBilling(checked === true)
                          }
                        />
                        <Label
                          htmlFor="sameAsShipping"
                          className="text-neutral-400 text-sm"
                        >
                          Same as shipping address
                        </Label>
                      </div>
                    </CardHeader>
                    {!useShippingAsBilling && (
                      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-neutral-300">
                            First Name *
                          </Label>
                          <Input
                            value={billingAddress.firstName}
                            onChange={(e) =>
                              handleBillingChange("firstName", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-neutral-300">
                            Last Name *
                          </Label>
                          <Input
                            value={billingAddress.lastName}
                            onChange={(e) =>
                              handleBillingChange("lastName", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label className="text-neutral-300">Email *</Label>
                          <Input
                            type="email"
                            value={billingAddress.email}
                            onChange={(e) =>
                              handleBillingChange("email", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label className="text-neutral-300">Address *</Label>
                          <Input
                            value={billingAddress.address}
                            onChange={(e) =>
                              handleBillingChange("address", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-neutral-300">City *</Label>
                          <Input
                            value={billingAddress.city}
                            onChange={(e) =>
                              handleBillingChange("city", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-neutral-300">State *</Label>
                          <Input
                            value={billingAddress.state}
                            onChange={(e) =>
                              handleBillingChange("state", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-neutral-300">ZIP Code *</Label>
                          <Input
                            value={billingAddress.zip}
                            onChange={(e) =>
                              handleBillingChange("zip", e.target.value)
                            }
                            required
                            className="bg-neutral-800 border-neutral-700 text-white"
                          />
                        </div>
                      </CardContent>
                    )}
                  </Card>

                  {/* Payment Method */}
                  <Card className="bg-neutral-900 border-neutral-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Lock className="h-5 w-5" />
                        Payment
                      </CardTitle>
                      <CardDescription className="text-neutral-400">
                        Secure payment processing via Stripe
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="h-6 w-6 text-blue-400" />
                          <div>
                            <p className="text-blue-400 font-medium">
                              Secure Payment
                            </p>
                            <p className="text-blue-300 text-sm">
                              You&apos;ll be redirected to Stripe for secure
                              payment processing
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column - Order Summary */}
                <div className="space-y-6">
                  <Card className="bg-neutral-900 border-neutral-800 sticky top-24">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Order Summary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Cart Items */}
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center space-x-3"
                          >
                            <div className="w-12 h-12 bg-neutral-800 rounded-lg flex items-center justify-center">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={48}
                                  height={48}
                                  className="w-12 h-12 object-cover rounded-lg"
                                />
                              ) : (
                                <Package className="h-6 w-6 text-neutral-400" />
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white text-sm font-medium">
                                {item.name}
                              </h4>
                              <p className="text-neutral-400 text-xs">
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <span className="text-white font-medium">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Separator className="bg-neutral-700" />

                      {/* Order Totals */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-neutral-400">
                          <span>Subtotal</span>
                          <span>{formatPrice(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-neutral-400">
                          <span>Shipping</span>
                          <span>
                            {shippingCost === 0
                              ? "Free"
                              : formatPrice(shippingCost)}
                          </span>
                        </div>
                        <div className="flex justify-between text-neutral-400">
                          <span>Tax</span>
                          <span>{formatPrice(tax)}</span>
                        </div>
                        <Separator className="bg-neutral-700" />
                        <div className="flex justify-between text-white font-bold text-lg">
                          <span>Total</span>
                          <span>{formatPrice(total)}</span>
                        </div>
                      </div>

                      {/* Free Shipping Badge */}
                      {subtotal > 100 && (
                        <Badge className="w-full justify-center bg-green-600 text-white">
                          ✓ Free Shipping Applied
                        </Badge>
                      )}

                      {/* Place Order Button */}
                      <Button
                        type="submit"
                        disabled={loading || items.length === 0}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3"
                      >
                        {loading
                          ? "Processing..."
                          : `Place Order - ${formatPrice(total)}`}
                      </Button>

                      <div className="text-center">
                        <Link
                          href="/cart"
                          className="text-neutral-400 hover:text-white text-sm"
                        >
                          ← Back to Cart
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
