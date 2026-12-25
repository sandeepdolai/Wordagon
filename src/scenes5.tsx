// Custom 400x300 illustrations for Journey Chapters 9-10 (indices 80-99).
export function SceneSet5({ index, id }: { index: number; id: string }) {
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
    case 80: // relief
      return (
        <g>
          {bg('#d9f5e6', '#a8e3c5')}
          <rect x="0" y="216" width="400" height="84" fill="#c79e6e" />
          <circle cx="148" cy="144" r="34" fill="none" stroke="#8592a6" strokeWidth="10" />
          <g transform="translate(174 148) rotate(-18)">
            <circle cx="0" cy="0" r="24" fill="#ffbe33" />
            <circle cx="0" cy="0" r="9" fill="#d9f5e6" />
            <rect x="20" y="-6" width="96" height="14" rx="5" fill="#ffbe33" />
            <rect x="86" y="6" width="12" height="18" rx="3" fill="#ffbe33" />
            <rect x="104" y="6" width="10" height="14" rx="3" fill="#ffbe33" />
          </g>
        </g>
      )
    case 81: // empathy
      return (
        <g>
          {bg('#ffe0d6', '#f7b8ab')}
          <rect x="0" y="220" width="400" height="80" fill="#a86e54" />
          <path d="M98 156H172V200Q172 224 135 224Q98 224 98 200Z" fill="#fffaf0" />
          <path d="M172 166Q190 166 190 182Q190 198 172 198" fill="none" stroke="#fffaf0" strokeWidth="8" />
          <path d="M228 156H302V200Q302 224 265 224Q228 224 228 200Z" fill="#fffaf0" />
          <path d="M302 166Q320 166 320 182Q320 198 302 198" fill="none" stroke="#fffaf0" strokeWidth="8" />
          <path d="M200 132Q172 108 180 90Q190 78 200 94Q210 78 220 90Q228 108 200 132Z" fill="#ff5e78" opacity=".88" />
        </g>
      )
    case 82: // awe
      return (
        <g>
          {bg('#0e142e', '#26346e')}
          {[
            [56, 54],
            [114, 108],
            [334, 66],
            [72, 206],
            [322, 188],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#fff6c2" />
          ))}
          <polygon points="84,196 276,88 264,116" fill="#ffe169" opacity=".32" />
          <polygon points="116,184 276,88 268,108" fill="#fff4a8" opacity=".68" />
          <circle cx="272" cy="98" r="18" fill="#fffbe0" />
          <path d="M0 248L108 202L200 242L302 194L400 246V300H0Z" fill="#172042" />
        </g>
      )
    case 83: // delight
      return (
        <g>
          {bg('#7ad8ff', '#e4f8ff')}
          <rect x="195" y="136" width="10" height="148" rx="5" fill="#a86d42" />
          {[
            [0, '#ff595e'],
            [90, '#ffca3a'],
            [180, '#3cc76a'],
            [270, '#4ea8ff'],
          ].map(([a, c], i) => (
            <path
              key={i}
              transform={`rotate(${a} 200 136)`}
              d="M200 136L200 56Q256 66 256 114Z"
              fill={String(c)}
            />
          ))}
          <circle cx="200" cy="136" r="12" fill="#ffffff" />
        </g>
      )
    case 84: // anxiety
      return (
        <g>
          {bg('#4f6482', '#c2e8c7')}
          <path d="M0 218Q120 198 400 214V300H0Z" fill="#70bd79" />
          <path d="M168 300Q214 252 194 224T244 196" fill="none" stroke="#f0d9b5" strokeWidth="26" strokeLinecap="round" />
          <circle cx="288" cy="128" r="34" fill="#46a352" />
          <circle cx="326" cy="142" r="28" fill="#5cc266" />
          <rect x="302" y="158" width="12" height="58" fill="#73482d" />
          <path d="M46 64Q78 38 118 58Q148 44 166 70Q180 86 150 92H54Q28 86 46 64Z" fill="#45556e" />
        </g>
      )
    case 85: // nostalgia
      return (
        <g>
          {bg('#f5cba7', '#f7e1c6')}
          <rect x="66" y="76" width="268" height="156" rx="18" fill="#4a3f4a" />
          <rect x="86" y="96" width="228" height="86" rx="10" fill="#ff9e66" />
          <rect x="116" y="122" width="168" height="44" rx="22" fill="#fff4e0" />
          <circle cx="146" cy="144" r="16" fill="#4a3f4a" />
          <circle cx="254" cy="144" r="16" fill="#4a3f4a" />
          <polygon points="104,232 296,232 280,202 120,202" fill="#362e36" />
        </g>
      )
    case 86: // envy
      return (
        <g>
          {bg('#b3e3bd', '#72c98d')}
          <ellipse cx="200" cy="238" rx="134" ry="20" fill="#367a4d" opacity=".45" />
          <circle cx="128" cy="192" r="44" fill="none" stroke="#2c3a4f" strokeWidth="10" />
          <circle cx="272" cy="192" r="44" fill="none" stroke="#2c3a4f" strokeWidth="10" />
          <path d="M128 192L182 128H246L194 192ZM246 192L224 106H244" fill="none" stroke="#ef4b42" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="162" y1="128" x2="196" y2="128" stroke="#2c3a4f" strokeWidth="10" strokeLinecap="round" />
        </g>
      )
    case 87: // regret
      return (
        <g>
          {bg('#2c3259', '#5a528a')}
          <rect x="0" y="218" width="400" height="82" fill="#232845" />
          <g transform="translate(200 144) rotate(-14)">
            <path d="M-96 -42H96V-14A14 14 0 0 0 96 14V42H-96V14A14 14 0 0 0 -96 -14Z" fill="#ffd970" />
            <line x1="36" y1="-42" x2="36" y2="42" stroke="#d49e2a" strokeWidth="4" strokeDasharray="6 6" />
            <rect x="-72" y="-16" width="84" height="12" rx="4" fill="#b85a3a" />
            <rect x="-72" y="6" width="60" height="10" rx="4" fill="#d49e2a" />
          </g>
        </g>
      )
    case 88: // optimism
      return (
        <g>
          {bg('#305aa8', '#ffb36b')}
          {[0, 20, 40, 60, -20, -40, -60].map((a) => (
            <line
              key={a}
              transform={`rotate(${a} 200 202)`}
              x1="200"
              y1="202"
              x2="200"
              y2="34"
              stroke="#ffe785"
              strokeWidth="8"
              opacity=".3"
            />
          ))}
          <circle cx="200" cy="202" r="64" fill="#ffe169" />
          <path d="M0 208Q110 174 204 208T400 202V300H0Z" fill="#2f5778" />
          <path d="M0 246Q160 218 400 250V300H0Z" fill="#1e3c57" />
        </g>
      )
    case 89: // compassion
      return (
        <g>
          {bg('#cfefff', '#eefaff')}
          <ellipse cx="200" cy="146" rx="44" ry="34" fill="#4f9cf5" />
          <circle cx="236" cy="122" r="22" fill="#4f9cf5" />
          <polygon points="256,118 274,124 256,130" fill="#ffaa2b" />
          <circle cx="242" cy="118" r="3.5" fill="#1a2233" />
          <path d="M182 126L214 162" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" />
          <path d="M110 184Q154 226 200 218Q246 226 290 184Q260 244 200 244Q140 244 110 184Z" fill="#f2b89b" />
        </g>
      )
    case 90: // diligent
      return (
        <g>
          {bg('#263252', '#3d4f80')}
          <rect x="0" y="218" width="400" height="82" fill="#8f5b3a" />
          <path d="M294 218L264 114L224 106" fill="none" stroke="#cfd8e6" strokeWidth="8" strokeLinecap="round" />
          <polygon points="214,96 244,120 198,136" fill="#ffca47" />
          <polygon points="222,126 164,218 274,218" fill="#ffe68a" opacity=".22" />
          <rect x="92" y="182" width="124" height="36" rx="4" fill="#3a86ff" />
          <rect x="98" y="164" width="112" height="18" rx="4" fill="#ef5348" />
          <rect x="104" y="148" width="100" height="16" rx="4" fill="#fffaf0" />
        </g>
      )
    case 91: // versatile
      return (
        <g>
          {bg('#dde6f0', '#c2d1e0')}
          <g transform="translate(200 172)">
            <path d="M-24 -12L-88 -84Q-64 -96 -14 -24Z" fill="#c9d4e3" />
            <path d="M18 -12L78 -86L88 -74L30 -6Z" fill="#b4c2d4" />
            <rect x="-86" y="-14" width="172" height="44" rx="22" fill="#e54038" />
            <circle cx="-60" cy="8" r="6" fill="#cfd8e6" />
            <circle cx="60" cy="8" r="6" fill="#cfd8e6" />
          </g>
        </g>
      )
    case 92: // eloquent
      return (
        <g>
          {bg('#2c2440', '#4f3866')}
          <rect x="156" y="182" width="88" height="118" rx="6" fill="#9c5c3e" />
          <rect x="142" y="172" width="116" height="16" rx="5" fill="#bf7654" />
          <path d="M200 172V122" stroke="#cfd8e3" strokeWidth="6" />
          <circle cx="200" cy="112" r="14" fill="#e3eaf5" />
          <path d="M148 112Q132 96 148 80M252 112Q268 96 252 80M128 124Q104 96 128 68M272 124Q296 96 272 68" stroke="#ffd25a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </g>
      )
    case 93: // intricate
      return (
        <g>
          {bg('#163847', '#265c73')}
          {[0, 30, 60, 90, 120, 150].map((a) => (
            <ellipse
              key={a}
              transform={`rotate(${a} 200 150)`}
              cx="200"
              cy="150"
              rx="88"
              ry="28"
              fill="none"
              stroke="#ffd466"
              strokeWidth="4"
              opacity=".8"
            />
          ))}
          <circle cx="200" cy="150" r="26" fill="#52d6cb" />
          <circle cx="200" cy="150" r="11" fill="#fff6d4" />
        </g>
      )
    case 94: // subtle
      return (
        <g>
          {bg('#dfe8f2', '#c8d6e6')}
          <path d="M0 150Q100 116 200 150T400 150" fill="none" stroke="#9bb2cc" strokeWidth="6" />
          <path d="M0 174Q100 140 200 174T400 174" fill="none" stroke="#85a1bf" strokeWidth="6" />
          <path d="M0 126Q100 92 200 126T400 126" fill="none" stroke="#ffffff" strokeWidth="5" opacity=".75" />
          <circle cx="268" cy="134" r="7" fill="#f2b90c" />
        </g>
      )
    case 95: // genuine
      return (
        <g>
          {bg('#efe5d6', '#decbb1')}
          <rect x="96" y="48" width="208" height="174" rx="8" fill="#c99336" />
          <rect x="116" y="68" width="168" height="134" fill="#82ccf5" />
          <polygon points="116,202 178,128 232,174 284,136 284,202" fill="#46966e" />
          <circle cx="244" cy="100" r="16" fill="#ffe169" />
          <circle cx="288" cy="208" r="22" fill="#d94242" />
          <polygon points="280,224 274,254 288,244 302,254 296,224" fill="#d94242" />
        </g>
      )
    case 96: // inevitable
      return (
        <g>
          {bg('#303d54', '#5c7091')}
          <path d="M44 84Q92 34 156 68Q208 26 268 64Q330 42 360 88Q376 116 334 122H68Q24 118 44 84Z" fill="#232c3d" />
          {[
            [92, 152],
            [144, 174],
            [196, 148],
            [248, 172],
            [300, 150],
            [120, 214],
            [176, 232],
            [232, 210],
            [284, 234],
          ].map(([x, y], i) => (
            <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 26} stroke="#8ad4ff" strokeWidth="5.5" strokeLinecap="round" />
          ))}
        </g>
      )
    case 97: // fleeting
      return (
        <g>
          {bg('#92bfa8', '#cce3d6')}
          <rect x="64" y="0" width="38" height="300" fill="#eef5f0" />
          <rect x="284" y="0" width="44" height="300" fill="#e5efe9" />
          <path d="M0 232Q180 212 400 236V300H0Z" fill="#5aa171" />
          <g transform="translate(232 204)">
            <ellipse cx="0" cy="0" rx="34" ry="18" fill="#eb6826" />
            <polygon points="-24,-10 -14,-28 -4,-10" fill="#eb6826" />
            <ellipse cx="-44" cy="4" rx="26" ry="12" fill="#eb6826" transform="rotate(-14 -44 4)" />
            <circle cx="-62" cy="8" r="9" fill="#fff7ed" />
          </g>
        </g>
      )
    case 98: // abundant
      return (
        <g>
          {bg('#fff0cc', '#ffd98f')}
          <path d="M98 158H302L276 238H124Z" fill="#b8763e" />
          <rect x="88" y="146" width="224" height="18" rx="8" fill="#d18d4f" />
          <circle cx="144" cy="134" r="24" fill="#ef4e45" />
          <circle cx="192" cy="126" r="28" fill="#ff9f2e" />
          <circle cx="242" cy="132" r="24" fill="#82cf4a" />
          <circle cx="168" cy="108" r="18" fill="#c9324e" />
          <circle cx="218" cy="106" r="20" fill="#ffd23f" />
        </g>
      )
    default: // 99 meticulous
      return (
        <g>
          {bg('#e8eef5', '#cedbe8')}
          <rect x="92" y="42" width="216" height="216" rx="14" fill="#ffffff" />
          {[94, 134, 174, 214].map((y, i) => (
            <g key={y}>
              <circle cx="128" cy={y} r="10" fill="#3cc76a" />
              <path d={`M123 ${y}L127 ${y + 4}L134 ${y - 4}`} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              <line x1="154" y1={y} x2={i % 2 ? 252 : 272} y2={y} stroke="#8294ab" strokeWidth="7" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
  }
}
