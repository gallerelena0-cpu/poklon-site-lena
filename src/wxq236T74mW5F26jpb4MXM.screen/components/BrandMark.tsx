import React from 'react'

interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 96 92" className={className} role="img" aria-label="Фирменный знак POKLON.RU" fill="none">
      <path d="M8 10H47L29 76L8 10Z" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      <path d="M49 10H88L67 76L49 10Z" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      <path d="M27 10H69L48 82L27 10Z" stroke="currentColor" strokeWidth={2.15} strokeLinejoin="round" />
      <path d="M35 10H61L48 49L35 10Z" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  )
}
