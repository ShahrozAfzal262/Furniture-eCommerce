import { useEffect } from 'react'
import products, { woods, fabrics } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useCart, FREE_DELIVERY_AT, WHITE_GLOVE_FEE } from '../context/CartContext'
import { go } from '../router'
import { Arrow, ArrowLeft } from '../components/Icons'
import LinePhoto from '../components/LinePhoto'
import './BagPage.css'

const money = (n) => `$${n.toLocaleString()}`

export default function BagPage() {
  const { items, count, subtotal, delivery, total, whiteGlove, setWhiteGlove, changeQty, removeItem } = useCart()

  // keep the braces: newer browsers return a promise from scrollTo, and an
  // effect that returns anything but a function crashes the page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const freeDelivery = subtotal >= FREE_DELIVERY_AT
  const progress = Math.min(subtotal / FREE_DELIVERY_AT, 1)

  return (
    <div className="bag wrap">
      <div className="bag__head">
        <h1 className="serif">Your <em>bag</em> <sup>{count}</sup></h1>
        <button className="bag__back" onClick={() => go('/shop')}>
          <ArrowLeft /> Keep shopping
        </button>
      </div>

      {items.length === 0 ? (
        <div className="bag__empty">
          <p className="serif">Your bag is empty.</p>
          <button className="pill pill--dark" onClick={() => go('/shop')}>
            Shop the collection <Arrow />
          </button>
        </div>
      ) : (
        <div className="bag__grid">
          <ul className="bag__list">
            {items.map((i) => {
              const w = woods.find((x) => x.id === i.wood)
              const f = fabrics.find((x) => x.id === i.fabric)
              return (
                <li key={i.key} className="line">
                  <button className="line__img" onClick={() => go(`/product/${i.id}`)}>
                    <LinePhoto item={i} />
                  </button>
                  <div className="line__body">
                    <span className="mono">{i.type}</span>
                    <h3 className="serif">{i.name}</h3>
                    <div className="line__opts">
                      <span><i style={{ background: w.color }} />{w.name}</span>
                      {f && <span><i style={{ background: f.color }} />{f.name}</span>}
                    </div>
                    <span className="line__ship">Made to order · ships in {i.ships} weeks</span>
                    <div className="line__row">
                      <div className="qty">
                        <button onClick={() => changeQty(i.key, -1)} aria-label="One less">−</button>
                        <span>{i.qty}</span>
                        <button onClick={() => changeQty(i.key, 1)} aria-label="One more">+</button>
                      </div>
                      <button className="line__remove" onClick={() => removeItem(i.key)}>Remove</button>
                    </div>
                  </div>
                  <strong className="line__price">{money(i.price * i.qty)}</strong>
                </li>
              )
            })}
          </ul>

          <aside className="sum">
            <h2 className="serif">Order summary</h2>

            <div className="sum__free">
              <span>
                {freeDelivery
                  ? 'You have free delivery.'
                  : `Add ${money(FREE_DELIVERY_AT - subtotal)} more for free delivery.`}
              </span>
              <div className="sum__bar"><div style={{ width: `${progress * 100}%` }} /></div>
            </div>

            <div className="sum__row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <div className="sum__row"><span>Delivery</span><span>{delivery ? money(delivery) : 'Free'}</span></div>
            <div className="sum__row"><span>Sales tax</span><span>Not included</span></div>

            <label className="sum__glove">
              <input type="checkbox" checked={whiteGlove} onChange={(e) => setWhiteGlove(e.target.checked)} />
              <span>
                <strong>White-glove delivery</strong>
                <small>Carried in, unpacked and set up in your room.</small>
              </span>
              <span>+{money(WHITE_GLOVE_FEE)}</span>
            </label>

            <div className="sum__total">
              <span>Estimated total</span>
              <strong className="serif">{money(total)}</strong>
            </div>

            <button className="btn-big" onClick={() => go('/checkout')}>
              Checkout <Arrow />
            </button>
            <ul className="sum__perks">
              <li>30-day returns</li>
              <li>Pay on delivery</li>
              <li>Free swatches before you decide</li>
            </ul>
          </aside>
        </div>
      )}

      <section className="bag__also">
        <h2 className="serif">You might also <em>like.</em></h2>
        <div className="bag__also-grid">
          {products
            .filter((p) => !items.some((i) => i.id === p.id))
            .slice(0, 4)
            .map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
