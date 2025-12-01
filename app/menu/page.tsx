import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FullMenu from "@/components/full-menu"

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <FullMenu />
      <Footer />
    </main>
  )
}
