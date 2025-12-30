// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = ({ lastSaved }) => {
  const formatTime = (date) => {
    if (!date) return 'Never';
    const now = new Date();
    const diff = now - date;
    
    // Show relative time
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <footer className="footer">
      <div>
        Inspired by suckless philosophy • Auto-saves as you type • Simple and fast
      </div>
      <div className="footer-info">
        <div className="shortcuts">
          [Ctrl+S] Manual save • [←→] Navigate • [SPACE] Present
        </div>
        <div className="save-status">
          Last auto-save: {formatTime(lastSaved)}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
