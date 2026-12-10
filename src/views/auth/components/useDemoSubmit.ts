import { useCallback, useEffect, useRef, useState } from "react";

/**
 * There is no backend yet, so auth actions simulate a short request,
 * show a loading state, then run `then` (usually a navigation).
 */
export const useDemoSubmit = (delay = 700) => {
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const submit = useCallback(
    (then: () => void) => {
      setLoading(true);
      timer.current = window.setTimeout(() => {
        setLoading(false);
        then();
      }, delay);
    },
    [delay],
  );

  return { loading, submit };
};
