"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { useUser } from "@clerk/nextjs";
import { Heart, Package, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface WishlistItem {
  id: string;
  productId: string;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    images: {
      url: string;
      alt: string | null;
      isPrimary: boolean;
    }[];
    category: {
      name: string;
    };
    brand: {
      name: string;
    };
  };
  createdAt: string;
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState<string | null>(null);
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const { addItem } = useCartStore();
  const { toast } = useToast();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push("/sign-in?redirect=/wishlist");
      return;
    }

    if (isSignedIn) {
      fetchWishlist();
    }
  }, [isSignedIn, isLoaded, router]);

  const fetchWishlist = async () => {
    try {
      const response = await fetch("/api/wishlist");
      if (response.ok) {
        const data = await response.json();
        setWishlistItems(data);
      } else {
        console.error("Failed to fetch wishlist");
      }
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    setRemoving(productId);
    try {
      const response = await fetch(`/api/wishlist?productId=${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setWishlistItems((items) =>
          items.filter((item) => item.productId !== productId)
        );
        toast({
          title: "Removed from wishlist",
          description: "The item has been removed from your wishlist.",
        });
      } else {
        throw new Error("Failed to remove from wishlist");
      }
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      toast({
        title: "Error",
        description: "Failed to remove item from wishlist.",
        variant: "destructive",
      });
    } finally {
      setRemoving(null);
    }
  };

  const addToCart = (product: WishlistItem["product"]) => {
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0]?.url || "",
      quantity: 1,
      slug: product.slug,
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        stock: product.stock,
        images: product.images.map((img) => ({
          url: img.url,
          alt: img.alt || undefined,
          isPrimary: img.isPrimary,
        })),
        brand: product.brand,
        category: product.category,
      },
    });

    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  if (!isLoaded || loading) {
    return (
      <>
        <main className="min-h-screen bg-black py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="animate-pulse">
                <div className="h-8 bg-neutral-800 rounded w-48 mb-4"></div>
                <div className="h-4 bg-neutral-800 rounded w-96 mb-8"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-80 bg-neutral-800 rounded-lg"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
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
                <Heart className="h-8 w-8 text-red-500" />
                My Wishlist
              </h1>
              <p className="text-neutral-400">
                {wishlistItems.length > 0
                  ? `${wishlistItems.length} ${
                      wishlistItems.length === 1 ? "item" : "items"
                    } saved for later`
                  : "Save your favorite products for later"}
              </p>
            </div>

            {wishlistItems.length === 0 ? (
              /* Empty State */
              <Card className="bg-neutral-900 border-neutral-800">
                <CardContent className="text-center py-16">
                  <Heart className="h-16 w-16 text-neutral-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Your wishlist is empty
                  </h3>
                  <p className="text-neutral-400 mb-6">
                    Start adding products you love to your wishlist
                  </p>
                  <Link href="/products">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Explore Products
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              /* Wishlist Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <Card
                    key={item.id}
                    className="bg-neutral-900 border-neutral-800 hover:border-neutral-700 transition-colors group"
                  >
                    <CardContent className="p-0">
                      {/* Product Image */}
                      <div className="relative aspect-square overflow-hidden rounded-t-lg">
                        <Link href={`/products/${item.product.slug}`}>
                          {item.product.images[0] ? (
                            <Image
                              src={item.product.images[0].url}
                              alt={item.product.name}
                              width={500}
                              height={500}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
                              <Package className="h-12 w-12 text-neutral-600" />
                            </div>
                          )}
                        </Link>

                        {/* Remove from Wishlist Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                          onClick={() => removeFromWishlist(item.productId)}
                          disabled={removing === item.productId}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>

                        {/* Stock Badge */}
                        {item.product.stock === 0 && (
                          <Badge className="absolute top-2 left-2 bg-red-600 text-white">
                            Out of Stock
                          </Badge>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        <div className="mb-2">
                          <Badge variant="secondary" className="text-xs mb-2">
                            {item.product.category.name}
                          </Badge>
                          <p className="text-xs text-neutral-500">
                            {item.product.brand.name}
                          </p>
                        </div>

                        <Link href={`/products/${item.product.slug}`}>
                          <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-2 mb-2">
                            {item.product.name}
                          </h3>
                        </Link>

                        <div className="flex items-center justify-between mb-4">
                          <span className="text-lg font-bold text-blue-400">
                            {formatPrice(item.product.price)}
                          </span>
                          <span className="text-sm text-neutral-400">
                            Stock: {item.product.stock}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                          <Button
                            onClick={() => addToCart(item.product)}
                            disabled={item.product.stock === 0}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-700 disabled:text-neutral-400"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            {item.product.stock === 0
                              ? "Out of Stock"
                              : "Add to Cart"}
                          </Button>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFromWishlist(item.productId)}
                            disabled={removing === item.productId}
                            className="w-full border-neutral-700 text-neutral-300 hover:text-white"
                          >
                            <Trash2 className="h-3 w-3 mr-2" />
                            {removing === item.productId
                              ? "Removing..."
                              : "Remove"}
                          </Button>
                        </div>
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
