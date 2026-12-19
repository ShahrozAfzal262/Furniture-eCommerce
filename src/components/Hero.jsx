import { useEffect, useRef, useState } from 'react'
import { getProduct } from '../data/products'
import { go } from '../router'
import { Arrow } from './Icons'
import './Hero.css'

const PHOTO_RATIO = 900 / 506 // room photo width / height

// Floating pieces: start (x, y, w in % of the screen) and where they land
// in the room photo (tx, ty in % of the photo).
const pieces = [
  { src: '/images/chair.jpg', x: 74, y: 22, w: 12, tx: 21, ty: 57, delay: 0 },
  { src: '/images/lamp.jpg', x: 88, y: 42, w: 8, tx: 13, ty: 60, delay: 0.6 },
  { src: '/images/sofa.jpg', x: 70, y: 60, w: 26, tx: 63, ty: 58, delay: 1.2 },
  { src: '/images/side-table.jpg', x: 40, y: 78, w: 11, tx: 55, ty: 79, delay: 0.3 },
  { src: '/images/bar-stool.jpg', x: 56, y: 86, w: 6, tx: 31, ty: 84, delay: 0.9 },
]

// Price tags in the room (% of the photo)
const spots = [
  { id: 'nook', x: 13, y: 70 },
  { id: 'cove', x: 21, y: 55 },
  { id: 'saddle', x: 63, y: 54 },
  { id: 'halo', x: 55, y: 79 },
]

const clamp = (v) => Math.min(Math.max(v, 0), 1)
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// The store's first screen. Scrolling opens an arch doorway into the room,
// the furniture flies in, then the price tags appear.
export default function Hero() {
  const ref = useRef(null)
  const stageRef = useRef(null)
  const [p, setP] = useState(0)
  const [size, setSize] = useState({ w: 1200, h: 700 })

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      setP(clamp(-r.top / (r.height - stageRef.current.offsetHeight)))
    }
    const measure = () => {
      const s = stageRef.current
      if (s) setSize({ w: s.clientWidth, h: s.clientHeight })
      onScroll()
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [])

  // the room photo covers the stage but keeps its shape
  const roomW = Math.max(size.w, size.h * PHOTO_RATIO)
  const roomH = roomW / PHOTO_RATIO
  const ox = (size.w - roomW) / 2
  const oy = (size.h - roomH) / 2
  const toStage = (tx, ty) => ({
    x: ((ox + (tx / 100) * roomW) / size.w) * 100,
    y: ((oy + (ty / 100) * roomH) / size.h) * 100,
  })

  const intro = clamp(p / 0.2) // headline leaves
  const open = ease(clamp((p - 0.06) / 0.6)) // arch grows into the room
  const fly = ease(clamp((p - 0.04) / 0.6)) // furniture flies in
  const tags = clamp((p - 0.7) / 0.2) // heading + tags arrive

  // the arch: starts narrow at the bottom centre, grows to the whole stage
  const archW = 28 + open * 72 // % of stage width
  const archTop = 100 - Math.min(open * 1.6, 1) * 100 // rises first, then widens
  const side = (100 - archW) / 2
  const radius = (1 - open) * ((archW / 100) * size.w) / 2
  const clip = `inset(${archTop}% ${side}% 0% ${side}% round ${radius}px ${radius}px 0px 0px)`

  return (
    <section id="store" className="story" ref={ref}>
      <div className="story__stage" ref={stageRef}>
        {/* ---------- the room behind the arch ---------- */}
        <div className="story__arch" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <div className="story__room" style={{ width: roomW, height: roomH, left: ox, top: oy }}>
            <img src="/images/hero-room.jpg" alt="A calm living room with a sofa, armchair and coffee table" />

            <div className="story__heading" style={{ opacity: tags, transform: `translateY(${(1 - tags) * 16}px)` }}>
              <h2 className="serif">
                A living room,
                <br />
                <em>one piece</em> at a time.
              </h2>
              <p>Tap a piece to find it in the shop.</p>
            </div>

            {spots.map((s, i) => {
              const item = getProduct(s.id)
              const t = clamp((tags - i * 0.12) / 0.5)
              return (
                <button
                  key={s.id}
                  className="spot"
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    opacity: t,
                    transform: `translate(-50%, -50%) scale(${0.7 + t * 0.3})`,
                    pointerEvents: t > 0.5 ? 'auto' : 'none',
                  }}
                  onClick={() => go(`/product/${item.id}`)}
                >
                  <span className="spot__dot" />
                  {item.name} · ${item.price.toLocaleString()}
                </button>
              )
            })}
          </div>
        </div>

        {/* ---------- floating furniture, flying into the room ---------- */}
        {pieces.map((f) => {
          const to = toStage(f.tx, f.ty)
          return (
            <div
              key={f.src}
              className="float"
              style={{
                left: `${f.x + (to.x - f.x) * fly}%`,
                top: `${f.y + (to.y - f.y) * fly}%`,
                width: `${f.w}%`,
                opacity: 1 - clamp((fly - 0.2) / 0.2), // gone before they cover the room
                transform: `translate(-50%, -50%) scale(${1 - fly * 0.35})`,
              }}
            >
              <img src={f.src} alt="" style={{ animationDelay: `${f.delay}s` }} />
            </div>
          )
        })}

        {/* ---------- headline ---------- */}
        <div
          className="story__intro wrap"
          style={{ opacity: 1 - intro, transform: `translateY(${-intro * 100}px)` }}
        >
          <p className="mono story__kicker"><span /> Solid-wood furniture · Made to order</p>
          <h1 className="serif">
            <span>Made to stay</span>
            <span className="story__indent">in the <em>rooms</em></span>
            <span className="story__indent2">you love.</span>
          </h1>
          <div className="story__bottom">
            <div>
              <p>Sixteen pieces in four solid woods, built by hand when you order and set up in the room you choose.</p>
              <button className="pill pill--dark" onClick={() => go('/shop')}>
                Shop the collection <Arrow />
              </button>
            </div>
            <button
              className="story__cue mono"
              onClick={() => window.scrollBy({ top: window.innerHeight * 1.4, behavior: 'smooth' })}
            >
              Scroll to step inside <span>↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
