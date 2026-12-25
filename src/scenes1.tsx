// Custom 400x300 illustrations for Journey Chapters 1-2 (indices 0-19).
export function SceneSet1({ index, id }: { index: number; id: string }) {
  const grad = (a: string, b: string) => (
    <defs>
      <linearGradient id={id + 'j'} x2="0" y2="1">
        <stop stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
  )
  const bg = (a: string, b: string) => (
    <>
      {grad(a, b)}
      <rect width="400" height="300" fill={`url(#${id}j)`} />
    </>
  )
  switch (index) {
    case 0: // joyful
      return (
        <g>
          {bg('#4bb4ff', '#d6f4ff')}
          <circle cx="200" cy="140" r="64" fill="#ffe15c" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <path
              key={a}
              transform={`rotate(${a} 200 140)`}
              d="M200 54V30"
              stroke="#fff49a"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <path d="M0 232Q110 198 215 232T400 218V300H0Z" fill="#63c774" />
          <path d="M0 258Q160 225 400 264V300H0Z" fill="#3da35d" />
          <path d="M0 44Q200 94 400 44" fill="none" stroke="#39526b" strokeWidth="3" />
          {[
            [35, '#ff594f'],
            [90, '#ffd43b'],
            [145, '#66d98a'],
            [200, '#ff77aa'],
            [255, '#ffa938'],
            [310, '#62b8ff'],
            [365, '#ff594f'],
          ].map(([x, c], i) => (
            <path
              key={i}
              d={`M${+x - 16} ${50 + (i % 2) * 8}L${+x + 16} ${52 + (i % 2) * 8}L${x} ${88 + (i % 2) * 8}Z`}
              fill={String(c)}
            />
          ))}
          {[
            [82, 118, '#ff5a5f'],
            [125, 168, '#ffbe3d'],
            [284, 122, '#ff68a8'],
            [318, 174, '#36cf89'],
            [148, 96, '#ffffff'],
            [256, 98, '#ffd43b'],
          ].map(([x, y, c], i) => (
            <circle key={i} cx={Number(x)} cy={Number(y)} r="6" fill={String(c)} />
          ))}
        </g>
      )
    case 1: // curious
      return (
        <g>
          {bg('#303854', '#1d2236')}
          <rect x="0" y="236" width="400" height="64" fill="#5e463a" />
          <rect x="136" y="42" width="128" height="196" rx="4" fill="#23283d" />
          <polygon points="142,48 258,48 258,236 142,236" fill="#ffdf76" opacity=".92" />
          <polygon points="142,236 258,236 330,300 84,300" fill="#ffe68a" opacity=".28" />
          <polygon points="142,48 214,34 214,252 142,236" fill="#8f5c43" />
          <circle cx="201" cy="148" r="6" fill="#ffd25a" />
          <path d="M225 110Q246 95 245 78M236 125Q262 108 263 85" stroke="#fff9d6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="110" cy="215" r="22" fill="#262b3d" />
          <ellipse cx="110" cy="242" rx="18" ry="26" fill="#262b3d" />
          <polygon points="94,200 100,178 110,196" fill="#262b3d" />
          <polygon points="126,200 120,178 110,196" fill="#262b3d" />
          <circle cx="104" cy="213" r="3" fill="#ffd75e" />
          <circle cx="117" cy="213" r="3" fill="#ffd75e" />
        </g>
      )
    case 2: // patient
      return (
        <g>
          {bg('#87d4f7', '#e9f9ff')}
          <path d="M0 220H400V300H0Z" fill="#77c47d" />
          <rect x="64" y="132" width="166" height="54" rx="8" fill="#32a86e" />
          <rect x="54" y="192" width="186" height="16" rx="5" fill="#46c285" />
          <rect x="78" y="208" width="12" height="36" fill="#34495e" />
          <rect x="204" y="208" width="12" height="36" fill="#34495e" />
          <path d="M126 186V200Q126 206 130 206Q134 206 134 186Z" fill="#5fe3a1" />
          <g transform="translate(298 158)">
            <rect x="-32" y="-56" width="64" height="10" rx="5" fill="#9b603c" />
            <rect x="-32" y="46" width="64" height="10" rx="5" fill="#9b603c" />
            <path d="M-24 -46H24L4 -2V2L24 46H-24L-4 2V-2Z" fill="#e6f7ff" opacity=".9" />
            <path d="M-14 -26H14L3 -3H-3Z" fill="#f3b644" />
            <path d="M-19 46H19L6 20H-6Z" fill="#f3b644" />
            <line x1="0" y1="0" x2="0" y2="24" stroke="#f3b644" strokeWidth="3" />
          </g>
        </g>
      )
    case 3: // creative
      return (
        <g>
          {bg('#3f4884', '#7a63b8')}
          {[
            [62, 54],
            [118, 86],
            [298, 60],
            [342, 114],
            [74, 178],
            [328, 198],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#ffe77d" />
          ))}
          <rect x="0" y="232" width="400" height="68" fill="#5a456e" />
          <g transform="translate(200 148) rotate(-12)">
            <polygon points="-46,30 -72,62 -36,52" fill="#ff5b49" />
            <polygon points="46,30 72,62 36,52" fill="#ff5b49" />
            <rect x="-42" y="-38" width="84" height="94" rx="8" fill="#d99f62" />
            <path d="M-42 -38L0 -86L42 -38Z" fill="#ff5b49" />
            <circle cx="0" cy="4" r="21" fill="#8de3ff" stroke="#fff6df" strokeWidth="6" />
            <path d="M-42 -2H42" stroke="#b57a40" strokeWidth="3" />
            <path d="M-18 56L0 96L18 56Z" fill="#ffbe3d" />
          </g>
          <rect x="44" y="218" width="54" height="12" rx="6" fill="#ff688c" transform="rotate(-18 71 224)" />
          <circle cx="328" cy="236" r="14" fill="#ffd94e" />
        </g>
      )
    case 4: // grateful
      return (
        <g>
          {bg('#ffae7c', '#ffe8cc')}
          <rect x="0" y="220" width="400" height="80" fill="#e8b896" />
          <ellipse cx="200" cy="226" rx="108" ry="18" fill="#c9936f" opacity=".5" />
          <rect x="118" y="114" width="164" height="108" rx="14" fill="#ef544c" />
          <rect x="108" y="92" width="184" height="32" rx="10" fill="#ff6b61" />
          <rect x="184" y="92" width="32" height="130" fill="#ffd55a" />
          <path d="M200 92C162 46 124 72 152 92Z" fill="#ffd55a" />
          <path d="M200 92C238 46 276 72 248 92Z" fill="#ffbf36" />
          <path d="M286 124L322 104L336 130L300 150Z" fill="#fffaf0" />
          <path d="M306 126Q312 118 318 126Q312 135 306 126" fill="#ef544c" />
        </g>
      )
    case 5: // resilient
      return (
        <g>
          {bg('#485b7c', '#b9d8ea')}
          <path d="M20 56Q64 26 112 52Q154 22 192 58Q210 74 176 80H32Q4 76 20 56Z" fill="#3a4a66" />
          <circle cx="318" cy="64" r="32" fill="#ffe270" />
          <path d="M0 226Q140 198 400 228V300H0Z" fill="#515b6e" />
          <path d="M88 228L178 190L212 222L286 196L324 246L106 254Z" fill="#3a4252" />
          <path d="M196 218L204 198L198 184" stroke="#1f2530" strokeWidth="4" fill="none" />
          <path d="M200 202Q202 146 200 116" stroke="#36a85a" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M200 144Q142 134 140 94Q184 92 200 136Z" fill="#59d478" />
          <path d="M200 124Q254 114 256 76Q212 76 200 118Z" fill="#3ab860" />
        </g>
      )
    case 6: // ambitious
      return (
        <g>
          {bg('#2c4478', '#f59c7f')}
          <polygon points="40,300 204,72 368,300" fill="#394d78" />
          <polygon points="204,72 288,300 368,300" fill="#273659" />
          <polygon points="204,72 152,146 184,136 204,162 232,134 256,144" fill="#fff7ea" />
          <path d="M108 274Q154 234 148 202T194 144" fill="none" stroke="#ffd26a" strokeWidth="4" strokeDasharray="7 7" />
          <line x1="204" y1="74" x2="204" y2="24" stroke="#222" strokeWidth="5" />
          <polygon points="206,25 274,40 206,56" fill="#ff4c44" />
          <path d="M0 242Q74 224 128 248T0 278Z" fill="#fff4ea" opacity=".55" />
        </g>
      )
    case 7: // generous
      return (
        <g>
          {bg('#92dc7e', '#65ba5c')}
          <rect x="66" y="66" width="268" height="172" rx="18" fill="#fff7ea" />
          <rect x="66" y="66" width="268" height="172" rx="18" fill="#ff6d66" opacity=".18" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={86 + i * 62} y="66" width="26" height="172" fill="#ff6d66" opacity=".22" />
          ))}
          <polygon points="104,174 176,120 176,184" fill="#f5c678" />
          <polygon points="116,172 172,132 172,180" fill="#6bc96c" />
          <polygon points="296,174 224,120 224,184" fill="#f5c678" />
          <polygon points="284,172 228,132 228,180" fill="#ff6859" />
          <circle cx="132" cy="112" r="20" fill="#ff4f47" />
          <circle cx="268" cy="112" r="20" fill="#8de05a" />
        </g>
      )
    case 8: // confident
      return (
        <g>
          {bg('#1d2547', '#2f3d73')}
          <polygon points="200,0 112,265 288,265" fill="#ffe688" opacity=".2" />
          <rect x="136" y="218" width="128" height="82" rx="10" fill="#46599c" />
          <rect x="164" y="190" width="72" height="28" rx="6" fill="#3a4a85" />
          <path d="M138 164L126 98L168 128L200 76L232 128L274 98L262 164Z" fill="#ffca3a" />
          <rect x="138" y="164" width="124" height="18" rx="6" fill="#e59f24" />
          <circle cx="200" cy="74" r="9" fill="#fff2a8" />
          <circle cx="126" cy="96" r="7" fill="#fff2a8" />
          <circle cx="274" cy="96" r="7" fill="#fff2a8" />
        </g>
      )
    case 9: // serenity
      return (
        <g>
          {bg('#ffa996', '#ffe3ba')}
          <circle cx="200" cy="156" r="46" fill="#fff3b5" />
          <path d="M0 156Q90 128 165 156T400 156V164H0Z" fill="#b38ca8" opacity=".55" />
          <rect x="0" y="160" width="400" height="140" fill="#6396b8" />
          <rect x="154" y="160" width="92" height="140" fill="#ffd9a6" opacity=".35" />
          <path d="M126 196H274M144 218H256M162 242H238" stroke="#fff6de" strokeWidth="3.5" strokeLinecap="round" opacity=".65" />
          <ellipse cx="200" cy="236" rx="44" ry="12" fill="#46a87b" />
          <path d="M200 202Q216 218 200 232Q184 218 200 202Z" fill="#ff8ab3" />
          <path d="M180 214Q198 222 196 232Q178 228 180 214Z" fill="#ffb8d1" />
          <path d="M220 214Q202 222 204 232Q222 228 220 214Z" fill="#ffb8d1" />
        </g>
      )
    case 10: // whisper
      return (
        <g>
          {bg('#1f2642', '#37426e')}
          <rect x="260" y="0" width="140" height="300" fill="#2b3459" />
          <rect x="278" y="32" width="92" height="128" rx="8" fill="#161b30" />
          <path d="M326 62A26 26 0 1 0 342 102A27 27 0 0 1 326 62" fill="#ffe89c" />
          <rect x="46" y="182" width="212" height="74" rx="18" fill="#4c5c94" />
          <rect x="58" y="160" width="76" height="34" rx="14" fill="#e9eefc" />
          <rect x="116" y="176" width="142" height="62" rx="12" fill="#6f84c9" />
          <path d="M148 112Q166 104 166 90M162 126Q188 114 188 94M178 140Q210 124 210 100" stroke="#9ac8ff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".75" />
        </g>
      )
    case 11: // glance
      return (
        <g>
          {bg('#f7e8d4', '#f2cfab')}
          <circle cx="200" cy="144" r="92" fill="#ffffff" stroke="#d95848" strokeWidth="14" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <line
              key={a}
              transform={`rotate(${a} 200 144)`}
              x1="200"
              y1="66"
              x2="200"
              y2="76"
              stroke="#7e8899"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          ))}
          <line x1="200" y1="144" x2="200" y2="92" stroke="#283145" strokeWidth="7" strokeLinecap="round" />
          <line x1="200" y1="144" x2="244" y2="162" stroke="#d95848" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="200" cy="144" r="8" fill="#283145" />
          <path d="M46 112H92M34 140H84M54 168H94" stroke="#d95848" strokeWidth="5" strokeLinecap="round" opacity=".6" />
        </g>
      )
    case 12: // wander
      return (
        <g>
          {bg('#87cefa', '#ffe8be')}
          <rect x="0" y="160" width="400" height="140" fill="#e6cfad" />
          <path d="M180 160L128 300H272L220 160Z" fill="#cbb18c" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${44 + i * 116} 82)`}>
              <rect x="0" y="24" width="84" height="62" fill="#fff5e4" />
              <polygon points="-8,24 92,24 82,0 2,0" fill={i % 2 ? '#4589e6' : '#ef5b4f'} />
            </g>
          ))}
          {[
            [188, 272],
            [212, 246],
            [186, 222],
            [210, 198],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="6" ry="10" fill="#6d5645" transform={`rotate(${i % 2 ? 15 : -15} ${x} ${y})`} />
          ))}
        </g>
      )
    case 13: // gather
      return (
        <g>
          {bg('#92deff', '#d4f6ff')}
          <path d="M0 198Q140 168 400 198V300H0Z" fill="#77c77f" />
          <ellipse cx="206" cy="240" rx="134" ry="44" fill="#46a3df" />
          {[
            [102, 168, '#ff6a52'],
            [154, 152, '#ffd043'],
            [208, 164, '#3d8bff'],
            [260, 150, '#ff7bb0'],
            [302, 174, '#ff983d'],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <ellipse cx="0" cy="8" rx="16" ry="12" fill={String(c)} />
              <circle cx="11" cy="-3" r="9" fill={String(c)} />
              <polygon points="19,-4 28,-1 19,2" fill="#ffa82b" />
              <circle cx="14" cy="-5" r="2" fill="#1d2433" />
            </g>
          ))}
        </g>
      )
    case 14: // vanish
      return (
        <g>
          {bg('#87d2fa', '#e4f7ff')}
          <rect x="0" y="138" width="400" height="162" fill="#f3d69d" />
          <path d="M0 130Q110 156 220 134T400 148V204Q280 236 170 202T0 218Z" fill="#45a7e5" />
          <path d="M0 206Q110 192 210 214T400 196" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" opacity=".85" />
          {[
            [92, 266, 1],
            [138, 248, 0.8],
            [184, 232, 0.5],
            [230, 218, 0.25],
          ].map(([x, y, op], i) => (
            <ellipse key={i} cx={x} cy={y} rx="12" ry="6" fill="#c79e61" opacity={op} transform={`rotate(-18 ${x} ${y})`} />
          ))}
        </g>
      )
    case 15: // stumble
      return (
        <g>
          {bg('#9dd6ff', '#eef9ff')}
          <path d="M0 210Q180 184 400 222V300H0Z" fill="#7fc77e" />
          <path d="M0 238Q190 212 400 248V300H0Z" fill="#d9c099" />
          <polygon points="184,242 204,226 222,244 192,250" fill="#7e8896" />
          <g transform="translate(152 174) rotate(24)">
            <path d="M-38 14H28Q42 14 42 28V36H-42V0H-14Z" fill="#ef5348" />
            <rect x="-44" y="34" width="88" height="10" rx="4" fill="#ffffff" />
          </g>
          <path d="M230 196Q254 182 268 198M244 218Q264 212 276 224" stroke="#d95848" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )
    case 16: // discover
      return (
        <g>
          {bg('#e9d4ae', '#d4b483')}
          <path d="M26 246Q120 196 196 206T346 72" fill="none" stroke="#9e633b" strokeWidth="6" strokeDasharray="10 10" />
          <path d="M332 58L360 86M360 58L332 86" stroke="#d94238" strokeWidth="8" strokeLinecap="round" />
          <circle cx="170" cy="148" r="78" fill="#d8a136" />
          <circle cx="170" cy="148" r="64" fill="#fffaf0" />
          <polygon points="170,96 184,148 156,148" fill="#e54d42" />
          <polygon points="170,200 184,148 156,148" fill="#3a6bc7" />
          <circle cx="170" cy="148" r="7" fill="#333" />
        </g>
      )
    case 17: // protect
      return (
        <g>
          {bg('#304b7a', '#6f9ad1')}
          {[
            [68, 62],
            [140, 44],
            [274, 54],
            [334, 92],
            [74, 174],
            [328, 198],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" fill="#ffffff" opacity=".8" />
          ))}
          <g transform="translate(152 150) rotate(-14)">
            <rect x="-36" y="-66" width="72" height="114" rx="36" fill="#ff5b52" />
            <rect x="-54" y="-12" width="38" height="28" rx="14" fill="#ff5b52" />
            <rect x="-36" y="34" width="72" height="22" rx="6" fill="#ffe7a8" />
          </g>
          <g transform="translate(248 156) rotate(14)">
            <rect x="-36" y="-66" width="72" height="114" rx="36" fill="#3a86ff" />
            <rect x="16" y="-12" width="38" height="28" rx="14" fill="#3a86ff" />
            <rect x="-36" y="34" width="72" height="22" rx="6" fill="#ffe7a8" />
          </g>
        </g>
      )
    case 18: // borrow
      return (
        <g>
          {bg('#f4e2c7', '#e3c49a')}
          <rect x="44" y="196" width="312" height="104" rx="12" fill="#b87c4f" />
          <rect x="86" y="72" width="160" height="148" rx="10" fill="#fffdf6" />
          <path d="M110 106H222M110 132H222M110 158H194" stroke="#b9c6d8" strokeWidth="6" strokeLinecap="round" />
          <g transform="translate(274 134) rotate(-32)">
            <rect x="-12" y="-76" width="24" height="120" rx="8" fill="#2f80ed" />
            <rect x="-12" y="-26" width="24" height="14" fill="#ffd154" />
            <polygon points="-12,44 12,44 0,74" fill="#f3d49b" />
            <polygon points="-4,62 4,62 0,74" fill="#243045" />
          </g>
        </g>
      )
    default: // 19 imagine
      return (
        <g>
          {bg('#6f74df', '#f7b2d9')}
          <path d="M84 188Q114 146 154 166Q188 122 238 158Q282 142 316 188Z" fill="#fff9f2" />
          <rect x="134" y="114" width="34" height="62" fill="#8992f5" />
          <polygon points="130,114 151,82 172,114" fill="#ff739b" />
          <rect x="178" y="88" width="44" height="88" fill="#a2aaff" />
          <polygon points="174,88 200,50 226,88" fill="#ffd15c" />
          <rect x="232" y="122" width="34" height="54" fill="#8992f5" />
          <polygon points="228,122 249,92 270,122" fill="#ff739b" />
          <circle cx="88" cy="74" r="5" fill="#fff5b8" />
          <circle cx="316" cy="84" r="6" fill="#fff5b8" />
        </g>
      )
  }
}
