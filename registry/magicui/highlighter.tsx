'use client'

import React from 'react'

export interface HighlighterProps {
  children: React.ReactNode
  action?: 'highlight' | 'underline'
  color?: string
  className?: string
}

export const Highlighter: React.FC<HighlighterProps> = ({
  children,
  action = 'highlight',
  color = '#FF9800',
  className = '',
}) => {
  const highlightClass = action === 'highlight' 
    ? 'relative px-1' 
    : 'relative pb-1'

  return action === 'highlight' ? (
    <span
      className={`${highlightClass} ${className} relative group`}
      style={{
        backgroundImage: `linear-gradient(120deg, ${color}33 0%, ${color}66 50%, ${color}33 100%)`,
        backgroundSize: '200% 100%',
        animation: 'shimmer 2s ease-in-out infinite',
      }}
    >
      <style>{`
        @keyframes shimmer {
          0%, 100% {
            backgroundPosition: 200% 0;
          }
          50% {
            backgroundPosition: -200% 0;
          }
        }
      `}</style>
      {children}
    </span>
  ) : (
    <span
      className={`${highlightClass} ${className}`}
      style={{
        borderBottom: `3px solid ${color}`,
        animation: 'underlineGlow 2s ease-in-out infinite',
      }}
    >
      <style>{`
        @keyframes underlineGlow {
          0%, 100% {
            boxShadow: 0 3px 0 ${color}44, 0 0 8px ${color}33;
          }
          50% {
            boxShadow: 0 3px 0 ${color}88, 0 0 16px ${color}66;
          }
        }
      `}</style>
      {children}
    </span>
  )
}
