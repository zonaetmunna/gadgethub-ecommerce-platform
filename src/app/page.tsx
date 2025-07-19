import { BrandShowcase } from "@/components/home/brand-showcase"
import { CategoryShowcase } from "@/components/home/category-showcase"
import { FeaturedProducts } from "@/components/home/featured-products"
import { HeroSection } from "@/components/home/hero-section"
import { NewsletterSection } from "@/components/home/newsletter-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <HeroSection />
        <FeaturedProducts />
        <CategoryShowcase />
        <BrandShowcase />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
    </>
  )
}
