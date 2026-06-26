import { useState } from "react";

type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type RequestOptions = {
  method?: ApiMethod;
  body?: unknown;
  headers?: HeadersInit;
};

// const API_GQL_URL = import.meta.env.VITE_GQL_URL ?? "";
const API_SERVER_URL = import.meta.env.VITE_SERVER_URL ?? "";
console.log(API_SERVER_URL, 'API_SERVER_URL');

export function useApi<T = unknown>() {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const request = async (endpoint: string, options: RequestOptions = {}) => {
    const { method = "GET", body, headers } = options;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_SERVER_URL}${endpoint}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.message || "API request failed");
      }

      setData(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, request };
}

// export function useGet<T = unknown>(endpoint: string, options: Omit<RequestOptions, "method"> = {}) {
// const [data, setData]=useState<T | null>(null)
// const [error, setError]=useState<string | null>(null)
// const [loading, setLoading]=useState<boolean>(false) 
// setLoading(true)
// setError(null)

// const response = await fetch(`${API_SERVER_URL}${endpoint}`, {
//   method: "GET",
//   headers: {

// }