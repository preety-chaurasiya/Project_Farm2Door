import React, { useContext, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ProductContext } from '../context/ProductContext'
import { AuthContext } from '../context/AuthContext'

export default function ProductModal({ product, onClose }) {
  const { addToCart, wishlist, addToWishlist, removeFromWishlist } = useContext(ProductContext)
  const { isLoggedIn } = useContext(AuthContext)

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!product) return null

  const saved = wishlist.some((w) => w.id === product.id)

  const modalContent = (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        
        {/* Product Image */}
        <div className="modal-media">
          <img
            src={product.image}
            alt={product.title || product.name}
            className="modal-img"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = '/vite.svg'
            }}
          />
        </div>

        {/* Product Details */}
        <div className="modal-body">
          <h3 className="modal-title">{product.title || product.name}</h3>
          <div className="modal-category">{product.category}</div>
          <div className="modal-desc">{product.description}</div>

          {/* Actions */}
          <div className="modal-actions">
            <strong className="modal-price">${product.price}</strong>
            <div className="modal-cta">
              <button
                className="btn-primary"
                onClick={() => {
                  if (!isLoggedIn) {
                    alert('Please login to add to cart')
                    return
                  }
                  addToCart(product)
                  onClose()
                }}
                disabled={!isLoggedIn}
              >
                Add to Cart
              </button>

              <button
                className="btn-link"
                onClick={() => {
                  if (!isLoggedIn) {
                    alert('Please login to save wishlist')
                    return
                  }
                  if (saved) {
                    if (window.confirm('Remove from wishlist?')) {
                      removeFromWishlist(product.id)
                    }
                  } else {
                    addToWishlist(product)
                  }
                }}
              >
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>

          {/* Close Button */}
          <div style={{ marginTop: 12 }}>
            <button className="btn-link" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent
}
