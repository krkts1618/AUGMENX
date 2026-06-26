import React, { useState, useRef } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  type = 'button',
  onClick,
  style,
  ariaLabel,
}) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    
    // Calculate center of the wrapper
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate distance from cursor to center
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    
    // Move button 35% of the distance to the cursor (restrained and premium pull)
    setOffset({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex items-center justify-center p-4"
    >
      <button
        type={type}
        onClick={onClick}
        className={className}
        aria-label={ariaLabel}
        style={{
          ...style,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: offset.x === 0 
            ? 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)' 
            : 'transform 0.1s ease-out',
        }}
      >
        {children}
      </button>
    </div>
  );
};

export default MagneticButton;
