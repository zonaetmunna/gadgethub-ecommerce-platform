"use client"

import type React from "react"

import { CartSheet } from "@/components/cart/cart-sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCartStore } from "@/lib/store/cart-store"
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs"
import { AnimatePresence, motion } from "framer-motion"
import {
  Heart,
  Menu,
  Package,
  Search,
  ShoppingCart,
  Store,
  User,
  X
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface SearchResult {
  id: string
  name: string
  slug: string
  price: number
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const router = useRouter()
  const { isSignedIn, user } = useUser()
  const { getTotalItems } = useCartStore()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery("")
      setSearchResults([])
    }
  }

  const handleSearchChange = async (query: string) => {
    setSearchQuery(query)
    
    if (query.trim().length > 2) {
      setIsSearching(true)
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
        if (response.ok) {
          const results = await response.json()
          setSearchResults(results.slice(0, 5)) // Show max 5 results
        }
      } catch (error) {
        console.error("Search error:", error)
      } finally {
        setIsSearching(false)
      }
    } else {
      setSearchResults([])
    }
  }

  const totalItems = getTotalItems()

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-neutral-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Store className="text-white font-bold h-6 w-6" />
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                GadgetHub
              </span>
              <p className="text-xs text-neutral-400 -mt-1">Tech Store</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-neutral-300 hover:text-white transition-colors font-medium">
              Products
            </Link>
            <Link href="/categories" className="text-neutral-300 hover:text-white transition-colors font-medium">
              Categories
            </Link>
            <Link href="/brands" className="text-neutral-300 hover:text-white transition-colors font-medium">
              Brands
            </Link>
          </div>

          {/* Enhanced Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-lg mx-8 relative">
            <form onSubmit={handleSearch} className="w-full relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search products, brands, categories..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-12 pr-4 py-3 bg-neutral-900/50 border-neutral-700 text-white placeholder-neutral-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl"
              />
              
              {/* Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-neutral-900/95 backdrop-blur-sm border border-neutral-700 rounded-xl mt-2 py-2 z-50 shadow-2xl">
                  {searchResults.map((result) => (
                    <Link
                      key={result.id}
                      href={`/products/${result.slug}`}
                      className="flex items-center px-4 py-3 hover:bg-neutral-800/50 transition-colors"
                      onClick={() => {
                        setSearchResults([])
                        setSearchQuery("")
                      }}
                    >
                      <div className="flex items-center space-x-4 w-full">
                        <div className="w-10 h-10 bg-neutral-700 rounded-lg flex items-center justify-center">
                          <Package className="h-5 w-5 text-neutral-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium">{result.name}</p>
                          <p className="text-blue-400 text-sm font-semibold">${result.price}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Authenticated User Actions */}
            {isSignedIn && (
              <div className="hidden md:flex items-center space-x-2">
                {/* Wishlist */}
                <Link href="/wishlist">
                  <Button variant="ghost" size="icon" className="text-neutral-300 hover:text-red-400 hover:bg-red-400/10 transition-colors">
                    <Heart className="h-5 w-5" />
                  </Button>
                </Link>
                
                {/* Orders */}
                <Link href="/orders">
                  <Button variant="ghost" size="icon" className="text-neutral-300 hover:text-blue-400 hover:bg-blue-400/10 transition-colors">
                    <Package className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            )}

            {/* Cart */}
            <CartSheet>
              <Button variant="ghost" size="icon" className="relative text-neutral-300 hover:text-white hover:bg-white/10 transition-colors">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center p-0 bg-blue-600 text-white text-xs font-bold">
                    {totalItems > 99 ? "99+" : totalItems}
                  </Badge>
                )}
              </Button>
            </CartSheet>

            {/* User Authentication */}
            {isSignedIn ? (
              <div className="flex items-center space-x-3">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-white text-sm font-medium">
                    {user?.firstName || "User"}
                  </span>
                  <span className="text-neutral-400 text-xs">
                    {user?.emailAddresses[0]?.emailAddress}
                  </span>
                </div>
                <UserButton 
                  afterSignOutUrl="/"
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10",
                      userButtonTrigger: "focus:shadow-none"
                    }
                  }}
                />
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <SignInButton mode="modal">
                  <Button variant="ghost" className="text-neutral-300 hover:text-white border border-neutral-700 hover:border-neutral-600">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6">
                    Sign Up
                  </Button>
                </SignUpButton>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-neutral-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-800 py-4"
            >
              <div className="space-y-4">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="relative px-4">
                  <Search className="absolute left-7 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-12 bg-neutral-900/50 border-neutral-700 text-white placeholder-neutral-400 rounded-xl"
                  />
                </form>

                {/* Mobile Navigation Links */}
                <div className="space-y-1 px-4">
                  <Link 
                    href="/products" 
                    className="block py-3 text-neutral-300 hover:text-white transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Products
                  </Link>
                  <Link 
                    href="/categories" 
                    className="block py-3 text-neutral-300 hover:text-white transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Categories
                  </Link>
                  <Link 
                    href="/brands" 
                    className="block py-3 text-neutral-300 hover:text-white transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Brands
                  </Link>
                </div>

                {/* Mobile User Menu */}
                {isSignedIn ? (
                  <div className="space-y-1 px-4 pt-4 border-t border-neutral-800">
                    <Link 
                      href="/profile" 
                      className="flex items-center space-x-3 py-3 text-neutral-300 hover:text-white transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="h-5 w-5" />
                      <span>Profile</span>
                    </Link>
                    <Link 
                      href="/orders" 
                      className="flex items-center space-x-3 py-3 text-neutral-300 hover:text-white transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Package className="h-5 w-5" />
                      <span>Orders</span>
                    </Link>
                    <Link 
                      href="/wishlist" 
                      className="flex items-center space-x-3 py-3 text-neutral-300 hover:text-white transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Heart className="h-5 w-5" />
                      <span>Wishlist</span>
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3 px-4 pt-4 border-t border-neutral-800">
                    <SignInButton mode="modal">
                      <Button variant="ghost" className="w-full justify-start text-neutral-300 hover:text-white border border-neutral-700">
                        Sign In
                      </Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Sign Up
                      </Button>
                    </SignUpButton>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
