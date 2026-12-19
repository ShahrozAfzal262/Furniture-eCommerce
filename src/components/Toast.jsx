import { useCart } from '../context/CartContext'
import { go } from '../router'
import './Toast.css'

// "Cove in American Walnut and Sage Bouclé added · View bag"
export default function Toast() {
  const { toast, setToast } = useCart()
  if (!toast) return null

  return (
    <div className="toast" key={toast.key} role="status">
      <span>{toast.text}</span>
      <button
        onClick={() => {
          setToast(null)
          go('/bag')
        }}
      >
        View bag
      </button>
    </div>
  )
}
