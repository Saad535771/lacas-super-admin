import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from '../assets/LogoOrange.png';
import Favicon from '../assets/LogoOrange.png';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
// Custom Hook to check screen size
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handler = (event) => setMatches(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
};

const Sidebar = () => {
  const dispatch = useDispatch();
  const isDesktop = useMediaQuery('(min-width: 992px)');
  const [isHoverExpanded, setIsHoverExpanded] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();

  // Determine if the sidebar should be in an expanded state
  const shouldBeExpanded = isDesktop ? isHoverExpanded : isMobileMenuOpen;

  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  // Event handlers for hover on desktop
  const handleMouseEnter = () => isDesktop && setIsHoverExpanded(true);
  const handleMouseLeave = () => {
    if (isDesktop) {
      setIsHoverExpanded(false);
      setOpenMenu(null); // Close dropdowns on collapse
    }
  };

  const toggleDropdown = (menu) => {
    if (shouldBeExpanded) {
      setOpenMenu(openMenu === menu ? null : menu);
    }
  };
  
  // Close mobile menu on route change
  useEffect(() => {
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // ✅ Logout function
 const handleLogOut = () => {
  dispatch(logout()); 
  navigate('/auth/login'); 
};

  return (
    <>
      {/* Overlay for mobile view */}
      <div 
        className={`sidebar-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={toggleMobileMenu}
      ></div>

      {/* Mobile Toggle Button */}
      {!isDesktop && (
        <button 
          className="mobile-toggle" 
          onClick={toggleMobileMenu} 
          style={{ position: 'fixed', top: '15px', left: '15px', zIndex: 1001 }}
        >
          <i className="bi bi-list"></i>
        </button>
      )}

      <aside
        className={`sidebar ${shouldBeExpanded ? 'expanded' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="sidebar-header">
          <NavLink to="/" className="sidebar-logo-link">
            <img
              src={shouldBeExpanded ? Logo : Favicon}
              alt="Logo"
              className="sidebar-logo"
            />
          </NavLink>
        </div>

        <ul className="menu-list">
          <SidebarItem to="" icon="bi bi-house-door-fill" text="Dashboard" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/courses-uploads" icon="bi bi-cloud-arrow-up-fill" text="Courses uploads" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/students-uploads" icon="bi bi-cloud-arrow-up-fill" text="Students uploads" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/all-tutors" icon="bi bi-duffle-fill" text="Tutors" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/business-updates" icon="bi bi-briefcase-fill" text="Business updates" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/blogging" icon="bi bi-pencil-square" text="Blogging" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/marketing-updates" icon="bi bi-megaphone-fill" text="Marketing Updates" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/marketing-team" icon="bi bi-people-fill" text="Marketing Team" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/operation-team" icon="bi bi-gear-fill" text="Operations Team" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/media-team" icon="bi bi-camera-reels-fill" text="Media Team" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/level-2-team" icon="bi bi-stack" text="Level 2 Team" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/payments" icon="bi bi-credit-card-2-front-fill" text="Payments" isExpanded={shouldBeExpanded} />
          
          <SidebarDropdown
            icon="bi bi-headset"
            text="Support"
            isExpanded={shouldBeExpanded}
            isOpen={openMenu === 'admin-support'}
            toggle={() => toggleDropdown('admin-support')}
            items={[
              { to: '/admin-support', text: 'Admin Support' },
              { to: '/admin-support/teacher', text: 'Teacher Support' },
              { to: '/admin-support/student', text: 'Student Support' },
              { to: '/admin-support/parent', text: 'Parent Support' },
            ]}
          />

          <SidebarItem to="/my-profile" icon="bi bi-person-circle" text="My Profile" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/social-media-links" icon="bi bi-share-fill" text="Social media links" isExpanded={shouldBeExpanded} />
          <SidebarItem to="/contact-with-us" icon="bi bi-share-fill" text="Contact with Us" isExpanded={shouldBeExpanded} />


          {/* ✅ Logout button */}
          <li className="menu-item d-flex justify-content-start align-items-center border-none" title="Log out"  >
            <button className=" btn text-light border-none w-100" onClick={handleLogOut}>
              <i className="menu-icon bi bi-box-arrow-right" />
              <span className="menu-text">Log out</span>
            </button>
          </li>
        </ul>
      </aside>
    </>
  );
};

// Reusable component for a single menu item
const SidebarItem = ({ to, icon, text, isExpanded }) => (
  <li className="menu-item" title={!isExpanded ? text : ''}>
    <NavLink to={to} className={({ isActive }) => `menu-link ${isActive ? 'active' : ''}`}>
      <i className={`menu-icon ${icon}`} />
      <span className="menu-text">{text}</span>
    </NavLink>
  </li>
);

// Reusable component for a dropdown menu
const SidebarDropdown = ({ icon, text, isOpen, toggle, items, isExpanded }) => (
  <li className={`menu-item ${isOpen ? 'open' : ''}`} title={!isExpanded ? text : ''}>
    <div className="menu-link" onClick={toggle}>
      <i className={`menu-icon ${icon}`} />
      <span className="menu-text">{text}</span>
      <i className="bi bi-chevron-down dropdown-arrow" />
    </div>
    {isExpanded && (
      <ul className="menu-sub">
        {items.map((item, index) => (
          <li key={index} className="menu-item">
            <NavLink to={item.to} className={({ isActive }) => `menu-link ${isActive ? 'active' : ''}`}>
              <span className="menu-text">{item.text}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    )}
  </li>
);

export default Sidebar;
