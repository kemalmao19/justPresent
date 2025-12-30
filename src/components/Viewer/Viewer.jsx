// src/components/Viewer/Viewer.jsx
import React from 'react';
import SlideContent from '../SlideContent/SlideContent';
import './Viewer.css';

const Viewer = ({ 
  slides, 
  currentSlide, 
  onSlideChange, 
  onPrevSlide, 
  onNextSlide, 
  onStartPresentation 
}) => {
  return (
    <div className="viewer-container">
      <div className="viewer-header">
        <h2>VIEWER</h2>
        <div className="nav-controls">
          <button 
            className="nav-btn"
            onClick={onPrevSlide}
            disabled={currentSlide === 0}
          >
            ←
          </button>
          <button 
            className="nav-btn"
            onClick={onNextSlide}
            disabled={currentSlide === slides.length - 1}
          >
            →
          </button>
          <button 
            className="present-btn"
            onClick={onStartPresentation}
            disabled={slides.length === 0}
          >
            PRESENT
          </button>
        </div>
      </div>
      
      <div className="slide-viewer">
        <SlideContent html={slides[currentSlide]?.html || ''} />
      </div>

      <div className="slide-preview">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`preview-btn ${index === currentSlide ? 'active' : ''}`}
            onClick={() => onSlideChange(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Viewer;
