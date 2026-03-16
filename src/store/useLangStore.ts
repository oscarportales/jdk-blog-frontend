import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LangStore {
  lang: 'es' | 'en';
  setLang: (lang: 'es' | 'en') => void;
}

export const useLangStore = create<LangStore>()(
  persist(
    (set) => ({
      lang: 'es',
      setLang: (lang) => set({ lang }),
    }),
    { name: 'lang' } 
  )
);