import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  return (
    <section id="booking" className="section booking">
      <div className="container">
        <div className="booking-container">
          <div className="booking-info">
            <h3>Ready for Perfect Pleats?</h3>
            <p>Book your slot today and experience the ultimate convenience in traditional draping.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon"><Phone size={24} /></div>
                <div>+91 93917 95250</div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Mail size={24} /></div>
                <div>priya.hk@gmail.com</div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={24} /></div>
                <div>manlagire near NIR Vijayawada to Guntur road Andhra Pradesh</div>
              </div>
            </div>
          </div>
          
          <div className="booking-form">
            <div className="whatsapp-cta-container">
              <h3>Book via WhatsApp</h3>
              <p>Currently, we are accepting all bookings and inquiries exclusively through WhatsApp. Send us a message and we'll get back to you instantly!</p>
              <a href="https://wa.me/919391795250" target="_blank" rel="noopener noreferrer" className="btn btn-primary whatsapp-btn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style={{marginRight: '10px'}}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
