import React from 'react';

export const MicrosoftBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-[3px] flex ${className}`}>
      <div className="w-1/4 h-full bg-[#F25022]" />
      <div className="w-1/4 h-full bg-[#7FBA00]" />
      <div className="w-1/4 h-full bg-[#00A4EF]" />
      <div className="w-1/4 h-full bg-[#FFB900]" />
    </div>
  );
};

export const MicrosoftLogoQuad: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 20,
}) => {
  const box = (size - 3) / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width={box} height={box} rx="1" fill="#F25022" />
      <rect x={box + 3} y="0" width={box} height={box} rx="1" fill="#7FBA00" />
      <rect x="0" y={box + 3} width={box} height={box} rx="1" fill="#00A4EF" />
      <rect x={box + 3} y={box + 3} width={box} height={box} rx="1" fill="#FFB900" />
    </svg>
  );
};
