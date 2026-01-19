import { Hero } from "@/components/hero"
import { ProjectsSection } from "@/components/projects-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { StickySection, StickySectionContainer } from "@/components/sticky-section"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <StickySectionContainer>
        <StickySection index={1}>
          <Hero />
        </StickySection>
        <StickySection index={2}>
          <ProjectsSection />
        </StickySection>
        <StickySection index={3}>
          <AboutSection />
        </StickySection>
        <StickySection index={4}>
          <ContactSection />
        </StickySection>
      </StickySectionContainer>
    </main>
  )
}
