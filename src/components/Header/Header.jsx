// src/components/Header/Header.jsx
import React from 'react';
import FileControls from '../FileControls/FileControls';
import './Header.css';

const Header = ({ 
  currentSlide = 0, 
  totalSlides = 0, 
  text = '', 
  onTextChange = () => {} 
}) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="title">Just Present!</h1>
        <div className="subtitle">painless presentation</div>
      </div>
      
      <div className="header-center">
        <FileControls 
          text={text} 
          onTextChange={onTextChange} 
        />
      </div>
      
      <div className="header-right">
        <div className="slide-counter">
          Slide {(currentSlide || 0) + 1} of {totalSlides || 0}
        </div>
      </div>
    </header>
  );
};

export default Header;
