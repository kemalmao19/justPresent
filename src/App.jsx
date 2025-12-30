// src/App.jsx
import React, { useState, useEffect } from 'react';
import { parseSlides } from './utils/slideParser';
import Header from './components/Header/Header';
import Editor from './components/Editor/Editor';
import Viewer from './components/Viewer/Viewer';
import FullscreenPresentation from './components/FullscreenPresentation/FullscreenPresentation';
import Footer from './components/Footer/Footer';
import './App.css';

const App = () => {
  // Try to load from localStorage first, fall back to default
  const loadFromStorage = () => {
    try {
      const saved = localStorage.getItem('sent-presentation');
      if (saved) {
        return saved;
      }
    } catch (error) {
      console.log('Could not load from localStorage:', error);
    }
    
    // Default presentation
    return `# Welcome
This is a simple presentation tool

---

## How to use
1. Write your content
2. Separate slides with ---
3. Format with #, ##, *

---

## Features
* Minimal
* Fast
* No distractions

---

## Suckless Philosophy
> Do one thing well
KISS - Keep It Simple, Stupid`;
  };

  const [text, setText] = useState(loadFromStorage);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Auto-save effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      try {
        localStorage.setItem('sent-presentation', text);
        setLastSaved(new Date());
        
        // Show subtle save indicator (optional)
        const saveIndicator = document.createElement('div');
        saveIndicator.textContent = 'Saved';
        saveIndicator.style.cssText = `
          position: fixed;
          bottom: 10px;
          right: 10px;
          background: #F9C25B;
          color: #010101;
          padding: 4px 8px;
          border: 2px solid #010101;
          font-family: 'Courier New', monospace;
          font-size: 12px;
          font-weight: bold;
          z-index: 9999;
          opacity: 0;
          animation: fadeOut 2s ease-out;
        `;
        
        // Add fade-out animation
        const style = document.createElement('style');
        style.textContent = `
          @keyframes fadeOut {
            0% { opacity: 1; }
            70% { opacity: 1; }
            100% { opacity: 0; }
          }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(saveIndicator);
        setTimeout(() => {
          if (saveIndicator.parentNode) {
            document.body.removeChild(saveIndicator);
          }
          if (style.parentNode) {
            document.head.removeChild(style);
          }
        }, 2000);
      } catch (error) {
        console.log('Could not save to localStorage:', error);
      }
    }, 1000); // Save 1 second after last change

    return () => clearTimeout(timeoutId);
  }, [text]);

  const slides = parseSlides(text);

  const handleStartPresentation = () => {
    setIsPresenting(true);
  };

  const handleExitPresentation = () => {
    setIsPresenting(false);
  };

  const handleNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  // Clear storage handler
  const handleClearStorage = () => {
    if (window.confirm('Clear all saved data and start fresh?')) {
      try {
        localStorage.removeItem('sent-presentation');
        setText('# New Presentation\n\n---\n\n## Start writing\n* Your content here');
        setCurrentSlide(0);
        
        // Show confirmation
        const clearIndicator = document.createElement('div');
        clearIndicator.textContent = 'Cleared!';
        clearIndicator.style.cssText = `
          position: fixed;
          bottom: 10px;
          right: 10px;
          background: #D72F19;
          color: #FFFFFF;
          padding: 4px 8px;
          border: 2px solid #010101;
          font-family: 'Courier New', monospace;
          font-size: 12px;
          font-weight: bold;
          z-index: 9999;
          opacity: 0;
          animation: fadeOut 2s ease-out;
        `;
        
        document.body.appendChild(clearIndicator);
        setTimeout(() => {
          if (clearIndicator.parentNode) {
            document.body.removeChild(clearIndicator);
          }
        }, 2000);
      } catch (error) {
        console.log('Could not clear localStorage:', error);
      }
    }
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+S or Cmd+S to force save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        try {
          localStorage.setItem('sent-presentation', text);
          setLastSaved(new Date());
          // Show save indicator
          console.log('Manually saved to localStorage');
        } catch (error) {
          console.log('Could not save:', error);
        }
      }
      
      // Ctrl+Shift+Backspace to clear
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'Backspace') {
        e.preventDefault();
        handleClearStorage();
      }

      if (!isPresenting) return;
      
      switch(e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          handleNextSlide();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handlePrevSlide();
          break;
        case 'Escape':
          e.preventDefault();
          handleExitPresentation();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenting, currentSlide, text]);

  // Update last saved time on mount
  useEffect(() => {
    try {
      const lastSave = localStorage.getItem('sent-last-saved');
      if (lastSave) {
        setLastSaved(new Date(lastSave));
      }
    } catch (error) {
      console.log('Could not load last save time:', error);
    }
  }, []);

  return (
    <>
      {isPresenting && (
        <FullscreenPresentation
          html={slides[currentSlide]?.html || ''}
          onNextSlide={handleNextSlide}
          onPrevSlide={handlePrevSlide}
          onExit={handleExitPresentation}
        />
      )}
      
      <div className="app">
        <Header 
          currentSlide={currentSlide} 
          totalSlides={slides.length}
          text={text}
          onTextChange={setText}
          onClearStorage={handleClearStorage}
        />

        <main className="main">
          <Editor 
            text={text} 
            onTextChange={setText} 
          />
          <Viewer
            slides={slides}
            currentSlide={currentSlide}
            onSlideChange={setCurrentSlide}
            onPrevSlide={handlePrevSlide}
            onNextSlide={handleNextSlide}
            onStartPresentation={handleStartPresentation}
          />
        </main>

        <Footer lastSaved={lastSaved} />
      </div>
    </>
  );
};

export default App;
