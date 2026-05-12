import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      event: 'Bride',
      text: "I’m so glad I found this service! The prices are actually affordable, and they finished the work exactly on time as promised. I used to worry about the hassle, but the saree pleats were absolutely flawless and stayed perfect. It was worth every penny!",
      initial: 'P'
    },
    {
      id: 2,
      name: 'Anjali Desai',
      event: 'Corporate Event',
      text: "I always avoided wearing sarees to work because of the time it takes. Now, with this service, it's so effortless—I just pull it on like a skirt. The look is great, and the pleats stay crisp all day long. Thank you for such wonderful service!.'",
      initial: 'A'
    },
    {
      id: 3,
      name: 'Meera Reddy',
      event: 'Wedding Guest',
      text: 'Got the combo package for my sister\'s wedding. The hair styling was gorgeous, and the saree pleats were absolutely flawless. Worth every penny!',
      initial: 'M'
    }
  ];

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <p className="section-subtitle">Customer Love</p>
        <h2 className="section-title">What Our Clients Say</h2>
        
        <div className="testimonials-grid">
          {reviews.map(review => (
            <div key={review.id} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="testimonial-text">"{review.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{review.initial}</div>
                <div className="testimonial-name">
                  <h4>{review.name}</h4>
                  <span>{review.event}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
