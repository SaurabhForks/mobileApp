import { useState, useEffect, useRef, useCallback } from 'react';

export default function useRequest(url, { method = 'GET', immediate = true, headers = {} } = {}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(immediate);
    const [error, setError] = useState(null);
    const mounted = useRef(true);

    useEffect(() => {
        return () => { mounted.current = false; };
    }, []);

    const execute = useCallback(async (body) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json', ...headers },
                body: body ? JSON.stringify(body) : undefined,
            });

            if (!res.ok) {
                const text = await res.text();
                throw new Error(`Request failed: ${res.status} ${res.statusText} - ${text}`);
            }

            const json = await res.json();
            if (mounted.current) setData(json);
            return json;
        } catch (err) {
            if (mounted.current) setError(err);
            throw err;
        } finally {
            if (mounted.current) setLoading(false);
        }
    }, [url, method, headers]);

    useEffect(() => {
        if (immediate) {
            execute().catch(() => {});
        }
    }, [immediate, execute]);

    return { execute, data, loading, error };
}