import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';

export const VIEW_STORAGE_KEY = 'portfolio_view_mode_v2';
export const VIEW_QUERY_PARAM = 'view';
export const DEFAULT_VIEW = 'editorial';
export const VIEW_MODES = ['workbench', 'editorial'];

const ViewModeContext = createContext(null);

const isViewMode = (value) => value === 'workbench' || value === 'editorial';

export const readViewMode = () => {
  if (typeof window === 'undefined') return DEFAULT_VIEW;
  const query = new URLSearchParams(window.location.search).get(VIEW_QUERY_PARAM);
  if (isViewMode(query)) return query;
  try {
    const stored = window.localStorage.getItem(VIEW_STORAGE_KEY);
    if (isViewMode(stored)) return stored;
  } catch {
    // private mode / blocked storage
  }
  return DEFAULT_VIEW;
};

const writeUrl = (mode, { preserveHash = true } = {}) => {
  const url = new URL(window.location.href);
  url.searchParams.set(VIEW_QUERY_PARAM, mode);
  const hash = preserveHash ? url.hash : '';
  const next = `${url.pathname}${url.search}${hash}`;
  window.history.replaceState(null, '', next);
};

const persist = (mode, options) => {
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, mode);
  } catch {
    // ignore
  }
  writeUrl(mode, options);
};

export const ViewModeProvider = ({ children }) => {
  const [mode, setModeState] = useState(readViewMode);

  useLayoutEffect(() => {
    persist(mode, { preserveHash: true });
  }, [mode]);

  const setMode = useCallback((next) => {
    if (!isViewMode(next) || next === mode) return;
    persist(next, { preserveHash: false });
    setModeState(next);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    });
  }, [mode]);

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>;
};

export const useViewMode = () => {
  const value = useContext(ViewModeContext);
  if (!value) throw new Error('useViewMode must be used inside ViewModeProvider');
  return value;
};
