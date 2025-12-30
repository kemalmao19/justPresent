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
  const [text, setText] = useState(`# Welcome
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
KISS - Keep It Simple, Stupid`);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);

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

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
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
  }, [isPresenting, currentSlide]);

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

        <Footer />
      </div>
    </>
  );
};

export default App;
