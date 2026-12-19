import React from 'react'

import { MESSENGERS } from '../data'

interface MessengersProps {
  className?: string
}

/** WhatsApp • Telegram • Max • Facebook — links only where a link was given. */
export function Messengers({ className = '' }: MessengersProps) {
  return (
    <span className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      {MESSENGERS.map((item, index) => (
        <React.Fragment key={item.label}>
          {index > 0 && <span aria-hidden="true" className="opacity-60">•</span>}
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer" className="underline-offset-4 transition-colors duration-200 ease-out-strong hover:text-ember hover:underline">
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </span>
  )
}
