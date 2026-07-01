import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Calendar, TrendingUp, ArrowRight } from 'lucide-react';
import type { SavedTrade } from '../types';

interface SavedTradesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedTrades: SavedTrade[];
  onDeleteTrade: (id: string) => void;
  onLoadTrade: (trade: SavedTrade) => void;
}

export function SavedTradesDrawer({
  isOpen,
  onClose,
  savedTrades,
  onDeleteTrade,
  onLoadTrade,
}: SavedTradesDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-dark-card border-l border-dark-border z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-dark-border flex justify-between items-center bg-dark-elevated">
              <div>
                <h3 className="text-lg font-black text-white uppercase font-display tracking-wider">
                  Trade Journal Log
                </h3>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">
                  Saved calculations history journal ({savedTrades.length})
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 hover:bg-dark-hover rounded-xl text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedTrades.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
                  <TrendingUp className="w-10 h-10 text-gray-700 mb-3" />
                  <span className="text-sm font-bold text-gray-600">No Saved Trades Yet</span>
                  <p className="text-xs text-gray-600 max-w-[240px] mt-1 leading-normal">
                    Calculate your position size and click "Save Sizing Parameters" to record logs.
                  </p>
                </div>
              ) : (
                savedTrades.map((trade) => {
                  const dateStr = new Date(trade.timestamp).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <motion.div
                      key={trade.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group bg-dark-elevated border border-dark-border hover:border-gold-500/30 rounded-2xl p-4 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Interactive hover scale card link */}
                      <div className="flex justify-between items-start mb-2 relative">
                        <div className="flex items-center space-x-2">
                          <span className="flex items-center justify-center bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[9px] px-2 py-0.5 rounded font-mono font-bold tracking-wider">
                            {trade.symbol}
                          </span>
                          <span className="text-xs font-bold text-white tracking-wide">
                            {trade.instrumentName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteTrade(trade.id);
                          }}
                          className="p-1 hover:bg-red-500/10 text-gray-600 hover:text-red-400 rounded-lg transition-colors"
                          title="Delete saved trade"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Trade Details Block */}
                      <div className="grid grid-cols-3 gap-2 py-2 border-t border-b border-dark-border/40 my-2 text-left">
                        <div>
                          <span className="block text-[8px] text-gray-500 uppercase font-bold font-display">Risk</span>
                          <span className="text-xs font-bold text-white font-mono">${trade.accountRisk}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-gray-500 uppercase font-bold font-display">Stop Loss</span>
                          <span className="text-xs font-bold text-white font-mono">{trade.stopLoss} pt</span>
                        </div>
                        <div>
                          <span className="block text-[8px] text-gray-500 uppercase font-bold font-display">Contracts</span>
                          <span className="text-xs font-bold text-gold-500 font-mono">{trade.contractsCount.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Footer Info */}
                      <div className="flex justify-between items-center text-[10px] text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3 text-gray-600" />
                          <span>{dateStr}</span>
                        </span>
                        
                        <button
                          type="button"
                          onClick={() => {
                            onLoadTrade(trade);
                            onClose();
                          }}
                          className="flex items-center space-x-1 text-gold-500 hover:text-gold-light font-bold uppercase text-[9px] tracking-wider transition-colors"
                        >
                          <span>Load params</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
