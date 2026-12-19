import { useEffect, useRef, useState } from 'react'
import { go } from '../router'
import { MiniDefs, Armchair, FloorLamp, Sofa, CoffeeTable, Pouf } from './MiniPieces'
import './LaptopHero.css'

// The laptop photo and where its screen is, in the photo's own pixels.
const PHOTO = { src: '/images/hero-laptop.png', w: 1600, h: 1200 }
const SCREEN = [
  [469, 131], // top-left
  [1122, 270], // top-right
  [1089, 673], // bottom-right
  [443, 527], // bottom-left
]
const PAGE = { w: 1280, h: 830 } // size the mini store page is drawn at
const FOCUS_Y = 0.1 // which part of the photo stays visible when cropping (0 = top)

// Solve the perspective transform that maps the page's rectangle onto the
// four screen corners, and return it as a CSS matrix3d.
function perspectiveMatrix(w, h, pts) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]]
  const A = []
  const b = []
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i]
    const [u, v] = pts[i]
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y])
    b.push(u)
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y])
    b.push(v)
  }
  // Gaussian elimination for the 8 unknowns
  for (let c = 0; c < 8; c++) {
    let pivot = c
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[pivot][c])) pivot = r
    ;[A[c], A[pivot]] = [A[pivot], A[c]]
    ;[b[c], b[pivot]] = [b[pivot], b[c]]
    for (let r = 0; r < 8; r++) {
      if (r === c) continue
      const f = A[r][c] / A[c][c]
      for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]
      b[r] -= f * b[c]
    }
  }
  const [a, bb, c, d, e, f, g, hh] = b.map((v, i) => v / A[i][i])
  // column-major 4x4 for CSS
  return `matrix3d(${a},${d},0,${g},${bb},${e},0,${hh},0,0,1,0,${c},${f},0,1)`
}

// Hero: the laptop-on-a-desk photo, with the store's first screen on it.
export default function LaptopHero() {
  const ref = useRef(null)
  const [matrix, setMatrix] = useState(null)
  const [cover, setCover] = useState({ s: 1, ox: 0, oy: 0 })
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => {
      const cw = el.clientWidth
      const ch = el.clientHeight
      // same maths as object-fit: cover, so the screen corners can be placed exactly
      const s = Math.max(cw / PHOTO.w, ch / PHOTO.h)
      const ox = (cw - PHOTO.w * s) / 2
      const oy = (ch - PHOTO.h * s) * FOCUS_Y
      setCover({ s, ox, oy })
      setMatrix(perspectiveMatrix(PAGE.w, PAGE.h, SCREEN.map(([x, y]) => [ox + x * s, oy + y * s])))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 })
  }

  return (
    <section
      className="lhero"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
    >
      {/* photo and screen move together, so the screen stays on the laptop */}
      <div
        className="lhero__scene"
        style={{ transform: `translate(${mouse.x * -14}px, ${mouse.y * -10}px) scale(1.03)` }}
      >
        <img
          className="lhero__photo"
          src={PHOTO.src}
          alt="A laptop on a white desk showing the LuxeLiving store"
          style={{
            width: PHOTO.w * cover.s,
            height: PHOTO.h * cover.s,
            left: cover.ox,
            top: cover.oy,
          }}
        />

        {matrix && (
          <div className="mini" style={{ transform: matrix }}>
            <div className="mini__notch" />
            <div className="mini__nav">
              <span className="mini__logo">luxe<em>living</em></span>
              <span className="mini__links">
                <i>Shop</i><i>Rooms</i><i>About</i><i>Woods</i><i>Delivery</i>
              </span>
              <span className="mini__right">
                <span className="mini__heart">♡</span>
                <span className="mini__bag">Bag <b>0</b></span>
              </span>
            </div>
            <p className="mini__kicker"><span /> Solid-wood furniture · Made to order</p>
            <h2 className="mini__title">
              Made to stay
              <br />
              <span className="mini__i1">in the <em>rooms</em></span>
              <br />
              <span className="mini__i2">you love.</span>
            </h2>
            <p className="mini__text">Sixteen pieces in four solid woods, built by hand when you order and set up in the room you choose.</p>
            <span className="mini__btn">Shop the collection →</span>
            <span className="mini__cue">Scroll to step inside <i>↓</i></span>
            <MiniDefs />
            <Armchair className="mini__f mini__f--chair" />
            <FloorLamp className="mini__f mini__f--lamp" />
            <Sofa className="mini__f mini__f--sofa" />
            <CoffeeTable className="mini__f mini__f--table" />
            <Pouf className="mini__f mini__f--pouf" />
            <div className="mini__glare" />
          </div>
        )}
      </div>

      <button className="lhero__cue mono" onClick={() => go('/shop')}>
        Enter the store →
      </button>
    </section>
  )
}
