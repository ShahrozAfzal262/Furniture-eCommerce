import { useEffect, useRef, useState } from 'react'
import './SiteTour.css'

const VIEW = { w: 1440, h: 1080 } // size the store is shown at inside the frame (4:3)

// A self-playing tour of our own store, shown like a video:
// the real site runs in a frame, scrolls by itself, and a cursor clicks through it.
export default function SiteTour() {
  const boxRef = useRef(null)
  const frameRef = useRef(null)
  const [scale, setScale] = useState(0.7)
  const [cursor, setCursor] = useState({ x: 720, y: 900, click: 0, show: false })
  const [label, setLabel] = useState('')
  const [paused, setPaused] = useState(false)
  const [tilt, setTilt] = useState(0)
  const pausedRef = useRef(false)
  const startedRef = useRef(false)
  const fillRef = useRef(null)
  // play clock for the progress line: time played this loop / length of one loop
  const clockRef = useRef({ played: 0, total: 58000, running: false })

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  // progress line: moves with the played time, stops while paused
  useEffect(() => {
    let raf
    let last = performance.now()
    const tick = (now) => {
      const c = clockRef.current
      if (c.running && !pausedRef.current) c.played += now - last
      last = now
      if (fillRef.current) fillRef.current.style.width = `${Math.min(c.played / c.total, 1) * 100}%`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // fit the 1440px-wide store into the frame
  useEffect(() => {
    const el = boxRef.current
    const ro = new ResizeObserver(() => setScale(el.clientWidth / VIEW.w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // 3D tilt: the frame lies back and straightens as you scroll to it
  useEffect(() => {
    const onScroll = () => {
      const r = boxRef.current.getBoundingClientRect()
      const p = Math.min(Math.max((window.innerHeight - r.top) / (window.innerHeight * 0.85), 0), 1)
      setTilt(1 - (1 - Math.pow(1 - p, 3)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // the tour script
  useEffect(() => {
    let stopped = false
    const frame = frameRef.current

    const sleep = (ms) =>
      new Promise((resolve) => {
        let left = ms
        const tick = () => {
          if (stopped) return
          if (!pausedRef.current) left -= 50
          if (left <= 0) resolve()
          else setTimeout(tick, 50)
        }
        tick()
      })

    const win = () => frame.contentWindow
    const doc = () => frame.contentDocument
    const $ = (sel) => doc()?.querySelector(sel)

    // smooth scroll inside the store
    const scrollTo = (y, ms) =>
      new Promise((resolve) => {
        const w = win()
        const from = w.scrollY
        const max = doc().documentElement.scrollHeight - w.innerHeight
        const to = Math.min(Math.max(y, 0), max)
        let t = 0
        let last = performance.now()
        const step = (now) => {
          if (stopped) return
          if (!pausedRef.current) t += (now - last) / ms
          last = now
          const k = Math.min(t, 1)
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2
          w.scrollTo({ top: from + (to - from) * e, behavior: 'instant' })
          if (k < 1) requestAnimationFrame(step)
          else resolve()
        }
        requestAnimationFrame(step)
      })

    const topOf = (sel) => {
      const el = $(sel)
      return el ? el.getBoundingClientRect().top + win().scrollY : 0
    }
    const scrollToEl = (sel, ms, offset = -80) => scrollTo(topOf(sel) + offset, ms)

    // move the cursor to an element, then click it
    const pointAt = async (sel) => {
      const el = $(sel)
      if (!el) return null
      const r = el.getBoundingClientRect()
      setCursor((c) => ({ ...c, show: true, x: r.left + r.width / 2, y: r.top + r.height / 2 }))
      await sleep(900)
      return el
    }
    const click = async (sel) => {
      const el = await pointAt(sel)
      if (!el) return
      setCursor((c) => ({ ...c, click: c.click + 1 }))
      await sleep(180)
      el.click()
    }
    const go = async (hash) => {
      win().location.hash = hash
      await sleep(900)
    }

    const tour = async () => {
      while (!stopped) {
        // start fresh each loop: empty bag, top of the home page
        frame.contentWindow.location.replace('/?tour#/')
        await new Promise((r) => frame.addEventListener('load', r, { once: true }))
        clockRef.current.played = 0
        clockRef.current.running = true
        await sleep(1200)

        setLabel('01 · Step inside the room')
        const store = $('#store')
        await scrollTo(topOf('#store') + store.offsetHeight - win().innerHeight, 6500)
        await pointAt('.spot:nth-of-type(3)')
        await sleep(1200)

        setLabel('02 · Made to order, in four woods')
        setCursor((c) => ({ ...c, show: false }))
        await scrollToEl('#about', 2600, 40)
        await scrollToEl('.feat', 3200, 60)
        await click('.feat__item:nth-child(2)')
        await sleep(1400)
        await scrollToEl('.feat__detail', 1800, -40)
        await click('.feat__detail .swatch:nth-child(3)')
        await sleep(1200)

        setLabel('03 · Pick a wood, the whole store follows')
        setCursor((c) => ({ ...c, show: false }))
        await scrollToEl('#woods', 2200, 0)
        await click('.wpanel:nth-child(3)')
        await sleep(1600)

        setLabel('04 · Shop by room')
        setCursor((c) => ({ ...c, show: false }))
        const rooms = $('#rooms')
        await scrollTo(topOf('#rooms'), 1800)
        await scrollTo(topOf('#rooms') + rooms.offsetHeight - win().innerHeight, 6000)
        await sleep(600)

        setLabel('05 · The collection')
        await scrollToEl('#shop', 2200, 60)
        await click('.coll__nav .icon-btn:last-child')
        await sleep(1400)

        setLabel('06 · Living with it')
        setCursor((c) => ({ ...c, show: false }))
        await scrollToEl('.reviews', 2200, 0)
        await sleep(2200)

        setLabel('07 · Choose wood and fabric')
        await go('#/product/cove')
        await click('.pp__opt:nth-child(1) .swatch:nth-child(3)')
        await sleep(500)
        await click('.pp__opt:nth-child(2) .swatch:nth-child(6)')
        await sleep(700)

        setLabel('08 · Add to bag')
        await click('.pp__actions .btn-big')
        await sleep(2200)
        await click('.toast button')
        await sleep(1600)

        setLabel('09 · Your bag')
        await pointAt('.sum .btn-big')
        await sleep(2400)
        setCursor((c) => ({ ...c, show: false }))
        // now we know how long one loop really takes
        clockRef.current.total = clockRef.current.played
      }
    }

    // only start when the tour scrolls into view
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !startedRef.current) {
        startedRef.current = true
        tour()
      }
    }, { threshold: 0.3 })
    io.observe(boxRef.current)

    return () => {
      stopped = true
      io.disconnect()
    }
  }, [])

  return (
    <section id="reel" className="tour">
      <div className="tour__stage">
        <div
          className="tour__box"
          ref={boxRef}
          style={{ transform: `translateY(${tilt * 80}px) rotateX(${tilt * 24}deg) scale(${1 - tilt * 0.14})` }}
        >
          <div className="tour__screen" style={{ width: VIEW.w, height: VIEW.h, transform: `scale(${scale})` }}>
            <iframe
              ref={frameRef}
              src="about:blank"
              title="A tour of the LuxeLiving store"
              tabIndex={-1}
              width={VIEW.w}
              height={VIEW.h}
            />
            {/* the cursor */}
            <div
              className={`tour__cursor ${cursor.show ? 'is-on' : ''}`}
              style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
            >
              <span className="tour__ripple" key={cursor.click} />
              <svg width="34" height="34" viewBox="0 0 24 24">
                <path d="M5 3l14 8-6 1.6L10 19z" fill="#1f1a16" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          {label && <span className="tour__label" key={label}>{label}</span>}

          {/* video controls: round play button + progress line */}
          <div className="tour__bar">
            <button className="tour__play" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play' : 'Pause'}>
              {paused ? (
                <svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" /></svg>
              )}
            </button>
            <div className="tour__track">
              <div className="tour__fill" ref={fillRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
