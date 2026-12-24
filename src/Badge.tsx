import React, { useId } from 'react'
import { ranks } from './content'

export function Badge({ tier }: { tier: number }) {
  const { color, shadow, shine } = ranks[tier]
  const id = useId()
  return (
    <svg className="badge" aria-hidden="true" viewBox="0 0 90 100" fill="none">
      <defs>
        <linearGradient id={id} x2="0.75" y2="1">
          <stop stopColor={shine} />
          <stop offset=".48" stopColor={color} />
          <stop offset=".75" stopColor={shadow} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      {tier > 3 && (
        <path d="M12 24 1 14 6 53 23 69 M78 24 89 14 84 53 67 69" fill={color} stroke={shine} />
      )}
      <path
        d="M45 4 84 24 78 66 45 95 12 66 6 24Z"
        fill={'url(#' + id + ')'}
        stroke={shine}
        strokeWidth="2"
      />
      <path d="M45 7 81 25 75 64 45 92 15 64 9 25Z" fill={shadow} />
      <path d="M45 7 45 92 15 64 9 25Z" fill="#fff" opacity=".06" />
      <path d="M45 14 72 29 67 61 45 81 23 61 18 29Z" fill={color} />
      <path d="M45 14 45 81 23 61 18 29Z" fill={shine} opacity=".72" />
      <path d="M18 29 45 81 23 61Z" fill={color} opacity=".72" />
      <path d="M45 81 72 29 67 61Z" fill={shine} opacity=".28" />
      <path d="M45 28 52 42 67 44 56 55 58 70 45 63 32 70 34 55 23 44 38 42Z" fill="#fff6d9" />
      <path d="M45 28 45 63 32 70 34 55 23 44 38 42Z" fill={shine} opacity=".24" />
      {tier > 4 && <path d="m31 12 -4 -11 11 5 7 -6 7 6 11 -5 -4 11 -14 4Z" fill={shine} />}
    </svg>
  )
}
