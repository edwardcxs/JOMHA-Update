"use client"

import React from "react"

interface DockProps {
  children: React.ReactNode
  className?: string
}

interface DockItemProps {
  children: React.ReactNode
  href?: string
  icon?: React.ReactNode
}

export function Dock({ children, className = "" }: DockProps) {
  return (
    <div
      className={`flex items-center justify-center gap-6 px-8 py-4 rounded-full border border-white/30 bg-white/5 backdrop-blur-md hover:border-white/50 hover:bg-white/10 transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  )
}

export function DockItem({ href, icon }: DockItemProps) {
  const [scale, setScale] = React.useState(1)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setScale(1.3)}
      onMouseLeave={() => setScale(1)}
      className="relative text-white hover:text-white/70 transition-colors duration-300"
      style={{
        transform: `scale(${scale})`,
      }}
    >
      {icon}
    </a>
  )
}
