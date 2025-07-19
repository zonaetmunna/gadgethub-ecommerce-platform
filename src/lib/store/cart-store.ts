import { create } from "zustand"
import { persist } from "zustand/middleware"

interface CartProduct {
  id: string
  name: string
  price: number
  stock: number
  images: Array<{
    url: string
    alt?: string
    isPrimary: boolean
  }>
  brand: {
    name: string
  }
  category: {
    name: string
  }
}

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  image: string
  quantity: number
  slug: string
  product: CartProduct
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  syncWithServer: boolean
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  setIsOpen: (isOpen: boolean) => void
  syncCartFromServer: () => Promise<void>
  setSyncWithServer: (sync: boolean) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      syncWithServer: false,

      addItem: async (item) => {
        const items = get().items
        const existingItem = items.find((i) => i.productId === item.productId)

        if (existingItem) {
          set({
            items: items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i,
            ),
          })
        } else {
          set({
            items: [...items, { ...item, quantity: item.quantity || 1 }],
          })
        }

        // Sync with server if user is signed in
        if (get().syncWithServer) {
          try {
            await fetch("/api/cart", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                productId: item.productId,
                quantity: item.quantity || 1,
              }),
            })
          } catch (error) {
            console.error("Failed to sync cart with server:", error)
          }
        }
      },

      removeItem: async (productId) => {
        set({
          items: get().items.filter((item) => item.productId !== productId),
        })

        // Sync with server
        if (get().syncWithServer) {
          try {
            await fetch(`/api/cart?productId=${productId}`, {
              method: "DELETE",
            })
          } catch (error) {
            console.error("Failed to sync cart removal with server:", error)
          }
        }
      },

      updateQuantity: async (productId, quantity) => {
        if (quantity <= 0) {
          await get().removeItem(productId)
          return
        }

        set({
          items: get().items.map((item) => (item.productId === productId ? { ...item, quantity } : item)),
        })

        // Sync with server
        if (get().syncWithServer) {
          try {
            await fetch("/api/cart", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ productId, quantity }),
            })
          } catch (error) {
            console.error("Failed to sync cart update with server:", error)
          }
        }
      },

      clearCart: () => {
        set({ items: [] })
        
        // Clear server cart too
        if (get().syncWithServer) {
          try {
            fetch("/api/cart", { method: "DELETE" })
          } catch (error) {
            console.error("Failed to clear server cart:", error)
          }
        }
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      setIsOpen: (isOpen) => {
        set({ isOpen })
      },

      setSyncWithServer: (sync) => {
        set({ syncWithServer: sync })
      },

      syncCartFromServer: async () => {
        try {
          const response = await fetch("/api/cart")
          if (response.ok) {
            const serverCartItems = await response.json()
            
            // Transform server cart items to client format
            const clientItems = serverCartItems.map((serverItem: {
              id: string
              productId: string
              quantity: number
              product: {
                id: string
                name: string
                price: number
                slug: string
                stock: number
                images: Array<{ url: string; alt?: string; isPrimary: boolean }>
                brand: { name: string }
                category: { name: string }
              }
            }) => ({
              id: serverItem.id,
              productId: serverItem.productId,
              name: serverItem.product.name,
              price: Number(serverItem.product.price),
              image: serverItem.product.images[0]?.url || "",
              quantity: serverItem.quantity,
              slug: serverItem.product.slug || "",
              product: {
                id: serverItem.product.id,
                name: serverItem.product.name,
                price: Number(serverItem.product.price),
                stock: serverItem.product.stock,
                images: serverItem.product.images,
                brand: serverItem.product.brand,
                category: serverItem.product.category,
              },
            }))
            
            set({ items: clientItems, syncWithServer: true })
          }
        } catch (error) {
          console.error("Failed to sync cart from server:", error)
        }
      },
    }),
    {
      name: "cart-storage",
    },
  ),
)
