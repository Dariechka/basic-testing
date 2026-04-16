// Uncomment the code below and write your tests
import {
  BankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
  TransferFailedError,
} from './index';
import lodash from 'lodash';

jest.mock('lodash');

describe('BankAccount', () => {
  let myBankAccount: BankAccount;

  beforeEach(() => {
    myBankAccount = new BankAccount(1000);
    jest.clearAllMocks();
  });

  test('should create account with initial balance', () => {
    expect(myBankAccount.getBalance()).toBe(1000);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => myBankAccount.withdraw(2000)).toThrow(InsufficientFundsError);
    expect(() => myBankAccount.withdraw(1001)).toThrow('Insufficient funds');
  });

  test('should throw error when transferring more than balance', () => {
    expect(() => myBankAccount.transfer(2000, new BankAccount(0))).toThrow(
      InsufficientFundsError,
    );
    expect(() => myBankAccount.transfer(1001, new BankAccount(0))).toThrow(
      `Insufficient funds: cannot withdraw more than ${myBankAccount.getBalance()}`,
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => myBankAccount.transfer(200, myBankAccount)).toThrow(
      TransferFailedError,
    );
    expect(() => myBankAccount.transfer(200, myBankAccount)).toThrow(
      'Transfer failed',
    );
  });

  test('should deposit money', () => {
    const result = myBankAccount.deposit(100);
    expect(result).toBe(myBankAccount);
    expect(result.getBalance()).toBe(1100);
  });

  test('should withdraw money', () => {
    const result = myBankAccount.withdraw(100);
    expect(result).toBe(myBankAccount);
    expect(result.getBalance()).toBe(900);
  });

  test('should transfer money', () => {
    const targetAccount = new BankAccount(0);
    const result = myBankAccount.transfer(100, targetAccount);
    expect(result).toBe(myBankAccount);
    expect(result.getBalance()).toBe(900);
    expect(targetAccount.getBalance()).toBe(100);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const mocked = lodash.random as jest.MockedFunction<typeof lodash.random>;
    mocked.mockReturnValueOnce(75).mockReturnValueOnce(1);
    const result = await myBankAccount.fetchBalance();

    expect(result).toBe(75);
    expect(mocked).toHaveBeenCalledTimes(2);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const mocked = lodash.random as jest.MockedFunction<typeof lodash.random>;
    mocked.mockReturnValueOnce(42).mockReturnValueOnce(1);
    await myBankAccount.synchronizeBalance();
    expect(myBankAccount.getBalance()).toBe(42);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const mocked = lodash.random as jest.MockedFunction<typeof lodash.random>;
    mocked.mockReturnValueOnce(100500).mockReturnValueOnce(0);
    try {
      await myBankAccount.synchronizeBalance();
    } catch (error) {
      expect(error).toBeInstanceOf(SynchronizationFailedError);
      expect((error as Error).message).toBe('Synchronization failed');
    }
    expect(myBankAccount.getBalance()).toBe(1000);
  });
});
