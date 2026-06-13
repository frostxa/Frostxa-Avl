import { useEffect, useState } from 'react';
import { loadStorage, saveStorage } from '../utils/storage';

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => loadStorage(key, initial));
  useEffect(() => saveStorage(key, value), [key, value]);
  return [value, setValue] as const;
}
