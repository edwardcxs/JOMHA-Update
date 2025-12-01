"use client"
import { WordRotate } from "./word-rotate-demo"
import { SparklesText } from "@/registry/magicui/sparkles-text"
import { SocialIcon } from "react-social-icons"
import { Dock } from "@/registry/magicui/dock"
import { Highlighter } from "@/registry/magicui/highlighter"

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full min-h-screen overflow-hidden bg-[#800000] pt-16">
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-40 animate-pulse"
        style={{ animationDuration: "6s" }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-40 animate-pulse"
        style={{ animationDuration: "8s" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        {/* Top tagline */}
        <div className="mb-8 animate-fade-in-scale">
          <span
            className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium transition-all duration-300 hover:bg-white/20 hover:border-white/40"
            style={{ fontFamily: "Geist" }}
          >
            Welcome to Culinary Excellence
          </span>
        </div>

        {/* Main heading with word rotation and sparkles - keeping original font */}
        <div className="mb-8 text-center animate-slide-up">
          <div className="flex flex-col items-center gap-4 mb-6">
            <h1
              className="text-8xl sm:text-9xl lg:text-10xl font-bold tracking-tighter leading-tight"
              style={{ fontFamily: "Geist" }}
            >
              <SparklesText>
                <WordRotate className="text-white" words={["JOMHA", "जोमहा", "𑢮𑢩𑢶𑢡𑢤𑢡"]} duration={3500} />
              </SparklesText>
            </h1>
            <div className="w-24 bg-gradient-to-r from-white/0 via-white to-white/0 rounded-full animate-glow h-px leading-8 font-bold text-lg border-0" />
          </div>

          <p
            className="text-lg sm:text-xl text-white max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            Authentic{" "}
            <Highlighter action="highlight" color="#FFD700">
              Tribal Cuisine
            </Highlighter>{" "}
            Restaurant | Experience the rich heritage and authentic flavors of traditional tribal cooking
          </p>
        </div>

        <div
          className="mt-12 opacity-0 animate-fade-in"
          style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
        >
          <Dock>
            <div className="hover:scale-110 transition-transform duration-300">
              <SocialIcon
                url="https://facebook.com/jomha"
                bgColor="#1877F2"
                fgColor="#ffffff"
                style={{ width: 36, height: 36 }}
                target="_blank"
              />
            </div>
            <div className="hover:scale-110 transition-transform duration-300">
              <SocialIcon
                url="https://www.instagram.com/jomha.restro"
                bgColor="#E4405F"
                fgColor="#ffffff"
                style={{ width: 36, height: 36 }}
                target="_blank"
              />
            </div>
            <div className="hover:scale-110 transition-transform duration-300">
              <SocialIcon
                url="https://wa.me/1234567890"
                network="whatsapp"
                bgColor="#25D366"
                fgColor="#ffffff"
                style={{ width: 36, height: 36 }}
                target="_blank"
              />
            </div>
          </Dock>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          <div className="flex flex-col items-center gap-2 animate-bounce" style={{ animationDuration: "2s" }}>
            <span className="text-sm text-white">Scroll to explore</span>
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
