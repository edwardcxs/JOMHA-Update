"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface Sparkle {
  id: string
  x: number
  y: number
}

export function SparklesText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newSparkle: Sparkle = {
        id: `${Date.now()}-${Math.random()}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setSparkles((prev) => [...prev, newSparkle].slice(-20))
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>

      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="absolute pointer-events-none animate-sparkle"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            animation: "sparkle 0.8s ease-out forwards",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path
              d="M8 0L9.5 6.5H16L10.75 10.25L12.25 16L8 12.25L3.75 16L5.25 10.25L0 6.5H6.5L8 0Z"
              fill="currentColor"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}
