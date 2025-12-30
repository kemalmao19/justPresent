// src/utils/slideParser.js - Versi simple dan fix
export const parseSlides = (text = '') => {
  if (!text || !text.trim()) {
    return [];
  }
  
  // Normalize line endings and trim
  const normalizedText = text.replace(/\r\n/g, '\n').trim();
  
  // Split by slide separator: '---' on its own line with optional whitespace
  // But NOT '---' that are part of content (like horizontal rule)
  // We'll use a regex that matches '---' with optional whitespace, 
  // surrounded by newlines or start/end of string
  const slideSeparator = /\n\s*---\s*\n/;
  
  // Split and filter out empty slides
  const rawSlides = normalizedText.split(slideSeparator)
    .map(slide => slide.trim())
    .filter(slide => slide !== '');
  
  // If no separators found, treat entire text as one slide
  if (rawSlides.length === 0) {
    rawSlides.push(normalizedText);
  }
  
  return rawSlides.map((rawSlide) => {
    const lines = rawSlide.split('\n');
    const processed = lines.map(line => {
      const trimmedLine = line.trim();
      
      // Skip empty lines for HTML generation (but keep for raw)
      if (trimmedLine === '') return '';
      
      // Handle headers
      if (trimmedLine.startsWith('# ')) {
        return `<h1 class="slide-h1">${trimmedLine.substring(2)}</h1>`;
      }
      if (trimmedLine.startsWith('## ')) {
        return `<h2 class="slide-h2">${trimmedLine.substring(3)}</h2>`;
      }
      if (trimmedLine.startsWith('### ')) {
        return `<h3 class="slide-h3">${trimmedLine.substring(4)}</h3>`;
      }
      // Handle lists
      if (trimmedLine.startsWith('* ')) {
        return `<li class="slide-li">${trimmedLine.substring(2)}</li>`;
      }
      // Handle blockquotes
      if (trimmedLine.startsWith('> ')) {
        return `<blockquote class="slide-blockquote">${trimmedLine.substring(2)}</blockquote>`;
      }
      // Handle horizontal rules (these are NOT slide separators in this context)
      if (trimmedLine === '---') {
        return '<hr class="slide-hr" />';
      }
      // Regular paragraph
      return `<p class="slide-p">${trimmedLine}</p>`;
    }).filter(line => line !== '');

    const hasList = lines.some(l => l.trim().startsWith('* '));
    const content = processed.join('\n');
    
    return {
      raw: rawSlide,
      html: hasList ? `<ul class="slide-ul">${content}</ul>` : content
    };
  });
};
