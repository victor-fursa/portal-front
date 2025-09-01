import { useEffect, useState, useRef } from 'react';
import {fetchDocumentation} from "@actions/documentation.js";

export function useDocumentation() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const loadedRef = useRef(false); // simple in-memory cache per mount tree

    useEffect(() => {
        if (loadedRef.current) return;
        const ac = new AbortController();
        setLoading(true);
        fetchDocumentation()
            .then(json => {
                setData(json);
                loadedRef.current = true;
            })
            .catch(err => {
                if (err.name !== 'AbortError') setError(err);
            })
            .finally(() => setLoading(false));
        return () => ac.abort();
    }, []);

    return { documentation: data ?? [], loading, error };
}