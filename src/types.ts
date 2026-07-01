export interface FuturesInstrument {
  id: string;
  name: string;
  symbol: string;
  defaultMultiplier: number;
  description: string;
  contractCategory: string;
}

export interface CalculatorInputs {
  accountRisk: string;
  stopLoss: string;
  valuePerPoint: string;
  entryPrice: string;
  exitPrice: string;
  selectedInstrumentId: string;
}

export interface CalculatorOutputs {
  contractsCount: number;
  totalDollarRisk: number;
  riskPerContract: number;
  valuePerPoint: number;
  stopLossPoints: number;
  isCalculable: boolean;
  validationError?: string;
}

export interface SavedTrade {
  id: string;
  timestamp: number;
  instrumentId: string;
  instrumentName: string;
  symbol: string;
  accountRisk: number;
  stopLoss: number;
  valuePerPoint: number;
  contractsCount: number;
  totalDollarRisk: number;
  riskPerContract: number;
  entryPrice?: number;
  exitPrice?: number;
}
