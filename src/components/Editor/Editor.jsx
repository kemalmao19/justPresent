// src/components/Editor/Editor.jsx
import React from 'react';
import './Editor.css';

const Editor = ({ text, onTextChange }) => {
  return (
    <div className="editor-container">
      <div className="editor-header">
        <h2>EDITOR</h2>
        <div className="formatting-guide">
          # Header<br/>
          ## Subheader<br/>
          * List item<br/>
          --- (new slide)<br/>
          &gt; Quote
        </div>
      </div>
      <textarea
        className="editor"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        spellCheck="false"
        placeholder="# Start your presentation here

Separate slides with ---

Use # for headers
* for lists
> for quotes"
      />
    </div>
  );
};

export default Editor;
