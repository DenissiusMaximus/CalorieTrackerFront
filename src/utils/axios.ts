import axios from "axios";
import type { GraphQLResponse } from "./types";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GRAPHQL_API_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("_at");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const axiosGraph = async <T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> => {
  const response = await axiosInstance.post<GraphQLResponse<T>>("", {
    query,
    variables,
  });

  if (response.data.errors && response.data.errors.length > 0) {
    throw new Error(response.data.errors[0].message || "GraphQL error");
  }

  return response.data.data;
};

export default axiosInstance;
