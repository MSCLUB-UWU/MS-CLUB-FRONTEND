import React from 'react';

interface MsClubLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'badge' | 'plain';
}

export const MsClubLogo: React.FC<MsClubLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'plain',
}) => {
  const sizeMap = {
    sm: 'h-8',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  };

  if (variant === 'badge') {
    return (
      <div className={`inline-flex items-center justify-center p-2 rounded-2xl bg-white shadow-sm border border-slate-100 ${className}`}>
        <img
          src="/logo.png"
          alt="MS Club UWU Official Logo"
          className={`${sizeMap[size]} w-auto object-contain transition-transform duration-200 hover:scale-105`}
        />
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="MS Club UWU Official Logo"
      className={`${sizeMap[size]} w-auto object-contain transition-transform duration-200 group-hover:scale-105 ${className}`}
    />
  );
};
