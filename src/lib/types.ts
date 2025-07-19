import type { Product, Category, Brand, Order, OrderItem, User, CartItem, ProductImage, Review } from "@prisma/client"

export type ProductWithDetails = Product & {
  category: Category
  brand: Brand
  images: ProductImage[]
  reviews: (Review & { user: User })[]
  _count: {
    reviews: number
  }
}

export type CartItemWithProduct = CartItem & {
  product: ProductWithDetails
}

export type OrderWithItems = Order & {
  items: (OrderItem & {
    product: Product
  })[]
}

export type OrderWithDetails = Order & {
  user: User
  items: (OrderItem & {
    product: Product & {
      images: ProductImage[]
    }
  })[]
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface CheckoutFormData {
  email: string
  firstName: string
  lastName: string
  phone: string
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  sameAsShipping: boolean
}

export interface CartStore {
  items: CartItemWithProduct[]
  addItem: (product: ProductWithDetails, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export interface CheckoutData {
  shippingName: string
  shippingEmail: string
  shippingPhone: string
  shippingAddress: string
  shippingCity: string
  shippingState: string
  shippingZip: string
  paymentMethod: string
}

export interface FilterParams {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  search?: string
  page?: number
  limit?: number
}

export interface SearchParams {
  category?: string
  brand?: string
  search?: string
  sort?: string
  page?: string
  minPrice?: string
  maxPrice?: string
  featured?: string
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  pages: number
}

export interface ProductsResponse {
  products: ProductWithDetails[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface DashboardStats {
  totalProducts: number
  totalOrders: number
  totalUsers: number
  totalRevenue: number
  recentOrders: OrderWithDetails[]
  topProducts: ProductWithDetails[]
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}
