// Footer Component
// Footer section for the application

import React from 'react';
import '../styles/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content grid-3 gap-lg">
          {/* Column 1: About */}
          <div className="footer-section">
            <h4>About ByteBite</h4>
            <p>
              ByteBite is your fastest food delivery platform. 🍔
              Get your favorite meals delivered in minutes.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/menu">Menu</a></li>
              <li><a href="/orders">Orders</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>📧 support@bytebite.com</p>
            <p>📞 1-800-BYTE-BITE</p>
            <p>📍 123 Tech Street, Innovation City</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} ByteBite. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
