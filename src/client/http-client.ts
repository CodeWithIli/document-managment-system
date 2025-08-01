import axios, { AxiosRequestConfig } from "axios";

const Axios = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const HttpClient = {
  get: async (url: string, config?: AxiosRequestConfig) => {
    const response = await Axios.get(url, config);
    return response.data;
  },

  post: async (url: string, data: any, config?: AxiosRequestConfig) => {
    const response = await Axios.post(url, data, config);
    return response.data;
  },

  put: async (url: string, data: any, config?: AxiosRequestConfig) => {
    const response = await Axios.put(url, data, config);
    return response.data;
  },

  patch: async (url: string, data: any, config?: AxiosRequestConfig) => {
    const response = await Axios.patch(url, data, config);
    return response.data;
  },

  delete: async (url: string, config?: AxiosRequestConfig) => {
    const response = await Axios.delete(url, config);
    return response.data;
  },
};

export default HttpClient;
