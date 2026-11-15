import React, { useState } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Terminal,
  ShieldCheck,
  Trophy,
  Bot,
  Sparkles,
  Server,
  FileCode2,
  Users,
  Compass,
  Laptop,
  Flame,
  Award,
} from 'lucide-react';

export interface TechVisualProps {
  title?: string;
  category?: string;
  imageUrl?: string;
  type?: 'event' | 'article' | 'hackathon' | 'gallery' | 'general';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  icon?: React.ElementType;
}

export const getTechIconForCategory = (cat?: string, title?: string): React.ElementType => {
  const combined = ((cat || '') + ' ' + (title || '')).toLowerCase();
  if (combined.includes('ai') || combined.includes('copilot') || combined.includes('gpt') || combined.includes('rag')) {
    return BrainCircuit;
  }
  if (combined.includes('cloud') || combined.includes('azure') || combined.includes('devops')) {
    return Cloud;
  }
  if (combined.includes('dotnet') || combined.includes('c#') || combined.includes('code') || combined.includes('fullstack') || combined.includes('web')) {
    return Code2;
  }
  if (combined.includes('iot') || combined.includes('hardware') || combined.includes('robotics')) {
    return Cpu;
  }
  if (combined.includes('database') || combined.includes('cosmos') || combined.includes('sql') || combined.includes('data')) {
    return Database;
  }
  if (combined.includes('security') || combined.includes('governance') || combined.includes('auth')) {
    return ShieldCheck;
  }
  if (combined.includes('hackathon') || combined.includes('competition') || combined.includes('inventrix')) {
    return Trophy;
  }
  if (combined.includes('agent') || combined.includes('studio') || combined.includes('semantic')) {
    return Bot;
  }
  if (combined.includes('gallery') || combined.includes('moment') || combined.includes('capture')) {
    return Sparkles;
  }
  if (combined.includes('bootcamp') || combined.includes('workshop')) {
    return Terminal;
  }
  return Layers;
};

export const TechBanner: React.FC<TechVisualProps> = ({
  title = '',
  category = 'Microsoft Tech',
  imageUrl,
  type = 'event',
  className = '',
  size = 'md',
  icon: CustomIcon,
}) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  // If a valid image URL is provided and has not errored, render the custom image!
  if (imageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-900 group ${className}`}>
        <img
          src={imageUrl}
          alt={title || category}
          onError={() => setImgError(true)}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-70'
          }`}
        />
        {/* Subtle overlay with category chip */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-between p-4 pointer-events-none">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-white backdrop-blur-xs border border-white/10 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#50E6FF]" />
              {category}
            </span>
          </div>
          {title && size !== 'sm' && (
            <p className="text-xs font-semibold text-white truncate drop-shadow-md">
              {title}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Fallback: Pristine Vector Blueprint Banner with Lucide Icons
  const IconComponent = CustomIcon || getTechIconForCategory(category, title);

  // Gradient themes matching Microsoft Azure palette
  const getGradients = () => {
    const combined = (category + ' ' + title).toLowerCase();
    if (combined.includes('ai') || combined.includes('copilot')) {
      return {
        bg: 'from-[#061324] via-[#0B1E38] to-[#0A2D54]',
        accent: 'text-[#50E6FF] border-[#50E6FF]/30 bg-[#50E6FF]/10',
        glow: 'bg-[#50E6FF]/20',
        badge: 'bg-[#50E6FF]/15 text-[#50E6FF] border-[#50E6FF]/30',
      };
    }
    if (combined.includes('hackathon') || combined.includes('inventrix')) {
      return {
        bg: 'from-[#061324] via-[#101F3C] to-[#1B143F]',
        accent: 'text-[#FFB900] border-[#FFB900]/30 bg-[#FFB900]/10',
        glow: 'bg-[#FFB900]/20',
        badge: 'bg-[#FFB900]/15 text-[#FFB900] border-[#FFB900]/30',
      };
    }
    if (combined.includes('security') || combined.includes('cloud')) {
      return {
        bg: 'from-[#061324] via-[#0D2340] to-[#004C87]',
        accent: 'text-[#00A4EF] border-[#00A4EF]/30 bg-[#00A4EF]/10',
        glow: 'bg-[#0078D4]/25',
        badge: 'bg-[#0078D4]/20 text-[#50E6FF] border-[#0078D4]/40',
      };
    }
    return {
      bg: 'from-[#061324] via-[#0B172B] to-[#12233F]',
      accent: 'text-[#7FBA00] border-[#7FBA00]/30 bg-[#7FBA00]/10',
      glow: 'bg-[#0078D4]/20',
      badge: 'bg-[#0078D4]/20 text-blue-200 border-[#0078D4]/30',
    };
  };

  const theme = getGradients();

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br ${theme.bg} overflow-hidden select-none ${className}`}
    >
      {/* Background blueprint tech grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Decorative ambient glow */}
      <div
        className={`absolute -right-8 -top-8 w-40 h-40 rounded-full blur-2xl pointer-events-none ${theme.glow}`}
      />
      <div
        className={`absolute -left-8 -bottom-8 w-32 h-32 rounded-full blur-xl pointer-events-none opacity-40 ${theme.glow}`}
      />

      {/* Top Header metadata */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase border backdrop-blur-xs ${theme.badge}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          {category}
        </span>
        <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400 opacity-70">
          <Terminal className="w-3 h-3" />
          <span>MS-UWU</span>
        </div>
      </div>

      {/* Center Icon Illustration */}
      <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center text-center">
        <div
          className={`relative p-4 rounded-2xl border backdrop-blur-md transition-transform duration-300 group-hover:scale-110 shadow-lg ${theme.accent}`}
        >
          <IconComponent
            className={
              size === 'sm'
                ? 'w-6 h-6'
                : size === 'lg'
                ? 'w-14 h-14'
                : size === 'xl'
                ? 'w-20 h-20'
                : 'w-10 h-10'
            }
          />
        </div>
        {title && size !== 'sm' && (
          <p className="mt-3 text-xs font-medium text-slate-300 max-w-[260px] line-clamp-1 opacity-80">
            {title}
          </p>
        )}
      </div>

      {/* Bottom accent bar with 4-color Microsoft brand dots */}
      <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-400 font-mono pt-2 border-t border-white/10">
        <span className="opacity-70">AZURE CLOUD &amp; AI</span>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F25022]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#7FBA00]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#00A4EF]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFB900]" />
        </div>
      </div>
    </div>
  );
};

export interface AvatarBadgeProps {
  name: string;
  role?: string;
  avatarUrl?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  icon?: React.ElementType;
}

export const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  name,
  role,
  avatarUrl,
  size = 'md',
  className = '',
  icon: CustomIcon,
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base font-bold',
    xl: 'w-20 h-20 text-xl font-bold',
  };

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
    xl: 'w-10 h-10',
  };

  // If avatarUrl is provided and hasn't errored, display the image!
  if (avatarUrl && !imgError) {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full overflow-hidden border border-blue-400/30 shadow-xs select-none shrink-0 ${sizeClasses[size]} ${className}`}
        title={`${name} ${role ? `(${role})` : ''}`}
      >
        <img
          src={avatarUrl}
          alt={name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Fallback: Initials & Role Icon Badge
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'UWU';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full font-semibold text-white bg-gradient-to-br from-[#0078D4] via-[#0B254A] to-[#061324] border border-blue-400/30 shadow-xs select-none shrink-0 ${sizeClasses[size]} ${className}`}
      title={`${name} ${role ? `(${role})` : ''}`}
    >
      {CustomIcon ? (
        <CustomIcon className={iconSizes[size]} />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};
