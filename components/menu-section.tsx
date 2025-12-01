"use client"

import Link from "next/link"
import Image from "next/image"

export default function MenuSection() {
  const dishes = [
    {
      name: "Bamboo Biryani",
      desc: "Authentic tribal biryani with aromatic rice",
      image: "/images/bamboo.jpg", // Already has real image
    },
    {
      name: "Patra Poda",
      desc: "Fish wrapped in banana leaves and herbs",
      image: "/images/patra_poda.jpg", // Updated to use actual patra poda image
    },
    {
      name: "Handi Mansa",
      desc: "Slow-cooked mutton curry with tribal masala",
      image: "/images/handi-chicken.png",
    },
    {
      name: "Mudhi Mansa",
      desc: "Traditional tribal mutton curry with puffed rice",
      image: "/images/mudhi-mansa.jpeg", // Replace with actual image
    },
    {
      name: "Desi Chicken",
      desc: "Free-range chicken with tribal spices",
      image: "/images/desi-chicken.jpg", // Replace with actual image
    },
    {
      name: "Millet Special",
      desc: "Nutritious millet-based traditional dish",
      image: "/images/millet-special.jpg", // Replace with actual image
    },
  ]

  return (
    <section id="menu" className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">JOMHA Special</h2>
          <p className="text-gray-600 text-xl font-medium">Discover the authentic flavors of tribal cuisine</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {dishes.map((dish, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group cursor-pointer"
            >
              <div className="h-48 relative overflow-hidden">
                <Image
                  src={dish.image || "/placeholder.svg"}
                  alt={dish.name}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-white">
                <h3 className="text-xl text-black mb-2 font-medium transition-colors duration-300 group-hover:text-[#8B2E2E]">
                  {dish.name}
                </h3>
                <p className="text-gray-600">{dish.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/menu">
            <button className="px-8 py-3 border-2 border-[#8B2E2E] text-[#8B2E2E] hover:bg-[#8B2E2E] hover:text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1">
              View Full Menu
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
