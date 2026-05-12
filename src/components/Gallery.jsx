import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Gallery.css';

const Gallery = () => {
  const navigate = useNavigate();
  
  const images = [
    { id: 1, src: '/saree3.jpeg', title: 'Saree Look 1' },
    { id: 2, src: '/saree1.jpeg', title: 'Saree Look 2'},
    { id: 3, src: '/saree8.jpeg', title: 'Saree Look 3' },
    { id: 4, src: '/saree4.jpeg', title: 'Saree Look 4'}
  ];

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <p className="section-subtitle">Portfolio</p>
        <h2 className="section-title">Our Work</h2>

        <div className="gallery-grid">
          {images.map(image => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.title} />
              <div className="gallery-overlay">
                <span>{image.title}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="gallery-cta">
          <button className="btn btn-primary" onClick={() => navigate('/gallery')}>
            See More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
