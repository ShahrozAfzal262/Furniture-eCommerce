import { useState } from 'react'
import { go, goToSection } from '../router'
import { Arrow } from './Icons'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  return (
    <footer className="foot">
      {/* "New pieces, twice a year." signup over a room photo */}
      <div className="wrap">
        <div className="news">
          <div className="news__box">
            <span className="news__tag mono">Newsletter</span>
            <h2 className="serif">New pieces,<br /><em>twice a year.</em></h2>
            <p>One short letter when a new piece leaves the workshop. Nothing else.</p>
            {done ? (
              <p className="news__thanks">Thank you. We'll write when something new is ready.</p>
            ) : (
              <form
                className="news__form"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email) setDone(true)
                }}
              >
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button>Sign up <Arrow /></button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="foot__main wrap">
        <span className="serif foot__logo">luxe<em>living</em></span>
        <div className="foot__cols">
          <div>
            <span className="mono">Shop</span>
            <button onClick={() => go('/shop')}>All pieces</button>
            <button onClick={() => goToSection('rooms')}>Rooms</button>
            <button onClick={() => goToSection('woods')}>Woods</button>
          </div>
          <div>
            <span className="mono">Help</span>
            <button onClick={() => goToSection('delivery')}>Delivery</button>
            <button onClick={() => goToSection('delivery')}>Returns</button>
            <button onClick={() => goToSection('about')}>About</button>
          </div>
        </div>
      </div>

      {/* the brand name, very large, across the bottom */}
      <div className="foot__giant serif" aria-hidden="true">luxe<em>living</em></div>

      <div className="foot__bottom wrap">
        <span>© {YEAR} LuxeLiving. Made to order, made to last.</span>
      </div>
    </footer>
  )
}
