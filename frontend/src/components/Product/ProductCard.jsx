import React from 'react';

const ProductCard = ({ product, onAutoOrder, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  const handleAutoOrder = () => {
    onAutoOrder(product);
  };

  // Emoji mapping for products
  const getProductEmoji = () => {
    const emojiMap = {
      'tomato': '🍅',
      'potato': '🥔',
      'onion': '🧅',
      'carrot': '🥕',
      'cabbage': '🥬',
      'cauliflower': '🥦',
      'brinjal': '🍆',
      'ladies finger': '🫛',
      'cucumber': '🥒',
      'spinach': '🌿',
      'apple': '🍎',
      'banana': '🍌',
      'orange': '🍊',
      'mango': '🥭',
      'grapes': '🍇',
      'pomegranate': '🍐',
      'watermelon': '🍉',
      'muskmelon': '🍈',
      'papaya': '🍈',
      'pineapple': '🍍'
    };
    
    const key = product.name.toLowerCase();
    return emojiMap[key] || (product.category === 'fruit' ? '🍎' : '🥦');
  };

  const displayPrice = product.finalPrice !== undefined ? product.finalPrice : product.price;
  const hasDiscount = product.hasDiscount;

  return (
    <div className="product-card" data-category={product.category}>
      {hasDiscount && (
        <div className="discount-badge">
          🏷️ {product.discountApplied.percentage ? `${product.discountApplied.percentage}% OFF` : 'OFFER'}
        </div>
      )}
      
      <div className="product-image">
        <div className="product-emoji">
          {getProductEmoji()}
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <span className="product-category">
          {product.category === 'fruit' ? '🍎 Fruit' : '🥦 Vegetable'}
        </span>
        
        <div className="price-section">
          {hasDiscount ? (
            <>
              <span className="product-price discounted">₹{displayPrice}</span>
              <span className="original-price">₹{product.originalPrice}</span>
            </>
          ) : (
            <span className="product-price">₹{displayPrice}</span>
          )}
          <span className="product-unit">/{product.unit}</span>
        </div>
        
        {hasDiscount && (
          <div className="savings">
            <small>You save ₹{product.originalPrice - displayPrice}</small>
          </div>
        )}
        
        <div className="shop-info">
          <small>From: {product.shop?.name || 'Local Store'}</small>
        </div>
        
        <div className="availability">
          {product.availability ? (
            <span className="in-stock">✅ In Stock</span>
          ) : (
            <span className="out-of-stock">❌ Out of Stock</span>
          )}
        </div>
        
        <div className="product-actions">
          <button 
            className={`add-to-cart-btn ${!product.availability ? 'disabled' : ''}`}
            onClick={handleAddToCart}
            disabled={!product.availability}
          >
            {product.availability ? '🛒 Add to Cart' : 'Out of Stock'}
          </button>
          
          {product.availability && (
            <button 
              className="auto-order-btn"
              onClick={handleAutoOrder}
            >
              ⚡ Auto Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;