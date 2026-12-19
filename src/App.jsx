import { CartProvider } from './context/CartContext'
import { useRoute } from './router'
import { useReveal } from './useReveal'
import { IS_TOUR } from './tour'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import Home, { HomeTop } from './pages/Home'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import BagPage from './pages/BagPage'
import CheckoutPage from './pages/CheckoutPage'

function Shell() {
  const route = useRoute()
  useReveal(route.page + (route.id ?? '') + (route.room ?? ''))

  return (
    <>
      {/* the menu: one bar across the top of the page, it stays while you scroll */}
      <Navbar />

      {/* laptop, heading, tour and text on plain white (home page only) */}
      {route.page === 'home' && !IS_TOUR && <HomeTop />}

      {/* the store, inside a greige board like the reference */}
      <div className={`board ${IS_TOUR ? 'board--bare' : ''}`}>
        <div className="frame" id="top">
          <main>
            {route.page === 'home' && <Home />}
            {route.page === 'shop' && <ShopPage room={route.room} />}
            {route.page === 'product' && <ProductPage key={route.id} id={route.id} />}
            {route.page === 'bag' && <BagPage />}
            {route.page === 'checkout' && <CheckoutPage />}
          </main>
          <Footer />
        </div>
      </div>
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Shell />
    </CartProvider>
  )
}
