/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { useCartStore } from "@/lib/store/cart-store";
import type { ProductWithDetails } from "@/lib/types";
import { calculateAverageRating, formatPrice } from "@/lib/utils";
import {
  Minus,
  Plus,
  RotateCcw,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProductDetailsProps {
  product: ProductWithDetails;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const averageRating = calculateAverageRating(product.reviews);
  const hasDiscount =
    product.comparePrice && product.comparePrice > product.price;

  const handleAddToCart = () => {
    const primaryImage =
      product.images.find((img: { isPrimary: any }) => img.isPrimary) ||
      product.images[0];

    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: primaryImage?.url || "/placeholder.svg?height=300&width=300",
      slug: product.slug,
      quantity,
      product: {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        stock: product.stock,
        images: product.images.map(
          (img: { url: any; alt: any; isPrimary: any }) => ({
            url: img.url,
            alt: img.alt || undefined,
            isPrimary: img.isPrimary,
          })
        ),
        brand: product.brand,
        category: product.category,
      },
    });

    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="aspect-square overflow-hidden rounded-lg bg-neutral-900">
          <Image
            src={
              product.images[selectedImage]?.url ||
              "/placeholder.svg?height=600&width=600"
            }
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>

        {product?.images?.length > 1 && (
          <div className="grid grid-cols-4 gap-4">
            {product?.images?.map((image: any, index: any) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                  selectedImage === index
                    ? "border-blue-500"
                    : "border-neutral-700"
                }`}
              >
                <Image
                  src={image.url || "/placeholder.svg"}
                  alt={image.alt || product.name}
                  width={150}
                  height={150}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="text-blue-400 border-blue-400">
              {product.brand.name}
            </Badge>
            {product.isFeatured && (
              <Badge className="bg-blue-600">Featured</Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{product.name}</h1>

          {/* Rating */}
          {product.reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(averageRating)
                        ? "text-yellow-400 fill-current"
                        : "text-neutral-600"
                    }`}
                  />
                ))}
              </div>
              <span className="text-neutral-400">
                {averageRating} ({product.reviews.length} reviews)
              </span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <>
              <span className="text-xl text-neutral-400 line-through">
                {formatPrice(product.comparePrice!)}
              </span>
              <Badge className="bg-red-600">
                Save{" "}
                {Math.round(
                  ((Number(product.comparePrice) - Number(product.price)) /
                    Number(product.comparePrice)) *
                    100
                )}
                %
              </Badge>
            </>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Description
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              {product.description}
            </p>
          </div>
        )}

        <Separator className="bg-neutral-800" />

        {/* Quantity & Add to Cart */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-white font-medium">Quantity:</span>
            <div className="flex items-center border border-neutral-700 rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="text-white hover:bg-neutral-800"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 text-white min-w-[3rem] text-center">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setQuantity(Math.min(product.stock, quantity + 1))
                }
                disabled={quantity >= product.stock}
                className="text-white hover:bg-neutral-800"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <span className="text-neutral-400 text-sm">
              {product.stock} in stock
            </span>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg"
            size="lg"
          >
            {product.stock === 0 ? (
              "Out of Stock"
            ) : (
              <>
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart - {formatPrice(Number(product.price) * quantity)}
              </>
            )}
          </Button>
        </div>

        <Separator className="bg-neutral-800" />

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 bg-neutral-900 rounded-lg">
            <Truck className="h-6 w-6 text-blue-400" />
            <div>
              <p className="text-white font-medium text-sm">Free Shipping</p>
              <p className="text-neutral-400 text-xs">On orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-neutral-900 rounded-lg">
            <Shield className="h-6 w-6 text-green-400" />
            <div>
              <p className="text-white font-medium text-sm">Warranty</p>
              <p className="text-neutral-400 text-xs">
                {product.warranty || "1 year"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-neutral-900 rounded-lg">
            <RotateCcw className="h-6 w-6 text-purple-400" />
            <div>
              <p className="text-white font-medium text-sm">Returns</p>
              <p className="text-neutral-400 text-xs">30-day return policy</p>
            </div>
          </div>
        </div>

        {/* Product Specs */}
        {(product.weight || product.dimensions || product.sku) && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Specifications
            </h3>
            <div className="bg-neutral-900 rounded-lg p-4 space-y-2">
              {product.sku && (
                <div className="flex justify-between">
                  <span className="text-neutral-400">SKU:</span>
                  <span className="text-white">{product.sku}</span>
                </div>
              )}
              {product.weight && (
                <div className="flex justify-between">
                  <span className="text-neutral-400">Weight:</span>
                  <span className="text-white">{product.weight} lbs</span>
                </div>
              )}
              {product.dimensions && (
                <div className="flex justify-between">
                  <span className="text-neutral-400">Dimensions:</span>
                  <span className="text-white">{product.dimensions}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
