import { useEffect, useState } from 'react'

// Tiny hash router: #/ (home), #/shop, #/shop/<room>, #/product/<id>, #/bag, #/checkout
const parse = () => {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/')
  if (parts[0] === 'product' && parts[1]) return { page: 'product', id: parts[1] }
  if (parts[0] === 'bag') return { page: 'bag' }
  if (parts[0] === 'checkout') return { page: 'checkout' }
  if (parts[0] === 'shop') return { page: 'shop', room: parts[1] ? decodeURIComponent(parts[1]) : null }
  return { page: 'home' }
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => {
      setRoute(parse())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const go = (path) => {
  window.location.hash = path
}

// Go home (if needed) and scroll to a section by id
export const goToSection = (id) => {
  const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  if (parse().page !== 'home') {
    window.location.hash = '/'
    setTimeout(scroll, 120)
  } else {
    scroll()
  }
}
