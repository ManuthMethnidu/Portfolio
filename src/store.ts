import { create } from 'zustand';

interface CursorState {
  active: boolean;
  type: 'default' | 'project' | 'button';
  projectId: string | null;
  setCursorState: (state: Partial<CursorState>) => void;
}

export const useCursorStore = create<CursorState>((set) => ({
  active: false,
  type: 'default',
  projectId: null,
  setCursorState: (state) => set((prev) => ({ ...prev, ...state })),
}));
