// src/components/Header/Header.jsx
import React from 'react';
import FileControls from '../FileControls/FileControls';
import './Header.css';

const Header = ({ 
  currentSlide = 0, 
  totalSlides = 0, 
  text = '', 
  onTextChange = () => {},
  onClearStorage = () => {}
}) => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="title">SENT!</h1>
        <div className="subtitle">Brutalist Presentation Tool</div>
      </div>
      
      <div className="header-center">
        <FileControls 
          text={text} 
          onTextChange={onTextChange} 
          onClearStorage={onClearStorage}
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
