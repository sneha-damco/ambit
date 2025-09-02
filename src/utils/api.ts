import axios, { AxiosRequestConfig } from 'axios';

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

const makeRequest = async (
  axiosInstance: any,
  method: string,
  url: string,
  dataOrParams: any = {},
  config: AxiosRequestConfig = {}
) => {
  if (method === 'get') {
    return axiosInstance.get(url, {
      ...config,
      params: dataOrParams, // this is where query params go
    });
  } else {
    return axiosInstance[method](url, dataOrParams, config);
  }
};


export const getRequest = (
  url: string,
  params: Record<string, any> = {},
  config: AxiosRequestConfig = {}
) => makeRequest(axiosInstance, 'get', url, params, config);
export const postRequest = (url: string, data = {}, config: AxiosRequestConfig = {}) =>
  makeRequest(axiosInstance, 'post', url, data, config);
export const putRequest = (url: string, data = {}, config: AxiosRequestConfig = {}) =>
  makeRequest(axiosInstance, 'put', url, data, config);
export const deleteRequest = (url: string, data = {}, config: AxiosRequestConfig = {}) =>
  makeRequest(axiosInstance, 'delete', url, data, config);
