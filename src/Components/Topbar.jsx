import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

// ✅ Custom Hook for logout
const useAuth = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/auth/login");
  };

  return { user, logout };
};

const menuItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Courses Uploads", path: "/super-admin/courses-uploads" },
  { name: "Students Uploads", path: "/super-admin/students-uploads" },
  { name: "Bussiness Updates", path: "/super-admin/business-updates" },
  { name: "Profile", path: "/profile" },
  { name: "Notifications", path: "/notifications" },
  { name: "Wishlist", path: "/wishlist" },
  { name: "Products", path: "/products" },
  { name: "Orders", path: "/orders" },
];

export default function Topbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // ✅ Redirect if no user
  useEffect(() => {
    if (!user) navigate("/auth/login");
  }, [user, navigate]);

  // ✅ Search Filter
  useEffect(() => {
    if (searchQuery.length > 0) {
      const results = menuItems.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredItems(results);
      setIsSearchOpen(true);
    } else {
      setFilteredItems([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery]);

  // ✅ Handle Click
  const handleSearchClick = (item) => {
    navigate(item.path);
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  const handleDropdownToggle = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  // ✅ Full name display from authSlice
  const fullName = user
    ? `${user.first_name || ""} ${user.last_name || ""}`.trim() || "Admin User"
    : "Admin User";

  return (
    <nav className="topbar">
      <div className="container-fluid d-flex justify-content-between align-items-center h-100">
        {/* Brand */}
        <span className="topbar-brand">
          <img
            src="https://placehold.co/40x40/0A1B43/FFF?text=`${user.firstName}`"
            alt="Super Admin Logo"
            className="logo me-2"
          />
         {user.firstName} {user.lastName}
        </span>

        {/* Search Bar */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <i className="bi bi-search search-icon"></i>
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

        {/* Actions */}
        <div className="topbar-actions">
          {/* Notifications */}
          <div
            className="action-item"
            onMouseEnter={() => handleDropdownToggle("notifications")}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="action-icon"
              viewBox="0 0 16 16"
            >
              <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zm.995-14.901a1 1 0 1 0-1.99 0A5.002 5.002 0 0 0 3 6c0 1.098-.5 6-2 7h12c-1.5-1-2-5.902-2-7a5.002 5.002 0 0 0-.995-4.901z" />
            </svg>
            <span className="badge">3</span>
            {activeDropdown === "notifications" && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">Login Issue Query</div>
                <div className="dropdown-item-modern">Not Satisfied Tutors</div>
                <div className="dropdown-item-modern">
                  Interested in Mathematics
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div
            className="action-item profile-action"
            onMouseEnter={() => handleDropdownToggle("profile")}
            onMouseLeave={() => handleDropdownToggle(null)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="action-icon"
              viewBox="0 0 16 16"
            >
              <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
              <path
                fillRule="evenodd"
                d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"
              />
            </svg>
            <span className="user-name d-none d-lg-inline-block">{fullName}</span>

            {activeDropdown === "profile" && (
              <div className="dropdown-menu-modern">
                <div className="dropdown-item-modern">{fullName}</div>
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
