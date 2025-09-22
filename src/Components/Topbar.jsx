import React, { useState, useEffect } from 'react';
import {useNavigate} from 'react-router-dom';
const useAuth = () => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || { name: 'Admin User' }
  );

  const logout = () => {
    console.log('User logged out.');
    setUser(null);
    localStorage.removeItem("user"); // localStorage se user ko hatao
  };

  return { user, logout };
};
const menuItems = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Courses Uploads', path: '/super-admin/courses-uploads' },
  { name: 'Students Uploads', path: '/super-admin/students-uploads' },
  { name: 'Bussiness Updates', path: '/super-admin/business-updates' },
  { name: 'Profile', path: '/profile' },
  { name: 'Notifications', path: '/notifications' },
  { name: 'Wishlist', path: '/wishlist' },
  { name: 'Products', path: '/products' },
  { name: 'Orders', path: '/orders' },
];
export default function Topbar() {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      // jab user null ho jaye to redirect login page pe
      navigate("/auth/login");
    }
  }, [user, navigate]);
  useEffect(() => {
    if (searchQuery.length > 0) {
      const results = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredItems(results);
      setIsSearchOpen(true);
    } else {
      setFilteredItems([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery]);

  const handleSearchClick = (item) => {
    console.log(`Navigating to: ${item.path}`);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const handleDropdownToggle = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  return (
    <nav className="topbar">
      <div className="container-fluid d-flex justify-content-between align-items-center h-100">
        
        {/* Brand Name */}
        <span className="topbar-brand">
          <img src="https://placehold.co/40x40/0A1B43/FFF?text=SA" alt="Super Admin Logo" className="logo me-2" />
          Super Admin
        </span>
        
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-input-wrapper">
           <i className="bi bi-search search-icon "></i>
            <input
              type="text"
              className="search-input bg-light text-dark"
              placeholder="Search menus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
            />
          </div>
          {isSearchOpen && filteredItems.length > 0 && (
            <div className="search-dropdown">
              {filteredItems.map((item, index) => (
                <div 
                  key={index} 
                  className="search-item" 
                  onClick={() => handleSearchClick(item)}
                >
                  {item.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Actions & Icons */}
        <div className="topbar-actions">
          
          {/* Notification */}
          <div 
            className="action-item" 
            onMouseEnter={() => handleDropdownToggle('notifications')}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            {/* Replaced with inline SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="action-icon" viewBox="0 0 16 16">
              <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zm.995-14.901a1 1 0 1 0-1.99 0A5.002 5.002 0 0 0 3 6c0 1.098-.5 6-2 7h12c-1.5-1-2-5.902-2-7a5.002 5.002 0 0 0-.995-4.901z"/>
            </svg>
            <span className="badge">3</span>
            {activeDropdown === 'notifications' && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">Login Isuse Query</div>
                <div className="dropdown-item-modern">Not Satisfied Tutors</div>
                <div className="dropdown-item-modern">Intrested in Mathematics</div>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <div 
            className="action-item" 
            onMouseEnter={() => handleDropdownToggle('wishlist')}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            {/* Replaced with inline SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="action-icon" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.736 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
            </svg>
            {activeDropdown === 'wishlist' && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">Item 1</div>
                <div className="dropdown-item-modern">Item 2</div>
              </div>
            )}
          </div>
          
          {/* Settings */}
          <div 
            className="action-item" 
            onMouseEnter={() => handleDropdownToggle('settings')}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            {/* Replaced with inline SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="action-icon" viewBox="0 0 16 16">
              <path d="M8.905 1.02a.5.5 0 0 1-.71 0L.436 7.425a.5.5 0 0 1-.436-.49v-1.15a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 .5.5v1.29l7.07-7.07a.5.5 0 0 1 .71 0zM8 4.767a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
              <path d="M12.934 1.767a.5.5 0 0 1 .71 0l1.838 1.838a.5.5 0 0 1 0 .71L10.3 7.828a.5.5 0 0 1-.71 0l-1.838-1.838a.5.5 0 0 1 0-.71L12.934 1.767zM11.5 5.233a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
            </svg>
            {activeDropdown === 'settings' && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">Account</div>
                <div className="dropdown-item-modern">Theme</div>
                <div className="dropdown-item-modern">Privacy</div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div 
            className="action-item profile-action" 
            onMouseEnter={() => handleDropdownToggle('profile')}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            {/* Replaced with inline SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="action-icon" viewBox="0 0 16 16">
              <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
              <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
            </svg>
            <span className="user-name d-none d-lg-inline-block">{user?.name}</span>
            {activeDropdown === 'profile' && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">{user?.name}</div>
                <div className="dropdown-item-modern" onClick={logout}>
                  Logout
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

    
    </nav>
  );
}
