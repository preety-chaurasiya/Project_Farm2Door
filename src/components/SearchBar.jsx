import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

export default function SearchBar() {
  const { searchTerm, setSearchTerm } = useContext(ProductContext);

  return (
    <div className="search-wrap">
      <input
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search products, categories..."
      />
    </div>
  );
}
