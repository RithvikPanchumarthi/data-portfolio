import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';

export const VIEW_STORAGE_KEY = 'portfolio_view_mode';
export const VIEW_QUERY_PARAM = 'view';
export const DEFAULT_VIEW = 'workbench';
export const VIEW_MODES = ['workbench', 'editorial'];

const SHARED_SECTIONS = new Set([
  'projects',
  'experience',
  'contact',
  'github',
  'education',
  'about',
  'pipelines',
  'main-content',
  'top',
]);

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

const writeUrl = (mode) => {
  const url = new URL(window.location.href);
  url.searchParams.set(VIEW_QUERY_PARAM, mode);
  const hash = SHARED_SECTIONS.has(url.hash.replace(/^#/, '')) ? url.hash : window.location.hash;
  const keepHash = SHARED_SECTIONS.has(hash.replace(/^#/, ''));
  const next = `${url.pathname}${url.search}${keepHash ? hash : ''}`;
  window.history.replaceState(null, '', next);
};

const persist = (mode) => {
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, mode);
  } catch {
    // ignore
  }
  writeUrl(mode);
};

const scrollAfterSwitch = (mode) => {
  const id = window.location.hash.replace(/^#/, '');
  if (id && SHARED_SECTIONS.has(id) && document.getElementById(id)) {
    document.getElementById(id).scrollIntoView();
    return;
  }
  if (id === 'workbench' && mode === 'workbench') {
    document.getElementById('workbench')?.scrollIntoView();
    return;
  }
  window.scrollTo(0, 0);
};

export const ViewModeProvider = ({ children }) => {
  const [mode, setModeState] = useState(readViewMode);

  useLayoutEffect(() => {
    persist(mode);
  }, [mode]);

  const setMode = useCallback((next) => {
    if (!isViewMode(next) || next === mode) return;
    persist(next);
    setModeState(next);
    window.requestAnimationFrame(() => scrollAfterSwitch(next));
  }, [mode]);

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);
  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>;
};

export const useViewMode = () => {
  const value = useContext(ViewModeContext);
  if (!value) throw new Error('useViewMode must be used inside ViewModeProvider');
  return value;
};
