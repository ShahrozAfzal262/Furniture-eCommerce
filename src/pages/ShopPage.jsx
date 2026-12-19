import Collection from '../components/Collection'

// "Shop all": category tiles, room tabs, will-it-fit, sort and the full grid
export default function ShopPage({ room }) {
  return (
    <div className="shop-page">
      <Collection key={room ?? 'all'} mode="grid" initialRoom={room} />
    </div>
  )
}
