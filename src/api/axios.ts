import axios, { type AxiosRequestConfig } from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const client = (() => {
  return axios.create({
    baseURL: API_URL,
    headers: {
      Accept: "application/json, text/plain, */*",
    },
  });
})();

const request = async (options: AxiosRequestConfig) => {
  return client(options);
};

export default request;
