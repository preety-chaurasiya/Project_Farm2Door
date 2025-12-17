import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { ProductContext } from '../context/ProductContext'
import ProductModal from './ProductModal'

export default function ProductCard({
  product,
  full = false,
  useDialog = false
}) {
  const navigate = useNavigate()
  const { isLoggedIn, isAdmin } = useContext(AuthContext)
  const { addToCart, wishlist, addToWishlist, removeFromWishlist } =
    useContext(ProductContext)

  const [hover, setHover] = useState(false)
  const [open, setOpen] = useState(false)

  const saved = wishlist.find((w) => w.id === product.id)

  const handleProductClick = () => {
    if (useDialog) {
      setOpen(true)
    } else {
      navigate(`/product/${product.id}`)
    }
  }

  return (
    <div
      onClick={handleProductClick}   
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`product-card ${hover ? 'hover' : ''} ${full ? 'full' : ''}`}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-media">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = '/vite.svg'
          }}
        />
      </div>

      <div className="product-body">
        <h4 className="product-title">{product.title}</h4>
        <div className="product-category">{product.category}</div>
      </div>

      <div className="product-footer">
        <strong className="product-price">${product.price}</strong>

        <div>
          <button
            onClick={(e) => {
              e.stopPropagation()   // 🔒 prevent navigation
              if (!isLoggedIn) return alert('Please login to save wishlist')
              if (saved) {
                if (confirm('Remove from wishlist?'))
                  removeFromWishlist(product.id)
              } else {
                addToWishlist(product)
              }
            }}
            className="wish-btn"
            disabled={!isLoggedIn}
          >
            {saved ? '♥' : '♡'}
          </button>

          <button
            className="add-btn"
            onClick={(e) => {
              e.stopPropagation()   // 🔒 prevent navigation
              if (!isLoggedIn) return alert('Please login to add to cart')
              addToCart(product)
            }}
            disabled={!isLoggedIn || isAdmin}
          >
            Add
          </button>
        </div>
      </div>

      {useDialog && open && (
        <ProductModal product={product} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}
