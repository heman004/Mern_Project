import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { apiService } from './services/apiService';
import './App.css';

// Import components
import Navbar from './components/Navbar/Navbar';
import ProductGrid from './components/Product/ProductGrid';
import CartModal from './components/Cart/CartModal';
import OrdersList from './components/Orders/OrdersList';
import AboutSection from './components/About/AboutSection';
import StoresPage from './components/Stores/StoresPage';
import OffersPage from './components/Offers/OffersPage';
import ProfilePage from './components/Profile/ProfilePage';
import Dashboard from './components/Dashboard/Dashboard';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Import mock data as fallback
import { shops as mockShops, generateProductPrices } from './data/mockData';

// Protected Route Component
const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);
  const [loading, setLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [cartCoupon, setCartCoupon] = useState(null);
  const [appliedOffers, setAppliedOffers] = useState([]);

  // Check authentication and load data on app load
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setLoading(true);
        
        // Check backend connection with timeout
        const healthCheckPromise = apiService.healthCheck();
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Timeout')), 3000)
        );

        try {
          await Promise.race([healthCheckPromise, timeoutPromise]);
          setBackendConnected(true);
          console.log('✅ Backend connected successfully');
        } catch (error) {
          console.log('🔴 Backend not connected, using mock data', error);
          setBackendConnected(false);
        }

        // Check authentication
        const authStatus = localStorage.getItem('isAuthenticated');
        const userData = localStorage.getItem('currentUser');
        
        if (authStatus === 'true' && userData) {
          setIsAuthenticated(true);
          setCurrentUser(JSON.parse(userData));
        }
        
        // Load data
        await loadData();
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('💾 Cart saved to localStorage:', cart.length, 'items');
  }, [cart]);

  // Save orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
    console.log('💾 Orders saved to localStorage:', orders.length, 'orders');
  }, [orders]);

  // Load applied coupon from localStorage
  useEffect(() => {
    const savedCoupon = localStorage.getItem('appliedCoupon');
    if (savedCoupon) {
      try {
        const parsedCoupon = JSON.parse(savedCoupon);
        setCartCoupon(parsedCoupon);
        console.log('💾 Coupon loaded from localStorage:', parsedCoupon.code);
      } catch (error) {
        console.error('Error parsing saved coupon:', error);
        localStorage.removeItem('appliedCoupon');
      }
    }
  }, []);

  // Save applied coupon to localStorage whenever it changes
  useEffect(() => {
    if (cartCoupon) {
      localStorage.setItem('appliedCoupon', JSON.stringify(cartCoupon));
      console.log('💾 Coupon saved to localStorage:', cartCoupon.code);
    } else {
      localStorage.removeItem('appliedCoupon');
      console.log('💾 Coupon removed from localStorage');
    }
  }, [cartCoupon]);

  const loadData = async () => {
    try {
      if (backendConnected) {
        // Load from backend
        const [productsResponse, shopsResponse, pricesResponse, ordersResponse] = await Promise.all([
          apiService.getProducts().catch(() => ({ data: [] })),
          apiService.getShops().catch(() => ({ data: [] })),
          apiService.getPrices().catch(() => ({ data: [] })),
          apiService.getOrders().catch(() => ({ data: [] }))
        ]);

        setProducts(pricesResponse.data || []);
        setShops(shopsResponse.data || []);
        setOrders(ordersResponse.data || []);
      } else {
        // Use mock data
        setProducts(generateProductPrices());
        setShops(mockShops);
        
        // Load orders from localStorage
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
          try {
            const parsedOrders = JSON.parse(savedOrders);
            setOrders(parsedOrders);
            console.log('📦 Orders loaded from localStorage:', parsedOrders.length, 'orders');
          } catch (error) {
            console.error('Error parsing saved orders:', error);
            localStorage.removeItem('orders');
          }
        }
      }
      
      // Load cart from localStorage
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          setCart(parsedCart);
          console.log('🛒 Cart loaded from localStorage:', parsedCart.length, 'items');
        } catch (error) {
          console.error('Error parsing saved cart:', error);
          localStorage.removeItem('cart');
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
      // Fallback to mock data
      setProducts(generateProductPrices());
      setShops(mockShops);
    }
  };

  // Authentication handlers
  const handleLogin = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    // Clear cart and orders on logout
    setCart([]);
    setOrders([]);
    setAppliedOffers([]);
    setCartCoupon(null);
    localStorage.removeItem('cart');
    localStorage.removeItem('orders');
    localStorage.removeItem('appliedCoupon');
    console.log('🚪 User logged out, all data cleared');
  };

  // Data functions
  const getCheapestProducts = () => {
    if (!products || products.length === 0) {
      return [];
    }

    let filteredProducts = products.filter(product => {
      if (!product || !product.name || product.price === undefined) {
        return false;
      }
      return product.availability !== false;
    });

    // Apply category filter
    if (selectedCategory !== 'all') {
      filteredProducts = filteredProducts.filter(
        product => product.category === selectedCategory
      );
    }
    
    // Apply search filter
    if (searchTerm) {
      filteredProducts = filteredProducts.filter(
        product => product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Find cheapest price for each product
    const productMap = new Map();
    
    filteredProducts.forEach(product => {
      if (!product || !product.name) return;
      
      const existing = productMap.get(product.name);
      
      // Calculate discounted price
      let finalPrice = product.price;
      let originalPrice = product.price;
      let discountApplied = null;

      // Apply relevant offers
      appliedOffers.forEach(offer => {
        if (offer.category === 'all' || offer.category === product.category) {
          if (offer.discountType === 'percentage') {
            const discountAmount = (product.price * offer.discount) / 100;
            finalPrice = Math.max(0, product.price - discountAmount);
            discountApplied = {
              percentage: offer.discount,
              amount: discountAmount
            };
          } else if (offer.discountType === 'fixed') {
            finalPrice = Math.max(0, product.price - offer.discount);
            discountApplied = {
              amount: offer.discount
            };
          }
        }
      });

      const productWithDiscount = {
        ...product,
        originalPrice: originalPrice,
        finalPrice: Math.round(finalPrice),
        discountApplied: discountApplied,
        hasDiscount: discountApplied !== null
      };
      
      if (!existing || productWithDiscount.finalPrice < existing.finalPrice) {
        productMap.set(product.name, {
          ...productWithDiscount,
          shop: shops.find(shop => shop.id === product.shopId) || { name: 'Unknown Shop' }
        });
      }
    });

    const cheapestProducts = Array.from(productMap.values()).sort((a, b) => a.finalPrice - b.finalPrice);
    return cheapestProducts;
  };

  const handleShowMore = () => {
    setVisibleCount(prevCount => prevCount + 20);
  };

  const handleAutoOrder = async (product) => {
    const shop = shops.find(s => s.id === product.shopId) || { name: 'Unknown Shop' };
    const order = {
      product: product.name,
      shop: shop.name,
      price: product.price,
      unit: product.unit,
      quantity: 1,
      total: product.price,
      status: 'confirmed',
      type: 'single',
      timestamp: new Date().toISOString(),
      userId: currentUser?.id || 'demo-user-123'
    };
    
    try {
      if (backendConnected) {
        const response = await apiService.createOrder(order);
        setOrders(prev => [response.data, ...prev]);
      } else {
        const newOrder = {
          ...order,
          id: Date.now().toString(),
          timestamp: new Date().toLocaleString()
        };
        setOrders(prev => [newOrder, ...prev]);
      }
      alert(`✅ Auto-ordered ${product.name} from ${shop.name} for ₹${product.price}`);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('❌ Failed to place order. Please try again.');
    }
  };

  const addToCart = (product) => {
    const shop = shops.find(s => s.id === product.shopId) || { name: 'Unknown Shop' };
    const cartItem = {
      id: Date.now().toString(), // Ensure ID is string for consistency
      productId: product.productId || product.id,
      product: product.name,
      shop: shop.name,
      shopId: product.shopId,
      price: product.price,
      unit: product.unit,
      quantity: 1,
      category: product.category
    };
    
    setCart(prev => {
      const newCart = [...prev, cartItem];
      console.log('🛒 Item added to cart. Total items:', newCart.length);
      return newCart;
    });
    
    // Show success notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <span>✅ Added ${product.name} to cart!</span>
      </div>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const newCart = prev.filter(item => item.id !== itemId && item.id !== itemId.toString());
      console.log('🗑️ Item removed from cart. Remaining items:', newCart.length);
      return newCart;
    });
  };

  const removeOrder = async (orderId) => {
    try {
      if (backendConnected) {
        await apiService.deleteOrder(orderId);
      }
      // Remove from local state regardless of backend connection
      setOrders(prev => prev.filter(order => {
        // Handle both string and object IDs
        const orderIdentifier = order.id || order._id;
        return orderIdentifier !== orderId && orderIdentifier !== orderId.toString();
      }));
      
      // Also update localStorage for offline mode
      if (!backendConnected) {
        const updatedOrders = orders.filter(order => {
          const orderIdentifier = order.id || order._id;
          return orderIdentifier !== orderId && orderIdentifier !== orderId.toString();
        });
        localStorage.setItem('orders', JSON.stringify(updatedOrders));
      }
    } catch (error) {
      console.error('Error deleting order:', error);
      alert('❌ Failed to delete order. Please try again.');
    }
  };

  const clearAllOrders = async () => {
    if (window.confirm('Are you sure you want to clear all order history?')) {
      try {
        if (backendConnected) {
          await apiService.clearAllOrders();
        }
        setOrders([]);
        localStorage.removeItem('orders');
        alert('✅ All orders cleared successfully!');
      } catch (error) {
        console.error('Error clearing orders:', error);
        alert('❌ Failed to clear orders. Please try again.');
      }
    }
  };

  const clearCart = () => {
    if (window.confirm('Clear your cart?')) {
      setCart([]);
      setCartCoupon(null);
      localStorage.removeItem('cart');
      localStorage.removeItem('appliedCoupon');
      console.log('🛒 Cart cleared completely');
    }
  };

  const refreshPrices = async () => {
    try {
      setLoading(true); // Show loading state
      
      if (backendConnected) {
        const response = await apiService.getPrices();
        if (response.data && response.data.length > 0) {
          setProducts(response.data);
          alert('🔄 Prices refreshed successfully!');
        } else {
          throw new Error('No products received from backend');
        }
      } else {
        // Use mock data with a slight delay to simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const newProducts = generateProductPrices();
        setProducts(newProducts);
        alert('🔄 Prices refreshed with mock data!');
      }
      
      setVisibleCount(20); // Reset visible count
      setSearchTerm(''); // Clear search
      setSelectedCategory('all'); // Reset category
      
    } catch (error) {
      console.error('Error refreshing prices:', error);
      
      // Fallback to mock data
      const fallbackProducts = generateProductPrices();
      setProducts(fallbackProducts);
      alert('⚠️ Using offline data. Prices refreshed with mock data!');
      
    } finally {
      setLoading(false);
    }
  };

  const placeBulkOrder = async (orderData = null) => {
    if (cart.length === 0) {
      alert('🛒 Cart is empty!');
      return;
    }

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discount = orderData?.discount || 0;
    const finalTotal = orderData?.total || cartTotal;
    const coupon = orderData?.coupon || cartCoupon;

    const order = {
      items: cart.map(item => ({
        product: item.product,
        shop: item.shop,
        price: item.price,
        unit: item.unit,
        quantity: item.quantity || 1,
        category: item.category
      })),
      total: finalTotal,
      originalTotal: cartTotal,
      discount: discount,
      coupon: coupon ? {
        code: coupon.code,
        discount: coupon.discount,
        discountType: coupon.discountType
      } : null,
      status: 'confirmed',
      type: 'bulk',
      timestamp: new Date().toISOString(),
      userId: currentUser?.id || 'demo-user-123'
    };
    
    try {
      if (backendConnected) {
        const response = await apiService.createOrder(order);
        setOrders(prev => [response.data, ...prev]);
      } else {
        const newOrder = {
          ...order,
          id: Date.now().toString(),
          timestamp: new Date().toLocaleString()
        };
        setOrders(prev => [newOrder, ...prev]);
      }
      
      setCart([]);
      setCartCoupon(null);
      setShowCart(false);
      localStorage.removeItem('cart');
      localStorage.removeItem('appliedCoupon');
      
      console.log('✅ Order placed successfully. Cart cleared.');
      
      if (coupon) {
        alert(`✅ Order placed with ${coupon.discountType === 'percentage' ? `${coupon.discount}%` : `₹${coupon.discount}`} discount! Total: ₹${finalTotal}`);
      } else {
        alert(`✅ Order placed! Total: ₹${finalTotal}`);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('❌ Failed to place order. Please try again.');
    }
  };

  // Coupon management functions
  const handleApplyCartCoupon = (coupon) => {
    setCartCoupon(coupon);
    console.log('🎁 Coupon applied:', coupon.code);
  };

  const handleRemoveCartCoupon = () => {
    setCartCoupon(null);
    console.log('🎁 Coupon removed');
  };

  // Offer management functions
  const handleApplyOffer = (offer) => {
    // Check if offer is already applied
    if (appliedOffers.some(applied => applied.id === offer.id)) {
      alert('This offer is already applied!');
      return;
    }

    // Check if offer category conflicts with existing offers
    const hasCategoryConflict = appliedOffers.some(applied => 
      applied.category === offer.category && applied.category !== 'all'
    );

    if (hasCategoryConflict && offer.category !== 'all') {
      alert(`You already have an offer applied for ${offer.category}s. Please remove it first.`);
      return;
    }

    setAppliedOffers(prev => [...prev, offer]);
    alert(`✅ ${offer.title} applied successfully!`);
  };

  const handleRemoveOffer = (offerId) => {
    setAppliedOffers(prev => prev.filter(offer => offer.id !== offerId));
  };

  const seedDatabase = async () => {
    try {
      const response = await apiService.seedData();
      alert(`✅ ${response.data.message}`);
      await loadData();
    } catch (error) {
      console.error('Error seeding database:', error);
      alert('❌ Failed to seed database. Please try again.');
    }
  };

  const cheapestProducts = getCheapestProducts();
  const visibleProducts = cheapestProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < cheapestProducts.length;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>Loading VegiFruit...</h2>
        <p>Preparing your fresh market experience</p>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? 
                  <Navigate to="/" /> : 
                  <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/register" 
              element={
                isAuthenticated ? 
                  <Navigate to="/" /> : 
                  <Register onLogin={handleLogin} />
              } 
            />

            {/* Protected Routes */}
            <Route 
              path="/*" 
              element={
                isAuthenticated ? (
                  <ProtectedAppContent 
                    currentUser={currentUser}
                    onLogout={handleLogout}
                    cart={cart}
                    orders={orders}
                    showCart={showCart}
                    setShowCart={setShowCart}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    visibleProducts={visibleProducts}
                    cheapestProducts={cheapestProducts}
                    hasMoreProducts={hasMoreProducts}
                    shops={shops}
                    backendConnected={backendConnected}
                    onShowMore={handleShowMore}
                    onAutoOrder={handleAutoOrder}
                    onAddToCart={addToCart}
                    onRemoveFromCart={removeFromCart}
                    onClearCart={clearCart}
                    onPlaceBulkOrder={placeBulkOrder}
                    onRefreshPrices={refreshPrices}
                    onRemoveOrder={removeOrder}
                    onClearAllOrders={clearAllOrders}
                    onSeedDatabase={seedDatabase}
                    loading={loading}
                    appliedOffers={appliedOffers}
                    onApplyOffer={handleApplyOffer}
                    onRemoveOffer={handleRemoveOffer}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              } 
            />
          </Routes>

          {/* Cart Modal */}
          {isAuthenticated && (
            <CartModal
              cart={cart}
              showCart={showCart}
              setShowCart={setShowCart}
              onRemoveFromCart={removeFromCart}
              onClearCart={clearCart}
              onPlaceBulkOrder={placeBulkOrder}
              availableOffers={[
                {
                  id: 1, code: "WELCOME20", discount: 20, discountType: "percentage",
                  description: "20% off on first order", minOrder: 199, category: "all"
                },
                {
                  id: 2, code: "WEEKEND25", discount: 25, discountType: "percentage", 
                  description: "25% off on fruits", minOrder: 299, category: "fruit"
                },
                {
                  id: 3, code: "VEG30", discount: 30, discountType: "percentage",
                  description: "30% off on vegetables", minOrder: 399, category: "vegetable"
                },
                {
                  id: 4, code: "FREESHIP", discount: 50, discountType: "fixed",
                  description: "₹50 off on delivery", minOrder: 499, category: "all"
                }
              ]}
              appliedCoupon={cartCoupon} // Pass the coupon from App state
              onApplyCoupon={handleApplyCartCoupon}
              onRemoveCoupon={handleRemoveCartCoupon}
            />
          )}
        </div>
      </Router>
    </ThemeProvider>
  );
}

