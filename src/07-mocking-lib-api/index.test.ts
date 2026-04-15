// Uncomment the code below and write your tests
import axios from 'axios';
import { THROTTLE_TIME, throttledGetDataFromApi } from './index';

jest.mock('axios', () => ({
  create: jest.fn(),
}));

describe('throttledGetDataFromApi', () => {
  const mockedCreate = axios.create as jest.Mock;
  let mockInstance: { get: jest.Mock };

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();

    mockInstance = { get: jest.fn().mockResolvedValue({ data: 'success' }) };
    (axios.create as jest.Mock).mockReturnValue(mockInstance);
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('/test');
    expect(mockedCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const somePath = '/test-path/123';
    jest.advanceTimersByTime(THROTTLE_TIME);
    await throttledGetDataFromApi(somePath);
    expect(mockInstance.get).toHaveBeenCalledWith('/test-path/123');
  });

  test('should return response data', async () => {
    const expectedData = 'success';
    const somePath = '/test-path/123';
    const result = await throttledGetDataFromApi(somePath);
    expect(result).toBe(expectedData);
  });
});
