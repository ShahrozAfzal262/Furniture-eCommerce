import { forwardRef, useState } from 'react'

// An <img> that fades smoothly into its new picture when src changes
// (used when a picked colour repaints the product photo).
const FadeImg = forwardRef(function FadeImg({ src, className = '', ...rest }, ref) {
  const [shown, setShown] = useState({ cur: src, prev: null, n: 0 })
  // keep the old picture underneath while the new one fades in on top
  if (src !== shown.cur) setShown({ cur: src, prev: shown.cur, n: shown.n + 1 })

  return (
    <span className="fade-stack">
      {shown.prev && <img src={shown.prev} alt="" aria-hidden="true" className={`${className} fade-prev`} style={rest.style} />}
      <img
        ref={ref}
        key={shown.n}
        src={shown.cur}
        className={`${className} ${shown.prev ? 'fade-next' : ''}`}
        {...rest}
      />
    </span>
  )
})

export default FadeImg
