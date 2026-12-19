import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { go, goToSection } from '../router'
import { Heart } from './Icons'
import './Navbar.css'

// Same menu as the reference: Shop · Rooms · About · Woods · Delivery
const links = [
  { label: 'Shop', page: '/shop' },
  { label: 'Rooms', id: 'rooms' },
  { label: 'About', id: 'about' },
  { label: 'Woods', id: 'woods' },
  { label: 'Delivery', id: 'delivery' },
]

export default function Navbar() {
  const { count, saved, bump, bagRef } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav wrap ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#/" className="nav__logo serif" onClick={() => window.scrollTo({ top: 0 })}>
        luxe<em>living</em>
      </a>

      <nav className="nav__links">
        {links.map((l) => (
          <button key={l.label} onClick={() => (l.page ? go(l.page) : goToSection(l.id))}>{l.label}</button>
        ))}
      </nav>

      <div className="nav__right">
        <button
          className={`icon-btn nav__saved ${saved.length ? 'is-on' : ''}`}
          aria-label={`Saved pieces: ${saved.length}`}
          onClick={() => go('/shop/Saved')}
        >
          <Heart />
          {saved.length > 0 && <span className="nav__dot">{saved.length}</span>}
        </button>
        <button
          ref={bagRef}
          key={bump}
          className={`pill pill--dark nav__bag ${bump ? 'nav__bag--bump' : ''}`}
          onClick={() => go('/bag')}
        >
          Bag <span className="nav__count">{count}</span>
        </button>
      </div>
    </header>
  )
}
