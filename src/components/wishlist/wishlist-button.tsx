"use client"

import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"
import { useUser } from "@clerk/nextjs"
import { Heart } from "lucide-react"
import { useEffect, useState } from "react"

interface WishlistButtonProps {
  productId: string
  className?: string
  variant?: "default" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
  showText?: boolean
}

interface WishlistItem {
  id: string
  productId: string
}

export function WishlistButton({ 
  productId, 
  className, 
  variant = "ghost", 
  size = "icon",
  showText = false 
}: WishlistButtonProps) {
  const [isInWishlist, setIsInWishlist] = useState(false)
  const [loading, setLoading] = useState(false)
  const { isSignedIn } = useUser()
  const { toast } = useToast()

  useEffect(() => {
    if (isSignedIn) {
      checkWishlistStatus()
    }
  }, [isSignedIn, productId])

  const checkWishlistStatus = async () => {
    try {
      const response = await fetch("/api/wishlist")
      if (response.ok) {
        const wishlistItems: WishlistItem[] = await response.json()
        const isInList = wishlistItems.some((item: WishlistItem) => item.productId === productId)
        setIsInWishlist(isInList)
      }
    } catch (error) {
      console.error("Error checking wishlist status:", error)
    }
  }

  const toggleWishlist = async () => {
    if (!isSignedIn) {
      toast({
        title: "Sign in required",
        description: "Please sign in to add items to your wishlist.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      if (isInWishlist) {
        // Remove from wishlist
        const response = await fetch(`/api/wishlist?productId=${productId}`, {
          method: "DELETE",
        })

        if (response.ok) {
          setIsInWishlist(false)
          toast({
            title: "Removed from wishlist",
            description: "The item has been removed from your wishlist.",
          })
        } else {
          throw new Error("Failed to remove from wishlist")
        }
      } else {
        // Add to wishlist
        const response = await fetch("/api/wishlist", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ productId }),
        })

        if (response.ok) {
          setIsInWishlist(true)
          toast({
            title: "Added to wishlist",
            description: "The item has been added to your wishlist.",
          })
        } else {
          const error = await response.json()
          throw new Error(error.error || "Failed to add to wishlist")
        }
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={toggleWishlist}
      disabled={loading}
      className={cn(
        "transition-colors",
        isInWishlist 
          ? "text-red-500 hover:text-red-600" 
          : "text-neutral-400 hover:text-red-500",
        className
      )}
    >
      <Heart 
        className={cn(
          "h-4 w-4",
          isInWishlist && "fill-current",
          showText && "mr-2"
        )}
      />
      {showText && (
        <span>
          {loading ? "..." : isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        </span>
      )}
    </Button>
  )
} 