// Uncomment the code below and write your tests
import { Action, simpleCalculator } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  //add
  { a: 1, b: -1, action: Action.Add, expected: 0 },
  { a: 3.5, b: 2.5, action: Action.Add, expected: 6 },
  //subtract
  { a: 7, b: 3, action: Action.Subtract, expected: 4 },
  { a: 1, b: -1, action: Action.Subtract, expected: 2 },
  { a: -3, b: -2, action: Action.Subtract, expected: -1 },
  //multiply
  { a: 2.5, b: 3, action: Action.Multiply, expected: 7.5 },
  { a: 1, b: -1, action: Action.Multiply, expected: -1 },
  { a: -3, b: -2, action: Action.Multiply, expected: 6 },
  //divide
  { a: 7.5, b: 3, action: Action.Divide, expected: 2.5 },
  { a: 13, b: -1, action: Action.Divide, expected: -13 },
  { a: -8, b: -2, action: Action.Divide, expected: 4 },
  //exponentiate
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 9, b: 0.5, action: Action.Exponentiate, expected: 3 },
  { a: 243, b: 0.2, action: Action.Exponentiate, expected: 3 },
  //invalid action
  { a: 2, b: 3, action: 'invalidAction', expected: null },
  //invalid arguments
  { a: undefined, b: 3, action: Action.Divide, expected: null },
  { a: 6.7, b: '44', action: Action.Divide, expected: null },
  { a: 2, b: BigInt(6), action: Action.Divide, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'return `expected` to each `a`, `b` and `action`',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
