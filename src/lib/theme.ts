import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeState {
  mode: 'light' | 'dark'
  toggle: () => void
}

export const useTheme = create<ThemeState>()(
  persist(
    (set) => ({
      mode: 'light',
      toggle: () => set((state) => ({ 
        mode: state.mode === 'light' ? 'dark' : 'light' 
      })),
    }),
    { name: 'theme-storage' }
  )
)