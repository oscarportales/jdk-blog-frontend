import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LangStore {
  lang: 'es' | 'en';
  setLang: (lang: 'es' | 'en', redirectUrl?: string) => void;
}

export const useLangStore = create<LangStore>()(
  persist(
    (set) => ({
      lang: 'es',
      setLang: (lang, redirectUrl) => {
        set({ lang });
        if (redirectUrl) {
          const path = new URL(redirectUrl).pathname;
          window.location.href = path;
        }
      },
    }),
    { name: 'lang' }
  )
);