import { useState, useCallback, useRef, useEffect } from "react";

const useRequest = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  // Cleanup function to abort ongoing requests
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const fetchData = useCallback(async (url, options = {}) => {
    // Abort previous request if exists
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new AbortController
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    // Default options
    const defaultOptions = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
      signal, // Add abort signal
    };

    // Remove Content-Type for FormData (browser will set it automatically)
    if (options.body instanceof FormData) {
      delete defaultOptions.headers["Content-Type"];
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, defaultOptions);

      // Check if response is ok
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      // Check if response has content
      const contentType = response.headers.get("content-type");
      let result;

      if (contentType && contentType.includes("application/json")) {
        result = await response.json();
      } else if (contentType && contentType.includes("text/")) {
        result = await response.text();
      } else {
        result = await response.blob();
      }

      setData(result);
      return result;
    } catch (err) {
      // Ignore abort errors
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong");
      }
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Convenience methods
  const get = useCallback(
    async (url, headers = {}) => {
      return fetchData(url, {
        method: "GET",
        headers,
      });
    },
    [fetchData],
  );

  const post = useCallback(
    async (url, body, headers = {}) => {
      headers = { ...headers, "Content-Type": "application/json" };
      return fetchData(url, {
        method: "POST",
        headers,
        body: body instanceof FormData ? body : JSON.stringify(body),
      });
    },
    [fetchData],
  );

  const put = useCallback(
    async (url, body, headers = {}) => {
      return fetchData(url, {
        method: "PUT",
        headers,
        body: body instanceof FormData ? body : JSON.stringify(body),
      });
    },
    [fetchData],
  );

  const patch = useCallback(
    async (url, body, headers = {}) => {
      return fetchData(url, {
        method: "PATCH",
        headers,
        body: body instanceof FormData ? body : JSON.stringify(body),
      });
    },
    [fetchData],
  );

  const del = useCallback(
    async (url, headers = {}) => {
      return fetchData(url, {
        method: "DELETE",
        headers,
      });
    },
    [fetchData],
  );

  // Reset state
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    fetchData, // Generic fetch method
    get, // GET method
    post, // POST method
    put, // PUT method
    patch, // PATCH method
    del, // DELETE method
    reset, // Reset state
  };
};

export default useRequest;
