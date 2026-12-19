import { useEffect, useState } from 'react'
import tints, { SHOWN_WOOD } from './data/tints'
import { woods, fabrics } from './data/products'

// Repaints the fabric and wood parts of a product photo in the picked colours,
// keeping the photo's own light and shade. Results are cached per colour pair.

const cache = new Map() // key -> object URL
const pending = new Map() // key -> promise
const images = new Map() // src -> promise<HTMLImageElement>

const loadImage = (src) => {
  if (!images.has(src)) {
    images.set(
      src,
      new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = reject
        img.src = src
      }),
    )
  }
  return images.get(src)
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const smooth = (a, b, x) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

function hsl(r, g, b) {
  const max = Math.max(r, g, b) / 255
  const min = Math.min(r, g, b) / 255
  const l = (max + min) / 2
  const d = max - min
  if (d === 0) return [0, 0, l]
  const s = d / (1 - Math.abs(2 * l - 1))
  let h
  if (max === r / 255) h = ((g - b) / 255 / d) % 6
  else if (max === g / 255) h = (b - r) / 255 / d + 2
  else h = (r - g) / 255 / d + 4
  return [(h * 60 + 360) % 360, s, l]
}

// soft-edged mask (0..255 per pixel) from % outlines
function polyMask(w, h, polys) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  ctx.filter = `blur(${Math.max(2, Math.round(w * 0.004))}px)`
  ctx.fillStyle = '#000'
  for (const poly of polys) {
    ctx.beginPath()
    poly.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo']((x / 100) * w, (y / 100) * h))
    ctx.closePath()
    ctx.fill()
  }
  const a = ctx.getImageData(0, 0, w, h).data
  const out = new Uint8Array(w * h)
  for (let i = 0; i < out.length; i++) out[i] = a[i * 4 + 3]
  return out
}

function paint(px, w, h, part, color, keyFn) {
  const mask = polyMask(w, h, part.polys)
  const weight = new Float32Array(w * h)
  let sumL = 0
  let sumW = 0
  for (let i = 0; i < weight.length; i++) {
    if (!mask[i]) continue
    const o = i * 4
    const k = keyFn ? keyFn(px[o], px[o + 1], px[o + 2]) : 1
    const wgt = (mask[i] / 255) * k
    if (wgt < 0.01) continue
    weight[i] = wgt
    const L = (0.299 * px[o] + 0.587 * px[o + 1] + 0.114 * px[o + 2]) / 255
    sumL += L * wgt
    sumW += wgt
  }
  if (!sumW) return
  const ref = sumL / sumW
  const [tr, tg, tb] = hex(color)
  for (let i = 0; i < weight.length; i++) {
    const wgt = weight[i]
    if (!wgt) continue
    const o = i * 4
    const L = (0.299 * px[o] + 0.587 * px[o + 1] + 0.114 * px[o + 2]) / 255
    // keep the folds and shadows: same light/dark ratio, new colour
    const ratio = Math.pow(L / ref, 0.75)
    px[o] += (Math.min(tr * ratio, 255) - px[o]) * wgt
    px[o + 1] += (Math.min(tg * ratio, 255) - px[o + 1]) * wgt
    px[o + 2] += (Math.min(tb * ratio, 255) - px[o + 2]) * wgt
  }
}

async function render(p, wood, fabric) {
  const t = tints[p.id]
  const img = await loadImage(p.image)
  const w = img.naturalWidth
  const h = img.naturalHeight
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0)
  const data = ctx.getImageData(0, 0, w, h)
  const px = data.data

  if (t.fabric && fabric && fabric !== t.fabric.shown) {
    const f = t.fabric
    let keyFn = null
    if (f.sample) {
      // average colour around the sample point
      const sx = Math.round((f.sample[0] / 100) * w)
      const sy = Math.round((f.sample[1] / 100) * h)
      const s = [0, 0, 0]
      let n = 0
      for (let y = -4; y <= 4; y++)
        for (let x = -4; x <= 4; x++) {
          const o = ((sy + y) * w + sx + x) * 4
          s[0] += px[o]
          s[1] += px[o + 1]
          s[2] += px[o + 2]
          n++
        }
      const [kr, kg, kb] = s.map((v) => v / n)
      // compare hue and colour strength, which stay the same in the light and
      // shadow parts of one fabric; lw says how much lightness counts too
      const [kh, ks, kl] = hsl(kr, kg, kb)
      const lw = f.lw ?? 0.3
      keyFn = (r, g, b) => {
        const [hh, s, l] = hsl(r, g, b)
        const dh = Math.min(Math.abs(hh - kh), 360 - Math.abs(hh - kh))
        // hue means little for greys and near-black, so it counts less there
        const hw = 2 * smooth(0.08, 0.25, Math.min(s, ks)) * smooth(0.06, 0.2, Math.min(l, kl))
        const d = dh * hw + Math.abs(s - ks) * 90 + Math.abs(l - kl) * 255 * lw
        return 1 - smooth(f.tol * 0.6, f.tol, d)
      }
    }
    paint(px, w, h, f, fabrics.find((x) => x.id === fabric).color, keyFn)
  }

  if (t.wood && wood !== SHOWN_WOOD) {
    const k = t.wood.key
    const keyFn = k
      ? (r, g, b) => {
          const [hh, s, l] = hsl(r, g, b)
          if (hh < 8 || hh > 50 || l < k.lum[0] || l > k.lum[1]) return 0
          return smooth(k.sat - 0.08, k.sat, s)
        }
      : null
    paint(px, w, h, t.wood, woods.find((x) => x.id === wood).color, keyFn)
  }

  ctx.putImageData(data, 0, 0)
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.9))
  return URL.createObjectURL(blob)
}

// the key for a product in these colours, or null if the photo already shows them
function keyFor(p, wood, fabric) {
  const t = tints[p.id]
  if (!t) return null
  const fabricChanged = t.fabric && fabric && fabric !== t.fabric.shown
  const woodChanged = t.wood && wood && wood !== SHOWN_WOOD
  if (!fabricChanged && !woodChanged) return null
  return `${p.id}|${woodChanged ? wood : ''}|${fabricChanged ? fabric : ''}`
}

// returns the photo URL to show for this product in these colours
export default function useTinted(p, wood, fabric) {
  const key = p ? keyFor(p, wood, fabric) : null
  const [, setDone] = useState(0)

  useEffect(() => {
    if (!key || cache.has(key)) return
    let alive = true
    if (!pending.has(key)) {
      pending.set(
        key,
        render(p, wood, fabric).then((url) => {
          cache.set(key, url)
          return url
        }),
      )
    }
    pending.get(key).then(() => alive && setDone((n) => n + 1), () => {})
    return () => {
      alive = false
    }
  }, [key, p, wood, fabric])

  if (!p) return null
  if (!key) return p.image
  // while a new colour is being painted (a split second), show the photo as it is
  return cache.get(key) ?? p.image
}
