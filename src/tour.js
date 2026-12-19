// "Tour mode": the store opened as /?tour inside the self-playing tour on the
// home page. It shows only the store (no laptop hero or tour, so it never
// nests itself) and keeps its own cart, so the tour never touches a real bag.
export const IS_TOUR = new URLSearchParams(window.location.search).has('tour')

// storage keys get a prefix in tour mode
export const storeKey = (key) => (IS_TOUR ? `tour-${key}` : key)

// every tour starts with an empty bag
if (IS_TOUR) {
  ;['bag', 'saved', 'wood'].forEach((k) => localStorage.removeItem(storeKey(k)))
}
