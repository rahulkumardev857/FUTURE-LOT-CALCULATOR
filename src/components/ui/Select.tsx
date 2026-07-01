import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, Sparkles } from 'lucide-react';
import type { FuturesInstrument } from '../../types';
import { cn } from '../../utils/cn';

interface SelectProps {
  label?: string;
  options: FuturesInstrument[];
  selectedValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export function Select({ label, options, selectedValue, onChange, className }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const selectedOption = options.find((opt) => opt.id === selectedValue) || options[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset search query when dropdown closes/opens
  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
    }
  }, [isOpen]);

  const handleSelect = (id: string) => {
    onChange(id);
    setIsOpen(false);
  };

  // Filter options based on search query
  const filteredOptions = options.filter((option) =>
    option.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    option.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    option.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={cn("flex flex-col space-y-1 w-full relative", className)} ref={containerRef}>
      {label && (
        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-200 px-1">
          {label}
        </label>
      )}

      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-[56px] w-full items-center justify-between rounded-2xl bg-dark-pure border border-dark-border px-4 text-left font-medium text-white transition-all duration-300",
          "focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/30 focus:shadow-gold-glow",
          isOpen && "border-gold-500/50 ring-1 ring-gold-500/30 shadow-gold-glow"
        )}
      >
        <div className="flex items-center space-x-3">
          <span className="flex items-center justify-center bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[10px] px-2 py-0.5 rounded font-mono font-bold tracking-widest">
            {selectedOption.symbol}
          </span>
          <div className="flex flex-col leading-tight pt-0.5">
            <span className="text-sm font-bold text-white tracking-wide">{selectedOption.name}</span>
            <span className="text-[9px] text-slate-200 font-semibold uppercase tracking-wider font-mono">Multiplier: ${selectedOption.defaultMultiplier}/pt</span>
          </div>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-300", isOpen && "transform rotate-180 text-gold-500")} />
      </button>

      {/* Options Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 z-50 rounded-2xl bg-dark-elevated border border-dark-border shadow-2xl p-2 overflow-hidden max-h-[340px] flex flex-col"
          >
            {/* Search Input */}
            <div className="relative flex items-center mb-2 px-1">
              <Search className="absolute left-3 w-3.5 h-3.5 text-slate-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search instrument..."
                className="w-full h-9 rounded-xl bg-dark-pure border border-dark-border pl-8 pr-3 text-xs font-medium text-white placeholder-slate-300 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20"
                onClick={(e) => e.stopPropagation()} // Prevent closing dropdown on click
              />
            </div>

            <div className="overflow-y-auto max-h-[240px] pr-0.5 space-y-1">
              {filteredOptions.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-300 font-semibold tracking-wider">
                  No Instruments Found
                </div>
              ) : (
                filteredOptions.map((option) => {
                  const isSelected = option.id === selectedValue;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelect(option.id)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all duration-150 border border-transparent",
                        isSelected 
                          ? "bg-gold-500/10 border-gold-500/25 text-gold-500" 
                          : "hover:bg-dark-hover text-gray-400 hover:text-white"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={cn(
                          "flex items-center justify-center text-[10px] px-2 py-0.5 rounded font-mono font-bold tracking-widest border transition-all duration-150",
                          isSelected 
                            ? "bg-gold-500/25 border-gold-500/35 text-gold-500"
                            : "bg-dark-pure border-dark-border text-slate-300 group-hover:text-white"
                        )}>
                          {option.symbol}
                        </span>
                        <div className="flex flex-col leading-tight">
                          <span className="text-xs font-bold tracking-wide">{option.name}</span>
                          <span className="text-[9px] text-slate-300 font-medium tracking-wide">{option.description}</span>
                        </div>
                      </div>
                      {option.id === 'custom' && (
                        <Sparkles className="w-3.5 h-3.5 text-gold-500/60" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
