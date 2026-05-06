import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>Elegance</h2>
            <p>Premium saree pre-pleating and draping services for all your special occasions. Look flawless in 5 minutes.</p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Service</a></li>
              <li><a href="#services">Pricing</a></li>
              <li><a href="#gallery">Portfolio</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><a href="#booking">Book Appointment</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Elegance Saree Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
