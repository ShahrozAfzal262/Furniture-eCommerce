import useTinted from '../useTinted'

// The photo of something in the bag, in the wood and fabric that were picked
export default function LinePhoto({ item }) {
  const src = useTinted(item, item.wood, item.fabric)
  return <img src={src} alt={item.name} />
}
