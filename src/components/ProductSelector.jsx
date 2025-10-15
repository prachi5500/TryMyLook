import React from 'react';
import { Palette } from 'lucide-react';

const ProductSelector = ({ products, selectedProduct, onSelectProduct, disabled }) => {
  return (
    <div className="product-section">
      <h2 className="section-title">
        <Palette size={24} />
        Choose Product
      </h2>
      
      <div className="product-grid">
        {products.map((product) => (
          <button
            key={product.id}
            className={`product-card ${selectedProduct === product.id ? 'selected' : ''}`}
            onClick={() => onSelectProduct(product.id)}
            disabled={disabled}
          >
            <span className="product-icon">{product.icon}</span>
            <span className="product-name">{product.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductSelector;