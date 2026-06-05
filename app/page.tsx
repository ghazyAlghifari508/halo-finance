import { Navbar } from "@/components/halo/navbar"
import { HeroSection } from "@/components/halo/hero-section"
import { InfoSection } from "@/components/halo/info-section"
import { BackedBySection } from "@/components/halo/backed-by-section"
import { UseCasesSection } from "@/components/halo/use-cases-section"
import { HowItWorksSection } from "@/components/halo/how-it-works-section"
import { StatsSection } from "@/components/halo/stats-section"
import { FaqSection } from "@/components/halo/faq-section"
import { CtaFooterSection } from "@/components/halo/cta-footer-section"

export default function Page() {
  return (
    <main className="flex flex-col bg-[#F5F5F5]">
      <div className="relative h-screen flex flex-col overflow-hidden">
        <Navbar />
        <HeroSection />
      </div>
      <InfoSection />
      <BackedBySection />
      <UseCasesSection />
      <HowItWorksSection />
      <StatsSection />
      <FaqSection />
      <CtaFooterSection />
    </main>
  )
}
