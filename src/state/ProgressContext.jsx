import { createContext, useContext, useReducer, useEffect } from 'react';
import { progressReducer, initialState } from './progressReducer';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, dispatch] = useReducer(progressReducer, initialState);

  // Load saved progress on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bp_ap_progress_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'LOAD_SAVED', saved: parsed });
      }
    } catch (_) { /* ignore */ }
  }, []);

  return (
    <ProgressContext.Provider value={{ state, dispatch }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
