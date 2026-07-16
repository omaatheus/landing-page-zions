import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'solid',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}) => {
  // Base classes for a sharp, high-tech, futuristic button
  const baseClasses = 'inline-flex items-center justify-center font-mono uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-zions-cyan/50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  // Variant mappings:
  // Solid uses the brand yellow for main CTAs
  // Outline uses cybernetic cyan/electric details
  // Ghost uses soft space tones
  const variantClasses = {
    solid: 'bg-[#ffd000] text-[#020512] font-bold border border-[#ffd000] hover:bg-[#ffdf40] hover:border-[#ffdf40] hover:shadow-[0_0_15px_rgba(255,208,0,0.55)]',
    outline: 'bg-transparent border border-${THEME.colors.zionsCyan}/50 text-${THEME.colors.zionsCyan} font-semibold hover:border-${THEME.colors.zionsCyan} hover:bg-${THEME.colors.zionsCyan}/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]',
    ghost: 'bg-transparent border border-transparent text-slate-300 hover:bg-[#081229]/60 hover:text-white hover:border-[#081229]/40',
  };

  // Size mappings
  const sizeClasses = {
    sm: 'text-xs px-4 py-2 text-[10px] gap-1.5',
    md: 'text-xs px-6 py-3 gap-2',
    lg: 'text-sm px-8 py-4 gap-2.5',
  };

  const widthClass = fullWidth ? 'w-full flex' : '';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      {...props}
    >
      {/* Visual cybernetic accent: optional tech bracket indicator or lines can go here */}
      {children}
    </button>
  );
};

Button.displayName = 'Button';
