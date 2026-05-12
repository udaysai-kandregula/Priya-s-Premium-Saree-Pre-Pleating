import React from 'react';
import { Scissors, Check, Star, Gift } from 'lucide-react';
import './Services.css';

const Services = () => {
  return (
    <section id="services" className="section services">
      <div className="container">
        <p className="section-subtitle">Our Offerings</p>
        <h2 className="section-title">Services & Pricing</h2>
        
        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
           <div className="service-icon">
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Iron Box Shape */}
    <path d="M2 18h18a2 2 0 0 0 2-2 10 10 0 0 0-10-10H3.5a1.5 1.5 0 0 0-1.5 1.5V18z" />
    {/* Handle */}
    <path d="M7 8V6a2 2 0 0 1 2-2h7" />
    {/* Steam Holes / Detail */}
    <line x1="6" y1="21" x2="6" y2="21" />
    <line x1="10" y1="21" x2="10" y2="21" />
    <line x1="14" y1="21" x2="14" y2="21" />
  </svg>
</div>
            <h3>Classic Pleating</h3>
            <div className="service-price">149 <span>/ saree</span></div>
            <ul className="service-features">
              <li><Check size={18} /> Perfect Box Pleating</li>
              <li><Check size={18} /> Pallu Setting</li>
              <li><Check size={18} /> Ironing Included</li>
              <li><Check size={18} /> Ready in 30-40 minutes</li>
            </ul>
            <a href="#booking" className="btn btn-secondary">Book Now</a>
          </div>

          {/* Card 2 */}
          <div className="service-card popular">
            <div className="service-icon"><Star size={32} /></div>
            <h3>Pleating + Draping combo </h3>
            <div className="service-price">249 <span>/ person</span></div>
            <ul className="service-features">
              <li><Check size={18} /> Pre-Pleating Service</li>
              <li><Check size={18} /> Ironing Included</li>
              <li><Check size={18} /> Draping Assistance</li>
              <li><Check size={18} /> Priority Delivery</li>
            </ul>
            <a href="#booking" className="btn btn-primary">Book Now</a>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <div className="service-icon"><Gift size={32} /></div>
            <h3><q>2</q> Sarees Pleating + Draping</h3>
            <div className="service-price">499 <span>/ package</span></div>
            <ul className="service-features">
              <li><Check size={18} /> Pre-Pleating for 2 Sarees</li>
              <li><Check size={18} /> Save ₹100</li>
              <li><Check size={18} /> Ideal for Events/Weddings</li>
              <li><Check size={18} /> Safe Packaging</li>
            </ul>
            <a href="#booking" className="btn btn-secondary">Book Now</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
