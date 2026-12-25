// Custom 400x300 illustrations for Journey Chapters 7-8 (indices 60-79).
export function SceneSet4({ index, id }: { index: number; id: string }) {
  const bg = (a: string, b: string) => (
    <>
      <defs>
        <linearGradient id={id + 'j'} x2="0" y2="1">
          <stop stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}j)`} />
    </>
  )
  switch (index) {
    case 60: // method
      return (
        <g>
          {bg('#dfeaf5', '#c5d9eb')}
          <rect x="64" y="88" width="112" height="128" rx="8" fill="#ffffff" />
          <polygon points="64,88 176,88 120,148" fill="#5aa8f5" />
          <polygon points="228,154 282,78 336,154" fill="#ff7369" />
          <polygon points="228,154 336,154 282,216" fill="#d94e43" />
          <path d="M188 148H214M206 138L216 148L206 158" stroke="#2f4866" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )
    case 61: // theory
      return (
        <g>
          {bg('#263a47', '#1a2833')}
          <rect x="0" y="232" width="400" height="68" fill="#465766" />
          <path d="M156 122H194V164L224 224H126L156 164Z" fill="#a8e8ff" opacity=".88" />
          <path d="M142 192H208L222 222H128Z" fill="#4ad98b" />
          <circle cx="176" cy="180" r="6" fill="#b8ffd6" />
          <circle cx="164" cy="150" r="4" fill="#b8ffd6" />
          <rect x="252" y="138" width="52" height="86" rx="18" fill="#ffb84d" opacity=".85" />
          <rect x="248" y="128" width="60" height="14" rx="4" fill="#dce6f2" />
        </g>
      )
    case 62: // evidence
      return (
        <g>
          {bg('#e8d9c0', '#cfb58e')}
          {[
            [114, 212],
            [184, 168],
            [256, 122],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(25)`}>
              <ellipse cx="0" cy="8" rx="14" ry="12" fill="#5e4736" />
              <circle cx="-12" cy="-10" r="5.5" fill="#5e4736" />
              <circle cx="0" cy="-14" r="5.5" fill="#5e4736" />
              <circle cx="12" cy="-10" r="5.5" fill="#5e4736" />
            </g>
          ))}
          <circle cx="256" cy="122" r="44" fill="#ffffff" opacity=".28" stroke="#36485e" strokeWidth="10" />
          <line x1="288" y1="154" x2="334" y2="200" stroke="#7d4f32" strokeWidth="14" strokeLinecap="round" />
        </g>
      )
    case 63: // estimate
      return (
        <g>
          {bg('#8cd3ff', '#e4f7ff')}
          <rect x="0" y="232" width="400" height="68" fill="#63bd6e" />
          <rect x="174" y="182" width="24" height="58" fill="#7d4e34" />
          <circle cx="186" cy="128" r="56" fill="#46a352" />
          <circle cx="152" cy="144" r="38" fill="#5bc263" />
          <line x1="264" y1="72" x2="264" y2="232" stroke="#ff9f2e" strokeWidth="14" strokeLinecap="round" />
          {[90, 120, 150, 180, 210].map((y) => (
            <line key={y} x1="252" y1={y} x2="268" y2={y} stroke="#42321e" strokeWidth="3" />
          ))}
        </g>
      )
    case 64: // compare
      return (
        <g>
          {bg('#d9e4f0', '#bfcfe3')}
          <rect x="52" y="64" width="134" height="172" rx="10" fill="#fffaf0" />
          <rect x="214" y="64" width="134" height="172" rx="10" fill="#fffaf0" />
          <path d="M72 184Q110 112 166 154" fill="none" stroke="#3c94e8" strokeWidth="7" strokeLinecap="round" />
          <path d="M234 184Q272 112 328 154" fill="none" stroke="#ef594f" strokeWidth="7" strokeLinecap="round" />
          <circle cx="116" cy="116" r="10" fill="#3cc76a" />
          <circle cx="298" cy="116" r="10" fill="#ffbe33" />
        </g>
      )
    case 65: // predict
      return (
        <g>
          {bg('#46679c', '#9ec9eb')}
          <path d="M58 104Q94 64 142 94Q182 54 226 98Q254 114 218 128H74Q40 124 58 104Z" fill="#dceaf7" />
          <circle cx="296" cy="96" r="34" fill="#ffe169" />
          <path d="M110 156L96 184M150 156L136 184M190 156L176 184" stroke="#75c5ff" strokeWidth="5" strokeLinecap="round" />
          <rect x="0" y="226" width="400" height="74" fill="#385478" />
          <path d="M200 226V176" stroke="#ffffff" strokeWidth="4" />
        </g>
      )
    case 66: // observe
      return (
        <g>
          {bg('#141c38', '#2c3d75')}
          {[
            [68, 68],
            [132, 46],
            [296, 56],
            [338, 128],
            [92, 166],
            [262, 108],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#fff3b0" />
          ))}
          <g transform="translate(200 184) rotate(-32)">
            <rect x="-72" y="-16" width="150" height="32" rx="10" fill="#e8eef7" />
            <rect x="64" y="-20" width="26" height="40" rx="5" fill="#2f80ed" />
          </g>
          <line x1="196" y1="196" x2="152" y2="284" stroke="#6278a8" strokeWidth="9" strokeLinecap="round" />
          <line x1="208" y1="196" x2="252" y2="284" stroke="#6278a8" strokeWidth="9" strokeLinecap="round" />
        </g>
      )
    case 67: // pattern
      return (
        <g>
          {bg('#1e2d4a', '#263a61')}
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <g key={r + '-' + c} transform={`translate(${56 + c * 72} ${46 + r * 68})`}>
                <rect x="-24" y="-24" width="48" height="48" rx="10" fill={(r + c) % 2 ? '#344c7a' : '#26395e'} />
                <polygon
                  points="0,-16 5,-5 16,-5 7,3 10,14 0,7 -10,14 -7,3 -16,-5 -5,-5"
                  fill={(r + c) % 2 ? '#ffcf48' : '#73c2ff'}
                />
              </g>
            )),
          )}
        </g>
      )
    case 68: // variable
      return (
        <g>
          {bg('#edf2f7', '#d8e3f0')}
          <rect x="172" y="44" width="56" height="212" rx="28" fill="#ffffff" stroke="#b9c7d9" strokeWidth="6" />
          <circle cx="200" cy="218" r="34" fill="#ff5449" />
          <rect x="190" y="96" width="20" height="122" rx="10" fill="#ff5449" />
          {[80, 110, 140, 170].map((y) => (
            <line key={y} x1="234" y1={y} x2="254" y2={y} stroke="#68788c" strokeWidth="4" strokeLinecap="round" />
          ))}
        </g>
      )
    case 69: // accurate
      return (
        <g>
          {bg('#263247', '#394b6b')}
          <circle cx="200" cy="150" r="96" fill="#ffffff" />
          <circle cx="200" cy="150" r="68" fill="#ef5348" />
          <circle cx="200" cy="150" r="40" fill="#ffffff" />
          <circle cx="200" cy="150" r="16" fill="#ef5348" />
          <line x1="296" y1="74" x2="200" y2="150" stroke="#ffd24c" strokeWidth="8" strokeLinecap="round" />
          <polygon points="296,74 316,58 312,82" fill="#2f80ed" />
        </g>
      )
    case 70: // promise
      return (
        <g>
          {bg('#ffd7c2', '#ffeede')}
          <path d="M40 168Q114 114 176 146L212 182L152 214Z" fill="#e89a72" />
          <path d="M360 168Q286 114 224 146L188 182L248 214Z" fill="#f5b793" />
          <rect x="164" y="142" width="72" height="52" rx="18" fill="#f0a882" />
          <circle cx="200" cy="96" r="18" fill="#ff5b54" />
        </g>
      )
    case 71: // apology
      return (
        <g>
          {bg('#ffe6ee', '#f7ccd9')}
          <rect x="92" y="74" width="216" height="152" rx="18" fill="#ffffff" />
          <path d="M128 118H272M128 144H248" stroke="#d4bcc4" strokeWidth="6" strokeLinecap="round" />
          <path d="M200 202Q172 182 178 166Q188 156 200 170Q212 156 222 166Q228 182 200 202Z" fill="#ff5c7c" />
        </g>
      )
    case 72: // debate
      return (
        <g>
          {bg('#2c3c66', '#465d94')}
          <rect x="52" y="64" width="144" height="92" rx="22" fill="#4aa3ff" />
          <polygon points="88,156 88,186 118,156" fill="#4aa3ff" />
          <rect x="204" y="128" width="144" height="92" rx="22" fill="#ff844b" />
          <polygon points="312,220 312,250 282,220" fill="#ff844b" />
          <line x1="84" y1="102" x2="164" y2="102" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <line x1="84" y1="124" x2="140" y2="124" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <line x1="236" y1="166" x2="316" y2="166" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <line x1="236" y1="188" x2="292" y2="188" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        </g>
      )
    case 73: // persuade
      return (
        <g>
          {bg('#ffb56b', '#ffe6ba')}
          <rect x="44" y="214" width="312" height="86" fill="#9e623c" />
          <ellipse cx="200" cy="186" rx="84" ry="26" fill="#ffffff" />
          <rect x="188" y="114" width="24" height="66" fill="#ff6b54" />
          <polygon points="184,114 216,114 200,88" fill="#ff6b54" />
          <circle cx="200" cy="76" r="14" fill="#ffe169" />
          <path d="M132 162H164M236 162H268" stroke="#ffd25a" strokeWidth="6" strokeLinecap="round" />
        </g>
      )
    case 74: // request
      return (
        <g>
          {bg('#2c66a8', '#85c4f2')}
          <rect x="108" y="34" width="184" height="232" rx="44" fill="#d9e8f5" />
          <rect x="128" y="54" width="144" height="192" rx="34" fill="#63b5ff" />
          <path d="M128 184Q194 154 272 178V246H128Z" fill="#ffffff" opacity=".8" />
          <circle cx="234" cy="96" r="16" fill="#ffe680" />
        </g>
      )
    case 75: // advice
      return (
        <g>
          {bg('#36805c', '#58b37c')}
          <rect x="44" y="64" width="312" height="172" rx="14" fill="#234d39" stroke="#d4a068" strokeWidth="10" />
          <circle cx="118" cy="126" r="16" fill="none" stroke="#ffe169" strokeWidth="5" />
          <path d="M214 114L242 142M242 114L214 142" stroke="#ff7a70" strokeWidth="5" strokeLinecap="round" />
          <path d="M126 178Q178 140 236 168" fill="none" stroke="#ffffff" strokeWidth="5" strokeDasharray="8 6" />
          <polygon points="246,174 230,158 236,182" fill="#ffffff" />
        </g>
      )
    case 76: // rumor
      return (
        <g>
          {bg('#4f4378', '#826cb5')}
          <path d="M96 144Q96 86 148 86Q196 86 196 138Q196 172 166 184Q144 194 142 222" fill="none" stroke="#ffd9b8" strokeWidth="18" strokeLinecap="round" />
          <path d="M226 132Q262 104 294 134T348 124" fill="none" stroke="#d4c4ff" strokeWidth="5" strokeLinecap="round" />
          <path d="M226 162Q268 182 312 156" fill="none" stroke="#ff7380" strokeWidth="5" strokeLinecap="round" />
        </g>
      )
    case 77: // gesture
      return (
        <g>
          {bg('#f5dfc2', '#e3c094')}
          <rect x="0" y="232" width="400" height="68" fill="#8f5b3a" />
          <rect x="134" y="88" width="132" height="122" rx="18" fill="#4672b8" />
          <rect x="152" y="210" width="18" height="44" fill="#3a4c6e" />
          <rect x="230" y="210" width="18" height="44" fill="#3a4c6e" />
          <path d="M286 142Q322 142 322 174" stroke="#ef694f" strokeWidth="8" fill="none" strokeLinecap="round" />
          <polygon points="322,188 310,168 334,168" fill="#ef694f" />
        </g>
      )
    case 78: // emphasis
      return (
        <g>
          {bg('#232942', '#353e63')}
          <rect x="78" y="84" width="244" height="132" rx="18" fill="#ffffff" />
          <line x1="108" y1="126" x2="212" y2="126" stroke="#c5cfde" strokeWidth="10" strokeLinecap="round" />
          <line x1="108" y1="164" x2="188" y2="164" stroke="#c5cfde" strokeWidth="10" strokeLinecap="round" />
          <rect x="228" y="146" width="66" height="32" rx="8" fill="#ffbe33" />
          <line x1="252" y1="54" x2="252" y2="38" stroke="#ffbe33" strokeWidth="6" strokeLinecap="round" />
          <line x1="286" y1="62" x2="298" y2="48" stroke="#ffbe33" strokeWidth="6" strokeLinecap="round" />
        </g>
      )
    default: // 79 clarify
      return (
        <g>
          {bg('#304b78', '#5280bd')}
          <circle cx="136" cy="150" r="64" fill="#ffffff" opacity=".25" />
          <circle cx="122" cy="144" r="24" fill="#ffffff" opacity=".45" />
          <circle cx="154" cy="156" r="24" fill="#ffffff" opacity=".45" />
          <circle cx="258" cy="150" r="56" fill="#ffeb85" />
          <line x1="194" y1="150" x2="226" y2="150" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
          <polygon points="234,150 220,138 220,162" fill="#ffffff" />
        </g>
      )
  }
}
