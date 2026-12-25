import {
  Smile,
  Search,
  Hourglass,
  Palette,
  Gift,
  Sprout,
  Flag,
  HandHeart,
  Crown,
  Sunrise,
  Wind,
  Eye,
  Footprints,
  Group,
  Eraser,
  Waves,
  Compass,
  Shield,
  BookOpen,
  Cloud,
  Flower2,
  Snowflake,
  Sunset,
  CloudLightning,
  Feather,
  Mountain,
  Eclipse,
  Droplets,
  MountainSnow,
  Sailboat,
  Scale,
  Leaf,
  Dog,
  TriangleAlert,
  Heart,
  Bird,
  Laugh,
  Anchor,
  BadgeCheck,
  ShieldCheck,
  Drum,
  Music,
  Music2,
  Mic,
  Gauge,
  Users,
  Repeat2,
  Hand,
  Guitar,
  Piano,
  HeartCrack,
  Rainbow,
  Droplet,
  Landmark,
  Globe,
  MoveHorizontal,
  Circle,
  Citrus,
  Ribbon,
  Telescope,
  ListChecks,
  Lightbulb,
  Fingerprint,
  Calculator,
  Columns2,
  CloudSun,
  Binoculars,
  Grid3X3,
  Variable,
  Target,
  Handshake,
  HeartHandshake,
  MessagesSquare,
  Megaphone,
  Mail,
  MessageCircle,
  Ear,
  ThumbsUp,
  Bold,
  ScanSearch,
  CloudCheck,
  HeartPulse,
  Sparkles,
  PartyPopper,
  CloudRain,
  Camera,
  Gem,
  Undo2,
  Sun,
  HeartPlus,
  Pencil,
  Wrench,
  Speech,
  Network,
  AudioLines,
  Badge,
  Clock,
  Timer,
  Cherry,
  ListCheck,
} from 'lucide-react'
const symbols = [
  Smile,
  Search,
  Hourglass,
  Palette,
  Gift,
  Sprout,
  Flag,
  HandHeart,
  Crown,
  Sunrise,
  Wind,
  Eye,
  Footprints,
  Group,
  Eraser,
  Waves,
  Compass,
  Shield,
  BookOpen,
  Cloud,
  Flower2,
  Snowflake,
  Sunset,
  CloudLightning,
  Feather,
  Mountain,
  Eclipse,
  Droplets,
  MountainSnow,
  Sailboat,
  Scale,
  Leaf,
  Dog,
  TriangleAlert,
  Heart,
  Bird,
  Laugh,
  Anchor,
  BadgeCheck,
  ShieldCheck,
  Drum,
  Music,
  Music2,
  Mic,
  Gauge,
  Users,
  Repeat2,
  Hand,
  Guitar,
  Piano,
  HeartCrack,
  Rainbow,
  Droplet,
  Landmark,
  Globe,
  MoveHorizontal,
  Circle,
  Citrus,
  Ribbon,
  Telescope,
  ListChecks,
  Lightbulb,
  Fingerprint,
  Calculator,
  Columns2,
  CloudSun,
  Binoculars,
  Grid3X3,
  Variable,
  Target,
  Handshake,
  HeartHandshake,
  MessagesSquare,
  Megaphone,
  Mail,
  MessageCircle,
  Ear,
  ThumbsUp,
  Bold,
  ScanSearch,
  CloudCheck,
  HeartPulse,
  Sparkles,
  PartyPopper,
  CloudRain,
  Camera,
  Gem,
  Undo2,
  Sun,
  HeartPlus,
  Pencil,
  Wrench,
  Speech,
  Network,
  AudioLines,
  Badge,
  Clock,
  Timer,
  Cherry,
  ListCheck,
]
const colors = [
  ['#ff533c', '#ff8e48', '#ce332b'],
  ['#7563ef', '#ae8bff', '#5041cb'],
  ['#058e96', '#42dbc5', '#006a79'],
  ['#e3497b', '#ff93a4', '#bd2a62'],
  ['#2478da', '#50c3ff', '#18529d'],
]
export function JourneyScene({ index }: { index: number }) {
  const Symbol = symbols[index]
  const [main, light, shade] = colors[(index + Math.floor(index / 10)) % colors.length]
  const chapter = Math.floor(index / 10)
  const stamp = (x: number, y: number, r: number) => (
    <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
      <circle cy="5" r="54" fill={shade} opacity=".26" />
      <circle r="52" fill="#fffcf0" stroke={main} strokeWidth="6" />
      <Symbol x="-35" y="-35" width="70" height="70" strokeWidth="1.9" color={shade} />
    </g>
  )
  if (chapter === 1)
    return (
      <g transform="rotate(8 200 146)">
        <path d="M201 209C175 291 125 194 62 244" stroke="#fffde0" strokeWidth="4" fill="none" />
        <path d="M132 224l36 28-2-30-36 24M72 220l27 27 2-26-27 30" fill="#ff6a2d" />
        <path d="M200 24L310 112L200 227L90 112Z" fill={light} />
        <path d="M200 24V227L310 112H90L200 227Z" fill={shade} />
        <path d="M200 24L310 112H200Z" fill={main} />
        {stamp(200, 114, 46)}
      </g>
    )
  if (chapter === 2)
    return (
      <g>
        <path fill="#5b75a5" d="M10 250L149 84L211 142L259 95L399 247Z" />
        <path fill="#354e79" d="M150 85L179 148L154 154L202 240H115Z" />
        <path
          fill="#fffcf3"
          d="M83 163L149 84L211 142L259 95L316 157L267 138L236 166L218 151L170 184L147 129Z"
        />
        <path stroke="#403654" strokeWidth="7" d="M148 108V24" />
        <path fill={main} d="M152 25H223L209 40L223 55H152Z" />
        {stamp(242, 167, 47)}
      </g>
    )
  if (chapter === 3)
    return (
      <g transform="rotate(-6 200 142)">
        <path
          d="M200 31L298 66Q306 199 200 253Q94 199 102 66Z"
          fill={shade}
          stroke="#ffcb4f"
          strokeWidth="10"
        />
        <path d="M200 37V244Q102 192 108 70Z" fill={light} />
        <path
          d="M200 53L280 81Q276 189 200 229Q120 189 120 81Z"
          stroke="#ffe090"
          fill="none"
          strokeWidth="4"
        />
        {stamp(200, 132, 50)}
      </g>
    )
  if (chapter === 4)
    return (
      <g>
        <circle cx="200" cy="149" r="112" fill="#1d2540" />
        {[68, 76, 86, 96, 105].map((r) => (
          <circle key={r} cx="200" cy="149" r={r} fill="none" stroke="#3d4662" strokeWidth="2" />
        ))}
        <path
          fill="#ffffff24"
          d="M200 149L143 53Q177 35 212 38ZM200 149L257 245Q224 262 188 260Z"
        />
        <circle cx="200" cy="149" r="60" fill={light} />
        {stamp(200, 149, 45)}
      </g>
    )
  if (chapter === 5)
    return (
      <g transform="rotate(-8 200 142)">
        <path fill={shade} d="M82 101L138 43H262L318 101L200 247Z" />
        <path fill={light} d="M82 101L138 43H262L318 101Z" />
        <path fill="#fff9d4" d="M140 101L200 43L260 101Z" />
        <path fill={main} d="M140 101H260L200 247Z" />
        <path fill="#ffffff65" d="M140 101L200 247L82 101Z" />
        {stamp(200, 121, 42)}
      </g>
    )
  if (chapter === 6)
    return (
      <g>
        <path d="M239 169L306 240" stroke={shade} strokeWidth="33" strokeLinecap="round" />
        <path d="M262 186L308 233" stroke={light} strokeWidth="10" strokeLinecap="round" />
        <circle cx="174" cy="122" r="85" fill="#dcf9fd" stroke={main} strokeWidth="17" />
        <path
          d="M108 121Q109 78 152 61"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="12"
          fill="none"
        />
        <Symbol x="118" y="66" width="112" height="112" strokeWidth="1.8" color={shade} />
      </g>
    )
  if (chapter === 7)
    return (
      <g transform="rotate(-8 200 141)">
        <rect x="76" y="72" width="248" height="156" rx="15" fill={shade} />
        <path d="M78 220L200 107L322 220Q318 228 310 228H90Z" fill={main} />
        <path d="M78 82Q81 72 89 72H310Q321 73 323 82L200 183Z" fill={light} />
        {stamp(200, 148, 39)}
      </g>
    )
  if (chapter === 8)
    return (
      <g transform="rotate(6 200 150)">
        <path
          d="M200 253C135 204 72 163 83 101C93 39 155 26 200 75C245 26 307 39 317 101C328 163 265 204 200 253"
          fill={main}
        />
        <path fill={shade} d="M200 253Q300 153 302 70Q358 147 200 253" />
        <path
          d="M109 112Q109 79 139 72"
          stroke="#fff6d4"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        {stamp(200, 139, 47)}
      </g>
    )
  if (chapter === 9)
    return (
      <g transform="rotate(-7 200 148)">
        <path
          fill={shade}
          d="M144 148L103 257L151 239L179 268L202 168L229 268L257 239L297 257L256 148Z"
        />
        {Array.from({ length: 12 }, (_, n) => (
          <circle
            key={n}
            transform={'rotate(' + n * 30 + ' 200 122)'}
            cx="200"
            cy="55"
            r="26"
            fill={n % 2 === 0 ? main : light}
          />
        ))}
        <circle cx="200" cy="122" r="71" fill="#ffcf48" />
        {stamp(200, 122, 55)}
      </g>
    )
  return (
    <g transform={`rotate(${index % 2 === 0 ? -6 : 6} 200 150)`}>
      <path
        d="M168 188L185 240H215L232 188M190 192L195 237M210 192L205 237"
        fill="none"
        stroke="#573c46"
        strokeWidth="3"
      />
      <path fill="#bf5330" d="M178 222H222L217 251Q216 256 210 256H190Q184 256 183 251Z" />
      <path fill="#ffa13d" d="M178 222H204L202 252H186Z" />
      <path fill="#ffd46e" d="M175 222H225V230H175Z" />
      <path
        fill={main}
        d="M200 26C92 26 74 124 155 183L177 202H223L245 183C326 124 308 26 200 26"
      />
      <path
        fill={shade}
        d="M200 26C290 35 288 129 215 196H185L177 202H223L245 183C326 124 308 26 200 26"
      />
      <path fill="#fff4d8" d="M200 26C130 24 88 113 184 200H216C312 113 270 24 200 26Z" />
      <path fill={light} d="M200 26C142 26 166 149 189 199H211C234 149 258 26 200 26Z" />
      <path fill={shade} d="M176 194H224L220 205H180Z" />
      {stamp(200, 103, 50)}
    </g>
  )
}
