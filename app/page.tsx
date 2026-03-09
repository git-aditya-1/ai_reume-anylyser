import Navigation from "@/components/landing/navigation"
import HeroSection from "@/components/landing/hero-section"
import FeaturesSection from "@/components/landing/features-section"
import HowItWorksSection from "@/components/landing/how-it-works-section"
import MetricsSection from "@/components/landing/metrics-section"
import PricingSection from "@/components/landing/pricing-section"
import FooterSection from "@/components/landing/footer-section"

export default function Page() {
  return (
    <main className="bg-[#0B0F19] text-white min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <MetricsSection />
      <PricingSection />
      <FooterSection />
    </main>
  )
}
