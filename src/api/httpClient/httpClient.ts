import axios from 'axios';
import type { AxiosResponse, AxiosError } from 'axios';
import { createErrorResult, createSuccessResult } from './resultContainer';

export const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  validateStatus(status) {
    return ![401, 405, 408, 429].includes(status) && status < 500;
  },
});

httpClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Превращаем результат в контейнер результата
    if (response.status >= 400) {
      const errorResult = createErrorResult(
        {
          statusCode: response.status,
          message:
            response.data.message ?? response.data ?? response.statusText,
        },
        response
      );
      return Promise.reject(errorResult);
    }

    response.data = createSuccessResult(response.data, response);

    return response;
  },
  (error: AxiosError) => {
    const errorResult = createErrorResult(
      {
        statusCode: error.response?.status || 0,
        message: error.message,
      },
      error.response
    );
    throw Promise.reject(errorResult);
  }
);
