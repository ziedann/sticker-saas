'use client';

import { useEffect, useRef, forwardRef } from 'react';

interface StickerPreviewProps {
  text: string;
  fontSize: number;
  color: string;
  backgroundColor: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  letterSpacing: number;
  lineHeight: number;
}

export const StickerPreview = forwardRef<HTMLCanvasElement, StickerPreviewProps>(
  function StickerPreview({ text, fontSize, color, backgroundColor, textAlign, letterSpacing, lineHeight }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Use forwarded ref if provided, otherwise use internal ref
    const actualRef = ref || canvasRef;

  useEffect(() => {
    const canvas = (actualRef as React.RefObject<HTMLCanvasElement>).current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set background color
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw text
    ctx.fillStyle = color;
    ctx.font = `${fontSize}px Arial`;
    ctx.textAlign = textAlign === 'justify' ? 'left' : textAlign;
    ctx.textBaseline = 'middle';
    
    // Draw text with word wrap and letter spacing
    const words = text.split(' ');
    let line = '';
    let y = canvas.height / 2;
    const calculatedLineHeight = fontSize * lineHeight;
    let lines = [];
    const maxWidth = canvas.width - 40;

    // Function to measure text width with letter spacing
    const measureTextWithSpacing = (text: string) => {
      const chars = text.split('');
      let totalWidth = 0;
      chars.forEach(char => {
        totalWidth += ctx.measureText(char).width + letterSpacing;
      });
      return totalWidth - (text.length > 0 ? letterSpacing : 0); // Subtract last spacing
    };

    // Calculate lines
    for (let word of words) {
      const testLine = line + (line ? ' ' : '') + word;
      const metrics = measureTextWithSpacing(testLine);
      
      if (metrics > maxWidth && line !== '') {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);

    // Center the text block vertically
    y = y - (lines.length - 1) * calculatedLineHeight / 2;

    // Draw lines with proper alignment and letter spacing
    for (let line of lines) {
      let x = 20; // Default left margin
      const lineWidth = measureTextWithSpacing(line);
      
      if (textAlign === 'center') {
        x = canvas.width / 2 - lineWidth / 2;
      } else if (textAlign === 'right') {
        x = canvas.width - 20 - lineWidth;
      } else if (textAlign === 'justify' && lines.indexOf(line) < lines.length - 1) {
        // Only justify if it's not the last line
        const words = line.split(' ');
        const totalSpaces = words.length - 1;
        const totalWidth = maxWidth;
        const wordWidths = words.map(word => measureTextWithSpacing(word));
        const totalWordWidth = wordWidths.reduce((a, b) => a + b, 0);
        const spaceWidth = totalSpaces > 0 ? (totalWidth - totalWordWidth) / totalSpaces : 0;
        
        let currentX = x;
        words.forEach((word, index) => {
          const chars = word.split('');
          chars.forEach((char, charIndex) => {
            ctx.fillText(char, currentX, y);
            currentX += ctx.measureText(char).width + letterSpacing;
          });
          if (index < words.length - 1) {
            currentX += spaceWidth;
          }
        });
        y += calculatedLineHeight;
        continue;
      }

      // Draw text with letter spacing
      const chars = line.split('');
      chars.forEach((char, index) => {
        ctx.fillText(char, x, y);
        x += ctx.measureText(char).width + letterSpacing;
      });
      y += calculatedLineHeight;
    }
  }, [text, fontSize, color, backgroundColor, textAlign, letterSpacing, lineHeight]);

  return (
    <canvas
      ref={actualRef}
      width={512}
      height={512}
      className="w-full max-w-[512px] rounded-lg border shadow-sm"
    />
  );
}
);