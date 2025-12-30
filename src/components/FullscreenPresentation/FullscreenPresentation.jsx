// src/components/FullscreenPresentation/FullscreenPresentation.jsx
import React, { useState, useEffect } from 'react';
import './FullscreenPresentation.css';

const FullscreenPresentation = ({ 
  html, 
  onNextSlide, 
  onPrevSlide,
  onExit
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentHtml, setCurrentHtml] = useState(html);
  const [animationClass, setAnimationClass] = useState('slide-enter');

  const handleClick = () => {
    if (!isAnimating) {
      onNextSlide();
    }
  };

  const handleKeyDown = (e) => {
    if (isAnimating) return;
    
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

  // Handle slide transition with animation
  useEffect(() => {
    if (html !== currentHtml) {
      setIsAnimating(true);
      
      // Start exit animation
      setAnimationClass('slide-exit');
      
      // After exit animation, update content and start enter animation
      setTimeout(() => {
        setCurrentHtml(html);
        setAnimationClass('slide-enter');
        
        // After enter animation, allow interactions again
        setTimeout(() => {
          setIsAnimating(false);
        }, 400);
      }, 400);
    }
  }, [html, currentHtml]);

  // Add animation order to elements for staggered animation
  useEffect(() => {
    if (currentHtml) {
      // Small delay to ensure DOM is updated
      setTimeout(() => {
        const container = document.querySelector('.fullscreen-content');
        if (container) {
          const elements = container.children;
          Array.from(elements).forEach((element, index) => {
            element.style.setProperty('--animation-order', index);
          });
        }
      }, 50);
    }
  }, [currentHtml]);

  // Focus the container for keyboard events
  useEffect(() => {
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
      style={{ cursor: isAnimating ? 'wait' : 'pointer' }}
    >
      <div 
        className={`fullscreen-content ${animationClass}`}
        dangerouslySetInnerHTML={{ __html: currentHtml }}
      />
    </div>
  );
};

export default FullscreenPresentation;
