// Where the fabric and the wood are on each product photo, so a picked
// colour can repaint just those parts.
//   polys: outlines in % of the photo (x, y)
//   fabric.shown: the fabric the photo already shows (no repaint needed)
//   fabric.sample + tol: only repaint pixels close to the fabric's own colour
//     (by hue and colour strength; lw: how much lightness counts too, 0 = none)
//   wood.key: only repaint wood-coloured pixels (hue in degrees, min saturation, lightness range)
// All photos show the legs in oak, so picking oak shows the photo as it is.

const tints = {
  saddle: {
    fabric: {
      shown: 'ochre',
      polys: [[[4, 55], [8, 50], [20, 45], [80, 45], [92, 50], [97, 55], [96, 85], [4, 85]]],
      sample: [40, 70],
      tol: 42,
      lw: 0.05,
    },
    wood: { polys: [[[8, 84], [95, 84], [95, 96], [8, 96]]], key: { sat: 0.25, lum: [0.15, 0.75] } },
  },
  mara: {
    fabric: {
      shown: 'sage',
      polys: [[[11, 48], [20, 38], [50, 37], [80, 38], [86, 48], [90, 50], [90, 76], [11, 76]]],
      sample: [30, 45],
      tol: 50,
    },
    wood: { polys: [[[14, 74], [86, 74], [86, 84], [14, 84]]], key: { sat: 0.3, lum: [0.05, 0.55] } },
  },
  // cove-chair.jpg: taupe lounge chair, oak star base, white wall
  cove: {
    fabric: {
      shown: 'oat',
      polys: [[[15, 38], [20, 35], [50, 35], [56, 38], [58, 48], [62, 58], [80, 59], [91, 61], [90, 64], [75, 66], [50, 67], [25, 65], [20, 62], [19, 56], [17, 48]]],
      sample: [35, 45],
      tol: 35,
      lw: 0.8,
    },
    wood: { polys: [[[15, 71], [90, 71], [90, 97], [15, 97]]], key: { sat: 0.2, lum: [0.35, 0.95] } },
  },
  arc: {
    fabric: {
      shown: 'ivory',
      polys: [[[19, 52], [22, 47], [30, 46], [48, 46], [56, 48], [58, 55], [59, 70], [63, 73], [67, 76], [60, 81], [30, 82], [17, 78], [15, 73], [19, 70]]],
      sample: [35, 60],
      tol: 35,
      lw: 0.4,
    },
    wood: { polys: [[[0, 66], [82, 66], [82, 100], [0, 100]]], key: { sat: 0.25, lum: [0.4, 0.95] } },
  },
  ines: {
    fabric: {
      shown: 'ivory',
      polys: [[[26, 46], [30, 44], [50, 43], [72, 45], [76, 47], [75, 52], [70, 56], [70, 66], [60, 68], [40, 68], [30, 66], [29, 56], [27, 52]]],
    },
  },
  // terra-sofa-clean.jpg: black-and-white photo, so it is always painted in
  // the picked fabric (no "shown" fabric)
  terra: {
    fabric: {
      polys: [[[28, 50], [30, 48], [83, 48], [83, 58], [82, 78], [80, 88], [30, 88], [29, 78]]],
      sample: [50, 62],
      tol: 55,
      lw: 0.45,
    },
  },
  fern: {
    fabric: {
      shown: 'charcoal',
      polys: [[[22, 52], [23, 43], [30, 37], [38, 33], [39, 20], [42, 12], [55, 9], [73, 10], [80, 13], [79, 20], [76, 30], [74, 40], [76, 48], [72, 55], [65, 57], [30, 54]]],
      sample: [55, 30],
      tol: 25,
      lw: 0,
    },
    wood: { polys: [[[17, 50], [80, 50], [80, 92], [17, 92]]], key: { sat: 0.25, lum: [0.3, 0.95] } },
  },
  haven: {
    fabric: {
      shown: 'ivory',
      polys: [
        [[19, 30], [19, 22], [28, 19], [40, 17], [52, 19], [59, 22], [59, 32], [50, 29], [25, 33], [22, 46], [20, 46]],
        [[53, 64], [60, 60], [80, 60], [94, 63], [94, 68], [66, 73], [53, 76]],
      ],
      sample: [30, 22],
      tol: 40,
      lw: 0.6,
    },
  },
  kai: { wood: { polys: [[[18, 70], [85, 66], [85, 100], [18, 100]]], key: { sat: 0.3, lum: [0.2, 0.9] } } },
  perch: { wood: { polys: [[[36, 55], [82, 55], [84, 92], [34, 92]]], key: { sat: 0.25, lum: [0.3, 0.95] } } },
  nook: { wood: { polys: [[[8, 56], [95, 56], [95, 100], [8, 100]]], key: { sat: 0.08, lum: [0.15, 0.95] } } },
  linden: { wood: { polys: [[[28, 15], [79, 15], [79, 79], [28, 79]]] } },
  halo: { wood: { polys: [[[38, 54], [78, 54], [78, 64], [38, 64]]], key: { sat: 0.2, lum: [0.3, 0.9] } } },
}

export default tints

export const SHOWN_WOOD = 'oak'

// the fabric to start a product on: the one its photo shows
export const shownFabric = (p, fallback) => tints[p.id]?.fabric?.shown ?? fallback
