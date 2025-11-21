import React, { useState, useEffect } from 'react';

const ProfilePage = ({ currentUser, orders = [] }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    joinDate: "",
    preferences: {
      vegetables: true,
      fruits: true,
      organic: false,
      notifications: true
    }
  });

  const [isEditing, setIsEditing] = useState(false);
  const [originalUser, setOriginalUser] = useState(null);

  // Initialize user data from currentUser prop
  useEffect(() => {
    if (currentUser) {
      const userData = {
        name: currentUser.name || "User",
        email: currentUser.email || "",
        phone: currentUser.phone || "+91 9876543210",
        address: currentUser.address || "Enter your delivery address",
        joinDate: currentUser.joinDate || new Date().toLocaleDateString(),
        preferences: currentUser.preferences || {
          vegetables: true,
          fruits: true,
          organic: false,
          notifications: true
        }
      };
      setUser(userData);
      setOriginalUser(userData);
    }
  }, [currentUser]);

  const handleSave = () => {
    // Update localStorage with new user data
    const updatedUser = {
      ...currentUser,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      preferences: user.preferences
    };
    
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    setOriginalUser(user);
    setIsEditing(false);
    alert('Profile updated successfully!');
    
    // Refresh the page to reflect changes in navbar
    window.location.reload();
  };

  const handleCancel = () => {
    setUser(originalUser);
    setIsEditing(false);
  };

  const handlePreferenceChange = (preference, value) => {
    setUser(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [preference]: value
      }
    }));
  };

  // Calculate statistics from orders
  const calculateStats = () => {
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + (order.total || order.price || 0), 0);
    const totalSaved = Math.round(totalSpent * 0.15);
    const avgRating = 4.8;

    return {
      totalOrders,
      totalSpent,
      totalSaved,
      avgRating
    };
  };

  const stats = calculateStats();

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>👤 My Profile</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="profile-content">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-header">
            <div className="avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h2>{user.name}</h2>
              <p>Member since {user.joinDate}</p>
            </div>
            <button 
              className={`edit-btn ${isEditing ? 'cancel' : 'edit'}`}
              onClick={() => isEditing ? handleCancel() : setIsEditing(true)}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          <div className="profile-details">
            <div className="detail-group">
              <label>Full Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={user.name}
                  onChange={(e) => setUser({...user, name: e.target.value})}
                  placeholder="Enter your full name"
                />
              ) : (
                <p>{user.name}</p>
              )}
            </div>

            <div className="detail-group">
              <label>Email Address</label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={user.email}
                  onChange={(e) => setUser({...user, email: e.target.value})}
                  placeholder="Enter your email"
                />
              ) : (
                <p>{user.email}</p>
              )}
            </div>

            <div className="detail-group">
              <label>Phone Number</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  value={user.phone}
                  onChange={(e) => setUser({...user, phone: e.target.value})}
                  placeholder="Enter your phone number"
                />
              ) : (
                <p>{user.phone}</p>
              )}
            </div>

            <div className="detail-group">
              <label>Delivery Address</label>
              {isEditing ? (
                <textarea 
                  value={user.address}
                  onChange={(e) => setUser({...user, address: e.target.value})}
                  rows="3"
                  placeholder="Enter your delivery address"
                />
              ) : (
                <p className="address-text">{user.address}</p>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="profile-actions">
              <button className="save-btn" onClick={handleSave}>
                💾 Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Preferences Card */}
        <div className="preferences-card">
          <h3>📋 Shopping Preferences</h3>
          
          <div className="preferences-list">
            <div className="preference-item">
              <label className="preference-label">
                <input 
                  type="checkbox" 
                  checked={user.preferences.vegetables}
                  onChange={(e) => handlePreferenceChange('vegetables', e.target.checked)}
                  className="preference-checkbox"
                />
                <span className="checkmark"></span>
                🥦 Show Vegetables
              </label>
            </div>

            <div className="preference-item">
              <label className="preference-label">
                <input 
                  type="checkbox" 
                  checked={user.preferences.fruits}
                  onChange={(e) => handlePreferenceChange('fruits', e.target.checked)}
                  className="preference-checkbox"
                />
                <span className="checkmark"></span>
                🍎 Show Fruits
              </label>
            </div>

            <div className="preference-item">
              <label className="preference-label">
                <input 
                  type="checkbox" 
                  checked={user.preferences.organic}
                  onChange={(e) => handlePreferenceChange('organic', e.target.checked)}
                  className="preference-checkbox"
                />
                <span className="checkmark"></span>
                🌿 Prefer Organic Products
              </label>
            </div>

            <div className="preference-item">
              <label className="preference-label">
                <input 
                  type="checkbox" 
                  checked={user.preferences.notifications}
                  onChange={(e) => handlePreferenceChange('notifications', e.target.checked)}
                  className="preference-checkbox"
                />
                <span className="checkmark"></span>
                🔔 Price Drop Notifications
              </label>
            </div>
          </div>

          <div className="preferences-note">
            <p>💡 Your preferences help us show you relevant products and deals.</p>
          </div>
        </div>

        {/* Statistics Card */}
        <div className="stats-card">
          <h3>📊 My Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">📦</div>
              <div className="stat-value">{stats.totalOrders}</div>
              <div className="stat-label">Total Orders</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">💰</div>
              <div className="stat-value">₹{stats.totalSpent}</div>
              <div className="stat-label">Total Spent</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🤑</div>
              <div className="stat-value">₹{stats.totalSaved}</div>
              <div className="stat-label">Total Saved</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">{stats.avgRating}</div>
              <div className="stat-label">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;