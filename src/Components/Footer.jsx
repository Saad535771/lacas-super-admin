import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-fluid d-flex flex-column flex-md-row justify-content-between align-items-center h-100">
        
        {/* Left Section - Copyright */}
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} Super Admin Dashboard. All Rights Reserved.
        </div>
        
        {/* Right Section - Links */}
        <div className="footer-links d-flex gap-4">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Contact Us</a>
        </div>
      </div>

    </footer>
  );
}
