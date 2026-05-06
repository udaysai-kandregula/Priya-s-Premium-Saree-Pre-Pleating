import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <p className="hero-subtitle animate-fade-in">Premium Saree Pre-Pleating</p>
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Wear Your Saree in Just 5 Minutes
        </h1>
        <p className="hero-description animate-fade-in" style={{ animationDelay: '0.4s' }}>
          Experience the elegance of perfectly pleated sarees, prepared in advance for your ultimate convenience and flawless look.
        </p>
        <div className="hero-buttons animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a href="https://wa.me/919391795250" target="_blank" rel="noopener noreferrer" className="btn btn-primary hero-btn-primary">Book via WhatsApp</a>
          <a href="#services" className="btn btn-secondary hero-btn-secondary">View Services</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
