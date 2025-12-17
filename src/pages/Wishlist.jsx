import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(ProductContext);
  const { isLoggedIn } = useContext(AuthContext);
  const nav = useNavigate();

  if (!isLoggedIn) {
    return (
      <div style={{ padding: 12 }}>
        <h3>Please login to view your wishlist</h3>
        <button onClick={() => nav('/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2>Wishlist</h2>
      <div className="wishlist-grid">
        {wishlist.length === 0 && <div>No items saved.</div>}
        {wishlist.map((p) => (
          <div key={p.id} className="wish-card">
            <div className="wish-title">{p.title}</div>
            <div className="wish-price">${p.price}</div>
            <div>
              <button className="btn-link" onClick={() => { if (confirm('Remove from wishlist?')) removeFromWishlist(p.id); }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
