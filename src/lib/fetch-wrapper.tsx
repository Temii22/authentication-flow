"use client";
import { useState, useEffect } from "react";

const useFetch = <T = unknown,>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const result = (await response.json()) as T;
        setData(result);
      } catch (error) {
        setError(error as Error);
      }
    };

    fetchData();
  }, [url]);

  return [data, error];
};

export default useFetch;
