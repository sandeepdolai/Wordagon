import React from 'react'

// Draw the decorative keycaps once at any display density.
export function JourneyArt() {
  return (
    <svg className="journey-art" viewBox="0 0 340 280" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="key-face" x1="0" y1="0" x2=".65" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".6" stopColor="#f8fbff" />
          <stop offset="1" stopColor="#d6e8ff" />
        </linearGradient>
        <linearGradient id="key-edge">
          <stop stopColor="#92baff" />
          <stop offset=".17" stopColor="#c6ddff" />
          <stop offset=".84" stopColor="#8bb5ff" />
          <stop offset="1" stopColor="#689df7" />
        </linearGradient>
        <linearGradient id="key-blue" x2=".55" y2="1">
          <stop stopColor="#a5d6ff" />
          <stop offset="1" stopColor="#498afa" />
        </linearGradient>
        <g id="small-key">
          <rect y="6" width="76" height="76" rx="17" fill="#2258cc" />
          <rect
            width="76"
            height="76"
            rx="17"
            fill="url(#key-blue)"
            stroke="#bbddff"
            strokeWidth="1.5"
          />
        </g>
        <path id="glint" d="M0 -12Q1 -1 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12" fill="white" />
      </defs>
      <g stroke="white" strokeOpacity=".14">
        <circle cx="186" cy="136" r="116" />
        <circle cx="186" cy="136" r="152" />
        <circle cx="186" cy="136" r="193" />
      </g>
      <g className="keys-art">
        <g transform="translate(238 25) rotate(16)">
          <use href="#small-key" />
          <path
            d="M23 55 35 20H42L55 55M29 44H48"
            stroke="white"
            strokeWidth="8"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(219 157) rotate(11)">
          <use href="#small-key" />
          <path d="M26 29C26 14 52 14 51 29C51 37 38 36 38 45" stroke="white" strokeWidth="8" />
          <circle cx="38" cy="55" r="4.6" fill="white" />
        </g>
        <g transform="translate(81 79) rotate(-13)">
          <rect y="11" width="138" height="138" rx="30" fill="url(#key-edge)" />
          <rect
            x="1"
            y="1"
            width="136"
            height="136"
            rx="29"
            fill="url(#key-face)"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M22 35H40L49 82L60 35H77L89 82L98 35H116L99 103H80L69 59L58 103H39Z"
            fill="#2461e7"
          />
        </g>
      </g>
      <use href="#glint" x="64" y="61" />
      <use href="#glint" x="126" y="240" />
      <use href="#glint" transform="translate(308 139) scale(.72)" />
      <g fill="#b6dcff">
        <circle cx="56" cy="191" r="3" />
        <circle cx="190" cy="21" r="3" />
        <circle cx="295" cy="238" r="2.5" />
      </g>
    </svg>
  )
}
