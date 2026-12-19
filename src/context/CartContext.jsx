import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { woods, fabrics } from '../data/products'
import { storeKey } from '../tour'

const CartContext = createContext(null)

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export const FREE_DELIVERY_AT = 1500
export const DELIVERY_FEE = 99
export const WHITE_GLOVE_FEE = 149

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => load(storeKey('bag'), []))
  const [saved, setSaved] = useState(() => load(storeKey('saved'), []))
  // The wood picked in the Woods section; every card in the shop starts with it
  const [shopWood, setShopWood] = useState(() => load(storeKey('wood'), 'oak'))
  const [whiteGlove, setWhiteGlove] = useState(false) // carried in and set up
  const [toast, setToast] = useState(null)
  const [bump, setBump] = useState(0)
  const bagRef = useRef(null) // the "Bag" button in the navbar, where photos fly to
  const toastTimer = useRef(null)

  useEffect(() => localStorage.setItem(storeKey('bag'), JSON.stringify(items)), [items])
  useEffect(() => localStorage.setItem(storeKey('saved'), JSON.stringify(saved)), [saved])
  useEffect(() => localStorage.setItem(storeKey('wood'), JSON.stringify(shopWood)), [shopWood])

  const showToast = (text) => {
    clearTimeout(toastTimer.current)
    setToast({ text, key: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 4000)
  }

  // One line per product + wood + fabric combination
  const addItem = (product, { wood = 'oak', fabric = null, qty = 1 } = {}) => {
    const key = `${product.id}-${wood}-${fabric ?? 'none'}`
    setItems((prev) => {
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...prev, {
        key, id: product.id, name: product.name, type: product.type,
        price: product.price, image: product.image, ships: product.ships, wood, fabric, qty,
      }]
    })
    const w = woods.find((x) => x.id === wood)?.name
    const f = fabrics.find((x) => x.id === fabric)?.name
    showToast(`${product.name} in ${w}${f ? ` and ${f}` : ''} added`)
  }

  // Same as addItem, but the photo first flies from `fromEl` into the Bag button
  const addWithFly = (product, options, fromEl) => {
    const bag = bagRef.current
    const finish = () => {
      addItem(product, options)
      setBump((b) => b + 1)
    }
    if (!fromEl || !bag || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }

    const start = fromEl.getBoundingClientRect()
    const end = bag.getBoundingClientRect()
    const size = Math.min(start.width, start.height, 260)

    const ghost = document.createElement('img')
    ghost.src = product.image
    ghost.className = 'fly-ghost'
    Object.assign(ghost.style, {
      left: `${start.left + start.width / 2 - size / 2}px`,
      top: `${start.top + start.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
    })
    document.body.appendChild(ghost)

    const dx = end.left + end.width / 2 - (start.left + start.width / 2)
    const dy = end.top + end.height / 2 - (start.top + start.height / 2)

    const anim = ghost.animate(
      [
        { transform: 'translate(0,0) scale(1)', borderRadius: '18px', opacity: 1 },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 140}px) scale(0.5)`, borderRadius: '40%', opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, borderRadius: '50%', opacity: 0.5 },
      ],
      { duration: 850, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
    )
    anim.onfinish = () => {
      ghost.remove()
      finish()
    }
  }

  const changeQty = (key, delta) =>
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0),
    )
  const removeItem = (key) => setItems((prev) => prev.filter((i) => i.key !== key))
  const clearBag = () => {
    setItems([])
    setWhiteGlove(false)
  }
  const toggleSaved = (id) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const count = items.reduce((n, i) => n + i.qty, 0)
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0)

  // the bag page and the checkout both show these, so they always agree
  const delivery = items.length === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE
  const total = subtotal + delivery + (whiteGlove ? WHITE_GLOVE_FEE : 0)

  return (
    <CartContext.Provider
      value={{
        items, count, subtotal, delivery, total, whiteGlove, setWhiteGlove, clearBag, saved, toast, bump, bagRef, shopWood, setShopWood,
        addItem, addWithFly, changeQty, removeItem, toggleSaved, setToast,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
