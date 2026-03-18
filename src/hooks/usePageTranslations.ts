// hooks/usePageTranslations.ts
import { useQuery } from '@tanstack/react-query';
import API_URL from '../config/api';

interface Translation {
  id: number;
  link: string;
}

interface PageTranslations {
  es?: Translation;
  en?: Translation;
}

async function fetchTranslations(pageId: number): Promise<PageTranslations> {
  const res = await fetch(`${API_URL}/pages/${pageId}`);
  const data = await res.json();
  return data.translations ?? {};
}

function usePageTranslations(pageId: number) {
  const { data } = useQuery<PageTranslations>({
    queryKey: ['translations', pageId],
    queryFn: () => fetchTranslations(pageId),
    staleTime: 1000 * 60 * 10,
  });

  return { translations: data ?? {} };
}

export default usePageTranslations;