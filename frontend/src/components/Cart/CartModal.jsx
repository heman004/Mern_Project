import React, { useState, useEffect } from 'react';

const CartModal = ({ 
  cart, 
  showCart, 
  setShowCart, 
  onRemoveFromCart, 
  onClearCart, 
  onPlaceBulkOrder,
  appliedOffers = [],
  availableOffers = [],
  appliedCoupon, // Receive coupon from parent
  onApplyCoupon,
  onRemoveCoupon
}) => {
  const [couponCode, setCouponCode] = useState('');
  // Remove local appliedCoupon state, use the one from props

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  // Calculate discount
  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;

    if (appliedCoupon.discountType === 'percentage') {
      return (cartTotal * appliedCoupon.discount) / 100;
    } else {
      return Math.min(appliedCoupon.discount, cartTotal);
    }
  };

  const discountAmount = calculateDiscount();
  const finalTotal = cartTotal - discountAmount;

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      alert('Please enter a coupon code');
      return;
    }

    const coupon = availableOffers.find(offer => 
      offer.code.toLowerCase() === couponCode.trim().toLowerCase()
    );

    if (!coupon) {
      alert('Invalid coupon code');
      return;
    }

    // Check minimum order value
    if (cartTotal < coupon.minOrder) {
      alert(`Minimum order value for this coupon is ₹${coupon.minOrder}`);
      return;
    }

    // Check category restrictions
    const hasEligibleItems = cart.some(item => 
      coupon.category === 'all' || item.category === coupon.category
    );

    if (!hasEligibleItems) {
      alert(`This coupon is only valid for ${coupon.category === 'fruit' ? 'fruits' : 'vegetables'}`);
      return;
    }

    setCouponCode('');
    
    if (onApplyCoupon) {
      onApplyCoupon(coupon);
    }
    
    alert(`✅ Coupon "${coupon.code}" applied successfully!`);
  };

  const handleRemoveCoupon = () => {
    if (onRemoveCoupon) {
      onRemoveCoupon();
    }
  };

  const handlePlaceOrder = () => {
    const orderData = {
      items: cart,
      total: finalTotal,
      coupon: appliedCoupon,
      discount: discountAmount,
      originalTotal: cartTotal
    };
    
    onPlaceBulkOrder(orderData);
  };

  if (!showCart) return null;

  return (
    <div className="cart-modal">
      <div className="cart-content">
        <div className="cart-header">
          <h3>🛒 Your Cart ({cart.length} items)</h3>
          <div className="cart-header-actions">
            {cart.length > 0 && (
              <button className="clear-cart-btn" onClick={onClearCart}>
                Clear Cart
              </button>
            )}
            <button className="close-btn" onClick={() => setShowCart(false)}>
              ✕
            </button>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h4>Your cart is empty</h4>
            <p>Add some fresh products to get started!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <div style={{ fontSize: '2rem' }}>
                      {getItemEmoji(item.product)}
                    </div>
                  </div>
                  <div className="item-info">
                    <strong>{item.product}</strong>
                    <span>From: {item.shop}</span>
                    <span>₹{item.price} / {item.unit}</span>
                    <span>Qty: {item.quantity || 1}</span>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Coupon Section */}
            <div className="coupon-section">
              <h4 className='coupon-apply'>🎁 Apply Coupon</h4>
              {appliedCoupon ? (
                <div className="applied-coupon">
                  <span>✅ {appliedCoupon.code} Applied - {appliedCoupon.discountType === 'percentage' ? `${appliedCoupon.discount}% OFF` : `₹${appliedCoupon.discount} OFF`}</span>
                  <button onClick={handleRemoveCoupon} className="remove-coupon-btn">
                    Remove
                  </button>
                </div>
              ) : (
                <div className="coupon-input-group">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="coupon-input"
                  />
                  <button onClick={handleApplyCoupon} className="apply-coupon-btn">
                    Apply
                  </button>
                </div>
              )}
              
              {/* Available Coupons */}
              <div className="available-coupons">
                <small>Available coupons: {availableOffers.map(offer => offer.code).join(', ')}</small>
              </div>
            </div>

            {/* Order Summary */}
            <div className="cart-footer">
              <div className="order-summary">
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>₹{cartTotal}</span>
                </div>
                
                {appliedCoupon && (
                  <div className="summary-item discount">
                    <span>Discount ({appliedCoupon.code}):</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                
                <div className="summary-item total">
                  <span>Total:</span>
                  <span>₹{finalTotal}</span>
                </div>
                
                {appliedCoupon && cartTotal < appliedCoupon.minOrder && (
                  <div className="warning-message">
                    ⚠️ Add ₹{appliedCoupon.minOrder - cartTotal} more to use this coupon
                  </div>
                )}
              </div>

              <button 
                className="place-order-btn"
                onClick={handlePlaceOrder}
                disabled={appliedCoupon && cartTotal < appliedCoupon.minOrder}
              >
                🚀 Place Order - ₹{finalTotal}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Helper function to get emoji for cart items
const getItemEmoji = (productName) => {
  const emojiMap = {
    'tomato': '🍅', 'potato': '🥔', 'onion': '🧅', 'carrot': '🥕',
    'cabbage': '🥬', 'cauliflower': '🥦', 'brinjal': '🍆', 
    'ladies finger': '🫛', 'cucumber': '🥒', 'spinach': '🌿',
    'apple': '🍎', 'banana': '🍌', 'orange': '🍊', 'mango': '🥭',
    'grapes': '🍇', 'pomegranate': '🍐', 'watermelon': '🍉',
    'muskmelon': '🍈', 'papaya': '🍈', 'pineapple': '🍍'
  };
  
  const key = productName.toLowerCase();
  return emojiMap[key] || '🛒';
};

export default CartModal;