import { useEffect, useRef, useState } from "react";
import API from "../services/api";

const SLOW_AFTER_MS = 4000;
const RETRIES = 3;

/**
 * Loads a resource from the API and reports when the request is slow.
 * The demo API runs on a free instance that sleeps when idle, so the first
 * request can take up to a minute while it wakes up.
 */
export function useApiResource(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [slow, setSlow] = useState(false);
  const attempt = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const slowTimer = setTimeout(() => !cancelled && setSlow(true), SLOW_AFTER_MS);

    const load = () =>
      API.get(path, { timeout: 60000 })
        .then((res) => !cancelled && setData(res.data))
        .catch((err) => {
          if (cancelled) return;
          const status = err.response?.status;
          if (status === 404) return setError("not-found");
          if (attempt.current < RETRIES) {
            attempt.current += 1;
            return setTimeout(load, 3000);
          }
          setError("unavailable");
        })
        .finally(() => clearTimeout(slowTimer));

    load();
    return () => {
      cancelled = true;
      clearTimeout(slowTimer);
    };
  }, [path]);

  return { data, error, loading: data === null && !error, slow };
}
