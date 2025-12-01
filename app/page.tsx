import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import GallerySection from "@/components/gallery-section"
import GuestsSection from "@/components/guests-section"
import AchievementsSection from "@/components/achievements-section"
import EventsSection from "@/components/events-section"
import MenuSection from "@/components/menu-section"
import TestimonialsSection from "@/components/testimonials-section"
import ContactSection from "@/components/contact-section"
import ContributionSection from "@/components/contribution-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <GuestsSection />
      <AchievementsSection />
      <ContributionSection />
      <EventsSection />
      <MenuSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
