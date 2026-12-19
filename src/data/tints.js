// Which parts of each product photo can be repainted in a picked colour.
// The exact outlines are in public/masks/<id>.png: red = fabric, green = wood.
// They belong to the photo, so a new photo needs a new mask.
//   fabric.shown: the fabric the photo already shows (no repaint needed)
// All photos show the legs in oak, so picking oak shows the photo as it is.

const tints = {
  saddle: { fabric: { shown: 'ochre' }, wood: true },
  mara: { fabric: { shown: 'sage' }, wood: true },
  cove: { fabric: { shown: 'oat' }, wood: true },
  arc: { fabric: { shown: 'ivory' }, wood: true },
  ines: { fabric: { shown: 'ivory' } },
  terra: { fabric: {} }, // black-and-white photo, so it is always painted
  fern: { fabric: { shown: 'charcoal' }, wood: true },
  haven: { fabric: { shown: 'ivory' } },
  kai: { wood: true },
  perch: { wood: true },
  nook: { wood: true },
  linden: { wood: true },
  halo: { wood: true },
}

export default tints

export const SHOWN_WOOD = 'oak'

// the fabric to start a product on: the one its photo shows
export const shownFabric = (p, fallback) => tints[p.id]?.fabric?.shown ?? fallback
