import { createContext, useContext, useState } from 'react';

const Calc2Context = createContext();

export function Calc2Provider({ children }) {
  const [capital, setCapital] = useState(100000);
  const [yieldPct, setYieldPct] = useState(20);
  const [multiple, setMultiple] = useState(5);

  const monthlyRate = yieldPct / 100 / 12;
  let nativePortfolio = capital;
  let totalYieldEarned = 0;
  for (let m = 0; m < 24; m++) {
    const monthYield = nativePortfolio * monthlyRate;
    totalYieldEarned += monthYield;
    nativePortfolio += monthYield;
  }
  const nativeMonthlyIncome = capital * monthlyRate;
  const nativePostBull = nativePortfolio * multiple;
  const tradEffectiveMultiple = 1 + (multiple - 1) * 0.5;
  const tradPostBull = capital * tradEffectiveMultiple;

  return (
    <Calc2Context.Provider
      value={{
        capital, setCapital,
        yieldPct, setYieldPct,
        multiple, setMultiple,
        monthlyRate,
        nativePortfolio,
        totalYieldEarned,
        nativeMonthlyIncome,
        nativePostBull,
        tradEffectiveMultiple,
        tradPostBull,
      }}
    >
      {children}
    </Calc2Context.Provider>
  );
}

export function useCalc2() {
  return useContext(Calc2Context);
}
