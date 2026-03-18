// hooks/price/usePricePage.ts
import { useQuery } from '@tanstack/react-query';
import API_URL from '../../config/api';
import WP_IDS from '../../config/wordpressIds';
import type { PricePageData } from '../../types/price/price';

async function fetchPricePage(lang: 'es' | 'en'): Promise<PricePageData> {
  const id = lang === 'es' ? WP_IDS.pricePageIdEs : WP_IDS.pricePageIdEn;
  const res = await fetch(`${API_URL}/pages/${id}?acf_format=standard`);
  const data = await res.json();
  return {
    form: data.acf.form,
    translations: data.translations ?? {},
  };
}

function usePricePage(lang: 'es' | 'en') {
  const { data } = useQuery<PricePageData>({
    queryKey: ['price-page', lang],
    queryFn: () => fetchPricePage(lang),
    staleTime: 1000 * 60 * 10,
  });

  return { pageData: data ?? null };
}

export default usePricePage;