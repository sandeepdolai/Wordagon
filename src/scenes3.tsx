// Custom 400x300 illustrations for Journey Chapters 5-6 (indices 40-59).
export function SceneSet3({ index, id }: { index: number; id: string }) {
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
    case 40: // rhythm
      return (
        <g>
          {bg('#302854', '#63438a')}
          <ellipse cx="200" cy="212" rx="98" ry="26" fill="#211a3d" />
          <rect x="116" y="108" width="168" height="96" rx="12" fill="#e55145" />
          <ellipse cx="200" cy="108" rx="84" ry="22" fill="#fff6df" />
          <ellipse cx="200" cy="204" rx="84" ry="20" fill="#b8342c" />
          <path d="M128 118L164 196L200 124L236 196L272 118" fill="none" stroke="#ffd25a" strokeWidth="5" />
          <line x1="118" y1="62" x2="218" y2="108" stroke="#f5c678" strokeWidth="7" strokeLinecap="round" />
          <line x1="282" y1="62" x2="182" y2="108" stroke="#f5c678" strokeWidth="7" strokeLinecap="round" />
          <circle cx="218" cy="108" r="8" fill="#ffe6a8" />
          <circle cx="182" cy="108" r="8" fill="#ffe6a8" />
        </g>
      )
    case 41: // melody
      return (
        <g>
          {bg('#3d64b8', '#90b8f8')}
          <path d="M0 112Q120 74 220 126T400 94" fill="none" stroke="#ffffff" strokeWidth="4" opacity=".6" />
          <path d="M0 144Q120 106 220 158T400 126" fill="none" stroke="#ffffff" strokeWidth="4" opacity=".45" />
          <path d="M0 176Q120 138 220 190T400 158" fill="none" stroke="#ffffff" strokeWidth="4" opacity=".35" />
          {[
            [112, 140, '#ffe169'],
            [208, 124, '#ff7bb0'],
            [298, 168, '#ffe169'],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse cx="0" cy="0" rx="14" ry="10" fill={String(c)} transform="rotate(-18)" />
              <line x1="11" y1="-2" x2="11" y2="-56" stroke={String(c)} strokeWidth="6" strokeLinecap="round" />
              <path d="M11 -56Q36 -46 32 -24" stroke={String(c)} strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
    case 42: // harmony
      return (
        <g>
          {bg('#1d2847', '#35497d')}
          <path d="M0 150Q100 74 200 150T400 150" fill="none" stroke="#53c5ff" strokeWidth="14" strokeLinecap="round" opacity=".88" />
          <path d="M0 150Q100 226 200 150T400 150" fill="none" stroke="#ff7bb5" strokeWidth="14" strokeLinecap="round" opacity=".88" />
          <circle cx="200" cy="150" r="18" fill="#ffe175" />
          <circle cx="100" cy="150" r="9" fill="#ffffff" opacity=".7" />
          <circle cx="300" cy="150" r="9" fill="#ffffff" opacity=".7" />
        </g>
      )
    case 43: // chorus
      return (
        <g>
          {bg('#2c2447', '#613c6e')}
          <polygon points="200,0 80,260 320,260" fill="#ffe89e" opacity=".18" />
          <rect x="0" y="232" width="400" height="68" fill="#4f3530" />
          {[
            [110, '#4f8ef7'],
            [170, '#ff6b7d'],
            [230, '#ffc947'],
            [290, '#42c98d'],
          ].map(([x, c], i) => (
            <g key={i} transform={`translate(${x} 174)`}>
              <circle cx="0" cy="-34" r="17" fill="#ffd9b8" />
              <path d="M-20 48V2Q-20 -14 0 -14Q20 -14 20 2V48Z" fill={String(c)} />
              <rect x="-14" y="6" width="28" height="20" rx="3" fill="#fffaf0" />
            </g>
          ))}
        </g>
      )
    case 44: // tempo
      return (
        <g>
          {bg('#f3dfc4', '#dfb98e')}
          <rect x="0" y="236" width="400" height="64" fill="#9e6d45" />
          <polygon points="140,236 174,56 226,56 260,236" fill="#8c442e" />
          <polygon points="164,218 184,74 216,74 236,218" fill="#f5deb8" />
          <line x1="200" y1="88" x2="200" y2="204" stroke="#b39268" strokeWidth="4" />
          <line x1="200" y1="204" x2="246" y2="80" stroke="#2d3445" strokeWidth="6" strokeLinecap="round" />
          <polygon points="222,120 242,120 237,102 227,102" fill="#ffd046" />
          <path d="M234 72Q252 62 264 76" stroke="#8c442e" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )
    case 45: // audience
      return (
        <g>
          {bg('#191c2e', '#2e3454')}
          <rect x="44" y="42" width="312" height="106" rx="14" fill="#ffd973" opacity=".9" />
          <path d="M126 148Q200 104 274 148" fill="#ff745c" />
          <rect x="0" y="148" width="400" height="152" fill="#171b2b" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${48 + i * 60} 214)`}>
              <circle cx="0" cy="-22" r="14" fill="#4f6094" />
              <path d="M-20 46V0Q-20 -10 0 -10Q20 -10 20 0V46Z" fill="#3a4773" />
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${78 + i * 60} 252)`}>
              <circle cx="0" cy="-22" r="15" fill="#687bb8" />
              <path d="M-22 48V0Q-22 -10 0 -10Q22 -10 22 0V48Z" fill="#4e5d91" />
            </g>
          ))}
        </g>
      )
    case 46: // rehearse
      return (
        <g>
          {bg('#30263f', '#573d66')}
          <rect x="0" y="220" width="400" height="80" fill="#82563a" />
          <path d="M0 0H92Q78 136 52 220H0Z" fill="#d43939" />
          <path d="M400 0H308Q322 136 348 220H400Z" fill="#d43939" />
          <polygon points="200,0 132,220 268,220" fill="#ffe694" opacity=".25" />
          <rect x="158" y="138" width="84" height="58" rx="6" fill="#fffaf0" />
          <line x1="200" y1="196" x2="200" y2="236" stroke="#2c3345" strokeWidth="7" />
          <path d="M174 236H226" stroke="#2c3345" strokeWidth="7" strokeLinecap="round" />
        </g>
      )
    case 47: // applause
      return (
        <g>
          {bg('#ffbe5c', '#ffeeb3')}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              transform={`rotate(${a} 200 144)`}
              x1="200"
              y1="62"
              x2="200"
              y2="34"
              stroke="#ffffff"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <g transform="translate(184 156) rotate(-18)">
            <rect x="-26" y="-54" width="44" height="88" rx="22" fill="#f29b72" />
          </g>
          <g transform="translate(216 156) rotate(18)">
            <rect x="-18" y="-54" width="44" height="88" rx="22" fill="#ffbe9e" />
          </g>
          <polygon points="200,82 212,102 188,102" fill="#ff5442" />
        </g>
      )
    case 48: // acoustic
      return (
        <g>
          {bg('#f5dfc1', '#e0ba8d')}
          <rect x="0" y="232" width="400" height="68" fill="#a86d42" />
          <g transform="translate(200 156) rotate(22)">
            <circle cx="0" cy="-14" r="38" fill="#d97b38" />
            <circle cx="0" cy="38" r="52" fill="#d97b38" />
            <circle cx="0" cy="2" r="18" fill="#4f2b16" />
            <rect x="-10" y="-128" width="20" height="114" fill="#5e361c" />
            <rect x="-14" y="-142" width="28" height="22" rx="4" fill="#3a2010" />
            <rect x="-22" y="42" width="44" height="10" rx="3" fill="#4f2b16" />
          </g>
        </g>
      )
    case 49: // orchestra
      return (
        <g>
          {bg('#291c33', '#522f4d')}
          <path d="M54 240A146 110 0 0 1 346 240" fill="none" stroke="#ffd26e" strokeWidth="14" opacity=".28" />
          <path d="M98 240A102 74 0 0 1 302 240" fill="none" stroke="#ffd26e" strokeWidth="14" opacity=".45" />
          <rect x="166" y="196" width="68" height="58" rx="6" fill="#8f4d38" />
          <circle cx="200" cy="144" r="18" fill="#ffe2c2" />
          <path d="M174 202Q174 166 200 166Q226 166 226 202Z" fill="#181c2b" />
          <line x1="224" y1="168" x2="278" y2="112" stroke="#fff6d6" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )
    case 50: // fragile
      return (
        <g>
          {bg('#eef3f7', '#d8e3ec')}
          <rect x="0" y="232" width="400" height="68" fill="#c79e72" />
          <path d="M168 68H232L222 104Q264 134 252 198Q242 232 200 232Q158 232 148 198Q136 134 178 104Z" fill="#6ab5e8" />
          <path d="M152 162Q200 144 248 162" stroke="#ffffff" strokeWidth="7" fill="none" />
          <path d="M158 188Q200 170 242 188" stroke="#ffffff" strokeWidth="7" fill="none" />
          <path d="M196 116L208 134L194 150L206 168" stroke="#1f3e59" strokeWidth="3.5" fill="none" />
        </g>
      )
    case 51: // vivid
      return (
        <g>
          {bg('#ff4d5a', '#ffbe42')}
          <circle cx="200" cy="168" r="62" fill="#fff078" />
          <path d="M0 198Q110 156 220 202T400 184V300H0Z" fill="#9c2763" />
          <path d="M0 242Q140 206 400 246V300H0Z" fill="#4f1647" />
        </g>
      )
    case 52: // scarce
      return (
        <g>
          {bg('#ffba66', '#ffe3a8')}
          <circle cx="320" cy="64" r="32" fill="#fff4b8" />
          <path d="M0 196Q110 146 230 198T400 186V300H0Z" fill="#e69e4c" />
          <path d="M0 236Q150 202 400 244V300H0Z" fill="#cc7d33" />
          <path d="M200 108C200 108 232 152 232 174A32 32 0 1 1 168 174C168 152 200 108 200 108Z" fill="#4cc3ff" />
          <path d="M188 164Q186 184 200 192" stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      )
    case 53: // ancient
      return (
        <g>
          {bg('#92cfed', '#e4f5ff')}
          <rect x="0" y="218" width="400" height="82" fill="#4296bf" />
          <path d="M24 222V140H376V222H316V190A44 44 0 0 0 228 190V222H172V190A44 44 0 0 0 84 190V222Z" fill="#c7b89e" />
          <rect x="20" y="130" width="360" height="14" rx="4" fill="#b0a084" />
          <path d="M56 164Q72 146 88 164M304 172Q322 156 338 174" stroke="#5ea862" strokeWidth="8" fill="none" strokeLinecap="round" />
        </g>
      )
    case 54: // vast
      return (
        <g>
          {bg('#85ccf2', '#dcf4ff')}
          <path d="M0 144Q140 120 400 148V300H0Z" fill="#5da684" />
          <path d="M0 182Q200 156 400 186V300H0Z" fill="#3b8268" />
          <path d="M0 224Q160 198 400 230V300H0Z" fill="#235c4b" />
          {Array.from({ length: 14 }, (_, i) => (
            <polygon
              key={i}
              points={`${16 + i * 28},254 ${28 + i * 28},208 ${40 + i * 28},254`}
              fill={i % 2 ? '#184237' : '#1f4f42'}
            />
          ))}
        </g>
      )
    case 55: // narrow
      return (
        <g>
          {bg('#8ad3ff', '#def6ff')}
          <rect x="0" y="150" width="400" height="150" fill="#63bd6e" />
          <polygon points="194,150 206,150 238,300 162,300" fill="#d9c098" />
          <circle cx="192" cy="242" r="14" fill="none" stroke="#2f4259" strokeWidth="4" />
          <circle cx="212" cy="232" r="12" fill="none" stroke="#2f4259" strokeWidth="4" />
          <path d="M192 242L202 222L212 232" fill="none" stroke="#ef5244" strokeWidth="4" />
        </g>
      )
    case 56: // hollow
      return (
        <g>
          {bg('#62a87c', '#3c7a57')}
          <rect x="110" y="0" width="180" height="300" fill="#7d4f32" />
          <path d="M142 0V300M250 0V300" stroke="#5e3922" strokeWidth="10" opacity=".4" />
          <ellipse cx="200" cy="148" rx="54" ry="64" fill="#2a1911" />
          <ellipse cx="200" cy="166" rx="34" ry="38" fill="#8f6f58" />
          <circle cx="186" cy="148" r="12" fill="#ffe169" />
          <circle cx="214" cy="148" r="12" fill="#ffe169" />
          <circle cx="186" cy="148" r="5" fill="#1a1a1a" />
          <circle cx="214" cy="148" r="5" fill="#1a1a1a" />
          <polygon points="194,158 206,158 200,168" fill="#ff9e3d" />
        </g>
      )
    case 57: // bitter
      return (
        <g>
          {bg('#e9f7b5', '#c8e87b')}
          <ellipse cx="200" cy="150" rx="84" ry="66" fill="#ffd92e" />
          <polygon points="116,150 98,142 118,136" fill="#ffd92e" />
          <polygon points="284,150 302,142 282,136" fill="#ffd92e" />
          <ellipse cx="200" cy="150" rx="64" ry="48" fill="#fff7bf" />
          <path d="M276 208Q324 224 302 252Q280 264 268 238" fill="none" stroke="#f0c419" strokeWidth="11" strokeLinecap="round" />
          <path d="M88 86L106 100M82 112L104 114" stroke="#6aa32c" strokeWidth="5" strokeLinecap="round" />
        </g>
      )
    case 58: // silky
      return (
        <g>
          {bg('#2c3a6e', '#5869b3')}
          <path d="M-20 212C76 122 146 250 232 144C302 58 364 134 420 96V166C358 206 302 128 232 214C146 314 76 192 -20 266Z" fill="#7ec8ff" />
          <path d="M-20 198C76 108 146 236 232 130C302 44 364 120 420 82" fill="none" stroke="#ffffff" strokeWidth="8" opacity=".45" />
        </g>
      )
    default: // 59 distant
      return (
        <g>
          {bg('#7bb6ed', '#e8f4ff')}
          <path d="M0 176Q100 144 204 176T400 164V300H0Z" fill="#89a8c9" opacity=".6" />
          <path d="M0 206Q140 178 270 210T400 198V300H0Z" fill="#688ab0" opacity=".8" />
          <path d="M0 238Q160 216 400 246V300H0Z" fill="#4f9975" />
          <g transform="translate(132 184) rotate(-22)">
            <rect x="-48" y="-12" width="110" height="24" rx="8" fill="#d99a36" />
            <rect x="48" y="-16" width="24" height="32" rx="4" fill="#3a4c6b" />
          </g>
          <line x1="126" y1="194" x2="96" y2="274" stroke="#3a4c6b" strokeWidth="7" strokeLinecap="round" />
          <line x1="138" y1="194" x2="168" y2="274" stroke="#3a4c6b" strokeWidth="7" strokeLinecap="round" />
        </g>
      )
  }
}
