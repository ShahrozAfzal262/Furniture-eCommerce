import './Showcase.css'

// Heading under the laptop, in the style of
// "Interested in Collaborating? / Let's discuss your next project!"
export function IntroText() {
  return (
    <section className="intro wrap reveal">
      <h1>
        Ready to furnish
        <br />
        your home?
      </h1>
      <p className="intro__sub">Let's find the right piece for every room!</p>
    </section>
  )
}

// Text under the tour: plain paragraphs, bold key words, → points
export function DetailsText() {
  const points = [
    ['Living-room scene with price tags', 'shop straight from the room'],
    ['Shop by room', 'a sideways track through Living, Dining, Bedroom and Work'],
    ['Four woods', 'pick oak, smoked ash, walnut or ebonised oak, and the whole store changes to match'],
    ['Product page', 'wood and fabric swatches repaint the photo, with a smooth fly-to-bag animation'],
    ['Smart catalog', 'room filters, sorting, a will-it-fit check, delivery times and easy returns'],
  ]
  return (
    <section className="details wrap">
      <p className="reveal">
        Here's <strong>LuxeLiving</strong>, an online store for <strong>modern solid-wood furniture</strong>.
      </p>
      <p className="reveal">
        The idea is simple: make <strong>online furniture shopping</strong> feel as calm and
        considered as the furniture itself.
      </p>
      <p className="reveal">
        It follows the full journey <strong>from discovery to purchase</strong>: the brand story,
        the shop-by-room track, the four woods, the product page, customer reviews and the
        collection.
      </p>
      <p className="reveal">
        Every screen leads gently towards <strong>Add to bag</strong>, with nothing in the way.
      </p>

      <h2 className="reveal">What's inside?</h2>
      {points.map(([title, text]) => (
        <p key={title} className="reveal">
          → <strong>{title}:</strong> {text}
        </p>
      ))}

      <p className="reveal">
        A warm palette of <strong><em>oat, walnut and ink</em></strong>, with editorial serif type
        and soft, rounded shapes. Calm, quiet and made to last, for the <strong>home and
        furniture</strong> shopper.
      </p>
    </section>
  )
}
