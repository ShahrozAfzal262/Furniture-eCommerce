import { useRef, useState } from 'react'
import { getProduct, woods, fabrics } from '../data/products'
import views from '../data/views'
import { shownFabric } from '../data/tints'
import useTinted from '../useTinted'
import FadeImg from './FadeImg'
import { useCart } from '../context/CartContext'
import { go } from '../router'
import { Arrow } from './Icons'
import './Featured.css'

// Four pieces under the letters of the brand: (L)(U)(X)(E)
const strip = [
  { letter: 'L', id: 'fern' },
  { letter: 'U', id: 'cove' },
  { letter: 'X', id: 'halo' },
  { letter: 'E', id: 'saddle' },
].map((s) => ({ ...s, product: getProduct(s.id) }))

export default function Featured() {
  const { addWithFly, shopWood } = useCart()
  const [active, setActive] = useState(0)
  const [view, setView] = useState(0)
  const [wood, setWood] = useState(shopWood)
  const imgRef = useRef(null)
  const p = strip[active].product
  const fabric = p.fabric ? shownFabric(p, fabrics[0].id) : null
  const photo = useTinted(p, wood, fabric)

  return (
    <section className="feat">
      <div className="feat__strip wrap">
        {strip.map((s, i) => (
          <button
            key={s.id}
            className={`feat__item reveal ${active === i ? 'is-on' : ''}`}
            style={{ transitionDelay: `${i * 0.08}s` }}
            onClick={() => {
              setActive(i)
              setView(0)
            }}
          >
            <span className="feat__letter">({s.letter})</span>
            <div className="feat__thumb">
              <img src={s.product.image} alt={s.product.name} loading="lazy" />
            </div>
            <span className="feat__name"><strong>{s.product.name}</strong> {s.product.type}</span>
            <span>${s.product.price.toLocaleString()}</span>
          </button>
        ))}
      </div>

      <div className="feat__detail wrap">
        <div className="feat__gallery" key={p.id}>
          <div className="feat__views">
            {views.map((v, i) => (
              <button
                key={v.label}
                className={`feat__view ${view === i ? 'is-on' : ''}`}
                onClick={() => setView(i)}
                aria-label={`${v.label} view`}
              >
                <img src={photo} alt="" style={v.style} />
              </button>
            ))}
          </div>
          <div className="feat__main">
            <FadeImg ref={imgRef} src={photo} alt={p.name} style={views[view].style} />
          </div>
        </div>

        <div className="feat__info" key={`info-${p.id}`}>
          <div className="feat__meta mono">
            <span>{p.type}</span>
            <span>Made to order</span>
          </div>
          <h2 className="serif">{p.name}</h2>
          <p className="feat__desc">{p.description}</p>

          <div className="feat__wood">
            <span className="mono">Wood</span>
            <span>{woods.find((w) => w.id === wood).name}</span>
          </div>
          <div className="swatches">
            {woods.map((w) => (
              <button
                key={w.id}
                className={`swatch swatch--lg ${wood === w.id ? 'is-on' : ''}`}
                style={{ background: w.color }}
                aria-label={w.name}
                onClick={() => setWood(w.id)}
              />
            ))}
          </div>

          <div className="feat__facts">
            <div>
              <span className="mono">Size</span>
              <span>{p.size}</span>
            </div>
            <div>
              <span className="mono">Arrives</span>
              <span>Ships in {p.ships} weeks</span>
            </div>
          </div>

          <div className="feat__buy">
            <span className="serif feat__price">${p.price.toLocaleString()}</span>
            <button className="feat__link" onClick={() => go(`/product/${p.id}`)}>View details</button>
            <button
              className="pill pill--dark"
              onClick={() => addWithFly(p, { wood, fabric }, imgRef.current)}
            >
              Add to bag <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
