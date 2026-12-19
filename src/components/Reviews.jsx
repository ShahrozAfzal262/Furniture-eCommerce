import { getProduct } from '../data/products'
import './Reviews.css'

// Sample reviews (placeholders; replace with real ones)
const reviews = [
  { text: 'The Fern chairs are the first dining chairs I have owned that nobody gets up from early.', name: 'Sara K.', place: 'Lahore', id: 'fern', tone: 'sage' },
  { text: 'The walnut is deeper in person than in the pictures. In a good way.', name: 'Omar D.', place: 'Karachi', id: 'halo' },
  { text: 'Our cat claimed the Cove chair on day one. We had to buy a second one.', name: 'Hina R.', place: 'Islamabad', id: 'cove' },
  { text: 'We measured our stairs twice. The will-it-fit check saved us a headache.', name: 'Bilal A.', place: 'Multan', id: 'saddle' },
  { text: 'Delivery team carried it up four floors and took every box away.', name: 'Ayesha M.', place: 'Faisalabad', id: 'haven', tone: 'dark' },
  { text: 'My only complaint is that I want everything else in the house to match it now.', name: 'Zain T.', place: 'Lahore', id: 'linden', tone: 'sage' },
  { text: 'The Nook is small but it changed the whole corner of our bedroom.', name: 'Maria S.', place: 'Karachi', id: 'nook' },
  { text: 'I was nervous buying a table without seeing it. The swatches arrived in two days.', name: 'Usman F.', place: 'Peshawar', id: 'tavola' },
  { text: 'Solid, heavy, beautifully oiled. You can feel it was made by hand.', name: 'Fatima N.', place: 'Quetta', id: 'kai' },
  { text: 'Third piece from them. Same calm quality every time.', name: 'Ali H.', place: 'Sialkot', id: 'sol', tone: 'sage' },
]

function Card({ r }) {
  const p = getProduct(r.id)
  return (
    <figure className={`rcard ${r.tone ? `rcard--${r.tone}` : ''}`}>
      <span className="rcard__q serif">“</span>
      <blockquote>{r.text}</blockquote>
      <figcaption>
        <img src={p.image} alt="" />
        <span>
          <strong>{r.name}</strong> · {r.place}
          <small>Bought the {p.name} {p.type.toLowerCase()}</small>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Reviews() {
  const rowA = reviews.slice(0, 5)
  const rowB = reviews.slice(5)
  return (
    <section className="reviews">
      <div className="reviews__head wrap">
        <div>
          <p className="mono">Reviews · sample text</p>
          <h2 className="serif">Living <em>with it.</em></h2>
        </div>
        <p>What people say after the boxes are gone and the piece has settled in. Sample reviews for now.</p>
      </div>

      {/* two rows sliding in opposite directions; each row is doubled so it loops */}
      <div className="reviews__row">
        <div className="reviews__track">
          {[...rowA, ...rowA].map((r, i) => <Card key={i} r={r} />)}
        </div>
      </div>
      <div className="reviews__row">
        <div className="reviews__track reviews__track--rev">
          {[...rowB, ...rowB].map((r, i) => <Card key={i} r={r} />)}
        </div>
      </div>
    </section>
  )
}
