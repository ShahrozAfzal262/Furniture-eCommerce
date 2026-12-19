import { woods } from '../data/products'
import { useCart } from '../context/CartContext'
import { go } from '../router'
import { Arrow } from './Icons'
import './Woods.css'

const lines = {
  oak: 'Solid, never veneer.',
  ash: 'Smoked, not stained.',
  walnut: 'Warmer every year.',
  ebony: 'Dark, grain still showing.',
}

export default function Woods() {
  const { shopWood, setShopWood } = useCart()
  const current = woods.find((w) => w.id === shopWood)

  return (
    <section id="woods" className="woods wrap">
      <p className="mono">Four woods</p>
      <h2 className="serif">Four woods. <em>One</em> for everything.</h2>

      <div className="woods__bar">
        <p>Every piece is made in all four. Choose one and the whole shop shows it.</p>
        <div className="woods__pick">
          <div className="swatches">
            {woods.map((w) => (
              <button
                key={w.id}
                className={`swatch swatch--lg ${shopWood === w.id ? 'is-on' : ''}`}
                style={{ background: w.color }}
                aria-label={w.name}
                onClick={() => setShopWood(w.id)}
              />
            ))}
          </div>
          <button className="pill" onClick={() => go('/shop')}>
            Shop in <strong>{current.name}</strong> <Arrow />
          </button>
        </div>
      </div>

      <div className="woods__panels">
        {woods.map((w, i) => {
          const on = shopWood === w.id
          return (
            <div
              key={w.id}
              className={`wpanel wpanel--${w.id} ${on ? 'is-on' : ''}`}
              style={{ backgroundImage: `url(/images/wood-${w.id}.jpg)` }}
              onClick={() => setShopWood(w.id)}
            >
              <span className="wpanel__num mono">0{i + 1}</span>
              {on ? (
                <span className="wpanel__badge">Selected</span>
              ) : (
                <span className="wpanel__plus">+</span>
              )}

              {on ? (
                <div className="wpanel__foot">
                  <span className="serif wpanel__name">{w.name}</span>
                  <span className="wpanel__line serif">{lines[w.id]}</span>
                  <button
                    className="wpanel__shop"
                    onClick={(e) => {
                      e.stopPropagation()
                      go('/shop')
                    }}
                  >
                    Shop this wood <span><Arrow /></span>
                  </button>
                </div>
              ) : (
                <div className="wpanel__side">
                  <span className="wpanel__dot" style={{ background: w.color }} />
                  <span className="wpanel__vname">{w.name}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
