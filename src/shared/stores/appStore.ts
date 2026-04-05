/** Global app context — selected account/project/level filters. Persisted to localStorage. */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  selectedAccountId: string | null;
  selectedProjectId: string | null;
  selectedLevelId: string | null;
  setAccount: (id: string | null) => void;
  setProject: (id: string | null) => void;
  setLevel: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedAccountId: null,
      selectedProjectId: null,
      selectedLevelId: null,
      setAccount: (id) => set({ selectedAccountId: id, selectedProjectId: null, selectedLevelId: null }),
      setProject: (id) => set({ selectedProjectId: id, selectedLevelId: null }),
      setLevel:   (id) => set({ selectedLevelId: id }),
    }),
    { name: 'pidima-app-context' }
  )
);
