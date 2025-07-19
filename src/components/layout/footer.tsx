import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <span className="text-xl font-bold text-white">GadgetHub</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Your trusted destination for premium mobile accessories. Quality products, unbeatable prices, and
              exceptional service.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/products" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                All Products
              </Link>
              <Link href="/categories" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Categories
              </Link>
              <Link href="/brands" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Brands
              </Link>
              <Link href="/deals" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Special Deals
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Customer Service</h3>
            <div className="space-y-2">
              <Link href="/contact" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Contact Us
              </Link>
              <Link href="/shipping" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Shipping Info
              </Link>
              <Link href="/returns" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Returns & Exchanges
              </Link>
              <Link href="/warranty" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                Warranty
              </Link>
              <Link href="/faq" className="block text-neutral-400 hover:text-white transition-colors text-sm">
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-neutral-400" />
                <span className="text-neutral-400 text-sm">support@gadgethub.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-neutral-400" />
                <span className="text-neutral-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-neutral-400" />
                <span className="text-neutral-400 text-sm">123 Tech Street, Digital City, DC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-neutral-400 text-sm">© 2024 GadgetHub. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-neutral-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-neutral-400 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-neutral-400 hover:text-white transition-colors text-sm">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
