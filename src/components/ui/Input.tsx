import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const hintId = `${inputId}-hint`;

    return (
      <div className="flex w-full flex-col gap-2">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-slate-300">
            {label}
          </label>
        )}

        <div className="relative flex w-full items-center">
          {leftIcon && (
            <div className="pointer-events-none absolute left-4 flex items-center text-slate-500">{leftIcon}</div>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            aria-describedby={error || helperText ? hintId : undefined}
            className={cn(
              "h-12 w-full rounded-xl border bg-white/[0.04] px-4 text-sm text-white placeholder:text-slate-500 transition-colors duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
              error
                ? "border-red-400/60 focus:border-red-400"
                : "border-white/10 hover:border-white/20 focus:border-brand-400 focus:bg-white/[0.06]",
              leftIcon && "pl-11",
              rightIcon && "pr-11",
              className,
            )}
            {...props}
          />

          {rightIcon && <div className="absolute right-4 flex items-center text-slate-500">{rightIcon}</div>}
        </div>

        {error ? (
          <span id={hintId} className="text-xs text-red-300">
            {error}
          </span>
        ) : helperText ? (
          <span id={hintId} className="text-xs text-slate-500">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
