import React from 'react';

const OffersPage = ({ onApplyOffer, appliedOffers = [] }) => {
  const [offers] = React.useState([
    {
      id: 1,
      title: "First Order Discount",
      code: "WELCOME20",
      discount: 20,
      discountType: "percentage",
      description: "Get 20% off on your first order",
      validUntil: "2024-12-31",
      category: "all",
      minOrder: 199
    },
    {
      id: 2,
      title: "Weekend Special",
      code: "WEEKEND25",
      discount: 25,
      discountType: "percentage",
      description: "25% off on all fruits this weekend",
      validUntil: "2026-11-24",
      category: "fruit",
      minOrder: 299
    },
    {
      id: 3,
      title: "Vegetable Bonanza",
      code: "VEG30",
      discount: 30,
      discountType: "percentage",
      description: "30% off on fresh vegetables",
      validUntil: "2026-11-30",
      category: "vegetable",
      minOrder: 399
    },
    {
      id: 4,
      title: "Free Delivery",
      code: "FREESHIP",
      discount: 50,
      discountType: "fixed",
      description: "Free delivery on orders above ₹499",
      validUntil: "2026-12-15",
      category: "all",
      minOrder: 499
    }
  ]);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Coupon code ${code} copied to clipboard!`);
  };

  const handleApplyOffer = (offer) => {
    if (onApplyOffer) {
      onApplyOffer(offer);
    } else {
      copyToClipboard(offer.code);
    }
  };

  const isOfferApplied = (offerId) => {
    return appliedOffers.some(applied => applied.id === offerId);
  };

  return (
    <div className="offers-page">
      <div className="page-header">
        <h1>🎁 Special Offers & Discounts</h1>
        <p>Save more with these exclusive deals and coupons</p>
        {appliedOffers.length > 0 && (
          <div className="applied-offers-badge">
            {appliedOffers.length} offer(s) applied
          </div>
        )}
      </div>

      <div className="offers-grid">
        {offers.map(offer => (
          <div key={offer.id} className={`offer-card ${isOfferApplied(offer.id) ? 'applied' : ''}`}>
            <div className="offer-badge">
              {offer.discountType === 'percentage' ? `${offer.discount}% OFF` : `₹${offer.discount} OFF`}
            </div>
            
            {isOfferApplied(offer.id) && (
              <div className="applied-indicator">✅ Applied</div>
            )}
            
            <div className="offer-content">
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              
              <div className="offer-details">
                <div className="detail-item">
                  <span className="label">Code:</span>
                  <span className="code" onClick={() => copyToClipboard(offer.code)}>
                    {offer.code}
                    <span className="copy-hint">Click to copy</span>
                  </span>
                </div>
                
                <div className="detail-item">
                  <span className="label">Valid Until:</span>
                  <span className="date">{offer.validUntil}</span>
                </div>
                
                <div className="detail-item">
                  <span className="label">Min Order:</span>
                  <span className="amount">₹{offer.minOrder}</span>
                </div>
                
                <div className="detail-item">
                  <span className="label">Category:</span>
                  <span className={`category ${offer.category}`}>
                    {offer.category === 'all' ? 'All Products' : 
                     offer.category === 'fruit' ? 'Fruits' : 'Vegetables'}
                  </span>
                </div>
              </div>
            </div>

            <button 
              className={`apply-offer-btn ${isOfferApplied(offer.id) ? 'applied' : ''}`}
              onClick={() => handleApplyOffer(offer)}
              disabled={isOfferApplied(offer.id)}
            >
              {isOfferApplied(offer.id) ? '✓ Applied' : 'Apply Offer'}
            </button>
          </div>
        ))}
      </div>

      <div className="offers-notice">
        <div className="notice-icon">💡</div>
        <div className="notice-content">
          <h4>How to Use Offers?</h4>
          <p>Apply offers directly to see discounted prices. Each offer can be applied once and will automatically calculate discounts on eligible products.</p>
        </div>
      </div>
    </div>
  );
};

export default OffersPage;