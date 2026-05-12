import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <a href="/#home" className="navbar-logo">P-Square Saree </a>
        
        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <a href="/#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="/#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="/#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="/#testimonials" onClick={() => setIsOpen(false)}>Reviews</a>
          <a href="https://wa.me/919391795250" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" onClick={() => setIsOpen(false)} style={{ padding: '0.5rem 1.5rem' }}>WhatsApp Us</a>
        </div>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
