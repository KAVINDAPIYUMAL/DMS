'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Shared toast notification state hook with automatic dismissal.
 */
export function useToast(durationMs = 3500) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (msg: string) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setToastMessage(msg);
      timerRef.current = setTimeout(() => {
        setToastMessage(null);
      }, durationMs);
    },
    [durationMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { toastMessage, showToast };
}
