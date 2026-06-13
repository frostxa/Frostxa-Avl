import { useCallback, useRef, useState } from 'react';
import type { ToastState } from '../components/Toast';

export function useToast() {
  const [toast, setToast] = useState<ToastState>();
  const timer = useRef<number | undefined>(undefined);

  const showToast = useCallback((next: ToastState) => {
    setToast(next);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(undefined), 2600);
  }, []);

  return { toast, showToast };
}
