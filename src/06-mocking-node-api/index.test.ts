// Uncomment the code below and write your tests

import {
  doStuffByInterval,
  doStuffByTimeout,
  readFileAsynchronously,
} from './index';
import path from 'node:path';
import * as fs from 'fs';
import * as fsPromises from 'fs/promises';

jest.mock('fs', () => ({
  ...jest.requireActual('fs'),
  existsSync: jest.fn(),
}));

jest.mock('fs/promises', () => ({
  ...jest.requireActual('fs/promises'),
  readFile: jest.fn(),
}));

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const testFunction = jest.fn();
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');
    doStuffByTimeout(testFunction, 1000);
    expect(setTimeoutSpy).toHaveBeenCalledWith(testFunction, 1000);
  });

  test('should call callback only after timeout', () => {
    const testFunction = jest.fn();

    doStuffByTimeout(testFunction, 1000);
    expect(testFunction).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1000);
    expect(testFunction).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const testFunction = jest.fn();
    const setIntervalSpy = jest.spyOn(global, 'setInterval');
    doStuffByInterval(testFunction, 1000);
    expect(setIntervalSpy).toHaveBeenCalledWith(testFunction, 1000);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const testFunction = jest.fn();

    doStuffByInterval(testFunction, 1000);
    expect(testFunction).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1000);
    expect(testFunction).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(1000);
    expect(testFunction).toHaveBeenCalledTimes(2);

    jest.advanceTimersByTime(3000);
    expect(testFunction).toHaveBeenCalledTimes(5);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const spy = jest.spyOn(path, 'join').mockReturnValue('fake-path');
    (fs.existsSync as jest.Mock).mockReturnValue(false);

    await readFileAsynchronously('test.txt');
    expect(spy).toHaveBeenCalledWith(__dirname, 'test.txt');
  });

  test('should return null if file does not exist', async () => {
    jest.spyOn(path, 'join').mockReturnValue('fake-path');
    (fs.existsSync as jest.Mock).mockReturnValue(false);
    const result = await readFileAsynchronously('test.txt');
    expect(result).toBeNull();
  });

  test('should return file content if file exists', async () => {
    jest.spyOn(path, 'join').mockReturnValue('fake-path');
    (fs.existsSync as jest.Mock).mockReturnValue(true);

    const mockedReadFile = fsPromises.readFile as jest.MockedFunction<
      typeof fsPromises.readFile
    >;
    mockedReadFile.mockResolvedValue(Buffer.from('Node.js'));
    const result = await readFileAsynchronously('test.txt');
    expect(result).toBe('Node.js');
  });
});
