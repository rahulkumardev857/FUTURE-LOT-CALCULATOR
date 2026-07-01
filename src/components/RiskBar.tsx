import { motion } from 'framer-motion';

interface RiskBarProps {
  stopLoss: number;
  valuePerPoint: number;
  contractsCount: number;
}

export function RiskBar({ stopLoss, valuePerPoint, contractsCount }: RiskBarProps) {
  // If entry and exit price are entered, let's determine direction.
  // Standard Stop Loss = abs(Entry - Exit).
  // For visual representation of Risk/Reward, if we don't have exit targets we can mock a standard 1:2 or 1:3 ratio
  // Or since we only calculate risk here, we can show a comparative target metric:
  // e.g. target profits at 1:1, 1:2, and 1:3 risk rewards!
  // This is extremely useful for traders.
  const oneLotRisk = stopLoss * valuePerPoint;
  const totalRisk = contractsCount * oneLotRisk;

  // Let's create an elegant visual progress slider demonstrating sizing exposure.
  const riskUnits = 4; // Risk represents 4 blocks
  const rewardUnits = 12; // Reward targets 12 blocks (representing a 1:3 R:R)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-gray-400">
        <span>Risk Profile Indicator</span>
        <span className="text-gold-500 font-mono text-[10px] bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">
          Target R:R 1:3
        </span>
      </div>

      <div className="space-y-2 bg-dark-pure border border-dark-border/80 rounded-2xl p-4">
        
        {/* Risk Row */}
        <div className="flex items-center space-x-3">
          <span className="w-14 text-[10px] font-bold text-gray-500 uppercase tracking-widest font-display">Risk</span>
          <div className="flex-1 flex gap-1 items-center">
            {Array.from({ length: 12 }).map((_, i) => {
              const isActive = i < riskUnits;
              return (
                <motion.div
                  key={`risk-${i}`}
                  initial={{ scale: 0.8, opacity: 0.2 }}
                  animate={{ 
                    scale: isActive ? 1 : 0.95, 
                    opacity: isActive ? 1 : 0.15 
                  }}
                  className={`h-3 flex-1 rounded-sm ${isActive ? 'bg-loss shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'bg-white/10'}`}
                />
              );
            })}
          </div>
          <span className="w-14 text-right text-xs font-bold text-loss font-mono">
            -${totalRisk.toFixed(0)}
          </span>
        </div>

        {/* Reward Row */}
        <div className="flex items-center space-x-3">
          <span className="w-14 text-[10px] font-bold text-gray-500 uppercase tracking-widest font-display">Reward</span>
          <div className="flex-1 flex gap-1 items-center">
            {Array.from({ length: 12 }).map((_, i) => {
              const isActive = i < rewardUnits;
              return (
                <motion.div
                  key={`reward-${i}`}
                  initial={{ scale: 0.8, opacity: 0.2 }}
                  animate={{ 
                    scale: isActive ? 1 : 0.95, 
                    opacity: isActive ? 1 : 0.15 
                  }}
                  className={`h-3 flex-1 rounded-sm ${isActive ? 'bg-success shadow-[0_0_10px_rgba(34,197,94,0.2)]' : 'bg-white/10'}`}
                />
              );
            })}
          </div>
          <span className="w-14 text-right text-xs font-bold text-success font-mono">
            +${(totalRisk * 3).toFixed(0)}
          </span>
        </div>

      </div>

      <div className="flex justify-between items-center text-[10px] text-gray-500 font-semibold px-1">
        <span>ZONE WIDTH: {stopLoss} PTS</span>
        <span>RATIO: 1:3 R:R</span>
      </div>
    </div>
  );
}
