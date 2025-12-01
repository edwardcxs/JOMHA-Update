"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-black mb-4 md:text-5xl">Contact Us</h2>
          <p className="text-gray-600 text-xl font-medium">Get in touch for inquiries</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex flex-col space-y-[15px]">
            {[
              {
                icon: MapPin,
                title: "Location",
                content: "above Blackberry Showroom, Gaffur Colony, Chandrapur, Udit Nagar, Rourkela, Odisha 769012",
              },
              { icon: Phone, title: "Phone", content: "+91 82603 72068" },
              { icon: Mail, title: "Email", content: "jomhatribalcuisine@gmail.com" },
              { icon: Clock, title: "Hours", content: "All Day 11AM - 10PM" },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="p-6 rounded-lg bg-zinc-100 transition-all duration-300 hover:bg-white hover:shadow-xl hover:scale-105 hover:border-2 hover:border-[#8B2E2E]/30 group cursor-pointer"
                >
                  <div className="flex items-start">
                    <Icon className="w-8 h-8 mr-4 flex-shrink-0 text-background transition-all duration-300 group-hover:text-[#8B2E2E] group-hover:scale-125 group-hover:rotate-12" />
                    <div>
                      <h4 className="text-lg text-black mb-1 font-semibold transition-colors duration-300 group-hover:text-[#8B2E2E]">
                        {item.title}
                      </h4>
                      <p className="text-base text-gray-600">{item.content}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="embed-map-responsive w-full">
            <div className="embed-map-container">
              <iframe
                className="embed-map-frame"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=jomha&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                aria-label="Restaurant location on Google Maps"
              />
            </div>
            <style>{`
              .embed-map-responsive {
                position: relative;
                text-align: right;
                width: 100%;
                height: 0;
                padding-bottom: 66.66666666666666%;
              }
              .embed-map-container {
                overflow: hidden;
                background: none !important;
                width: 100%;
                height: 100%;
                position: absolute;
                top: 0;
                left: 0;
              }
              .embed-map-frame {
                width: 100% !important;
                height: 100% !important;
                position: absolute;
                top: 0;
                left: 0;
              }
            `}</style>
          </div>
        </div>
      </div>
    </section>
  )
}
