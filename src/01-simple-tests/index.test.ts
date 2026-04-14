// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 3, action: Action.Add })).toBe(5);
    expect(simpleCalculator({ a: 1, b: -1, action: Action.Add })).toBe(0);
    expect(simpleCalculator({ a: 3.5, b: 2.5, action: Action.Add })).toBe(6);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 7, b: 3, action: Action.Subtract })).toBe(4);
    expect(simpleCalculator({ a: 1, b: -1, action: Action.Subtract })).toBe(2);
    expect(simpleCalculator({ a: -3, b: -2, action: Action.Subtract })).toBe(
      -1,
    );
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 2.5, b: 3, action: Action.Multiply })).toBe(
      7.5,
    );
    expect(simpleCalculator({ a: 1, b: -1, action: Action.Multiply })).toBe(-1);
    expect(simpleCalculator({ a: -3, b: -2, action: Action.Multiply })).toBe(
      6,
    );
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 7.5, b: 3, action: Action.Divide })).toBe(2.5);
    expect(simpleCalculator({ a: 13, b: -1, action: Action.Divide })).toBe(-13);
    expect(simpleCalculator({ a: -8, b: -2, action: Action.Divide })).toBe(4);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 3, action: Action.Exponentiate })).toBe(
      8,
    );
    expect(
      simpleCalculator({ a: 9, b: 0.5, action: Action.Exponentiate }),
    ).toBe(3);
    expect(
      simpleCalculator({ a: 243, b: 0.2, action: Action.Exponentiate }),
    ).toBe(3);
  });

  test('should return null for invalid action', () => {
    expect(
      simpleCalculator({ a: 2, b: 3, action: 'invalidAction' }),
    ).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(
      simpleCalculator({ a: undefined, b: 3, action: Action.Divide }),
    ).toBeNull();
    expect(
      simpleCalculator({ a: 6.7, b: '44', action: Action.Add }),
    ).toBeNull();
    expect(
      simpleCalculator({ a: null, b: BigInt(6), action: Action.Multiply }),
    ).toBeNull();
  });
});
