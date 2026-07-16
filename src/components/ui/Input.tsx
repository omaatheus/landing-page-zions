import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col w-full gap-1.5 select-text">
        {/* Label block with cybernetic indicator */}
        {label && (
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-zionsCyan rounded-none" />
            <label className="font-mono text-[10px] tracking-wider uppercase text-zionsCyan font-semibold">
              {label}
            </label>
          </div>
        )}

        {/* Input Wrapper */}
        <div className="relative w-full flex items-center">
          {/* Cyber Corner Decos */}
          <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-zionsCyan/20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-zionsCyan/20 pointer-events-none" />

          {/* Left Icon Slot */}
          {leftIcon && (
            <div className="absolute left-3.5 flex items-center justify-center text-slate-450 pointer-events-none z-10">
              {leftIcon}
            </div>
          )}

          {/* Core Input */}
          <input
            ref={ref}
            className={`
              w-full bg-zionsBlue/40 border text-white font-sans text-sm px-4 py-3 
              focus:outline-none transition-all duration-250 select-text
              ${leftIcon ? 'pl-10' : ''}
              ${rightIcon ? 'pr-10' : ''}
              ${error 
                ? 'border-zionsRed focus:border-zionsRed focus:ring-1 focus:ring-zionsRed/20' 
                : 'border-zionsCyan/20 focus:border-zionsCyan focus:ring-1 focus:ring-zionsCyan/35 hover:border-zionsCyan/40'
              }
              placeholder-slate-500
              disabled:opacity-50 disabled:cursor-not-allowed
              ${className}
            `}
            {...props}
          />

          {/* Right Icon Slot */}
          {rightIcon && (
            <div className="absolute right-3.5 flex items-center justify-center text-slate-450 z-10">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Helper or Error message */}
        {error ? (
          <span className="font-mono text-[9px] uppercase tracking-wide text-zionsRed flex items-center gap-1 mt-0.5">
            <span className="inline-block w-1 h-1 bg-zionsRed rounded-full animate-pulse" />
            {error}
          </span>
        ) : helperText ? (
          <span className="font-mono text-[9px] uppercase tracking-wide text-slate-500 mt-0.5">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
