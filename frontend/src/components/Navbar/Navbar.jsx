import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const Navbar = ({ currentUser, onLogout, cart, setShowCart, backendConnected, onSeedDatabase }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const profileDropdownRef = useRef(null);

  // Check screen size on component mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileMenu = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const closeProfileMenu = () => {
    setIsProfileOpen(false);
  };

  const handleProfileClick = () => {
    navigate('/profile');
    closeProfileMenu();
  };

  const handleAboutClick = () => {
    navigate('/about');
    closeProfileMenu();
  };

  const handleLogout = () => {
    onLogout();
    closeProfileMenu();
    navigate('/');
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const getUserInitial = () => {
    return currentUser?.name?.charAt(0)?.toUpperCase() || 'U';
  };

  return (
    <>
      <nav className="navbar">
        {/* Left Section: Brand */}
        <div className="nav-brand-section">
          <Link to="/" className="brand-link">
            <span className="brand-icon">🥬</span>
            <div className="nav-brand">
              <h1>VegiFruit</h1>
            </div>
          </Link>
          <span className={`offline-badge ${backendConnected ? 'online' : 'offline'}`}>
            {backendConnected ? 'Online' : 'Offline'}
          </span>
        </div>

        {/* Center Section: Navigation Links */}
        <div className={`nav-center-section ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="nav-links">
            <Link 
              to="/" 
              className={`nav-link ${isActiveRoute('/') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">📊</span>
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/products" 
              className={`nav-link ${isActiveRoute('/products') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">🛒</span>
              <span>Products</span>
            </Link>
            <Link 
              to="/orders" 
              className={`nav-link ${isActiveRoute('/orders') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">📦</span>
              <span>Orders</span>
            </Link>
            <Link 
              to="/stores" 
              className={`nav-link ${isActiveRoute('/stores') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">🏪</span>
              <span>Stores</span>
            </Link>
            <Link 
              to="/offers" 
              className={`nav-link ${isActiveRoute('/offers') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="nav-icon">🎁</span>
              <span>Offers</span>
            </Link>
          </div>
        </div>

        {/* Right Section: Actions */}
        <div className="nav-actions-section">
          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>

          {/* Utility Actions */}
          <div className="nav-utility-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            {!backendConnected && (
              <button className="seed-btn" onClick={onSeedDatabase} title="Seed Database">
                🌱
              </button>
            )}
          </div>

          {/* Shopping Cart */}
          <div className="cart-action">
            <button className="cart-btn" onClick={() => setShowCart(true)}>
              <span className="nav-icon">🛒</span>
              {!isMobile && <span>Cart</span>}
            </button>
            {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </div>

          {/* Profile Section */}
          <div className="profile-section" ref={profileDropdownRef}>
            {/* User info - hidden on mobile */}

            {/* Profile Dropdown */}
            <div className="profile-dropdown">
              {/* Profile toggle - shows initial on both mobile and desktop */}
              <button 
                className="profile-toggle" 
                onClick={toggleProfileMenu}
                aria-expanded={isProfileOpen}
                aria-label="User profile menu"
              >
                {getUserInitial()}
              </button>

              {/* Dropdown Menu */}
              <div className={`dropdown-menu ${isProfileOpen ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <div className="dropdown-user-info">
                    <div className="dropdown-user-name">{currentUser?.name || 'User'}</div>
                    <div className="dropdown-user-email">{currentUser?.email || 'user@example.com'}</div>
                  </div>
                </div>
                
                <div className="dropdown-divider"></div>
                
                <button 
                  className="dropdown-item" 
                  onClick={handleProfileClick}
                >
                  <span className="dropdown-icon">👤</span>
                  <span className="dropdown-text">My Profile</span>
                </button>
                
                <button 
                  className="dropdown-item"
                  onClick={handleAboutClick}
                >
                  <span className="dropdown-icon">ℹ️</span>
                  <span className="dropdown-text">About</span>
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button 
                  className="dropdown-item logout" 
                  onClick={handleLogout}
                >
                  <span className="dropdown-icon">🚪</span>
                  <span className="dropdown-text">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for closing dropdown when clicking outside */}
      {isProfileOpen && (
        <div 
          className="dropdown-overlay"
          onClick={closeProfileMenu}
        />
      )}
    </>
  );
};

export default Navbar;