import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";
const API_URL = import.meta.env.VITE_API_URL;

export class AppError extends Error {
  public readonly status: number | null;
  public readonly code?: string | number;

  constructor(message: string, status: number | null, code?: string | number) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

export const client = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json, text/plain, */*",
  },
});

const request = <T>(options: AxiosRequestConfig): Promise<T> => {
  const onSuccess = (response: AxiosResponse) => {
    console.log(`response in axios`, response);
    const { data } = response;

    return data;
  };

  const onError = (error: unknown) => {
    console.log(`error in axios: `, error);
    if (axios.isAxiosError(error)) {
      throw new AppError(
        error.response?.data?.error?.message ?? error.message,
        error.response?.status ?? null,
        error.response?.data?.error?.code,
      );
    }
    throw error;
  };
  return client(options).then(onSuccess).catch(onError);
};

export default request;
