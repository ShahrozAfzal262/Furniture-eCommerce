import { useEffect, useMemo, useRef, useState } from 'react'
import products, { rooms, categories } from '../data/products'
import { useCart } from '../context/CartContext'
import { go } from '../router'
import ProductCard from './ProductCard'
import { Ruler } from './Icons'
import './Collection.css'

const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  low: { label: 'Price, low to high', fn: (a, b) => a.price - b.price },
  high: { label: 'Price, high to low', fn: (a, b) => b.price - a.price },
  fast: { label: 'Ships soonest', fn: (a, b) => a.ships - b.ships },
}

// widest measurement in inches, read from the size text, e.g. 84" W → 84
const widthOf = (p) => Number((p.size.match(/(\d+)"/) || [])[1] || 0)

// mode "carousel" = home page row with arrows, "grid" = full shop page
export default function Collection({ mode = 'carousel', initialRoom = null }) {
  const { saved } = useCart()
  const [room, setRoom] = useState(initialRoom === 'Saved' ? null : initialRoom)
  const [onlySaved, setOnlySaved] = useState(initialRoom === 'Saved')
  const [category, setCategory] = useState(null)
  const [fit, setFit] = useState('')
  const [sort, setSort] = useState('featured')
  const rowRef = useRef(null)
  const [scroll, setScroll] = useState({ pos: 0, size: 1 })

  const list = useMemo(
    () =>
      products
        .filter((p) => !room || p.room === room)
        .filter((p) => !category || p.category === category)
        .filter((p) => !onlySaved || saved.includes(p.id))
        .filter((p) => !fit || widthOf(p) <= Number(fit))
        .sort(sorts[sort].fn),
    [room, category, onlySaved, saved, fit, sort],
  )

  // carousel progress bar
  useEffect(() => {
    const el = rowRef.current
    if (!el) return
    const update = () =>
      setScroll({ pos: el.scrollLeft / Math.max(el.scrollWidth - el.clientWidth, 1), size: el.clientWidth / el.scrollWidth })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [list.length])

  const slide = (dir) => {
    const el = rowRef.current
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: 'smooth' })
  }

  const isGrid = mode === 'grid'

  return (
    <section id={isGrid ? 'shop-all' : 'shop'} className={`coll coll--${mode}`}>
      <div className="coll__head wrap">
        {isGrid ? (
          <h1 className="serif">Shop <em>all</em></h1>
        ) : (
          <div>
            <p className="mono">The collection · {products.length} pieces</p>
            <h2 className="serif">Shop the collection</h2>
          </div>
        )}
        <p className="coll__note">
          {isGrid
            ? 'Every piece is made in Natural Oak, Smoked Ash, American Walnut or Ebonised Oak. Pick a wood once and every card follows.'
            : 'Every piece comes in four woods, made to order. Prices include the wood you choose.'}
        </p>
      </div>

      {isGrid && (
        <div className="coll__cats wrap">
          {categories.map((c) => {
            const items = products.filter((p) => p.category === c)
            return (
              <button
                key={c}
                className={`cat ${category === c ? 'is-on' : ''}`}
                onClick={() => setCategory(category === c ? null : c)}
              >
                <div className="cat__img"><img src={items[0].image} alt="" loading="lazy" /></div>
                <span>{c}</span>
                <span className="cat__n">{items.length}</span>
              </button>
            )
          })}
        </div>
      )}

      <div className="coll__bar wrap">
        <div className="tabs">
          <button className={!room ? 'is-on' : ''} onClick={() => setRoom(null)}>
            All <sup>{products.length}</sup>
          </button>
          {rooms.map((r) => (
            <button key={r} className={room === r ? 'is-on' : ''} onClick={() => setRoom(r)}>
              {r} <sup>{products.filter((p) => p.room === r).length}</sup>
            </button>
          ))}
        </div>

        <div className="coll__tools">
          <label className="coll__tool">
            <Ruler /> <span>Will it fit?</span>
            <input
              type="number"
              min="0"
              placeholder="Width"
              value={fit}
              onChange={(e) => setFit(e.target.value)}
            />
            <span className="coll__unit">in</span>
          </label>
          <label className="coll__tool">
            <span className="coll__muted">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(sorts).map(([k, s]) => (
                <option key={k} value={k}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {(category || onlySaved || fit) && (
        <div className="coll__chips wrap">
          {category && <button onClick={() => setCategory(null)}>{category} ×</button>}
          {onlySaved && <button onClick={() => setOnlySaved(false)}>Saved ×</button>}
          {fit && <button onClick={() => setFit('')}>Up to {fit}" wide ×</button>}
          <span>{list.length} {list.length === 1 ? 'piece' : 'pieces'}</span>
        </div>
      )}

      {!isGrid && (
        <div className="coll__nav wrap">
          <div className="coll__progress">
            <div style={{ width: `${scroll.size * 100}%`, left: `${scroll.pos * (1 - scroll.size) * 100}%` }} />
          </div>
          <button className="icon-btn" onClick={() => slide(-1)} aria-label="Previous" disabled={scroll.pos <= 0.001}>‹</button>
          <button className="icon-btn" onClick={() => slide(1)} aria-label="Next" disabled={scroll.pos >= 0.999}>›</button>
        </div>
      )}

      <div className={isGrid ? 'coll__grid wrap' : 'coll__row'} ref={isGrid ? null : rowRef}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {list.length === 0 && (
          <p className="coll__empty">
            {onlySaved ? 'Tap the heart on any piece to save it here.' : 'Nothing matches yet. Try a wider size or another room.'}
          </p>
        )}
      </div>

      {!isGrid && (
        <div className="wrap coll__all">
          <button className="pill" onClick={() => go('/shop')}>See all {products.length} pieces →</button>
        </div>
      )}
    </section>
  )
}
