// src/utils/slideParser.js
export const parseSlides = (text = '') => {
  if (!text || !text.trim()) {
    return [];
  }
  
  return text.split('\n---\n').map(slide => {
    const lines = slide.trim().split('\n');
    const processed = lines.map(line => {
      // Handle headers
      if (line.startsWith('# ')) {
        return `<h1 class="slide-h1">${line.substring(2)}</h1>`;
      }
      if (line.startsWith('## ')) {
        return `<h2 class="slide-h2">${line.substring(3)}</h2>`;
      }
      if (line.startsWith('### ')) {
        return `<h3 class="slide-h3">${line.substring(4)}</h3>`;
      }
      // Handle lists
      if (line.startsWith('* ')) {
        return `<li>${line.substring(2)}</li>`;
      }
      // Handle blockquotes
      if (line.startsWith('> ')) {
        return `<blockquote>${line.substring(2)}</blockquote>`;
      }
      // Handle horizontal rules in content
      if (line.trim() === '---') {
        return '<hr />';
      }
      // Regular paragraph
      if (line.trim()) {
        return `<p>${line}</p>`;
      }
      return line;
    }).filter(line => line !== ''); // Filter out empty lines

    const hasList = lines.some(l => l.startsWith('* '));
    const content = processed.join('\n');
    
    return {
      raw: slide,
      html: hasList ? `<ul>${content}</ul>` : content
    };
  }).filter(slide => slide.raw.trim() !== ''); // Filter out empty slides
};
