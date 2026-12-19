import { useRef, useState } from 'react'
import { woods, fabrics } from '../data/products'
import { useCart } from '../context/CartContext'
import { go } from '../router'
import { shownFabric } from '../data/tints'
import useTinted from '../useTinted'
import FadeImg from './FadeImg'
import { Heart } from './Icons'
import './ProductCard.css'

export default function ProductCard({ product: p }) {
  const { saved, toggleSaved, addWithFly, shopWood } = useCart()
  const [picked, setPicked] = useState(null) // null = follow the shop-wide wood
  const wood = picked ?? shopWood
  const fabric = p.fabric ? shownFabric(p, fabrics[0].id) : null
  const photo = useTinted(p, wood, fabric)
  const imgRef = useRef(null)
  const isSaved = saved.includes(p.id)
  const open = () => go(`/product/${p.id}`)

  return (
    <article className="pcard">
      <div className="pcard__media" onClick={open}>
        <FadeImg ref={imgRef} src={photo} alt={p.name} loading="lazy" />
        <button
          className={`icon-btn pcard__heart ${isSaved ? 'is-on' : ''}`}
          aria-label={isSaved ? 'Remove from saved' : 'Save'}
          onClick={(e) => {
            e.stopPropagation()
            toggleSaved(p.id)
          }}
        >
          <Heart width={15} height={15} />
        </button>
        <div className="pcard__actions">
          <button
            className="pcard__quick"
            onClick={(e) => {
              e.stopPropagation()
              open()
            }}
          >
            Quick view
          </button>
          <button
            className="pcard__add"
            onClick={(e) => {
              e.stopPropagation()
              addWithFly(p, { wood, fabric }, imgRef.current)
            }}
          >
            Add to bag
          </button>
        </div>
      </div>

      <div className="pcard__row">
        <div className="swatches">
          {woods.map((w) => (
            <button
              key={w.id}
              className={`swatch ${wood === w.id ? 'is-on' : ''}`}
              style={{ background: w.color }}
              aria-label={w.name}
              onClick={() => setPicked(w.id)}
            />
          ))}
        </div>
        {p.fabric && <span className="pcard__small">+ {fabrics.length} fabrics</span>}
      </div>

      <div className="pcard__info" onClick={open}>
        <span className="pcard__type">{p.type}</span>
        <h3 className="serif">{p.name}</h3>
        <span className="pcard__size">{p.size}</span>
        <div className="pcard__bottom">
          <strong>${p.price.toLocaleString()}</strong>
          <span className="pcard__small">Ships in {p.ships} wk</span>
        </div>
      </div>
    </article>
  )
}
