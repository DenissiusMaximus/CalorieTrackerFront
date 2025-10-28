import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_GRAPHQL_API_URL,
});

export const axiosGraph = async <T = void>(
  query: string,
  variables: Record<string, any>
): Promise<T> => {
  const response = await axiosInstance.post<T>("", {
    query,
    variables,
  });

  return response.data;
};

export default axiosInstance;
