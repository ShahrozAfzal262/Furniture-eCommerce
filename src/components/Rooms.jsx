import { useEffect, useRef, useState } from 'react'
import { go } from '../router'
import { Arrow } from './Icons'
import './Rooms.css'

const rooms = [
  { name: 'Living', big: '/images/living-room.jpg', small: '/images/reading-corner.jpg' },
  { name: 'Dining', big: '/images/round-dining.jpg', small: '/images/fern-chair.jpg' },
  { name: 'Bedroom', big: '/images/bedroom.jpg', small: '/images/chair.jpg' },
  { name: 'Work', big: '/images/interior2.jpg', small: '/images/shell-chair.jpg' },
]

// The section sticks while you scroll, and the rooms slide past sideways.
export default function Rooms() {
  const ref = useRef(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const stage = el.firstElementChild.offsetHeight
      setP(Math.min(Math.max(-r.top / (r.height - stage), 0), 1))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const shift = p * (rooms.length - 1) * 100

  return (
    <section id="rooms" className="hrooms" ref={ref} style={{ height: `${rooms.length * 90}vh` }}>
      <div className="hrooms__stage">
        <div className="hrooms__track" style={{ transform: `translateX(-${shift}%)` }}>
          {rooms.map((r, i) => {
            const flip = i % 2 === 1
            // how far this panel is from the centre of the screen (-1 … 1)
            const d = i - p * (rooms.length - 1)
            return (
              <div key={r.name} className={`hroom wrap ${flip ? 'hroom--flip' : ''}`}>
                <span className="hroom__count mono">0{i + 1} / 0{rooms.length}</span>
                <h2 className="hroom__word" style={{ transform: `translateX(${d * -30}%)` }}>
                  {r.name}
                </h2>
                <div className="hroom__pics" style={{ transform: `translateX(${d * 12}%)` }}>
                  <div className="hroom__big"><img src={r.big} alt={`${r.name} room`} loading="lazy" /></div>
                  <div className="hroom__small"><img src={r.small} alt="" loading="lazy" /></div>
                </div>
                <button className="pill hroom__shop" onClick={() => go(`/shop/${r.name}`)}>
                  Shop {r.name.toLowerCase()} <Arrow />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
