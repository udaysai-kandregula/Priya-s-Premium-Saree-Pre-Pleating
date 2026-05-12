import React, { useEffect } from 'react';
import './FullGallery.css';

const FullGallery = () => {
  // Array of all available images
  const images = [
    { id: 0, src: '/saree0.jpeg', title: 'Saree Look 1' },
    { id: 1, src: '/saree1.jpeg', title: 'Saree Look 2' },
    { id: 2, src: '/saree2.jpeg', title: 'Saree Look 3' },
    { id: 3, src: '/saree3.jpeg', title: 'Saree Look 4' },
    { id: 4, src: '/saree4.jpeg', title: 'Saree Look 5' },
    { id: 5, src: '/saree5.jpeg', title: 'Saree Look 6' },
    { id: 6, src: '/saree6.jpeg', title: 'Saree Look 7' },
    { id: 7, src: '/saree7.jpeg', title: 'Saree Look 8' },
    { id: 8, src: '/saree8.jpeg', title: 'Saree Look 9' },
    { id: 9, src: '/saree9.jpeg', title: 'Saree Look 10' },
    { id: 10, src: '/photo.jpeg', title: 'Special Look' }
  ];

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="full-gallery-page section">
      <div className="container">
        <p className="section-subtitle" style={{ textAlign: 'center' }}>Portfolio</p>
        <h2 className="section-title" style={{ textAlign: 'center' }}>All Our Work</h2>
        
        <div className="full-gallery-grid">
          {images.map(image => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.title} />
              <div className="gallery-overlay">
                <span>{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FullGallery;
