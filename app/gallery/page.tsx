import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FullGallery from "@/components/full-gallery"

export const metadata = {
  title: "Our Photo Gallery | Jomha Restaurant",
  description:
    "Explore our complete photo gallery showcasing our culinary creations, events, and vibrant dining atmosphere.",
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-16">
        <FullGallery />
      </div>
      <Footer />
    </main>
  )
}
