import getCombinations from '../combinatorics';

describe('getCombinations', () => {
  test('generates correct combinations for 2/3 system', () => {
    const bets = [2.0, 2.0, 2.0];
    const systemSize = 2;
    const result = getCombinations(bets, systemSize);
    const expected = [
      [2.0, 2.0],
      [2.0, 2.0],
      [2.0, 2.0]
    ];

    expect(result).toEqual(expected);
    expect(result.length).toBe(3);
  });

  test('generates correct combinations for 3/4 system', () => {
    const bets = [1, 2, 3, 4];
    const systemSize = 3;
    const result = getCombinations(bets, systemSize);

    const expected = [
      [1, 2, 3],
      [1, 2, 4],
      [1, 3, 4],
      [2, 3, 4]
    ];

    expect(result).toEqual(expected);
    expect(result.length).toBe(4);
  });

  test('returns empty array if systemSize is greater than bets length', () => {
    const bets = [1, 2];
    const systemSize = 3;
    const result = getCombinations(bets, systemSize);

    expect(result).toEqual([]);
  });
});
