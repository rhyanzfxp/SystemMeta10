import HeroBanner from '@/views/components/meta10/hero-banner'
import AboutSection from '@/views/components/meta10/about-section'
import MaterialsSection from '@/views/components/meta10/materials-section'
import FreeContentSection from '@/views/components/meta10/free-content-section'
import ProductsSection from '@/views/components/meta10/products-section'
import PricingSection from '@/views/components/meta10/pricing-section'
import YouTubeSection from '@/views/components/meta10/youtube-section'
import TestimonialsSection from '@/views/components/meta10/testimonials-section'
import FinalCTA from '@/views/components/meta10/final-cta'

export default function Home() {
  return (
    <>
      <HeroBanner />
      <AboutSection />
      <MaterialsSection />
      <FreeContentSection />
      <ProductsSection />
      <PricingSection />
      <YouTubeSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  )
}
