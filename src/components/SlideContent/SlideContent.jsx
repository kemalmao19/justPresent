// src/components/SlideContent/SlideContent.jsx
import React from 'react';
import './SlideContent.css';

const SlideContent = ({ html }) => {
  return (
    <div className="slide-content" dangerouslySetInnerHTML={{ __html: html }} />
  );
};

export default SlideContent;
