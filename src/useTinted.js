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
const light = (r, g, b) => (0.299 * r + 0.587 * g + 0.114 * b) / 255

// the pixels of a picture, at the given size
function pixels(img, w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  return { c, ctx, data: ctx.getImageData(0, 0, w, h) }
}

// paint the masked part (channel 0 = fabric, 1 = wood) in a new colour
function paint(px, mask, channel, color) {
  let sumL = 0
  let sumW = 0
  for (let o = 0; o < px.length; o += 4) {
    const m = mask[o + channel]
    if (!m) continue
    sumL += light(px[o], px[o + 1], px[o + 2]) * m
    sumW += m
  }
  if (!sumW) return
  const ref = sumL / sumW
  const [tr, tg, tb] = hex(color)
  // folds and weave: same light/dark ratio as the photo. Going darker needs
  // more contrast to stay visible, going lighter needs less.
  const contrast = Math.min(Math.max(0.95 + (ref - light(tr, tg, tb)) * 0.9, 0.65), 1.5)
  for (let o = 0; o < px.length; o += 4) {
    const m = mask[o + channel] / 255
    if (!m) continue
    const ratio = Math.pow(light(px[o], px[o + 1], px[o + 2]) / ref, contrast)
    px[o] += (Math.min(tr * ratio, 255) - px[o]) * m
    px[o + 1] += (Math.min(tg * ratio, 255) - px[o + 1]) * m
    px[o + 2] += (Math.min(tb * ratio, 255) - px[o + 2]) * m
  }
}

async function render(p, wood, fabric) {
  const t = tints[p.id]
  const [img, maskImg] = await Promise.all([loadImage(p.image), loadImage(`/masks/${p.id}.png`)])
  const w = img.naturalWidth
  const h = img.naturalHeight
  const { c, ctx, data } = pixels(img, w, h)
  const mask = pixels(maskImg, w, h).data.data

  if (t.fabric && fabric && fabric !== t.fabric.shown) {
    paint(data.data, mask, 0, fabrics.find((x) => x.id === fabric).color)
  }
  if (t.wood && wood !== SHOWN_WOOD) {
    paint(data.data, mask, 1, woods.find((x) => x.id === wood).color)
  }

  ctx.putImageData(data, 0, 0)
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.93))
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
