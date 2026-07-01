import React, { useState } from 'react';
import { cn } from '../../utils/cn';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string;
  prefixSymbol?: string | React.ReactNode;
  suffixSymbol?: string | React.ReactNode;
  error?: string;
  onChange: (value: string) => void;
  onIncrement?: () => void;
  onDecrement?: () => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      prefixSymbol,
      suffixSymbol,
      error,
      type = 'text',
      onChange,
      onIncrement,
      onDecrement,
      value,
      disabled,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
  const [repeatTimer, setRepeatTimer] = useState<number | null>(null);
  const hasValue = value !== undefined && value !== null && value.toString() !== '';
  const isFloating = isFocused || hasValue;

  const stopRepeat = () => {
    if (repeatTimer !== null) {
      window.clearInterval(repeatTimer);
      setRepeatTimer(null);
    }
  };

  const startRepeat = (callback?: () => void) => {
    if (!callback) return;
    callback();
    stopRepeat();
    const timer = window.setInterval(callback, 120);
    setRepeatTimer(timer);
  };

  return (
      <div className="flex flex-col space-y-1 w-full relative">
        <div className="relative flex items-center group w-full h-[56px] rounded-2xl bg-slate-950/75 border border-slate-800/80 transition-all duration-300 focus-within:border-sky-400/60 focus-within:shadow-[0_0_25px_rgba(56,189,248,0.18)]">
          
          {/* Prefix Icon/Symbol */}
          {prefixSymbol && (
            <div className="pl-4 pr-1 text-slate-300 group-focus-within:text-sky-200 transition-colors pointer-events-none select-none font-mono font-medium">
              {prefixSymbol}
            </div>
          )}

          {/* Input Control */}
          <input
            type={type}
            ref={ref}
            value={value}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (disabled) return;
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                onIncrement?.();
              }
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                onDecrement?.();
              }
            }}
            onWheel={(e) => {
              if (disabled || type !== 'number') return;
              e.preventDefault();
              if (e.deltaY < 0) onIncrement?.();
              if (e.deltaY > 0) onDecrement?.();
            }}
            className={cn(
              "flex-1 h-full w-full bg-transparent px-4 py-2 text-sm font-semibold text-slate-100 transition duration-150 font-mono focus:outline-none placeholder-transparent disabled:opacity-40 disabled:cursor-not-allowed",
              label && "pt-5",
              prefixSymbol && "pl-1",
              (suffixSymbol || onIncrement) && "pr-12",
              className
            )}
            placeholder={label}
            inputMode={type === 'number' ? 'decimal' : 'text'}
            {...props}
          />

          {/* Floating Label */}
          <label
            className={cn(
              "absolute left-4 pointer-events-none select-none text-xs font-semibold text-slate-300 uppercase tracking-widest transition-all duration-250 ease-out leading-none",
              prefixSymbol && "left-8",
              isFloating 
                ? "top-2.5 text-[9px] text-gold-500/80 tracking-wider" 
                : "top-1/2 -translate-y-1/2 text-xs"
            )}
          >
            {label}
          </label>

          {/* Suffix Adornment or Increment Buttons */}
          {onIncrement && onDecrement && !disabled ? (
            <div className="absolute right-3 flex flex-col space-y-0.5 z-10">
              <button
                type="button"
                onPointerDown={() => startRepeat(onIncrement)}
                onPointerUp={stopRepeat}
                onPointerLeave={stopRepeat}
                onPointerCancel={stopRepeat}
                className="p-0.5 hover:bg-gold-500/10 rounded-md text-slate-300 hover:text-gold-light transition-colors duration-150"
                title="Increment"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M7 14l5-5 5 5H7z" />
                </svg>
              </button>
              <button
                type="button"
                onPointerDown={() => startRepeat(onDecrement)}
                onPointerUp={stopRepeat}
                onPointerLeave={stopRepeat}
                onPointerCancel={stopRepeat}
                className="p-0.5 hover:bg-gold-500/10 rounded-md text-slate-300 hover:text-gold-light transition-colors duration-150"
                title="Decrement"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M7 10l5 5 5-5H7z" />
                </svg>
              </button>
            </div>
          ) : (
            suffixSymbol && (
              <div className="absolute right-4 text-[10px] font-bold text-slate-300 group-focus-within:text-gold-light pointer-events-none select-none uppercase tracking-wider font-mono">
                {suffixSymbol}
              </div>
            )
          )}
        </div>

        {error && (
          <span className="text-[10px] text-red-400 font-semibold px-1 select-none">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
