"use client"

import { cn } from "@/lib/utils"

interface WarliPatternProps {
  className?: string
}

export function WarliPattern({ className }: WarliPatternProps) {
  return (
    <svg
      viewBox="0 0 1200 800"
      className={cn("absolute inset-0 w-full h-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Define patterns */}
      <defs>
        <pattern id="warli-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="2" fill="white" opacity="0.15" />
        </pattern>

        <filter id="warli-glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background pattern */}
      <rect width="1200" height="800" fill="url(#warli-dots)" />

      {/* Top left tribal motif */}
      <g opacity="0.15" transform="translate(100, 80)">
        {/* Concentric circles */}
        <circle cx="0" cy="0" r="60" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="45" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="30" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="15" fill="white" />

        {/* Radiating lines */}
        <line x1="0" y1="0" x2="0" y2="-65" stroke="white" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="65" y2="0" stroke="white" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="0" y2="65" stroke="white" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="-65" y2="0" stroke="white" strokeWidth="1.5" />

        {/* Diagonal rays */}
        <line x1="0" y1="0" x2="46" y2="-46" stroke="white" strokeWidth="1" />
        <line x1="0" y1="0" x2="46" y2="46" stroke="white" strokeWidth="1" />
        <line x1="0" y1="0" x2="-46" y2="46" stroke="white" strokeWidth="1" />
        <line x1="0" y1="0" x2="-46" y2="-46" stroke="white" strokeWidth="1" />
      </g>

      {/* Top right tribal motif */}
      <g opacity="0.12" transform="translate(1100, 120)">
        {/* Concentric circles */}
        <circle cx="0" cy="0" r="50" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="35" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="20" fill="none" stroke="white" strokeWidth="1.5" />

        {/* Horizontal and vertical lines */}
        <line x1="-55" y1="0" x2="55" y2="0" stroke="white" strokeWidth="1" />
        <line x1="0" y1="-55" x2="0" y2="55" stroke="white" strokeWidth="1" />

        {/* Diamond pattern inside */}
        <polygon points="0,-15 15,0 0,15 -15,0" fill="none" stroke="white" strokeWidth="1" />
      </g>

      {/* Bottom left tribal elements */}
      <g opacity="0.15" transform="translate(80, 700)">
        {/* Triangle pattern */}
        <polygon points="0,0 30,-50 60,0 30,50" fill="none" stroke="white" strokeWidth="1.5" />
        <polygon points="15,10 35,-20 55,10 35,40" fill="none" stroke="white" strokeWidth="1" />

        {/* Circles at corners */}
        <circle cx="0" cy="0" r="8" fill="none" stroke="white" strokeWidth="1" />
        <circle cx="60" cy="0" r="8" fill="none" stroke="white" strokeWidth="1" />
        <circle cx="30" cy="50" r="8" fill="none" stroke="white" strokeWidth="1" />
      </g>

      {/* Bottom right tribal motif */}
      <g opacity="0.12" transform="translate(1050, 680)">
        {/* Geometric grid */}
        <rect x="0" y="0" width="80" height="80" fill="none" stroke="white" strokeWidth="1.5" />
        <rect x="10" y="10" width="60" height="60" fill="none" stroke="white" strokeWidth="1" />
        <rect x="20" y="20" width="40" height="40" fill="none" stroke="white" strokeWidth="1" />

        {/* Diagonal crosses */}
        <line x1="0" y1="0" x2="80" y2="80" stroke="white" strokeWidth="1" />
        <line x1="80" y1="0" x2="0" y2="80" stroke="white" strokeWidth="1" />
      </g>

      {/* Center left decorative element */}
      <g opacity="0.1" transform="translate(60, 400)">
        <circle cx="0" cy="0" r="40" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="25" fill="none" stroke="white" strokeWidth="1" />
        <circle cx="0" cy="0" r="10" fill="white" />

        {/* Radiating pattern */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * Math.PI * 2) / 8
          const x1 = Math.cos(angle) * 10
          const y1 = Math.sin(angle) * 10
          const x2 = Math.cos(angle) * 45
          const y2 = Math.sin(angle) * 45
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="1" />
          )
        })}
      </g>

      {/* Right side decorative pattern */}
      <g opacity="0.1" transform="translate(1140, 350)">
        <circle cx="0" cy="0" r="35" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="20" fill="none" stroke="white" strokeWidth="1" />

        {/* Zigzag pattern */}
        <polyline points="0,-40 10,-30 0,-20 -10,-30 0,-40" fill="none" stroke="white" strokeWidth="1" />
        <polyline points="0,0 15,-15 30,-0 15,15 0,0" fill="none" stroke="white" strokeWidth="1" />
        <polyline points="0,40 10,30 0,20 -10,30 0,40" fill="none" stroke="white" strokeWidth="1" />
      </g>
    </svg>
  )
}
