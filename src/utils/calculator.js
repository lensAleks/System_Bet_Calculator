import getCombinations from "./combinatorics";

 function calculate({ odds, system, stake, resultsStatus }) {
  const [m, n] = system.split("/").map(Number);
  const combs = getCombinations(odds.map((_, idx) => idx), m); 

  return combs.map((combIndices) => {
    const combWins = combIndices.map(idx => resultsStatus[idx]); 
    const productOdds = combIndices.reduce((acc, idx) => {
      return acc * (resultsStatus[idx] ? odds[idx] : 1);
    }, 1);
    const isWin = combWins.every(v => v); 
    const payout = isWin ? productOdds * (stake / combs.length) : 0;

    return { combIndices, combWins, payout, isWin };
  });
}

export default calculate



