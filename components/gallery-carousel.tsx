"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    alt: "Woman in traditional tribal attire at JOMHA Restaurant",
    src: "/images/img-9056.webp",
  },
  {
    id: 2,
    alt: "JOMHA Restaurant staff team photo",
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
    alt: "Guests dining at JOMHA Restaurant",
    src: "/images/img-0701.jpeg",
  },
  {
    id: 6,
    alt: "JOMHA Restaurant kitchen staff team photo",
    src: "/images/img-0709.jpeg",
  },
  {
    id: 7,
    alt: "Chef preparing authentic tribal cuisine at JOMHA",
    src: "/images/img-0699.jpeg",
  },
  {
    id: 8,
    alt: "JOMHA Restaurant team outdoor group photo",
    src: "/images/img-0717.jpeg",
  },
  {
    id: 9,
    alt: "Community outreach program with children at JOMHA",
    src: "/images/img-0905.webp",
  },
  {
    id: 10,
    alt: "Chef showcasing pastry creations at JOMHA",
    src: "/images/img-0718.jpeg",
  },
  {
    id: 11,
    alt: "Traditional tribal dining experience at JOMHA",
    src: "/images/img-0778.webp",
  },
  {
    id: 12,
    alt: "Family enjoying traditional ambiance at JOMHA",
    src: "/images/img-9663.webp",
  },
  {
    id: 13,
    alt: "JOMHA Restaurant team with special guest",
    src: "/images/img-0714.jpeg",
  },
  {
    id: 14,
    alt: "Running Notation event group photo at JOMHA Restaurant with tribal decor",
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

export default function GalleryCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const goToPrevious = () => {
    setAutoPlay(false)
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const goToNext = () => {
    setAutoPlay(false)
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const goToSlide = (index: number) => {
    setAutoPlay(false)
    setCurrentIndex(index)
  }

  return (
    <div className="relative w-full h-[550px] bg-gray-200 rounded-lg overflow-hidden group">
      <div className="relative w-full h-full">
        {galleryImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === currentIndex}
            />
          </div>
        ))}
      </div>

      <button
        onClick={goToPrevious}
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={goToNext}
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {galleryImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
