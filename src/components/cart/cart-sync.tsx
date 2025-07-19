"use client"

import { useCartStore } from "@/lib/store/cart-store"
import { useUser } from "@clerk/nextjs"
import { useEffect } from "react"

export function CartSync() {
  const { isSignedIn, isLoaded } = useUser()
  const { syncCartFromServer, setSyncWithServer } = useCartStore()

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      // Enable server sync and sync cart from server
      setSyncWithServer(true)
      syncCartFromServer()
    } else if (isLoaded && !isSignedIn) {
      // Disable server sync when not signed in
      setSyncWithServer(false)
    }
  }, [isSignedIn, isLoaded, syncCartFromServer, setSyncWithServer])

  return null // This component doesn't render anything
} 