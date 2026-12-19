import { FREE_DELIVERY_AT } from '../context/CartContext'
import { Truck } from './Icons'
import './TrustBar.css'

const items = [
  { title: `Free over $${FREE_DELIVERY_AT.toLocaleString()}`, text: 'Delivered to your room, otherwise a flat $99.' },
  { title: '2 to 8 weeks', text: 'Each piece is made to order, then shipped.' },
  { title: '30-day returns', text: 'Not right? We collect it for free.' },
  { title: 'Solid wood, oiled by hand', text: 'Never veneer. Built to be handed down.' },
]

export default function TrustBar() {
  return (
    <section id="delivery" className="trust wrap">
      {items.map((i) => (
        <div key={i.title} className="trust__item">
          <Truck />
          <div>
            <strong>{i.title}</strong>
            <span>{i.text}</span>
          </div>
        </div>
      ))}
    </section>
  )
}
