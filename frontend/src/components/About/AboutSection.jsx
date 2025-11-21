import React from 'react';
import { shops, baseProducts } from '../../data/mockData';

const AboutSection = () => {
  const vegetableCount = baseProducts.filter(p => p.category === 'vegetable').length;
  const fruitCount = baseProducts.filter(p => p.category === 'fruit').length;

  return (
    <div className="about-container">
      <div className="about-content">
        <h2>About VegiFruit Price Comparison</h2>
        
        <div className="about-section">
          <h3>🚀 What We Do</h3>
          <p>
            We help you find the best prices for vegetables and fruits from nearby shops. 
            Our platform compares prices across multiple stores and shows you the cheapest options.
          </p>
        </div>

        <div className="about-section">
          <h3>🛒 How It Works</h3>
          <ul>
            <li>🔍 Compare prices from 5 different shops</li>
            <li>⚡ Auto-order the cheapest items with one click</li>
            <li>🛒 Add multiple items to cart for bulk ordering</li>
            <li>💾 Your orders and cart are saved automatically</li>
            <li>📱 Mobile-friendly design</li>
          </ul>
        </div>

        <div className="about-section">
          <h3>🏪 Our Partner Shops</h3>
          <div className="shops-list">
            {shops.map(shop => (
              <div key={shop.id} className="shop-card">
                <h4>{shop.name}</h4>
                <p>📍 {shop.location}</p>
                <p>⭐ {shop.rating}/5 Rating</p>
                <p className={`delivery ${shop.delivery ? 'available' : 'unavailable'}`}>
                  {shop.delivery ? '🚚 Delivery Available' : '🏃 Pickup Only'}
                </p>
                <p>📞 {shop.contact}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-section">
          <h3>📊 Product Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <h4>🌱 Vegetables</h4>
              <p>{vegetableCount} Types</p>
            </div>
            <div className="stat-card">
              <h4>🍎 Fruits</h4>
              <p>{fruitCount} Types</p>
            </div>
            <div className="stat-card">
              <h4>🏪 Shops</h4>
              <p>{shops.length} Partner Stores</p>
            </div>
            <div className="stat-card">
              <h4>💰 Savings</h4>
              <p>Up to 40% Cheaper</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;