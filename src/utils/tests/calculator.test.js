import calculate  from '../calculator';

describe('calculate', () => {

  test('all wins', () => {
    const params = {
      odds: [2, 3, 4],
      system: '2/3',
      stake: 100,
      resultsStatus: [true, true, true],
    };

    const result = calculate(params);
    result.forEach(item => {
      expect(item.isWin).toBe(true);
      expect(item.payout).toBeGreaterThan(0);
    });
    expect(result.length).toBe(3); 
  });

  test('all losses', () => {
    const params = {
      odds: [2, 3, 4],
      system: '2/3',
      stake: 90,
      resultsStatus: [false, false, false],
    };

    const result = calculate(params);

    // Все комбинации проиграны
    result.forEach(item => {
      expect(item.isWin).toBe(false);
      expect(item.payout).toBe(0);
    });
  });

  test('partial wins', () => {
    const params = {
      odds: [2, 3, 4],
      system: '2/3',
      stake: 120,
      resultsStatus: [true, false, true],
    };

    const result = calculate(params);
    const expectedWins = [
      [0, 1], 
      [0, 2], 
      [1, 2], 
    ];

    result.forEach((item, idx) => {
      if (expectedWins[idx].every(i => params.resultsStatus[i])) {
        expect(item.isWin).toBe(true);
        expect(item.payout).toBeGreaterThan(0);
      } else {
        expect(item.isWin).toBe(false);
        expect(item.payout).toBe(0);
      }
    });
  });

  test('handles invalid inputs', () => {
    const paramsEmptyOdds = {
      odds: [],
      system: '2/3',
      stake: 100,
      resultsStatus: [],
    };
    const resultEmpty = calculate(paramsEmptyOdds);
    expect(resultEmpty).toEqual([]);

    const paramsNegativeStake = {
      odds: [2, 3, 4],
      system: '2/3',
      stake: -50,
      resultsStatus: [true, true, true],
    };
    const resultNegative = calculate(paramsNegativeStake);
    resultNegative.forEach(item => {
      expect(item.payout).toBeLessThanOrEqual(0);
    });
  });
});
