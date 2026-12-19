// Everything the shop knows: woods, fabrics, rooms, categories and products.
// Photos live in public/images. Change names, prices and photos here.

export const woods = [
  { id: 'oak', name: 'Natural Oak', color: '#d2b48c' },
  { id: 'ash', name: 'Smoked Ash', color: '#8b6b52' },
  { id: 'walnut', name: 'American Walnut', color: '#5a3d2b' },
  { id: 'ebony', name: 'Ebonised Oak', color: '#2b2622' },
]

export const fabrics = [
  { id: 'ivory', name: 'Ivory Bouclé', color: '#ebe4d8' },
  { id: 'oat', name: 'Oat Linen', color: '#d9cbb5' },
  { id: 'blush', name: 'Blush Velvet', color: '#d8aaa4' },
  { id: 'rust', name: 'Rust Weave', color: '#b8603f' },
  { id: 'ochre', name: 'Ochre Wool', color: '#c99a3c' },
  { id: 'sage', name: 'Sage Bouclé', color: '#9caf94' },
  { id: 'navy', name: 'Navy Twill', color: '#3b4660' },
  { id: 'charcoal', name: 'Charcoal Felt', color: '#3a3a3c' },
]

export const rooms = ['Living', 'Dining', 'Bedroom', 'Work']

export const categories = ['Seating', 'Tables', 'Storage', 'Beds', 'Lighting']

const products = [
  {
    id: 'saddle', name: 'Saddle', type: '3-seat sofa', category: 'Seating', room: 'Living',
    price: 2890, image: '/images/leather-sofa.jpg', size: '84" W · 36" D · 32" H', ships: 6, fabric: true,
    description: 'Deep leather cushions on a slim tapered frame. Softens and darkens beautifully with age.',
  },
  {
    id: 'mara', name: 'Mara', type: '3-seat sofa', category: 'Seating', room: 'Living',
    price: 2450, image: '/images/sofa.jpg', size: '82" W · 35" D · 31" H', ships: 5, fabric: true,
    description: 'A tailored velvet sofa with a tufted seat, bolster pillows and turned wooden legs.',
  },
  {
    id: 'cove', name: 'Cove', type: 'Lounge chair', category: 'Seating', room: 'Living',
    price: 1150, image: '/images/cove-chair.jpg', size: '33" W · 32" D · 30" H', ships: 4, fabric: true,
    description: 'A rounded armchair that wraps around you. Made for long books and slow mornings.',
  },
  {
    id: 'arc', name: 'Arc', type: 'Shell chair', category: 'Seating', room: 'Work',
    price: 980, image: '/images/shell-chair.jpg', size: '36" W · 32" D · 29" H', ships: 4, fabric: true,
    description: 'Moulded plywood wings hold a soft padded seat. Low, wide and quietly sculptural.',
  },
  {
    id: 'ines', name: 'Ines', type: 'Tufted chair', category: 'Seating', room: 'Bedroom',
    price: 640, image: '/images/chair.jpg', size: '28" W · 26" D · 31" H', ships: 3, fabric: true,
    description: 'A small button-tufted chair on hand-turned legs. Fits a bedroom corner perfectly.',
  },
  {
    id: 'terra', name: 'Terra', type: '2-seat sofa', category: 'Seating', room: 'Living',
    price: 1790, image: '/images/terra-sofa-clean.jpg', size: '68" W · 34" D · 33" H', ships: 5, fabric: true,
    description: 'A compact sofa in a warm woven fabric, with button-back cushions and oak legs.',
  },
  {
    id: 'fern', name: 'Fern', type: 'Dining chair', category: 'Seating', room: 'Dining',
    price: 420, image: '/images/fern-chair.jpg', size: '20" W · 22" D · 35" H', ships: 3, fabric: true,
    description: 'A curved, upholstered back on a solid wood base. Comfortable through a long dinner.',
  },
  {
    id: 'kai', name: 'Kai', type: 'Dining chair', category: 'Seating', room: 'Dining',
    price: 260, image: '/images/chair2.jpg', size: '19" W · 21" D · 32" H', ships: 2, fabric: false,
    description: 'A moulded seat with a padded cushion on splayed beech legs. Light and easy to move.',
  },
  {
    id: 'perch', name: 'Perch', type: 'Counter stool', category: 'Seating', room: 'Dining',
    price: 310, image: '/images/bar-stool.jpg', size: '18" W · 19" D · 40" H', ships: 2, fabric: false,
    description: 'A high shell seat on four wooden legs with a steel footrest ring.',
  },
  {
    id: 'halo', name: 'Halo', type: 'Round dining table', category: 'Tables', room: 'Dining',
    price: 1640, image: '/images/round-dining.jpg', size: '48" Ø · 30" H', ships: 5, fabric: false,
    description: 'A solid wood round top on a single pedestal. Seats four, with room for one more.',
  },
  {
    id: 'tavola', name: 'Tavola', type: 'Dining table', category: 'Tables', room: 'Dining',
    price: 2380, image: '/images/dining.jpg', size: '84" W · 38" D · 30" H', ships: 6, fabric: false,
    description: 'A long table with brass-capped legs. Seats six for dinner, eight for celebrations.',
  },
  {
    id: 'haven', name: 'Haven', type: 'King bed', category: 'Beds', room: 'Bedroom',
    price: 3100, image: '/images/bedroom.jpg', size: '80" W · 88" D · 58" H', ships: 7, fabric: true,
    description: 'A tall, deep-tufted headboard on a solid wood platform. No box spring needed.',
  },
  {
    id: 'nook', name: 'Nook', type: 'Nightstand', category: 'Storage', room: 'Bedroom',
    price: 480, image: '/images/side-table.jpg', size: '20" W · 14" D · 22" H', ships: 3, fabric: false,
    description: 'Two open shelves carved from solid mango wood, on angled legs.',
  },
  {
    id: 'linden', name: 'Linden', type: 'Tall cabinet', category: 'Storage', room: 'Bedroom',
    price: 1290, image: '/images/oak-cabinet.jpg', size: '36" W · 14" D · 70" H', ships: 5, fabric: false,
    description: 'Two doors and ten open cubbies. Hang it on the wall or stand it on the floor.',
  },
  {
    id: 'ledge', name: 'Ledge', type: 'Wall shelving', category: 'Storage', room: 'Living',
    price: 960, image: '/images/wall-shelves.jpg', size: 'Modular · from 24" W', ships: 4, fabric: false,
    description: 'Floating oak boxes and shelves you can arrange any way you like.',
  },
  {
    id: 'sol', name: 'Sol', type: 'Floor lamp', category: 'Lighting', room: 'Work',
    price: 340, image: '/images/lamp.jpg', size: '12" W · 14" D · 58" H', ships: 2, fabric: false,
    description: 'A matte steel shade on a slim stem. Tilt it to light a desk or a reading chair.',
  },
]

export default products

export const getProduct = (id) => products.find((p) => p.id === id)
