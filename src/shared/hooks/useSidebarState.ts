'use client';

/** Persists sidebar collapsed/expanded state to localStorage. */

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'pidima-sidebar-collapsed';

export function useSidebarState() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) setCollapsed(stored === 'true');
  }, []);

  function toggle() {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  }

  return { collapsed, toggle };
}
