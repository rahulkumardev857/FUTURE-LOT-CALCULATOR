import type { CalculatorInputs, CalculatorOutputs } from '../types';

export function calculateRisk(inputs: CalculatorInputs): CalculatorOutputs {
  const accountRiskVal = parseFloat(inputs.accountRisk);
  const stopLossVal = parseFloat(inputs.stopLoss);
  const valuePerPointVal = parseFloat(inputs.valuePerPoint);
  const entryPriceVal = parseFloat(inputs.entryPrice);
  const exitPriceVal = parseFloat(inputs.exitPrice);

  const outputs: CalculatorOutputs = {
    contractsCount: 0,
    totalDollarRisk: 0,
    riskPerContract: 0,
    valuePerPoint: valuePerPointVal || 0,
    stopLossPoints: stopLossVal || 0,
    isCalculable: false,
  };

  // Check if we are using price-based stop loss
  const hasEntryPrice = !isNaN(entryPriceVal) && entryPriceVal > 0;
  const hasExitPrice = !isNaN(exitPriceVal) && exitPriceVal > 0;

  let stopLossPoints = stopLossVal;

  if (hasEntryPrice && hasExitPrice) {
    if (entryPriceVal === exitPriceVal) {
      return {
        ...outputs,
        validationError: 'Entry and exit prices cannot be equal',
      };
    }
    stopLossPoints = Math.abs(entryPriceVal - exitPriceVal);
    outputs.stopLossPoints = stopLossPoints;
  }

  // Input Validations
  if (isNaN(accountRiskVal) || accountRiskVal <= 0) {
    return {
      ...outputs,
      validationError: 'Account risk must be greater than 0',
    };
  }

  if (isNaN(stopLossPoints) || stopLossPoints <= 0) {
    return {
      ...outputs,
      validationError: hasEntryPrice && hasExitPrice 
        ? 'Price difference must be greater than 0'
        : 'Stop loss points must be greater than 0',
    };
  }

  if (isNaN(valuePerPointVal) || valuePerPointVal <= 0) {
    return {
      ...outputs,
      validationError: 'Value per point must be greater than 0',
    };
  }

  // Formula:
  // Risk Per Contract = Stop Loss * Value Per Point
  // Micro Contracts = Account Risk ÷ Risk Per Contract
  const riskPerContract = stopLossPoints * valuePerPointVal;
  const rawContracts = accountRiskVal / riskPerContract;
  
  // Round contracts to 2 decimal places
  const contractsCount = Math.round(rawContracts * 100) / 100;
  
  // Total Dollar Risk is based on the actual (rounded) contracts count
  const totalDollarRisk = contractsCount * riskPerContract;

  return {
    contractsCount,
    totalDollarRisk: Math.round(totalDollarRisk * 100) / 100,
    riskPerContract: Math.round(riskPerContract * 100) / 100,
    valuePerPoint: valuePerPointVal,
    stopLossPoints: Math.round(stopLossPoints * 100) / 100,
    isCalculable: true,
  };
}
