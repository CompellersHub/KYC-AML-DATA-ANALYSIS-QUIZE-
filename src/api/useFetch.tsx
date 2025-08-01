import { useState, useEffect, useCallback, useRef } from "react";
import api from "./instance";


export const useFetch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const abortControllerRef:any = useRef(null);

  // Function to make the request
  const fetchData = useCallback(
    async (config:any) => {
      abortControllerRef.current = new AbortController();
      setLoading(true);
      setError(null);
      try {
        const response = await api.request(config)
        if(response.data){  
            setData(response.data);
            return response.data;
        }
      } catch (err:any) {
        // console.log('err source ==>', JSON.stringify(err,null,2))
        if (err.name === "AbortError") {
          console.log("Request was manually canceled:", err.message);
        } else {
          console.log('err--->', JSON.stringify(err,null,2))
          setError(err?.response ? err.response : err?.message);
        }
        throw err
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData]);

  // Function to manually cancel the request
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  return { data, loading, error, fetchData , cancelRequest };
};
