import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = ({ orders, cart, shops, products, currentUser }) => {
  // Calculate statistics
  const totalSpent = orders.reduce((sum, order) => sum + (order.total || order.price || 0), 0);
  const totalSaved = Math.round(totalSpent * 0.15);
  const favoriteCategory = products.length > 0 
    ? products.reduce((acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + 1;
        return acc;
      }, {})
    : { vegetable: 0, fruit: 0 };

  const topCategory = Object.keys(favoriteCategory).reduce((a, b) => 
    favoriteCategory[a] > favoriteCategory[b] ? a : b, 'vegetable'
  );

  const recentOrders = orders.slice(0, 3);
  const popularProducts = products
    .sort((a, b) => b.price - a.price)
    .slice(0, 4);

  return (
    <div className="dashboard">
      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div className="welcome-content">
          <h1>Welcome back, {currentUser?.name || 'User'}! 👋</h1>
          <p>Here's what's happening with your VegiFruit account today</p>
        </div>
        <div className="welcome-illustration">
          <div className="illustration-icon">🥦🍎</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        <div className="stat-card success">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>₹{totalSpent}</h3>
            <p>Total Spent</p>
          </div>
        </div>
        <div className="stat-card warning">
          <div className="stat-icon">🤑</div>
          <div className="stat-content">
            <h3>₹{totalSaved}</h3>
            <p>Total Saved</p>
          </div>
        </div>
        <div className="stat-card info">
          <div className="stat-icon">🏪</div>
          <div className="stat-content">
            <h3>{shops.length}</h3>
            <p>Stores Available</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Recent Orders */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Orders</h3>
            <Link to="/orders" className="view-all-btn">View All →</Link>
          </div>
          <div className="card-content">
            {recentOrders.length > 0 ? (
              <div className="orders-list">
                {recentOrders.map(order => (
                  <div key={order.id || order._id} className="order-item">
                    <div className="order-info">
                      <strong>
                        {order.type === 'bulk' 
                          ? `Bulk Order (${order.items?.length || 1} items)` 
                          : order.product
                        }
                      </strong>
                      <span className="order-price">₹{order.total || order.price}</span>
                    </div>
                    <div className="order-meta">
                      <span>{order.shop || 'Multiple shops'}</span>
                      <span className={`status ${order.status}`}>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No recent orders</p>
                <Link to="/products" className="cta-btn">Start Shopping</Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Quick Actions</h3>
          </div>
          <div className="card-content">
            <div className="actions-grid">
              <Link to="/products" className="action-card">
                <div className="action-icon">🛒</div>
                <div className="action-text">
                  <h4>Shop Now</h4>
                  <p>Browse fresh products</p>
                </div>
              </Link>
              <Link to="/offers" className="action-card">
                <div className="action-icon">🎁</div>
                <div className="action-text">
                  <h4>Special Offers</h4>
                  <p>View current deals</p>
                </div>
              </Link>
              <Link to="/stores" className="action-card">
                <div className="action-icon">🏪</div>
                <div className="action-text">
                  <h4>Store Locator</h4>
                  <p>Find nearby stores</p>
                </div>
              </Link>
              <Link to="/profile" className="action-card">
                <div className="action-icon">👤</div>
                <div className="action-text">
                  <h4>My Profile</h4>
                  <p>Manage account</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Popular Products */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Popular Products</h3>
            <Link to="/products" className="view-all-btn">View All →</Link>
          </div>
          <div className="card-content">
            <div className="products-grid-mini">
              {popularProducts.map(product => (
                <div key={product.id} className="product-item-mini">
                  <img src={product.image} alt={product.name} className="product-image-mini" />
                  <div className="product-info-mini">
                    <h4>{product.name}</h4>
                    <p className="product-price-mini">₹{product.price}/{product.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shopping Cart Summary */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Shopping Cart</h3>
          </div>
          <div className="card-content">
            {cart.length > 0 ? (
              <div className="cart-summary">
                <div className="cart-items-count">
                  <span className="count">{cart.length}</span>
                  <span>items in cart</span>
                </div>
                <div className="cart-total">
                  Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
                </div>
                <Link to="/products" className="cta-btn">Continue Shopping</Link>
              </div>
            ) : (
              <div className="empty-state">
                <p>Your cart is empty</p>
                <Link to="/products" className="cta-btn">Start Shopping</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="insights-section">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Your Shopping Insights</h3>
          </div>
          <div className="card-content">
            <div className="insights-grid">
              <div className="insight-item">
                <div className="insight-icon">⭐</div>
                <div className="insight-content">
                  <h4>Favorite Category</h4>
                  <p>{topCategory.charAt(0).toUpperCase() + topCategory.slice(1)}</p>
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">📊</div>
                <div className="insight-content">
                  <h4>Average Order</h4>
                  <p>₹{orders.length > 0 ? Math.round(totalSpent / orders.length) : 0}</p>
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">🕒</div>
                <div className="insight-content">
                  <h4>Last Order</h4>
                  <p>{orders.length > 0 ? 'Recently' : 'Never'}</p>
                </div>
              </div>
              <div className="insight-item">
                <div className="insight-icon">🎯</div>
                <div className="insight-content">
                  <h4>Savings Goal</h4>
                  <p>₹{totalSaved + 500} next</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;