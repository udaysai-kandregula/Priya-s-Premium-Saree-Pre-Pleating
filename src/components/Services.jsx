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
            <div className="service-icon"><Scissors size={32} /></div>
            <h3>Classic Pleating</h3>
            <div className="service-price">199 <span>/ saree</span></div>
            <ul className="service-features">
              <li><Check size={18} /> Perfect Box Pleating</li>
              <li><Check size={18} /> Pallu Setting</li>
              <li><Check size={18} /> Ironing Included</li>
              <li><Check size={18} /> Ready in 6-8 Hours</li>
            </ul>
            <a href="#booking" className="btn btn-secondary">Book Now</a>
          </div>

          {/* Card 2 */}
          <div className="service-card popular">
            <div className="service-icon"><Star size={32} /></div>
            <h3>Saree + Hair Combo</h3>
            <div className="service-price">500 <span>/ person</span></div>
            <ul className="service-features">
              <li><Check size={18} /> Pre-Pleating Service</li>
              <li><Check size={18} /> Professional Hair Styling</li>
              <li><Check size={18} /> Draping Assistance</li>
              <li><Check size={18} /> Priority Delivery</li>
            </ul>
            <a href="#booking" className="btn btn-primary">Book Now</a>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <div className="service-icon"><Gift size={32} /></div>
            <h3>Two Saree Package</h3>
            <div className="service-price">399 <span>/ package</span></div>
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
