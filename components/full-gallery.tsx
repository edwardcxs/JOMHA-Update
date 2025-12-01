"use client"

import { useState } from "react"
import Image from "next/image"

const galleryImages = [
  {
    id: 1,
    alt: "Guest in traditional tribal attire at JOMHA Restaurant",
    src: "/images/img-9056.webp",
  },
  {
    id: 2,
    alt: "JOMHA Restaurant team members",
    src: "/images/img-9103.webp",
  },
  {
    id: 3,
    alt: "Running Notations event at JOMHA Restaurant",
    src: "/images/img-0458.webp",
  },
  {
    id: 4,
    alt: "JOMHA Restaurant team in traditional attire with tribal mural",
    src: "/images/img-9880.jpeg",
  },
  {
    id: 5,
    alt: "Guests dining experience at JOMHA Restaurant",
    src: "/images/img-0701.jpeg",
  },
  {
    id: 6,
    alt: "JOMHA Restaurant kitchen staff team",
    src: "/images/img-0709.jpeg",
  },
  {
    id: 7,
    alt: "Chef preparing authentic tribal cuisine",
    src: "/images/img-0699.jpeg",
  },
  {
    id: 8,
    alt: "JOMHA Restaurant team outdoor gathering",
    src: "/images/img-0717.jpeg",
  },
  {
    id: 9,
    alt: "Community outreach program with children",
    src: "/images/img-0905.webp",
  },
  {
    id: 10,
    alt: "Chef presenting freshly baked pastries",
    src: "/images/img-0718.jpeg",
  },
  {
    id: 11,
    alt: "Traditional tribal dining with authentic tableware",
    src: "/images/img-0778.webp",
  },
  {
    id: 12,
    alt: "Family celebrating at JOMHA with tribal mural backdrop",
    src: "/images/img-9663.webp",
  },
  {
    id: 13,
    alt: "JOMHA Restaurant team with distinguished guest",
    src: "/images/img-0714.jpeg",
  },
  {
    id: 14,
    alt: "Running Notation event group photo at JOMHA Restaurant with tribal Warli art",
    src: "/images/img-0464.webp",
  },
  {
    id: 15,
    alt: "Music and gathering event at JOMHA Restaurant with tribal Warli art decor",
    src: "/images/img-0366.webp",
  },
  {
    id: 16,
    alt: "Chef presenting dining experience to guests at JOMHA Restaurant",
    src: "/images/img-0700.jpeg",
  },
  {
    id: 17,
    alt: "Staff member in traditional tribal attire serving authentic tribal food at JOMHA",
    src: "/images/s2np7oqvaj3iqtrip3ma.webp",
  },
  {
    id: 18,
    alt: "Guests group photo at JOMHA Restaurant with Warli art decorated walls",
    src: "/images/img-3538.webp",
  },
  {
    id: 19,
    alt: "Guests enjoying communal dining experience at JOMHA Restaurant",
    src: "/images/img-3537.webp",
  },
  {
    id: 20,
    alt: "JOMHA Restaurant exterior entrance with tribal Warli art signage and menu board",
    src: "/images/yeehiks6vnkssyxmgydg.webp",
  },
  {
    id: 21,
    alt: "Live acoustic music performance at JOMHA Restaurant with cultural ambiance",
    src: "/images/img-3542.webp",
  },
  {
    id: 22,
    alt: "JOMHA Restaurant elegant dining area with golden Warli art walls and traditional decor",
    src: "/images/img-3539.webp",
  },
]

export default function FullGallery() {
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null)

  const selectedImage = galleryImages.find((img) => img.id === selectedImageId)

  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-black mb-4 md:text-5xl">Our Photo Gallery</h1>
          <p className="text-gray-600 font-medium text-xl">
            Explore the beauty of our culinary creations, events, and vibrant atmosphere
          </p>
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImageId(null)}
          >
            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <div className="bg-gray-300 rounded-lg overflow-hidden h-96 md:h-[600px] relative">
                <Image
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <p className="text-white text-center mt-4 font-semibold">{selectedImage.alt}</p>
              <button
                onClick={() => setSelectedImageId(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 text-3xl font-bold"
              >
                ×
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImageId(image.id)}
              className="group relative overflow-hidden rounded-lg bg-gray-200 h-64 cursor-pointer hover:shadow-lg transition-all duration-300"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 font-semibold transition-opacity duration-300">
                  View Image
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Info Text */}
        <div className="text-center mt-16">
          <p className="text-gray-600 font-medium">
            Click on any image to view it in full size. Experience the authentic tribal cuisine and vibrant atmosphere
            at Jomha.
          </p>
        </div>
      </div>
    </section>
  )
}
