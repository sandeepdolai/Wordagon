import { JourneyScene } from './Sky'
import { useId } from 'react'
import type { Scene } from './lessons'

// Shared palette, paper grain, and layered silhouettes for the lesson illustrations.
function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        fill="#fffdf4"
        d="M0 0Q3-12 21-12Q27-32 50-28C64-64 118-62 126-17Q149-20 156-7Q174-8 180 0Z"
      />
      <path fill="#e2f3ff" d="M9 0Q14-4 46-8Q58-25 85-19Q108-37 126-17Q149-20 156-7Q174-8 180 0Z" />
    </g>
  )
}
function Plane() {
  return (
    <g transform="translate(6 -7) rotate(-14 200 150)">
      <g stroke="#fff" opacity=".9" strokeWidth="2.2" strokeLinecap="round">
        <path d="M-20 153H80M10 165H59M31 137H52" />
      </g>
      <path fill="#c53225" d="M175 131L125 43Q124 37 156 37Q169 37 176 46L251 124Z" />
      <path fill="#ff5a38" d="M196 121L128 40Q158 32 173 43L250 121Z" />
      <path fill="#ffecc4" d="M151 68L190 59L201 70L161 80Z" />
      <path fill="#183e59" d="M179 124Q192 70 238 92Q250 96 262 129Z" />
      <path fill="#8de3f8" d="M187 122Q200 79 236 98Q245 100 255 125Z" />
      <path fill="#fcfffb" d="M203 99L214 95L204 120H194ZM218 95L224 95L213 120H209Z" />
      <path
        fill="#ff5238"
        d="M56 149L44 88Q45 82 65 85Q71 85 77 94L108 131Q220 107 275 120L293 125L290 183Q241 201 169 178L65 158Q57 156 56 149"
      />
      <path fill="#ffd43e" d="M47 103L76 93L83 104L50 117Z" />
      <path fill="#ff9263" d="M117 134Q206 110 270 124L270 131Q190 124 117 134" />
      <path fill="#fae9c9" d="M58 153L282 146L286 184Q240 201 168 178L65 158Z" />
      <path fill="#c6bdb1" d="M127 167Q237 184 282 166L282 184Q241 201 166 178Z" />
      <path fill="#c32b2b" d="M100 147L69 169L37 169Q31 168 37 161L59 147Z" />
      <path fill="#ff6545" d="M100 146L66 163L34 166L56 147Z" />
      <path
        fill="#d63722"
        d="M269 117Q281 112 298 120Q316 137 300 179Q293 190 266 189Q276 148 269 117Z"
      />
      <path fill="#ff6933" d="M269 117Q280 112 297 120L302 137L272 142Z" />
      <ellipse cx="300" cy="152" rx="15" ry="32" fill="#233650" />
      <g transform="rotate(16 316 152)">
        <ellipse cx="316" cy="152" rx="21" ry="73" fill="white" opacity=".25" />
        <path
          d="M301 102Q296 120 297 140M333 189Q337 169 336 151"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M318 149Q336 79 318 83Q306 86 313 149M314 155Q296 225 314 221Q326 218 319 155"
          fill="#293953"
        />
        <path d="M314 86Q324 77 325 95H311ZM307 208H321Q317 230 307 217" fill="#ffcc33" />
      </g>
      <path fill="#ffb621" d="M307 139Q333 136 333 152Q332 165 307 164Q299 150 307 139" />
      <path fill="#ffea92" d="M309 140Q326 140 328 147L308 149Z" />
      <path fill="#b83228" d="M239 150L137 227Q133 231 90 222Q78 216 92 201L155 150Z" />
      <path fill="#ff5434" d="M236 149L136 220Q130 226 92 216Q87 215 93 204L155 149Z" />
      <path fill="#fff4ce" d="M113 185L171 195L153 209L100 198Z" />
      <path d="M155 149L234 149" stroke="#ff9474" strokeWidth="4" strokeLinecap="round" />
      <path d="M227 184L245 208L259 187" fill="none" strokeWidth="5" stroke="#393c4b" />
      <circle cx="245" cy="208" r="14" fill="#202e42" />
      <circle cx="245" cy="208" r="6" fill="#dee5da" />
    </g>
  )
}
export function Artwork({ scene }: { scene: Scene }) {
  const id = useId().replace(/[^a-z0-9]/gi, ''),
    night = scene === 'moon',
    rain = scene === 'umbrella',
    water = scene === 'fish',
    lake = scene === 'boat'
  const sky =
    typeof scene === 'number'
      ? [
          ['#52aeff', '#eef9ff'],
          ['#609cf3', '#ffe9bc'],
          ['#61cdde', '#e1ffec'],
          ['#9593ff', '#ffdfeb'],
          ['#ff9b77', '#fff2ca'],
        ][Math.floor(scene / 2) % 5]
      : night
        ? ['#18214a', '#8162b6']
        : rain
          ? ['#5263a2', '#afdafa']
          : water
            ? ['#73e4e6', '#13679a']
            : lake
              ? ['#f5a784', '#ffe6b0']
              : ['#51b5fb', '#d4f5ff']
  const paint = (key: string) => 'url(#' + id + key + ')'
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id={id + 'sky'} x2="0" y2="1">
          <stop stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <linearGradient id={id + 'red'} x2=".7" y2="1">
          <stop stopColor="#ff8c56" />
          <stop offset=".45" stopColor="#ff4539" />
          <stop offset="1" stopColor="#c12a42" />
        </linearGradient>
        <filter id={id + 'paper'}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".7"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      {typeof scene === 'number' ? (
        <JourneyScene index={scene} id={id} />
      ) : (
        <>
          <path fill={paint('sky')} d="M0 0H400V300H0Z" />
          {!water && !night && !rain && (
            <>
              <circle cx="310" cy="68" r="35" fill="#ffdf77" />
              <Cloud x={-37} y={88} s={0.85} />
              <Cloud x={274} y={96} s={0.7} />
              <Cloud x={-78} y={202} s={1.12} />
              <Cloud x={248} y={212} s={1.3} />
              <path
                d="M139 45H174M116 51H142M338 121H379"
                stroke="#fff"
                strokeWidth="3"
                opacity=".65"
                strokeLinecap="round"
              />
            </>
          )}
          {night && (
            <>
              <path d="M232 40A83 83 0 1 0 283 164A87 87 0 0 1 232 40" fill="#ffed9e" />
              {Array.from({ length: 41 }, (_, i) => (
                <path
                  key={i}
                  fill="#fff9ce"
                  transform={`translate(${(i * 67) % 400} ${(i * i * 3) % 210}) scale(${i % 4 === 0 ? 1 : 0.45})`}
                  d="M0-6L1-1L5 0L1 1L0 6L-1 1L-5 0L-1-1Z"
                />
              ))}
            </>
          )}
          {!water && (
            <g opacity={night ? 0.45 : 1}>
              <path
                fill="#78abcc"
                d="M0 175L51 217L84 195L129 233L150 221L206 247L284 212L307 225L359 181L400 209V300H0"
              />
              <path fill="#548fb4" d="M0 175L51 217L84 195L68 256L0 275M359 181L400 209V284H338Z" />
              <path
                fill="#fffaf1"
                d="M359 181L331 205L349 200L357 204L364 196L381 197ZM84 195L69 210L81 207L89 213L95 205Z"
              />
              {scene === 'mountain' && (
                <>
                  <path fill="#4d6b9c" d="M23 252L200 36L379 262Z" />
                  <path fill="#7b9dc4" d="M200 36L171 139L192 137L147 263H31Z" />
                  <path
                    fill="#fff8ed"
                    d="M200 36L116 139L164 113L173 134L198 103L231 153L229 121L267 121Z"
                  />
                </>
              )}
              <path d="M0 224Q55 212 133 253T400 230V300H0" fill="#74bda1" />
              <path d="M0 276Q181 296 284 244Q349 216 400 252V300H0" fill="#388a80" />
              <path d="M0 245Q73 228 196 300H0" fill="#98cd61" />
              <path d="M203 300Q324 268 400 245V300" fill="#225e63" />
              {Array.from({ length: 15 }, (_, i) => (
                <path
                  key={i}
                  transform={`translate(${((i * 23) % 176) + (i % 2 ? 222 : 0)} ${((i * 17) % 26) + 267}) scale(${0.4 + (i % 4) * 0.23})`}
                  d="M0 0L7-26L14 0Z"
                  fill="#236868"
                />
              ))}
            </g>
          )}
        </>
      )}
      {scene === 'plane' && <Plane />}
      {scene === 'apple' && (
        <>
          <path d="M201 112Q181 42 260 39Q267 93 201 96" fill="#227455" />
          <path
            d="M205 112Q198 59 167 54"
            stroke="#6c3c24"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M200 99C94 45 77 181 146 234Q165 247 198 237C241 263 282 218 289 153Q290 60 200 99"
            fill={paint('red')}
          />
          <path
            d="M137 148Q137 121 160 119"
            fill="none"
            stroke="#ffbc90"
            strokeWidth="15"
            strokeLinecap="round"
          />
        </>
      )}
      {rain && (
        <>
          {Array.from({ length: 48 }, (_, i) => (
            <path
              key={i}
              d={`M${(i * 113) % 400} ${(i * i * 13) % 257}l-6 16`}
              stroke="#d4faff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
          <g transform="rotate(12 200 150)">
            <path
              d="M200 42V224a21 21 0 0 1-42 0"
              strokeWidth="9"
              stroke="#263450"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M70 150Q100-37 330 150Q300 127 260 150Q200 124 140 150Q106 127 70 150"
              fill="#ffbb16"
            />
            <path
              d="M70 150Q85 52 200 52Q148 70 140 150Q106 127 70 150M200 52Q316 52 330 150Q300 127 260 150Q250 77 200 52"
              fill="#ff6d38"
            />
          </g>
        </>
      )}
      {water && (
        <>
          <path d="M0 0H130L20 300H0ZM176 0H233L98 300H79" fill="#fff" opacity=".14" />
          <path
            d="M128 149L60 98Q80 153 60 202ZM118 155Q200 21 323 150Q203 275 118 155"
            fill="#ff8032"
          />
          <path
            d="M145 121Q169 143 148 185L169 198Q194 152 170 103ZM212 91Q239 134 211 208L234 206Q261 139 235 94"
            fill="#fff6d4"
          />
          <circle cx="277" cy="137" r="10" fill="#243653" />
          <circle cx="280" cy="134" r="3" fill="#fff" />
          <g stroke="white" fill="none" opacity=".8" strokeWidth="3">
            <circle cx="334" cy="121" r="6" />
            <circle cx="349" cy="92" r="13" />
          </g>
        </>
      )}
      {scene === 'flower' && (
        <>
          <path
            fill="#20715a"
            d="M192 270V119H207V270M200 240Q133 246 118 188Q174 181 200 240M200 257Q215 178 288 189Q280 248 200 257"
          />
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="74"
              rx="24"
              ry="43"
              fill={i % 2 ? '#ff85b5' : '#fa6597'}
              transform={'rotate(' + i * 45 + ' 200 117)'}
            />
          ))}
          <circle cx="200" cy="117" r="40" fill="#ffc434" />
        </>
      )}
      {scene === 'house' && (
        <>
          <path d="M115 150L201 68L285 149V248H115Z" fill="#fff0cb" />
          <path fill="#ee4936" d="M84 155L201 48L315 155H279L201 87L121 155Z" />
          <path fill="#2c6374" d="M143 181H182V219H143ZM216 248V180H254V248Z" />
          <path d="M163 181V219M143 200H182" stroke="#fff" strokeWidth="5" />
          <circle cx="200" cy="137" r="15" fill="#fdb341" />
        </>
      )}
      {lake && (
        <>
          <path d="M0 206H400V300H0Z" fill="#399db8" />
          <path d="M81 192H324L291 234H119Z" fill="#ab3c32" />
          <path d="M100 182H193V44Z" fill="#ff6541" />
          <path d="M209 61V182H303Z" fill="#fffae4" />
          <path d="M200 202V42" stroke="#4b3658" strokeWidth="6" />
          <path
            d="M50 253H156M220 264H303M121 279H193"
            stroke="#8cdae5"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      )}
      {scene === 'tree' && (
        <>
          <circle fill="#227864" cx="156" cy="137" r="69" />
          <circle fill="#42934d" cx="253" cy="130" r="64" />
          <circle fill="#76b836" cx="197" cy="98" r="76" />
          <path
            d="M181 264L192 177L150 130L192 155L198 75L209 165L260 124L211 188L221 264"
            fill="#73452f"
          />
        </>
      )}
      {scene === 'book' && (
        <g transform="rotate(-10 200 150)">
          <path d="M62 72H338V243H62Z" fill="#c6383b" />
          <path
            d="M76 61Q148 41 200 81Q256 42 325 61V223Q265 198 200 238Q130 196 76 223Z"
            fill="#fff5de"
          />
          <path d="M200 80Q247 47 325 61V222Q260 196 200 238" fill="#f4daac" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={'translate(0 ' + i * 22 + ')'}
              d="M96 95Q141 85 179 106M221 106Q264 85 305 95"
              stroke="#b78364"
              fill="none"
              strokeWidth="6"
            />
          ))}
        </g>
      )}
      {scene === 'rainbow' && (
        <>
          {['#ff5851', '#ff964b', '#ffdd48', '#62ce75', '#349ee7', '#8066d4'].map((fill, i) => (
            <path
              key={i}
              d={`M${40 + i * 16} 211a${160 - i * 16} ${160 - i * 16} 0 0 1 ${320 - i * 32} 0`}
              stroke={fill}
              fill="none"
              strokeWidth="17"
            />
          ))}
          <Cloud x={2} y={229} s={0.9} />
          <Cloud x={240} y={229} s={0.9} />
        </>
      )}
      <path
        d="M0 0H400V300H0Z"
        filter={paint('paper')}
        opacity=".115"
        style={{ mixBlendMode: 'multiply' }}
      />
    </svg>
  )
}
