import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coins, 
  Copy, 
  Check, 
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { INSTRUMENTS, DEFAULT_INPUTS } from '../constants';
import { calculateRisk } from '../utils/calculator';
import type { CalculatorInputs } from '../types';

export function Dashboard() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const outputs = calculateRisk(inputs);
  const selectedInstrument = INSTRUMENTS.find((inst) => inst.id === inputs.selectedInstrumentId) ?? INSTRUMENTS[0];
  const contractSymbol = selectedInstrument.symbol;
  const contractCategory = selectedInstrument.contractCategory?.toUpperCase() ?? 'MICRO';
  const contractType = contractCategory === 'MICRO'
    ? 'MICRO CONTRACTS'
    : contractCategory === 'MINI'
    ? 'MINI CONTRACTS'
    : `${contractCategory} CONTRACTS`;
  const contractBadgeLabel = contractCategory === 'MICRO'
    ? `${contractSymbol} MICRO LOTS`
    : contractCategory === 'MINI'
    ? `${contractSymbol} FULL LOTS`
    : `${contractSymbol} ${contractCategory} LOTS`;
  const contractCategoryDisplay = contractCategory === 'E-MINI' ? 'e-mini' : contractCategory.toLowerCase();

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleInstrumentChange = (id: string) => {
    const selected = INSTRUMENTS.find((inst) => inst.id === id);
    if (selected) {
      setInputs((prev) => ({
        ...prev,
        selectedInstrumentId: id,
        valuePerPoint: id === 'custom' ? prev.valuePerPoint : selected.defaultMultiplier.toString(),
      }));
      triggerToast(`Switched asset to ${selected.name}`);
    }
  };

  const handlePresetRisk = (preset: number) => {
    setInputs((prev) => ({ ...prev, accountRisk: preset.toString() }));
    triggerToast(`Risk set to $${preset}`);
  };

  const getPrecision = (step: number) => {
    const stepString = step.toString();
    return stepString.includes('.') ? stepString.split('.')[1].length : 0;
  };

  const updateNumericField = (field: keyof CalculatorInputs, delta: number, min = 0, step = 1) => {
    const currentVal = parseFloat(inputs[field]) || 0;
    const rawValue = currentVal + delta;
    const roundedValue = Math.round(rawValue / step) * step;
    const newVal = Math.max(min, roundedValue);
    const precision = getPrecision(step);
    const formatted = Number(newVal.toFixed(precision)).toString();
    setInputs((prev) => ({
      ...prev,
      [field]: formatted,
    }));
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setCopied(false);
    confetti({
      particleCount: 30,
      spread: 40,
      colors: ['#FFE082', '#FFC107', '#F57C00'],
      origin: { y: 0.8 }
    });
    triggerToast('Inputs Reset to Default');
  };

  const handleCopy = () => {
    if (!outputs.isCalculable) return;
    const selectedInst = INSTRUMENTS.find(i => i.id === inputs.selectedInstrumentId);
    const assetName = selectedInst ? selectedInst.name : 'Custom Instrument';

    const clipText = `FUTURE CALCULATOR POSITION SIZING REPORT
====================================
Asset          : ${assetName} (${inputs.selectedInstrumentId.toUpperCase()})
Account Risk   : $${inputs.accountRisk}
Stop Loss      : ${outputs.stopLossPoints} Points
Value Per Point: $${outputs.valuePerPoint}/pt
------------------------------------
Result:
${contractType}: ${outputs.contractsCount} Lots
Total Exposure : $${outputs.totalDollarRisk}
Contract Risk  : $${outputs.riskPerContract}
====================================`;

    navigator.clipboard.writeText(clipText);
    setCopied(true);
    confetti({
      particleCount: 60,
      spread: 50,
      colors: ['#FFE082', '#FFC107', '#F57C00'],
      origin: { y: 0.6 }
    });
    triggerToast('Sizing copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const maxLotsLimit = 20;
  const progressPercent = outputs.isCalculable ? Math.min(100, (outputs.contractsCount / maxLotsLimit) * 100) : 0;
  const strokeDashoffset = 314.16 - (314.16 * progressPercent) / 100;

  return (
    <div className="min-h-screen bg-transparent text-slate-100 pb-12 grid-bg-mesh relative overflow-x-hidden select-none">
      <div className="noise-overlay" />
      
      {/* Premium Floating background glowing orbs */}
      <div className="absolute top-[5%] left-[5%] w-[650px] h-[650px] bg-gradient-to-tr from-gold-500/10 via-gold-600/5 to-transparent rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[5%] right-[5%] w-[550px] h-[550px] bg-gradient-to-bl from-gold-500/5 via-orange-500/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute top-[35%] left-[35%] w-[450px] h-[450px] bg-gradient-to-br from-gold-700/5 to-transparent rounded-full blur-[110px] pointer-events-none -z-10 animate-pulse-slow" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 space-y-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="hero-panel px-6 py-10 sm:px-10 lg:px-14 mb-10"
        >
          <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.4),transparent_25%)] opacity-90 pointer-events-none" />
          <div className="relative z-10 space-y-6 text-center">
            <p className="text-xs uppercase tracking-[0.35em] text-sky-100/70 font-semibold">
              Modern risk sizing for futures
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black tracking-[-0.04em] text-white leading-tight">
              Copy once. Reuse anytime.
            </h1>
            <p className="mx-auto max-w-3xl text-base sm:text-lg text-slate-100/90 leading-relaxed">
              Future Calculator saves your trade sizing, risk setup, and contract decisions in a beautiful visual interface so you can review results fast, reuse with confidence, and stay ahead of market moves.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button className="shimmer-btn rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-slate-100 transition">
                Get Started
              </button>
              <button className="glass-btn rounded-full px-6 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition">
                Learn More
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: TRADE PARAMETERS */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <Card className="glass-card rounded-[28px] p-6 space-y-6 transition-all duration-500">
              
              {/* Header inside Card */}
              <div className="flex justify-between items-start pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-display text-lg font-bold text-white tracking-wide">
                    Trade Parameters
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Configure your size parameters to instantly compute contracts.
                  </p>
                </div>
                <Coins className="w-5 h-5 text-sky-300 mt-1 animate-pulse" />
              </div>

              {/* Form Content */}
              <div className="space-y-5">
                
                {/* Select Instrument */}
                <div className="space-y-1.5">
                  <label className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider px-1">
                    Select Instrument
                  </label>
                  <Select
                    options={INSTRUMENTS}
                    selectedValue={inputs.selectedInstrumentId}
                    onChange={handleInstrumentChange}
                  />
                </div>

                {/* Account Risk */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <span className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                      Account Risk
                    </span>
                    <span className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                      Presets
                    </span>
                  </div>
                  
                  {/* Preset buttons */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {[50, 100, 250, 500, 1000].map((preset) => {
                      const isActive = inputs.accountRisk === preset.toString();
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handlePresetRisk(preset)}
                          className={`text-xs py-2 rounded-2xl font-bold font-mono transition-all duration-300 border ${
                            isActive
                              ? 'bg-sky-400 text-slate-950 border-transparent shadow-[0_0_18px_rgba(59,130,246,0.2)] scale-[1.02]'
                              : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-sky-300/30 hover:bg-white/10'
                          }`}
                        >
                          ${preset}
                        </button>
                      );
                    })}
                  </div>

                  <Input
                    type="number"
                    label=""
                    prefixSymbol="$"
                    step="1"
                    value={inputs.accountRisk}
                    onChange={(val) => setInputs(prev => ({ ...prev, accountRisk: val }))}
                    onIncrement={() => updateNumericField('accountRisk', 1, 0, 1)}
                    onDecrement={() => updateNumericField('accountRisk', -1, 0, 1)}
                    error={parseFloat(inputs.accountRisk) <= 0 ? 'Risk must be greater than 0' : undefined}
                  />
                </div>

                {/* Stop Loss Points */}
                <div className="space-y-1.5">
                  <label className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider px-1">
                    Stop Loss (Points)
                  </label>
                  <Input
                    type="number"
                    label=""
                    step="0.5"
                    value={inputs.stopLoss}
                    onChange={(val) => setInputs(prev => ({ ...prev, stopLoss: val }))}
                    disabled={!!(inputs.entryPrice && inputs.exitPrice)}
                    onIncrement={() => updateNumericField('stopLoss', 0.5, 0, 0.5)}
                    onDecrement={() => updateNumericField('stopLoss', -0.5, 0, 0.5)}
                    error={
                      !inputs.entryPrice || !inputs.exitPrice
                        ? (parseFloat(inputs.stopLoss) <= 0 ? 'Stop loss must be greater than 0' : undefined)
                        : undefined
                    }
                  />
                </div>

                {/* Value Per Point */}
                <div className="space-y-1.5">
                  <label className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider px-1">
                    Value Per Point ($)
                  </label>
                  <Input
                    type="number"
                    label=""
                    prefixSymbol="$"
                    step="0.01"
                    value={inputs.valuePerPoint}
                    onChange={(val) => setInputs(prev => ({ 
                      ...prev, 
                      valuePerPoint: val,
                      selectedInstrumentId: 'custom'
                    }))}
                    onIncrement={() => updateNumericField('valuePerPoint', 0.01, 0, 0.01)}
                    onDecrement={() => updateNumericField('valuePerPoint', -0.01, 0, 0.01)}
                    error={parseFloat(inputs.valuePerPoint) <= 0 ? 'Multiplier must be greater than 0' : undefined}
                  />
                </div>

                {/* Optional Price-Based Stop Loss */}
                <div className="border border-white/10 rounded-3xl p-5 bg-white/5 space-y-3 transition-all duration-300 hover:border-sky-400/20 hover:bg-white/10">
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-slate-200">
                    ↑↓ Optional: Price-Based Stop Loss
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="font-display text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1">Entry Price</span>
                      <Input
                        type="number"
                        label=""
                        placeholder="e.g. 2000"
                        step="0.01"
                        value={inputs.entryPrice}
                        onChange={(val) => setInputs(prev => ({ ...prev, entryPrice: val }))}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="font-display text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1">Exit Price</span>
                      <Input
                        type="number"
                        label=""
                        placeholder="e.g. 1980"
                        step="0.01"
                        value={inputs.exitPrice}
                        onChange={(val) => setInputs(prev => ({ ...prev, exitPrice: val }))}
                      />
                    </div>
                  </div>

                  <p className="text-[9px] text-slate-200 leading-normal font-semibold px-1">
                    Enter both Entry and Exit prices to automatically derive points stop loss. Manual stop loss input is overridden when prices are set.
                  </p>
                </div>

                {/* Reset to Defaults button */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-display text-xs font-bold text-slate-300 hover:text-white underline underline-offset-4 decoration-slate-500 hover:decoration-white transition-all duration-300"
                  >
                    Reset to Defaults
                  </button>
                </div>

              </div>

            </Card>
          </motion.section>

          {/* COLUMN 2: CALCULATED POSITION SIZE */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-4"
          >
            
            {/* Header outside Card */}
            <div>
              <h2 className="font-display text-xl font-black uppercase tracking-wider text-white">
                Calculated Position Size
              </h2>
              <p className="text-xs text-slate-300/90 mt-1">
                Contract size details optimized for modern {contractCategoryDisplay} futures contracts.
              </p>
            </div>

            <Card className="glass-card-elevated rounded-[30px] p-6 space-y-6 transition-all duration-500">
              
              {/* Sizing Hero Box */}
              <div className="relative flex flex-col sm:flex-row items-center justify-start border border-dashed border-white/10 rounded-3xl p-6 gap-8 bg-white/5 bg-opacity-10 overflow-hidden backdrop-blur-md">
                <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle,_rgba(59,130,246,0.22)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

                {/* Circular Gauge */}
                <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="50"
                      strokeWidth="6"
                      stroke="#0a0a0a"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="72"
                      cy="72"
                      r="50"
                      strokeWidth="6"
                      stroke="#FFC107"
                      strokeDasharray="314.16"
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      fill="transparent"
                      initial={{ strokeDashoffset: 314.16 }}
                      animate={{ strokeDashoffset }}
                      transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                    />
                  </svg>
                  
                  {/* Gauge Text */}
                  <div className="absolute flex flex-col items-center justify-center leading-none text-center">
                    <span className="font-display text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                      {selectedInstrument.symbol}
                    </span>
                    <motion.span 
                      key={outputs.contractsCount}
                      initial={{ scale: 0.9, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-3xl font-black text-white font-mono my-1"
                    >
                      {outputs.isCalculable ? Math.floor(outputs.contractsCount) : 0}
                    </motion.span>
                    <span className="font-display text-[8px] text-slate-300 font-bold uppercase tracking-wider">
                      {contractBadgeLabel}
                    </span>
                  </div>
                </div>

                {/* Sizing Details */}
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-1">
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    Recommended Position Size
                  </span>
                  
                  <motion.div
                    key={outputs.contractsCount}
                    initial={{ scale: 0.95, opacity: 0, y: 5 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-5xl md:text-6xl font-black text-gold-500 font-mono tracking-tight drop-shadow-[0_0_15px_rgba(255,193,7,0.1)]"
                  >
                    {outputs.isCalculable ? outputs.contractsCount.toFixed(2) : '0.00'}
                  </motion.div>

                  <span className="font-display text-[10px] font-bold text-gold-400 uppercase tracking-wider">
                    {contractType}
                  </span>
                  <span className="text-[10px] text-slate-300">
                    Optimal sizing computed for risk targets
                  </span>
                </div>
              </div>

              {/* Sizing Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                
                {/* Actual Dollar Risk */}
                <motion.div 
                  className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-1.5 transition-all duration-300 hover:border-sky-300/30 hover:bg-white/10"
                >
                    <span className="font-display text-[9px] font-bold text-slate-300 uppercase tracking-wider block">
                    Actual Dollar Risk
                  </span>
                  <motion.span 
                    key={outputs.totalDollarRisk}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold font-mono text-white block"
                  >
                    ${outputs.isCalculable ? outputs.totalDollarRisk.toFixed(2) : '0.00'}
                  </motion.span>
                    <span className="text-[9px] text-slate-400 font-semibold block">
                    Matches target account risk size
                  </span>
                </motion.div>

                {/* Risk Per Contract */}
                <motion.div 
                  className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-1.5 transition-all duration-300 hover:border-sky-300/30 hover:bg-white/10"
                >
                    <span className="font-display text-[9px] font-bold text-slate-300 uppercase tracking-wider block">
                    Risk Per Contract
                  </span>
                  <motion.span 
                    key={outputs.riskPerContract}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold font-mono text-gold-500 block"
                  >
                    ${outputs.isCalculable ? outputs.riskPerContract.toFixed(2) : '0.00'}
                  </motion.span>
                    <span className="text-[9px] text-slate-400 font-semibold block">
                    Risk allocation per 1 {contractCategory === 'MICRO' ? 'micro lot' : contractCategory === 'MINI' ? 'mini lot' : `${contractCategory.toLowerCase()} lot`}
                  </span>
                </motion.div>

                {/* Stop Loss in Points */}
                <motion.div 
                  className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-1.5 transition-all duration-300 hover:border-sky-300/30 hover:bg-white/10"
                >
                    <span className="font-display text-[9px] font-bold text-slate-300 uppercase tracking-wider block">
                    Stop Loss in Points
                  </span>
                  <motion.span 
                    key={outputs.stopLossPoints}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold font-mono text-white block"
                  >
                    {outputs.isCalculable ? outputs.stopLossPoints.toFixed(2) : '0.00'} <span className="text-xs font-semibold text-slate-400 font-sans">pts</span>
                  </motion.span>
                  <span className="text-[9px] text-slate-400 font-semibold block">
                    Calculated width of risk zone
                  </span>
                </motion.div>

                {/* Multiplier */}
                <motion.div 
                  className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-1.5 transition-all duration-300 hover:border-sky-300/30 hover:bg-white/10"
                >
                    <span className="font-display text-[9px] font-bold text-slate-300 uppercase tracking-wider block">
                    Multiplier (Value/Pt)
                  </span>
                  <motion.span 
                    key={outputs.valuePerPoint}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl font-bold font-mono text-gold-500 block"
                  >
                    ${outputs.isCalculable ? outputs.valuePerPoint.toFixed(2) : '0.00'}
                  </motion.span>
                    <span className="text-[9px] text-slate-400 font-semibold block">
                    Contract multiplier spec value
                  </span>
                </motion.div>

              </div>

              {/* Copy Action Button with framer motion animations */}
              <motion.button
                whileHover={{ scale: 1.01, boxShadow: '0 0 25px rgba(255, 193, 7, 0.3)' }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={handleCopy}
                disabled={!outputs.isCalculable}
                className="w-full bg-gold-500 hover:bg-gold-600 active:scale-[0.99] transition-all flex items-center justify-center space-x-2 h-14 rounded-2xl font-display font-bold text-xs uppercase tracking-widest text-black shadow-gold-glow disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Calculations Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 stroke-[2.5]" />
                    <span>Copy Calculator Results</span>
                  </>
                )}
              </motion.button>

            </Card>

            {/* Trading Tip Box */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-start space-x-3 p-4 border border-dark-border bg-dark-pure/20 rounded-2xl text-left hover:border-gold-500/10 transition-colors duration-300"
            >
              <Sparkles className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-200 leading-normal font-semibold">
                <span className="text-gold-500">Trading Tip:</span> Standard trading accounts evaluate 1 contract lot size as an Integer. Position sizing showing fractional lots (e.g. 1.25) might require you to enter 1 lot or round down/up to fit your account platform size. Always size down if unsure!
              </p>
            </motion.div>

          </motion.section>

        </div>

      </div>

      {/* Floating System Toasts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 40, x: '-50%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 250 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#141414] border border-gold-500/25 shadow-gold-glow px-4 py-3 rounded-2xl flex items-center space-x-2.5 text-xs text-white font-semibold font-display tracking-wide"
          >
            <Sparkles className="w-4 h-4 text-gold-500 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
