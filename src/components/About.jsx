import React from 'react';
import { Clock, Sparkles, HeartHandshake, ShieldCheck } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div className="about-image">
          <img src="/saree2.jpeg" alt="Saree Pre Pleating Process" />
        </div>
        <div className="about-content">
          <p className="section-subtitle">About Our Service</p>
          <h2>The Art of Perfect Pre-Pleating</h2>
          <p>
            Struggling to get those perfect saree pleats? We take the hassle out of your traditional wear.
            Our professional saree pre-pleating service ensures your saree is perfectly folded, pinned, and
            ironed in advance.
          </p>
          <p>
            Whether it's a wedding, a festival, or a corporate event, you can now drape your heavy silk or
            designer sarees flawlessly in just 5-10 minutes.
          </p>

          <div className="about-features">
            <div className="feature-item">
              <div className="feature-icon"><Clock size={24} /></div>
              <div className="feature-text">
                <h4>Save Time</h4>
                <p>Wear your saree in under 10 minutes.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Sparkles size={24} /></div>
              <div className="feature-text">
                <h4>Perfect Look</h4>
                <p>Flawless, crisp pleats every single time.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><HeartHandshake size={24} /></div>
              <div className="feature-text">
                <h4>Convenience</h4>
                <p>Ready to wear right out of the box.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck size={24} /></div>
              <div className="feature-text">
                <h4>Fabric Care</h4>
                <p>Safe pinning that won't damage your silk.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
