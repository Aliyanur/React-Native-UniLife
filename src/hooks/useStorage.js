import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function useStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; AsyncStorage.getItem(key).then(raw => { if (active && raw !== null) setValue(JSON.parse(raw)); }).catch(() => {}).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [key]);
  const save = useCallback(async next => { setValue(next); try { await AsyncStorage.setItem(key, JSON.stringify(next)); return true; } catch { return false; } }, [key]);
  const clear = useCallback(async () => { setValue(initialValue); try { await AsyncStorage.removeItem(key); return true; } catch { return false; } }, [initialValue, key]);
  return { value, save, clear, loading };
}
