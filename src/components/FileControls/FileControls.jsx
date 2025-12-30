// src/components/FileControls/FileControls.jsx
import React, { useRef } from 'react';
import './FileControls.css';

const FileControls = ({ text = '', onTextChange, onClearStorage }) => {
  const fileInputRef = useRef(null);

  const handleSave = () => {
    const content = text || '';
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `presentation-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleOpen = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (onTextChange) {
          onTextChange(event.target.result);
        }
      };
      reader.readAsText(file);
    }
    e.target.value = null;
  };

  const handleNew = () => {
    if (window.confirm('Create new presentation? Current content will be lost.')) {
      if (onTextChange) {
        onTextChange('# New Presentation\n\n---\n\n## Start writing\n* Your content here');
      }
    }
  };

  const handleClear = () => {
    if (onClearStorage) {
      onClearStorage();
    }
  };

  return (
    <div className="file-controls">
      <button 
        className="file-btn new-btn"
        onClick={handleNew}
        title="New Presentation"
      >
        NEW
      </button>
      <button 
        className="file-btn open-btn"
        onClick={handleOpen}
        title="Open TXT file"
      >
        OPEN
      </button>
      <button 
        className="file-btn save-btn"
        onClick={handleSave}
        title="Save as TXT"
        disabled={!text || !text.trim()}
      >
        SAVE
      </button>
      <button 
        className="file-btn clear-btn"
        onClick={handleClear}
        title="Clear auto-saved data"
      >
        CLEAR
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".txt,text/plain"
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default FileControls;
