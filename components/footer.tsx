"use client"

import type React from "react"

import { Facebook, Instagram } from "lucide-react"

export default function Footer() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <footer className="bg-[#800000] text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-8 pb-8 border-b border-white/20">
          <div>
            <h3 className="text-2xl font-bold mb-4">JOMHA</h3>
            <p className="text-white/80 text-base font-medium">
              Experience authentic tribal cuisine and cultural heritage in every dish we serve.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-white/80 text-sm font-medium">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleSmoothScroll(e, "#about")}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a href="/menu" className="hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, "#contact")}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Contact Info</h4>
            <ul className="space-y-2 text-white/80 text-sm font-medium">
              <li>Udit Nagar, Rourkela</li>
              <li>Odisha 769012</li>
              <li>Phone: +91 82603 72068</li>
              <li>Email: jomhatribalcuisine@gmail.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/20 hover:bg-white/40 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/20 hover:bg-white/40 rounded flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <p className="text-white/60 mt-4 font-medium text-sm">All Day 11AM - 10PM</p>
          </div>
        </div>

        <div className="text-center text-white/70 text-sm">
          © 2025 JOMHA Restaurant. All rights reserved. | Developed With ❤️ By{" "}
          <a
            href="https://kindo-brutal-flow.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors font-semibold"
          >
            Edward Kindo
          </a>{" "}
          &{" "}
          <a
            href="https://www.instagram.com/atty_a30/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors font-semibold"
          >
            Atish Niketan
          </a>
        </div>
      </div>
    </footer>
  )
}
