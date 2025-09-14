export default function getCombinations(bets, systemSize) {
  const results = [];

  function helper(start, combo) {
    if (combo.length === systemSize) {
      results.push(combo);
      return;
    }
    for (let i = start; i < bets.length; i++) {
      helper(i + 1, [...combo, bets[i]]);
    }
  }

  helper(0, []);
  return results;
}
