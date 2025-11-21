import React from 'react';
import { shops } from '../../data/mockData';

const StoresPage = () => {
  return (
    <div className="stores-page">
      <div className="page-header">
        <h1>🏪 Our Partner Stores</h1>
        <p>Discover the best local stores for fresh vegetables and fruits</p>
      </div>

      <div className="stores-grid">
        {shops.map(shop => (
          <div key={shop.id} className="store-card">
            <div className="store-header">
              <h3>{shop.name}</h3>
              <div className="store-rating">
                ⭐ {shop.rating}/5
              </div>
            </div>
            
            <div className="store-info">
              <div className="info-item">
                <span className="icon">📍</span>
                <span>{shop.location}</span>
              </div>
              
              <div className="info-item">
                <span className="icon">📞</span>
                <span>{shop.contact}</span>
              </div>
              
              <div className="info-item">
                <span className="icon">🚚</span>
                <span className={shop.delivery ? 'delivery-available' : 'delivery-unavailable'}>
                  {shop.delivery ? 'Delivery Available' : 'Pickup Only'}
                </span>
              </div>
            </div>

            <div className="store-features">
              <div className="feature-tag">Fresh Produce</div>
              <div className="feature-tag">Daily Stock</div>
              {shop.delivery && <div className="feature-tag delivery-tag">Fast Delivery</div>}
            </div>

            <button className="visit-store-btn">
              Visit Store →
            </button>
          </div>
        ))}
      </div>

      <div className="stores-stats">
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-content">
            <h3>1000+</h3>
            <p>Products Available</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🚚</div>
          <div className="stat-content">
            <h3>30 min</h3>
            <p>Average Delivery</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <h3>4.3/5</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoresPage;