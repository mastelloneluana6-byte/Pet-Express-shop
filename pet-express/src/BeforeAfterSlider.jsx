import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './BeforeAfterSlider.css';

const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (e) => {
    if (!isDragging) return;
    if (!containerRef.current) return;
    
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - left;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(position);
  };

  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section className="ba-section container">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title centered"
      >
        THE PUPBAR TRANSFORMATION
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="ba-subtitle"
      >
        Slide to see the magic.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="ba-wrapper"
        ref={containerRef}
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Background Image: The "Before" (Dirty/Messy) simulated with CSS filters */}
        <div className="img-background-wrapper">
          <img src="/images/gallery_2.png" alt="Before Grooming" className="img-background dirty-filter" draggable="false" />
          <div className="ba-label label-before">BEFORE</div>
        </div>

        {/* Foreground Image: The "After" (Clean) */}
        <div className="img-foreground-wrapper" style={{ width: `${sliderPosition}%` }}>
          <img src="/images/gallery_2.png" alt="After Grooming" className="img-foreground" draggable="false" />
          <div className="ba-label label-after">AFTER</div>
        </div>

        {/* The Draggable Slider Handle */}
        <div className="ba-slider-handle" style={{ left: `${sliderPosition}%` }}>
          <div className="ba-slider-line"></div>
          <div className="ba-slider-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BeforeAfterSlider;
