// src/components/FullscreenPresentation/FullscreenPresentation.jsx
import React from 'react';
import './FullscreenPresentation.css';

const FullscreenPresentation = ({ 
  html, 
  onNextSlide, 
  onPrevSlide,
  onExit
}) => {
  const handleClick = () => {
    onNextSlide();
  };

  const handleKeyDown = (e) => {
    switch(e.key) {
      case 'ArrowRight':
      case ' ':
      case 'Spacebar':
        e.preventDefault();
        onNextSlide();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        onPrevSlide();
        break;
      case 'Escape':
        e.preventDefault();
        onExit();
        break;
      default:
        break;
    }
  };

  // Focus the container for keyboard events
  React.useEffect(() => {
    const container = document.querySelector('.fullscreen-presentation');
    if (container) {
      container.focus();
    }
  }, []);

  return (
    <div 
      className="fullscreen-presentation" 
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      autoFocus
    >
      <div 
        className="fullscreen-content"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

export default FullscreenPresentation;
