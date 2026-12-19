// Clean drawn furniture for the laptop screen. Drawn as vectors, so it stays
// sharp at any size (photos with backgrounds looked muddy there).

const OAK = ['#e2bd88', '#b98a55']
const OAK_DARK = ['#c99a62', '#8f6538']
const CREAM = ['#fdfbf7', '#e4dccd']

// shared gradients + the soft boucle texture, drawn once
export function MiniDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="mp-oak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={OAK[0]} />
          <stop offset="1" stopColor={OAK[1]} />
        </linearGradient>
        <linearGradient id="mp-oak-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={OAK_DARK[0]} />
          <stop offset="1" stopColor={OAK_DARK[1]} />
        </linearGradient>
        <linearGradient id="mp-cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={CREAM[0]} />
          <stop offset="1" stopColor={CREAM[1]} />
        </linearGradient>
        <linearGradient id="mp-cream-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3eee5" />
          <stop offset="1" stopColor="#d8cebd" />
        </linearGradient>
        <linearGradient id="mp-linen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe6d6" />
          <stop offset="0.55" stopColor="#fbf7f0" />
          <stop offset="1" stopColor="#ddd1bd" />
        </linearGradient>
        <filter id="mp-boucle" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.16 0" />
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in2="SourceGraphic" mode="multiply" />
        </filter>
        <filter id="mp-shadow" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
    </svg>
  )
}

const Shadow = ({ cx, cy, rx, ry = 7 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="rgba(70,50,30,0.28)" filter="url(#mp-shadow)" />
)

export function Armchair(props) {
  return (
    <svg viewBox="0 0 220 200" {...props}>
      <Shadow cx={110} cy={190} rx={92} />
      {/* back legs */}
      <path d="M54 150h7l-2 32h-6z" fill="url(#mp-oak-side)" />
      <path d="M159 150h7l1 32h-6z" fill="url(#mp-oak-side)" />
      {/* back */}
      <path d="M38 132C32 72 62 28 110 28s78 44 72 104z" fill="url(#mp-cream-back)" filter="url(#mp-boucle)" />
      {/* arms */}
      <rect x="20" y="92" width="44" height="66" rx="22" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      <rect x="156" y="92" width="44" height="66" rx="22" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      {/* seat */}
      <rect x="44" y="118" width="132" height="42" rx="18" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      <rect x="52" y="112" width="116" height="22" rx="11" fill="#fdfaf5" filter="url(#mp-boucle)" />
      {/* oak frame + front legs */}
      <rect x="34" y="156" width="152" height="9" rx="4.5" fill="url(#mp-oak)" />
      <path d="M44 163h9l-3 28h-6z" fill="url(#mp-oak)" />
      <path d="M167 163h9l1 28h-6z" fill="url(#mp-oak)" />
    </svg>
  )
}

export function Sofa(props) {
  return (
    <svg viewBox="0 0 420 180" {...props}>
      <Shadow cx={210} cy={168} rx={200} ry={8} />
      {/* oak plinth */}
      <rect x="34" y="140" width="352" height="22" rx="4" fill="url(#mp-oak)" />
      <rect x="34" y="140" width="352" height="4" rx="2" fill="#f0d3a6" />
      {/* back */}
      <rect x="28" y="44" width="364" height="80" rx="36" fill="url(#mp-cream-back)" filter="url(#mp-boucle)" />
      {/* back cushions */}
      <rect x="66" y="54" width="142" height="62" rx="26" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      <rect x="212" y="54" width="142" height="62" rx="26" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      {/* seat cushions */}
      <rect x="62" y="102" width="148" height="42" rx="16" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      <rect x="210" y="102" width="148" height="42" rx="16" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      {/* arms */}
      <rect x="10" y="78" width="70" height="66" rx="30" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
      <rect x="340" y="78" width="70" height="66" rx="30" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
    </svg>
  )
}

export function FloorLamp(props) {
  return (
    <svg viewBox="0 0 100 320" {...props}>
      <Shadow cx={50} cy={312} rx={34} ry={5} />
      <rect x="47.5" y="70" width="5" height="236" rx="2.5" fill="url(#mp-oak)" />
      <ellipse cx="50" cy="307" rx="24" ry="6" fill="url(#mp-oak-side)" />
      <ellipse cx="50" cy="305" rx="24" ry="5" fill="url(#mp-oak)" />
      {/* linen shade, lit from inside */}
      <path d="M26 18h48l14 66H12z" fill="url(#mp-linen)" />
      <ellipse cx="50" cy="84" rx="38" ry="5" fill="#fff6e2" />
      <ellipse cx="50" cy="18" rx="24" ry="3" fill="#e9dfcd" />
    </svg>
  )
}

export function CoffeeTable(props) {
  return (
    <svg viewBox="0 0 220 140" {...props}>
      <Shadow cx={110} cy={130} rx={86} ry={7} />
      <path d="M78 58h64l-8 70H86z" fill="url(#mp-oak-side)" />
      <ellipse cx="110" cy="58" rx="100" ry="24" fill="url(#mp-oak-side)" />
      <ellipse cx="110" cy="50" rx="100" ry="24" fill="url(#mp-oak)" />
      <ellipse cx="110" cy="48" rx="84" ry="17" fill="none" stroke="rgba(255,240,215,0.35)" strokeWidth="1.5" />
    </svg>
  )
}

export function Pouf(props) {
  return (
    <svg viewBox="0 0 120 80" {...props}>
      <Shadow cx={60} cy={70} rx={50} ry={6} />
      <rect x="8" y="22" width="104" height="48" rx="24" fill="url(#mp-cream-back)" filter="url(#mp-boucle)" />
      <ellipse cx="60" cy="28" rx="50" ry="16" fill="url(#mp-cream)" filter="url(#mp-boucle)" />
    </svg>
  )
}
