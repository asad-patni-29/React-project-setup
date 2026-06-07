/**
 * Generic API Service Layer
 * Provides reusable methods for all HTTP operations
 */

import { AxiosResponse } from 'axios';
import apiClient from '@/middleware/apiMiddleware';
import { HttpMethodType } from '@/enums/HttpMethodType';
import { ApiRequestConfig } from '@/types';

/**
 * Generic API caller method
 * @param method - HTTP method type
 * @param config - Request configuration
 */
const makeApi = async <T = unknown>(
  method: HttpMethodType,
  config: ApiRequestConfig
): Promise<AxiosResponse<T>> => {
  const { URL, params, data, headers } = config;

  switch (method) {
    case HttpMethodType.GET:
      return apiClient.get<T>(URL, { params, headers });

    case HttpMethodType.POST:
      return apiClient.post<T>(URL, data, { params, headers });

    case HttpMethodType.PUT:
      return apiClient.put<T>(URL, data, { params, headers });

    case HttpMethodType.PATCH:
      return apiClient.patch<T>(URL, data, { params, headers });

    case HttpMethodType.DELETE:
      return apiClient.delete<T>(URL, { params, headers });

    default:
      throw new Error(`Unsupported HTTP method: ${method}`);
  }
};

/**
 * GET Request
 * @param config - Request configuration with URL and optional params
 */
export const GET = <T = unknown>(config: ApiRequestConfig): Promise<AxiosResponse<T>> => {
  return makeApi<T>(HttpMethodType.GET, config);
};

/**
 * POST Request
 * @param config - Request configuration with URL and data
 */
export const POST = <T = unknown>(config: ApiRequestConfig): Promise<AxiosResponse<T>> => {
  return makeApi<T>(HttpMethodType.POST, config);
};

/**
 * PUT Request
 * @param config - Request configuration with URL and data
 */
export const PUT = <T = unknown>(config: ApiRequestConfig): Promise<AxiosResponse<T>> => {
  return makeApi<T>(HttpMethodType.PUT, config);
};

/**
 * PATCH Request
 * @param config - Request configuration with URL and data
 */
export const PATCH = <T = unknown>(config: ApiRequestConfig): Promise<AxiosResponse<T>> => {
  return makeApi<T>(HttpMethodType.PATCH, config);
};

/**
 * DELETE Request
 * @param config - Request configuration with URL
 */
export const DELETE = <T = unknown>(config: ApiRequestConfig): Promise<AxiosResponse<T>> => {
  return makeApi<T>(HttpMethodType.DELETE, config);
};
