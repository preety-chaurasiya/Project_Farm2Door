import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateCartQty, createOrder } = useContext(ProductContext);
  const { isLoggedIn, user } = useContext(AuthContext);
  const nav = useNavigate();

  const subtotal = cart.reduce((s, p) => s + (p.price * (p.qty || 1)), 0);

  if (cart.length === 0) return <div style={{ padding: 12 }}><h3>Your cart is empty</h3></div>;

  function handleCheckout() {
    if (!isLoggedIn) return nav('/login');
    if (!cart || cart.length === 0) return alert('Cart is empty');
    const confirmed = confirm('Place order for ' + cart.length + ' items?');
    if (!confirmed) return;
    const order = createOrder({ items: cart.map(({ id, title, price, qty }) => ({ id, title, price, qty })), total: subtotal, user: user?.username || null });
    nav('/orders');
  }

  return (
    <div className="page-container">
      <h2>Cart</h2>
      <div className="cart-list">
        {cart.map((c) => (
          <div key={c.id} className="cart-item">
            <img
              src={c.image}
              alt={c.title}
              className="cart-item-img"
              decoding="async"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/vite.svg'; }}
            />
            <div className="cart-item-info">
              <div className="cart-item-title">{c.title}</div>
              <div className="cart-item-price">${c.price}</div>
            </div>
            <div className="qty-controls">
              <button onClick={() => { if ((c.qty || 1) - 1 <= 0) { if (confirm('Remove item from cart?')) updateCartQty(c.id, (c.qty || 1) - 1); } else updateCartQty(c.id, (c.qty || 1) - 1); }}>-</button>
              <div className="qty-count">{c.qty || 1}</div>
              <button onClick={() => updateCartQty(c.id, (c.qty || 1) + 1)}>+</button>
            </div>
            <div className="cart-item-total">${((c.price * (c.qty || 1)) || 0).toFixed(2)}</div>
            <div>
              <button className="btn-link" onClick={() => { if (confirm('Remove item from cart?')) removeFromCart(c.id); }}>Remove</button>
            </div>
          </div>
        ))}

        <div className="cart-summary">
          <div><strong>Subtotal:</strong> ${subtotal.toFixed(2)}</div>
          <div>
            <button className="btn-primary" onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
