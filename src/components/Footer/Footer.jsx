// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div>Inspired by suckless philosophy • No JavaScript required for formatting • 5KB total</div>
      <div className="shortcuts">
        [←→] Navigate • [SPACE] Present • [ESC] Exit fullscreen
      </div>
    </footer>
  );
};

export default Footer;
