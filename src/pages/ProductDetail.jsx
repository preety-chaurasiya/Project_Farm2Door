import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ProductContext } from '../context/ProductContext'
import { AuthContext } from '../context/AuthContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { filtered, addToCart, wishlist, addToWishlist, removeFromWishlist } =
    useContext(ProductContext)
  const { isLoggedIn } = useContext(AuthContext)

  const product = filtered.find((p) => String(p.id) === id)
  if (!product) return <div className="page-container">Product not found</div>

  const saved = wishlist.find((w) => w.id === product.id)

  return (
    <div className="product-detail-container">
      {/* LEFT: IMAGE */}
      <div className="product-detail-media">
        <img
          src={product.image}
          alt={product.title}
          className="product-detail-img"
        />
      </div>

      {/* RIGHT: DETAILS */}
      <div className="product-detail-info">
        <h1 className="product-detail-title">{product.title}</h1>

        <p className="product-detail-category">{product.category}</p>

        <strong className="product-detail-price">
          ${product.price}
        </strong>

        <p className="product-detail-desc">
          {product.description}
        </p>

        <div className="product-detail-actions">
          <button
            className="btn-primary"
            onClick={() => {
              if (!isLoggedIn) return alert('Please login to add to cart')
              addToCart(product)
            }}
            disabled={!isLoggedIn}
          >
            Add to Cart
          </button>

          <button
            className="btn-link"
            onClick={() => {
              if (!isLoggedIn) return alert('Please login to save wishlist')
              if (saved) {
                if (confirm('Remove from wishlist?'))
                  removeFromWishlist(product.id)
              } else {
                addToWishlist(product)
              }
            }}
          >
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