// Separate component for authenticated app content
const ProtectedAppContent = ({
  currentUser,
  onLogout,
  cart,
  orders,
  showCart,
  setShowCart,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  setSearchTerm,
  visibleProducts,
  cheapestProducts,
  hasMoreProducts,
  shops,
  backendConnected,
  onShowMore,
  onAutoOrder,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onPlaceBulkOrder,
  onRefreshPrices,
  onRemoveOrder,
  onClearAllOrders,
  onSeedDatabase,
  loading,
  appliedOffers,
  onApplyOffer,
  onRemoveOffer
}) => {
  return (
    <>
      {/* Fixed Navbar */}
      <Navbar 
        currentUser={currentUser}
        onLogout={onLogout}
        cart={cart}
        orders={orders}
        setShowCart={setShowCart}
        backendConnected={backendConnected}
        onSeedDatabase={onSeedDatabase}
      />

      {/* Main Content */}
      <div className="app-content">
        <Routes>
          {/* Dashboard Route */}
          <Route path="/" element={
            <Dashboard 
              orders={orders}
              cart={cart}
              shops={shops}
              products={cheapestProducts}
              currentUser={currentUser}
            />
          } />

          {/* Products Route */}
          <Route path="/products" element={
            <>
              {/* Header for Products page */}
              <header className="app-header">
                <div className="header-content">
                  <div className="header-badge">🌱 Fresh & Organic</div>
                  <h1>Farm Fresh Finds 🍅</h1>
                  <p className="header-subtitle">Compare real-time prices across {shops.length} local stores and save up to 40%</p>
                  <div className="stats-container">
                    <div className="stat-item">
                      <span className="stat-number">{orders.length}</span>
                      <span className="stat-label">Orders</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">{cart.length}</span>
                      <span className="stat-label">Cart Items</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">{shops.length}</span>
                      <span className="stat-label">Stores</span>
                    </div>
                  </div>
                </div>
                <div className="header-decoration">
                  <div className="floating-icon">🥬</div>
                  <div className="floating-icon">🍓</div>
                  <div className="floating-icon">🥕</div>
                </div>
              </header>

              {/* Search and Filters for Products Page */}
              <div className="controls-section">
                <div className="search-container">
                  <div className="search-icon">🔍</div>
                  <input
                    type="text"
                    placeholder="What are you looking for? Search vegetables or fruits..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input-modern"
                  />
                </div>
                
                <div className="filters-container">
                  <div className="filter-group">
                    <label className="filter-label">Category</label>
                    <select 
                      value={selectedCategory} 
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="category-select-modern"
                    >
                      <option value="all">All Items</option>
                      <option value="vegetable">🥦 Vegetables</option>
                      <option value="fruit">🍎 Fruits</option>
                    </select>
                  </div>
                  
                  <button onClick={onRefreshPrices} className="refresh-btn-modern">
                    <span className="refresh-icon">🔄</span>
                    Refresh Prices
                  </button>
                </div>
              </div>

              {/* Active Offers Panel */}
              {appliedOffers.length > 0 && (
                <div className="active-offers-panel">
                  <h4>🎯 Active Offers</h4>
                  {appliedOffers.map(offer => (
                    <div key={offer.id} className="active-offer-item">
                      <span>{offer.title} - {offer.discountType === 'percentage' ? `${offer.discount}% OFF` : `₹${offer.discount} OFF`}</span>
                      <button 
                        className="remove-offer-btn"
                        onClick={() => onRemoveOffer(offer.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Products Grid */}
              <main className="main-content-modern">
                <ProductGrid
                  products={visibleProducts}
                  allProducts={cheapestProducts}
                  hasMoreProducts={hasMoreProducts}
                  onShowMore={onShowMore}
                  onAutoOrder={onAutoOrder}
                  onAddToCart={onAddToCart}
                  loading={loading}
                />
              </main>
            </>
          } />

          {/* Other Routes */}
          <Route path="/stores" element={<StoresPage shops={shops} />} />
          <Route path="/offers" element={
            <OffersPage 
              onApplyOffer={onApplyOffer}
              appliedOffers={appliedOffers}
              onRemoveOffer={onRemoveOffer}
            />
          } />
          <Route path="/orders" element={<OrdersList orders={orders} onRemoveOrder={onRemoveOrder} onClearAllOrders={onClearAllOrders} />} />
          <Route path="/profile" element={<ProfilePage currentUser={currentUser} orders={orders} />} />
          <Route path="/about" element={<AboutSection />} />
        </Routes>

        {/* Footer */}
        <footer className="app-footer-modern">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>🍅 VegiFruit Market</h3>
              <p>Fresh deals delivered to your doorstep</p>
            </div>
            <div className="footer-links">
              <span>📱 Download App</span>
              <span>📞 Support: 1800-FRESH</span>
              <span>📍 Store Locator</span>
            </div>
          </div>
          <div className="footer-bottom">
            <p>🍎 Fresh deals every day! 🥦</p>
            {!backendConnected && (
              <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                ⚠️ Running in offline mode with mock data
              </p>
            )}
          </div>
        </footer>
      </div>
    </>
  );
};

export default App;