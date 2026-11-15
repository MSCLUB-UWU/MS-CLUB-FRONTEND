import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'cyan' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon,
  iconRight,
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 select-none focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3 text-base rounded-xl gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary:
      'bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white shadow-sm hover:shadow focus:ring-[#0078D4]/50 border border-[#0078D4]',
    secondary:
      'bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 border border-slate-200 focus:ring-slate-400',
    outline:
      'bg-transparent hover:bg-slate-100/50 active:bg-slate-200/50 text-slate-700 hover:text-slate-900 border border-slate-300 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800/50 focus:ring-slate-400',
    cyan:
      'bg-[#50E6FF] hover:bg-[#38d7f3] text-slate-950 font-bold shadow-md hover:shadow-cyan-500/25 border border-cyan-300 focus:ring-cyan-400',
    ghost:
      'bg-transparent hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-transparent focus:ring-slate-300',
    danger:
      'bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white border border-rose-600 focus:ring-rose-400',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {icon}
        {children}
        {iconRight}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses}>
        {icon}
        {children}
        {iconRight}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon}
      {children}
      {iconRight}
    </button>
  );
};
