"use client"

import type React from "react"

import Image from "next/image"

export default function EventsSection() {
  const handleContactClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="events" className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">Celebrate Your Special Day With Us</h2>
          <p className="text-gray-600 text-xl font-medium my-0">
            Create unforgettable memories in an authentic tribal atmosphere
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: "Birthday Party",
              desc: "Make your celebration special",
              src: "/images/event-birthday.jpg",
            },
            {
              title: "Social Events Party",
              desc: "Host memorable gatherings",
              src: "/images/event-social.jpg",
            },
            {
              title: "Marriage Party",
              desc: "Celebrate your love story",
              src: "/images/event-marriage.jpg",
            },
          ].map((event, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 group cursor-pointer"
            >
              <div className="h-56 bg-gray-300 flex items-center justify-center overflow-hidden">
                <Image
                  src={event.src || "/placeholder.svg"}
                  alt={event.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-white">
                <h3 className="text-xl text-black mb-2 font-medium transition-colors duration-300 group-hover:text-[#8B2E2E]">
                  {event.title}
                </h3>
                <p className="text-gray-600">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleContactClick}
            className="px-8 py-3 bg-[#8B2E2E] hover:bg-[#6B2323] text-white font-semibold rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl hover:-translate-y-1"
          >
            {"Contact Us"}
          </button>
        </div>
      </div>
    </section>
  )
}
