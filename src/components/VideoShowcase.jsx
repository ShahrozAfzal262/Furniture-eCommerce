import { useEffect, useRef, useState } from 'react'
import products from '../data/products'
import { go } from '../router'
import { Arrow } from './Icons'
import './VideoShowcase.css'

const clamp = (v) => Math.min(Math.max(v, 0), 1)

// The photo starts as a narrow card and opens to full width as you scroll.
export default function VideoShowcase() {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      // 0 when the video's top enters the screen, 1 when it reaches the top third
      setP(clamp((window.innerHeight - r.top) / (window.innerHeight * 0.75)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const e = 1 - Math.pow(1 - p, 3)

  return (
    <section id="about" className="bvid">
      <div className="bvid__top wrap">
        <button className="pill pill--dark" onClick={() => go('/shop')}>
          Shop the collection <Arrow />
        </button>
        <p className="mono">
          Solid-wood furniture
          <br />
          Made to order
          <br />
          In four woods
        </p>
      </div>

      <div className="bvid__track" ref={ref}>
        <div
          className="bvid__media"
          style={{
            width: `${30 + e * 70}%`,
            borderRadius: `${(1 - e) * 14}px`,
          }}
        >
          <img src="/images/sofa2.jpg" alt="A sunny room with an orange lounge chair" />
          <p className="bvid__word" style={{ opacity: clamp((p - 0.45) / 0.4), transform: `translateY(${(1 - e) * 60}px)` }}>
            luxeliving
          </p>
        </div>
      </div>

      <p className="bvid__text wrap reveal">
        We make <strong>{products.length} pieces</strong> and nothing else. Each one
        in oak, smoked ash, walnut or ebonised oak, sized for real rooms and
        built to be handed down.
      </p>
    </section>
  )
}
