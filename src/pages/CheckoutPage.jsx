import { useEffect, useState } from 'react'
import { woods, fabrics } from '../data/products'
import { useCart, WHITE_GLOVE_FEE } from '../context/CartContext'
import { go } from '../router'
import { Arrow, ArrowLeft } from '../components/Icons'
import LinePhoto from '../components/LinePhoto'
import './BagPage.css'
import './CheckoutPage.css'

// Orders aren't sent anywhere yet: there is no server or payment account.
// Once placeOrder() below really sends the order, set this to true and the
// "test mode" notes disappear.
const ORDERS_CONNECTED = false

const money = (n) => `$${n.toLocaleString()}`

const EMPTY = { email: '', phone: '', name: '', address: '', city: '', zip: '', notes: '' }

// what must be filled in, and what to say when it isn't right
const rules = {
  email: (v) => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address.',
  phone: (v) => v.replace(/\D/g, '').length >= 7 || 'Enter a phone number we can call.',
  name: (v) => v.length > 1 || 'Enter your full name.',
  address: (v) => v.length > 4 || 'Enter your street address.',
  city: (v) => v.length > 1 || 'Enter your city.',
  zip: (v) => v.length > 2 || 'Enter your postal code.',
}
const errorFor = (key, value) => {
  const ok = rules[key]?.(value.trim()) ?? true
  return ok === true ? '' : ok
}

function Field({ id, label, form, wide, ...input }) {
  const { values, errors, change, check } = form
  return (
    <div className={`co__field ${wide ? 'co__field--wide' : ''}`}>
      <label htmlFor={`co-${id}`}>{label}</label>
      <input
        id={`co-${id}`}
        name={id}
        value={values[id]}
        onChange={(e) => change(id, e.target.value)}
        onBlur={() => check(id)}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `co-${id}-error` : undefined}
        {...input}
      />
      {errors[id] && <small id={`co-${id}-error`}>{errors[id]}</small>}
    </div>
  )
}

// the pieces and the totals; used beside the form and on the thank-you screen
function Summary({ order, children }) {
  return (
    <aside className="sum co__sum">
      <h2 className="serif">Your order</h2>
      <ul className="co__lines">
        {order.items.map((i) => {
          const w = woods.find((x) => x.id === i.wood)
          const f = fabrics.find((x) => x.id === i.fabric)
          return (
            <li key={i.key}>
              <div className="co__photo">
                <LinePhoto item={i} />
              </div>
              <div>
                <strong>{i.name}</strong>
                <small>{w.name}{f ? `, ${f.name}` : ''}</small>
                <small>Qty {i.qty}</small>
              </div>
              <span>{money(i.price * i.qty)}</span>
            </li>
          )
        })}
      </ul>
      <div className="sum__row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
      <div className="sum__row"><span>Delivery</span><span>{order.delivery ? money(order.delivery) : 'Free'}</span></div>
      {order.whiteGlove && (
        <div className="sum__row"><span>White-glove delivery</span><span>{money(WHITE_GLOVE_FEE)}</span></div>
      )}
      <div className="sum__row"><span>Sales tax</span><span>Not included</span></div>
      <div className="sum__total co__total">
        <span>Total</span>
        <strong className="serif">{money(order.total)}</strong>
      </div>
      {children}
    </aside>
  )
}

