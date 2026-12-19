import { useEffect, useRef, useState } from 'react'
import products, { getProduct, woods, fabrics } from '../data/products'
import { useCart, FREE_DELIVERY_AT } from '../context/CartContext'
import { go } from '../router'
import ProductCard from '../components/ProductCard'
import views from '../data/views'
import { shownFabric } from '../data/tints'
import useTinted from '../useTinted'
import FadeImg from '../components/FadeImg'
import { Arrow, Heart, Truck, Ruler, Chevron } from '../components/Icons'
import './ProductPage.css'

const arrival = (weeks) =>
  new Date(Date.now() + weeks * 7 * 864e5).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })

export default function ProductPage({ id }) {
  const p = getProduct(id)
  const { addWithFly, addItem, saved, toggleSaved, shopWood } = useCart()
  const [wood, setWood] = useState(shopWood)
  const [fabric, setFabric] = useState(p ? shownFabric(p, fabrics[0].id) : fabrics[0].id)
  const [view, setView] = useState(0)
  const [open, setOpen] = useState('size')
  const imgRef = useRef(null)
  const photo = useTinted(p, wood, p?.fabric ? fabric : null)

  // App gives each product its own key, so the page starts fresh per product
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [id])

  if (!p) {
    return (
      <div className="pp-missing wrap">
        <h1 className="serif">We couldn't find that piece.</h1>
        <button className="pill" onClick={() => go('/shop')}>Back to the shop</button>
      </div>
    )
  }

  const options = { wood, fabric: p.fabric ? fabric : null }
  const woodName = woods.find((w) => w.id === wood).name
  const fabricName = fabrics.find((f) => f.id === fabric).name
  const related = products.filter((x) => x.room === p.room && x.id !== p.id).slice(0, 4)

  const details = [
    { id: 'size', icon: <Ruler />, title: 'Size', value: p.size, body: `Overall: ${p.size}. Check your doorways and stairs before ordering; we can help if anything is tight.` },
    { id: 'materials', icon: null, title: 'Materials', value: woodName, body: `Solid ${woodName.toLowerCase()} frame with mortise-and-tenon joints${p.fabric ? `, upholstered in ${fabricName.toLowerCase()} over high-resilience foam` : ''}. Finished with a natural, low-VOC oil.` },
    { id: 'care', icon: null, title: 'Care', value: 'Easy', body: 'Dust with a soft, dry cloth. Wipe spills quickly. Re-oil the wood once a year to keep it rich.' },
  ]

  return (
    <div className="pp">
      <div className="pp__crumbs wrap mono">
        <button onClick={() => go('/shop')}>Shop</button> /{' '}
        <button onClick={() => go('/shop')}>{p.category}</button> / <span>{p.name}</span>
      </div>

      <div className="pp__main wrap">
        <div className="pp__gallery">
          <div className="pp__big">
            <FadeImg ref={imgRef} src={photo} alt={`${p.name} in ${woodName}${p.fabric ? ` and ${fabricName}` : ''}`} style={views[view].style} key={view} />
          </div>
          <div className="pp__thumbs">
            {views.map((v, i) => (
              <button
                key={v.label}
                className={view === i ? 'is-on' : ''}
                onClick={() => setView(i)}
                aria-label={`${v.label} view`}
              >
                <img src={photo} alt="" style={v.style} />
              </button>
            ))}
          </div>
        </div>

        <div className="pp__info">
          <div className="pp__meta mono">
            <span>{p.type}</span>
            <span>Made to order</span>
          </div>
          <h1 className="serif">{p.name}</h1>
          <p className="pp__desc">{p.description}</p>
          <p className="pp__price serif">${p.price.toLocaleString()}</p>
          <p className="pp__small">Includes the wood you choose. Tax not included.</p>

          <div className="pp__options">
            <div className="pp__opt">
              <div className="pp__opt-head">
                <span><span className="mono">Wood</span> <strong className="serif">{woodName}</strong></span>
                <span className="pp__small">{woods.length} woods</span>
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
            </div>

            {p.fabric && (
              <div className="pp__opt">
                <div className="pp__opt-head">
                  <span><span className="mono">Fabric</span> <strong className="serif">{fabricName}</strong></span>
                  <span className="pp__small">{fabrics.length} colours</span>
                </div>
                <div className="swatches">
                  {fabrics.map((f) => (
                    <button
                      key={f.id}
                      className={`swatch swatch--lg ${fabric === f.id ? 'is-on' : ''}`}
                      style={{ background: f.color }}
                      aria-label={f.name}
                      onClick={() => setFabric(f.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pp__actions">
            <button className="btn-big" onClick={() => addWithFly(p, options, imgRef.current)}>
              Add to bag <Arrow />
            </button>
            <button
              className={`icon-btn pp__heart ${saved.includes(p.id) ? 'is-on' : ''}`}
              aria-label="Save"
              onClick={() => toggleSaved(p.id)}
            >
              <Heart />
            </button>
          </div>
          <button
            className="btn-big btn-big--ghost"
            onClick={() => {
              addItem(p, options)
              go('/checkout')
            }}
          >
            Buy now · express checkout
          </button>

          <div className="pp__delivery">
            <Truck />
            <div>
              <strong>Order today, arrives around <em>{arrival(p.ships)}</em></strong>
              <span>Made to order · Free delivery over ${FREE_DELIVERY_AT.toLocaleString()} · 30-day returns</span>
            </div>
          </div>

          <div className="pp__acc">
            {details.map((d) => (
              <div key={d.id} className={`acc ${open === d.id ? 'is-open' : ''}`}>
                <button onClick={() => setOpen(open === d.id ? null : d.id)}>
                  <span className="acc__title">{d.icon}{d.title}</span>
                  <span className="acc__value">{d.value} <Chevron /></span>
                </button>
                <div className="acc__body"><p>{d.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pp__related wrap">
          <h2 className="serif">You might also <em>like.</em></h2>
          <div className="pp__related-grid">
            {related.map((r) => <ProductCard key={r.id} product={r} />)}
          </div>
        </section>
      )}
    </div>
  )
}
