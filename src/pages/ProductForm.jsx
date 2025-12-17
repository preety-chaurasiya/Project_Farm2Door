import React, { useState } from 'react';
//to add or edit a product from admin panel
export default function ProductForm({ initial = {}, onSave, onCancel }) {
  const [title, setTitle] = useState(initial.title || '');
  const [price, setPrice] = useState(initial.price || '');
  const [category, setCategory] = useState(initial.category || 'Gift');
  const [image, setImage] = useState(initial.image || '/vite.svg');
  const [description, setDescription] = useState(initial.description || '');

  function handleSubmit(e) {
    e.preventDefault();
    const payload = { ...(initial.id ? { id: initial.id } : {}), title, price: Number(price), category, image, description };
    onSave(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" />
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Gift</option>
          <option>Beauty</option>
          <option>Electronics</option>
          <option>Fruits</option>
        </select>
        <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="Image URL" />
      </div>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" style={{ width: '100%', marginTop: 8 }} />
      <div style={{ marginTop: 8 }}>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel} style={{ marginLeft: 8 }}>Cancel</button>
      </div>
    </form>
  );
}