export default function CheckoutPage() {
  const { items, subtotal, delivery, total, whiteGlove, setWhiteGlove, clearBag } = useCart()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [placed, setPlaced] = useState(null) // the order, once it is placed

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [placed])

  const form = {
    values,
    errors,
    change: (key, value) => {
      setValues((v) => ({ ...v, [key]: value }))
      // clear a shown error as soon as it is fixed
      if (errors[key]) setErrors((e) => ({ ...e, [key]: errorFor(key, value) }))
    },
    check: (key) => {
      if (values[key]) setErrors((e) => ({ ...e, [key]: errorFor(key, values[key]) }))
    },
  }

  const placeOrder = (e) => {
    e.preventDefault()
    const found = Object.fromEntries(Object.keys(rules).map((k) => [k, errorFor(k, values[k])]))
    setErrors(found)
    const firstBad = Object.keys(rules).find((k) => found[k])
    if (firstBad) {
      document.getElementById(`co-${firstBad}`)?.focus()
      return
    }
    // Send the order to your server here before showing the thank-you screen.
    setPlaced({ ...values, items, subtotal, delivery, total, whiteGlove })
    clearBag()
  }

  if (placed) {
    return (
      <div className="bag co wrap">
        <div className="bag__head">
          <h1 className="serif">Thank <em>you.</em></h1>
        </div>
        <div className="bag__grid">
          <div className="co__done">
            <p className="serif co__hello">{placed.name.trim()}, here is your order.</p>
            {!ORDERS_CONNECTED && (
              <p className="co__test">Test mode: this order was not sent to the shop and nothing will be delivered.</p>
            )}
            <dl>
              <div><dt>Deliver to</dt><dd>{placed.address}<br />{placed.city}, {placed.zip}</dd></div>
              <div><dt>Contact</dt><dd>{placed.email}<br />{placed.phone}</dd></div>
              <div><dt>Payment</dt><dd>Pay on delivery</dd></div>
              {placed.notes.trim() && <div><dt>Note</dt><dd>{placed.notes}</dd></div>}
            </dl>
            <button className="pill pill--dark" onClick={() => go('/shop')}>Keep shopping <Arrow /></button>
          </div>
          <Summary order={placed} />
        </div>
      </div>
    )
  }

  return (
    <div className="bag co wrap">
      <div className="bag__head">
        <h1 className="serif">Check<em>out</em></h1>
        <button className="bag__back" onClick={() => go('/bag')}><ArrowLeft /> Back to bag</button>
      </div>

      {items.length === 0 ? (
        <div className="bag__empty">
          <p className="serif">Your bag is empty.</p>
          <button className="pill pill--dark" onClick={() => go('/shop')}>Shop the collection <Arrow /></button>
        </div>
      ) : (
        <form className="bag__grid" onSubmit={placeOrder} noValidate>
          <div className="co__form">
            <fieldset>
              <legend className="serif">Contact</legend>
              <div className="co__fields">
                <Field id="email" label="Email" type="email" autoComplete="email" form={form} />
                <Field id="phone" label="Phone" type="tel" autoComplete="tel" form={form} />
              </div>
            </fieldset>

            <fieldset>
              <legend className="serif">Delivery address</legend>
              <div className="co__fields">
                <Field id="name" label="Full name" autoComplete="name" wide form={form} />
                <Field id="address" label="Street address" autoComplete="street-address" wide form={form} />
                <Field id="city" label="City" autoComplete="address-level2" form={form} />
                <Field id="zip" label="Postal code" autoComplete="postal-code" form={form} />
                <Field id="notes" label="Delivery note (optional)" wide form={form} />
              </div>
            </fieldset>

            <fieldset>
              <legend className="serif">Delivery</legend>
              <label className="co__choice">
                <input type="radio" name="delivery" checked={!whiteGlove} onChange={() => setWhiteGlove(false)} />
                <span><strong>Standard delivery</strong><small>Delivered to your door.</small></span>
                <span>{delivery ? money(delivery) : 'Free'}</span>
              </label>
              <label className="co__choice">
                <input type="radio" name="delivery" checked={whiteGlove} onChange={() => setWhiteGlove(true)} />
                <span><strong>White-glove delivery</strong><small>Carried in, unpacked and set up in your room.</small></span>
                <span>+{money(WHITE_GLOVE_FEE)}</span>
              </label>
            </fieldset>

            <fieldset>
              <legend className="serif">Payment</legend>
              <label className="co__choice">
                <input type="radio" name="payment" defaultChecked />
                <span><strong>Pay on delivery</strong><small>Pay when your furniture arrives.</small></span>
              </label>
              <label className="co__choice co__choice--off">
                <input type="radio" name="payment" disabled />
                <span><strong>Card</strong><small>Not available yet.</small></span>
              </label>
            </fieldset>
          </div>

          <Summary order={{ items, subtotal, delivery, total, whiteGlove }}>
            <button className="btn-big" type="submit">Place order <Arrow /></button>
            {!ORDERS_CONNECTED && <p className="co__test">Test mode: orders are not sent to the shop yet.</p>}
          </Summary>
        </form>
      )}
    </div>
  )
}
