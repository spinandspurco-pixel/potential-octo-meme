import { useEffect, useRef } from 'react';

interface RemoveWhiteBgProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export function RemoveWhiteBg({ src, alt, className, style }: RemoveWhiteBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true, willReadFrequently: false });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      // Set higher resolution for better quality
      const scale = 2; // 2x resolution
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      
      // Enable image smoothing for better quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      // Scale context for high DPI
      ctx.scale(scale, scale);
      
      // Draw the image
      ctx.drawImage(img, 0, 0, img.width, img.height);
      
      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Remove white background (make white pixels transparent)
      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        
        // If pixel is close to white, make it transparent
        // Use a threshold for better edge detection
        if (red > 235 && green > 235 && blue > 235) {
          data[i + 3] = 0; // Set alpha to 0 (transparent)
        } else if (red > 200 && green > 200 && blue > 200) {
          // Fade out near-white pixels for smoother edges
          const avg = (red + green + blue) / 3;
          data[i + 3] = Math.max(0, 255 - (avg - 200) * 4);
        }
      }
      
      // Put the modified image data back
      ctx.putImageData(imageData, 0, 0);
    };
    
    img.src = src;
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        ...style,
        imageRendering: 'high-quality' as any
      }}
      aria-label={alt}
    />
  );
}
