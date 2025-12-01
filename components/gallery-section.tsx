"use client"

import Link from "next/link"
import GalleryCarousel from "./gallery-carousel"

export default function GallerySection() {
  return (
    <section id="gallery" className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">Our Photo Gallery</h2>
          <p className="text-gray-600 font-medium text-xl">
            Explore the beauty of our culinary creations, events, and vibrant atmosphere
          </p>
        </div>

        <GalleryCarousel />

        <div className="flex justify-center mt-8">
          <Link href="/gallery">
            <button className="px-8 py-3 border-2 border-[#8B2E2E] text-[#8B2E2E] hover:bg-[#8B2E2E] hover:text-white font-semibold rounded-lg transition-colors my-10">
              View More
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
