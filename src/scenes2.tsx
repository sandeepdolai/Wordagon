// Custom 400x300 illustrations for Journey Chapters 3-4 (indices 20-39).
export function SceneSet2({ index, id }: { index: number; id: string }) {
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
    case 20: // meadow
      return (
        <g>
          {bg('#6dc7ff', '#def7ff')}
          <circle cx="322" cy="62" r="30" fill="#ffe169" />
          <path d="M0 176Q120 144 260 172T400 162V300H0Z" fill="#7dd677" />
          <path d="M0 226Q160 198 400 232V300H0Z" fill="#51b85f" />
          {[
            [72, 234, '#ff6359'],
            [134, 212, '#ffd84d'],
            [208, 246, '#ffffff'],
            [274, 224, '#ff7bb5'],
            [334, 250, '#ffd84d'],
            [102, 266, '#ffffff'],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <line x1="0" y1="0" x2="0" y2="24" stroke="#2d7a42" strokeWidth="3" />
              <circle cx="0" cy="-2" r="9" fill={String(c)} />
              <circle cx="0" cy="-2" r="3.5" fill="#ffbe33" />
            </g>
          ))}
        </g>
      )
    case 21: // glacier
      return (
        <g>
          {bg('#8fd3f4', '#e8f9ff')}
          <polygon points="0,196 105,120 205,196" fill="#46698c" />
          <polygon points="220,196 315,105 400,196" fill="#3a5a7a" />
          <polygon points="48,224 140,76 238,88 342,224" fill="#d9f6ff" />
          <polygon points="140,76 184,224 238,88" fill="#92dcf5" />
          <polygon points="238,88 265,224 342,224" fill="#6bc0e0" />
          <rect x="0" y="218" width="400" height="82" fill="#2d94bf" />
          <polygon points="118,240 168,236 184,254 106,254" fill="#e6faff" />
        </g>
      )
    case 22: // horizon
      return (
        <g>
          {bg('#36528c', '#ff9d76')}
          <circle cx="200" cy="184" r="44" fill="#ffe17d" />
          <rect x="0" y="184" width="400" height="116" fill="#2b5f8f" />
          <rect x="166" y="184" width="68" height="116" fill="#ffbe70" opacity=".4" />
          <polygon points="242,184 268,184 264,192 246,192" fill="#ffffff" />
          <polygon points="255,154 255,184 270,184" fill="#ffffff" />
        </g>
      )
    case 23: // thunder
      return (
        <g>
          {bg('#1f263b', '#3a4668')}
          <path d="M40 56Q92 24 146 48Q198 16 254 44Q314 24 358 58Q380 82 340 88H56Q14 82 40 56Z" fill="#2b334d" />
          <polygon points="214,76 176,144 212,144 182,218 248,132 212,132" fill="#ffe054" />
          <rect x="0" y="232" width="400" height="68" fill="#182030" />
          <polygon points="282,232 344,232 344,186 313,162 282,186" fill="#252f47" />
          <rect x="304" y="198" width="18" height="18" fill="#ffd966" />
        </g>
      )
    case 24: // breeze
      return (
        <g>
          {bg('#f3e3cf', '#e8ceb0')}
          <rect x="92" y="42" width="216" height="196" rx="10" fill="#7ec9ff" stroke="#ffffff" strokeWidth="10" />
          <path d="M97 196Q184 166 303 198V233H97Z" fill="#68bf76" />
          <path d="M98 46H156Q184 134 148 232H98Z" fill="#ffffff" opacity=".88" />
          <path d="M302 46H252Q274 138 246 232H302Z" fill="#ffffff" opacity=".88" />
          <path d="M132 108Q196 86 244 108T328 96" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M118 148Q176 132 228 152T306 138" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".8" />
        </g>
      )
    case 25: // valley
      return (
        <g>
          {bg('#7ad3ff', '#e4f8ff')}
          <polygon points="0,78 188,200 0,248" fill="#4f9973" />
          <polygon points="400,68 212,200 400,250" fill="#3a7d68" />
          <polygon points="0,152 174,230 0,300" fill="#67b875" />
          <polygon points="400,146 226,230 400,300" fill="#2d6658" />
          <path d="M196 196Q216 224 186 254T216 300H174Q154 268 184 236T196 196Z" fill="#43a7e6" />
        </g>
      )
    case 26: // eclipse
      return (
        <g>
          {bg('#16132b', '#332259')}
          {[
            [56, 54],
            [114, 96],
            [316, 62],
            [344, 152],
            [72, 226],
            [298, 240],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#fff5b8" />
          ))}
          <circle cx="200" cy="148" r="76" fill="#ffbf47" opacity=".32" />
          <circle cx="200" cy="148" r="60" fill="#ffe169" />
          <circle cx="200" cy="148" r="53" fill="#171429" />
        </g>
      )
    case 27: // ripple
      return (
        <g>
          {bg('#2c8eb0', '#185c7d')}
          <circle cx="200" cy="150" r="98" fill="none" stroke="#8de6f7" strokeWidth="3.5" opacity=".35" />
          <circle cx="200" cy="150" r="68" fill="none" stroke="#8de6f7" strokeWidth="4" opacity=".55" />
          <circle cx="200" cy="150" r="40" fill="none" stroke="#b8f4ff" strokeWidth="4.5" opacity=".8" />
          <circle cx="200" cy="150" r="14" fill="#617385" />
          <path d="M84 96A34 34 0 1 1 56 130L84 114Z" fill="#4eb876" />
        </g>
      )
    case 28: // summit
      return (
        <g>
          {bg('#2462b8', '#b8e8ff')}
          <circle cx="200" cy="64" r="28" fill="#fff294" />
          <path d="M0 246Q84 216 172 246T400 236V300H0Z" fill="#ffffff" opacity=".75" />
          <polygon points="36,300 200,98 364,300" fill="#5b7aa8" />
          <polygon points="200,98 286,300 364,300" fill="#3a537a" />
          <polygon points="200,98 144,168 182,158 206,178 232,154 256,166" fill="#ffffff" />
          <ellipse cx="200" cy="96" rx="12" ry="7" fill="#7c8796" />
          <ellipse cx="200" cy="87" rx="8" ry="5" fill="#9ca6b5" />
        </g>
      )
    case 29: // lagoon
      return (
        <g>
          {bg('#16689e', '#1a85ba')}
          <path d="M68 230C34 150 96 62 200 62C304 62 366 150 332 230Z" fill="#f3d69b" />
          <ellipse cx="200" cy="176" rx="110" ry="74" fill="#4be0d6" />
          <ellipse cx="200" cy="186" rx="72" ry="44" fill="#2cc2c4" />
          <path d="M98 122Q86 86 68 74M98 122Q122 86 138 94M98 122Q72 104 54 114" stroke="#399e52" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M104 166L98 122" stroke="#7d5336" strokeWidth="8" strokeLinecap="round" />
        </g>
      )
    case 30: // honest
      return (
        <g>
          {bg('#f4ebd9', '#e3d0b1')}
          <rect x="0" y="236" width="400" height="64" fill="#ba895b" />
          <rect x="193" y="88" width="14" height="148" fill="#c99330" />
          <rect x="148" y="228" width="104" height="16" rx="8" fill="#a87520" />
          <rect x="92" y="88" width="216" height="10" rx="5" fill="#e0ab3e" />
          <path d="M108 98L82 164H134ZM292 98L266 164H318Z" fill="none" stroke="#8f6722" strokeWidth="3.5" />
          <path d="M74 164H142Q108 192 74 164Z" fill="#e0ab3e" />
          <path d="M258 164H326Q292 192 258 164Z" fill="#e0ab3e" />
          <circle cx="200" cy="84" r="12" fill="#ffd25e" />
        </g>
      )
    case 31: // humble
      return (
        <g>
          {bg('#ebd8c3', '#cfa987')}
          <rect x="0" y="216" width="400" height="84" fill="#9c6b49" />
          <path d="M126 164H274Q268 224 200 224Q132 224 126 164Z" fill="#e6dcd0" />
          <ellipse cx="200" cy="164" rx="74" ry="12" fill="#f7f2eb" />
          <path d="M294 218Q324 188 352 204Q334 232 294 218Z" fill="#d96736" />
        </g>
      )
    case 32: // loyal
      return (
        <g>
          {bg('#ffa97a', '#ffe3a8')}
          <rect x="0" y="220" width="400" height="80" fill="#825b46" />
          <rect x="44" y="54" width="102" height="166" fill="#5b3e30" />
          <circle cx="132" cy="144" r="5" fill="#ffd45a" />
          <g transform="translate(232 184)">
            <ellipse cx="0" cy="12" rx="28" ry="34" fill="#c77a3c" />
            <circle cx="-12" cy="-30" r="22" fill="#c77a3c" />
            <ellipse cx="-2" cy="-28" rx="9" ry="16" fill="#8f4e22" />
            <path d="M22 24Q46 8 44 -8" stroke="#c77a3c" strokeWidth="10" strokeLinecap="round" fill="none" />
            <rect x="-28" y="-12" width="32" height="8" rx="4" fill="#e6453e" />
            <circle cx="-20" cy="-34" r="3" fill="#222" />
          </g>
        </g>
      )
    case 33: // cautious
      return (
        <g>
          {bg('#a3d4f5', '#e8f7ff')}
          <path d="M0 198Q180 184 400 202V300H0Z" fill="#d9ecfa" />
          <ellipse cx="144" cy="248" rx="58" ry="16" fill="#70bfff" />
          <ellipse cx="264" cy="264" rx="46" ry="14" fill="#70bfff" />
          <rect x="292" y="136" width="10" height="74" fill="#57606f" />
          <polygon points="297,86 336,144 258,144" fill="#ffd02b" stroke="#2f3542" strokeWidth="5" />
          <line x1="297" y1="106" x2="297" y2="124" stroke="#2f3542" strokeWidth="5" strokeLinecap="round" />
          <circle cx="297" cy="133" r="3" fill="#2f3542" />
        </g>
      )
    case 34: // sincere
      return (
        <g>
          {bg('#f5dcd6', '#e8c4be')}
          <rect x="76" y="72" width="248" height="162" rx="14" fill="#fffaf3" transform="rotate(-4 200 153)" />
          <path d="M108 112H252M108 138H264M108 164H212" stroke="#c9b4b0" strokeWidth="6" strokeLinecap="round" />
          <circle cx="272" cy="192" r="24" fill="#d94242" />
          <path d="M272 204Q258 192 264 182Q272 184 272 190Q272 184 280 182Q286 192 272 204Z" fill="#ff9e9e" />
        </g>
      )
    case 35: // gentle
      return (
        <g>
          {bg('#ffe0eb', '#fff5f8')}
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              transform={`rotate(${a} 200 150)`}
              cx="200"
              cy="94"
              rx="38"
              ry="58"
              fill={a % 120 ? '#ff9cc2' : '#ffb8d4'}
            />
          ))}
          <circle cx="200" cy="150" r="30" fill="#ffe169" />
          <circle cx="236" cy="112" r="11" fill="#e6453e" />
          <circle cx="242" cy="105" r="5" fill="#222" />
          <circle cx="232" cy="114" r="2.2" fill="#222" />
          <circle cx="239" cy="116" r="2.2" fill="#222" />
        </g>
      )
    case 36: // witty
      return (
        <g>
          {bg('#2c3c4f', '#1c2633')}
          <path d="M88 92Q88 64 126 64H274Q312 64 312 92V168Q312 196 274 196H168L128 228V196H126Q88 196 88 168Z" fill="#ffffff" />
          <circle cx="200" cy="122" r="32" fill="#ffdb4d" />
          <rect x="188" y="150" width="24" height="14" rx="4" fill="#8b96a8" />
          <path d="M200 76V66M156 122H144M244 122H256" stroke="#ffdb4d" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )
    case 37: // stubborn
      return (
        <g>
          {bg('#308cb8', '#15476b')}
          <path d="M0 242Q120 224 230 248T400 236V300H0Z" fill="#2b455e" />
          <circle cx="200" cy="70" r="16" fill="none" stroke="#cfd8e3" strokeWidth="8" />
          <line x1="200" y1="86" x2="200" y2="228" stroke="#cfd8e3" strokeWidth="14" strokeLinecap="round" />
          <line x1="158" y1="112" x2="242" y2="112" stroke="#cfd8e3" strokeWidth="12" strokeLinecap="round" />
          <path d="M126 176Q138 234 200 234Q262 234 274 176" fill="none" stroke="#cfd8e3" strokeWidth="14" strokeLinecap="round" />
          <path d="M38 144Q96 128 144 146M258 158Q316 142 368 162" stroke="#85d7f2" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".65" />
        </g>
      )
    case 38: // reliable
      return (
        <g>
          {bg('#ffd7a8', '#fff2dc')}
          <rect x="0" y="232" width="400" height="68" fill="#c99163" />
          <circle cx="144" cy="76" r="26" fill="#ffca47" />
          <circle cx="256" cy="76" r="26" fill="#ffca47" />
          <line x1="164" y1="208" x2="148" y2="232" stroke="#36485e" strokeWidth="10" strokeLinecap="round" />
          <line x1="236" y1="208" x2="252" y2="232" stroke="#36485e" strokeWidth="10" strokeLinecap="round" />
          <circle cx="200" cy="148" r="76" fill="#319e84" />
          <circle cx="200" cy="148" r="60" fill="#ffffff" />
          <line x1="200" y1="148" x2="200" y2="108" stroke="#223142" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="200" y1="148" x2="232" y2="148" stroke="#ef5244" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="200" cy="148" r="6.5" fill="#223142" />
        </g>
      )
    default: // 39 courage
      return (
        <g>
          {bg('#2c3c6b', '#d97a6c')}
          <polygon points="0,174 116,174 74,300 0,300" fill="#273247" />
          <polygon points="400,174 284,174 326,300 400,300" fill="#273247" />
          <path d="M96 174Q200 202 304 174" fill="none" stroke="#8f5c3e" strokeWidth="10" />
          <path d="M96 140Q200 168 304 140" fill="none" stroke="#b57a56" strokeWidth="4" />
          {[130, 165, 200, 235, 270].map((x) => (
            <line key={x} x1={x} y1="150" x2={x} y2="184" stroke="#b57a56" strokeWidth="4" />
          ))}
          <circle cx="200" cy="126" r="14" fill="#ffe169" />
          <circle cx="200" cy="126" r="26" fill="#ffe169" opacity=".28" />
        </g>
      )
  }
}
