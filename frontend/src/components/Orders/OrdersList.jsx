import React from 'react';

const OrdersList = ({ orders, onRemoveOrder, onClearAllOrders }) => {
  const formatOrderData = (order) => {
    // Handle both backend and frontend order structures
    if (order.type === 'bulk') {
      return {
        id: order.id || order._id,
        product: `Bulk Order (${order.items?.length || 1} items)`,
        shop: 'Multiple shops',
        price: order.total || 0,
        status: order.status || 'confirmed',
        timestamp: order.timestamp || order.createdAt || new Date().toISOString()
      };
    } else {
      return {
        id: order.id || order._id,
        product: order.product || 'Unknown Product',
        shop: order.shop || 'Unknown Shop',
        price: order.price || order.total || 0,
        status: order.status || 'confirmed',
        timestamp: order.timestamp || order.createdAt || new Date().toISOString()
      };
    }
  };

  const formatDate = (timestamp) => {
    try {
      return new Date(timestamp).toLocaleString();
    } catch (error) {
      return 'Unknown date', error;
    }
  };

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h2 className="section-title">📦 Order History</h2>
        {orders.length > 0 && (
          <button 
            onClick={onClearAllOrders}
            className="clear-all-btn"
          >
            🗑️ Clear All Orders
          </button>
        )}
      </div>
{orders.coupon && (
  <div className="order-coupon">
    <small>🎁 Coupon: {orders.coupon.code} ({orders.coupon.discountType === 'percentage' ? `${orders.coupon.discount}%` : `₹${orders.coupon.discount}`} OFF)</small>
    <br />
    <small>💰 Saved: ₹{orders.discount || 0}</small>
  </div>
)}
      {orders.length > 0 ? (
        <div className="orders-list">
          {orders.map(order => {
            const formattedOrder = formatOrderData(order);
            return (
              <div key={formattedOrder.id} className="order-item">
                <div className="order-main">
                  <div className="order-info">
                    <strong>{formattedOrder.product}</strong>
                    <span className="order-price">
                      ₹{formattedOrder.price}
                    </span>
                  </div>
                  <div className="order-meta">
                    <span>🏪 {formattedOrder.shop}</span>
                    <span>🕒 {formatDate(formattedOrder.timestamp)}</span>
                    <span className={`status ${formattedOrder.status}`}>
                      {formattedOrder.status === 'confirmed' ? '✅' : '🔄'} {formattedOrder.status}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => onRemoveOrder(formattedOrder.id)}
                  className="remove-order-btn"
                  title="Remove this order"
                >
                  ❌
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-orders">
          <div className="no-orders-icon">📦</div>
          <h3>No orders yet</h3>
          <p>Your recent orders will appear here after you place an order</p>
          <p>They will be saved automatically and persist after page refresh</p>
        </div>
      )}
    </div>
  );
};

export default OrdersList;