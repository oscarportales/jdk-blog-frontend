// hooks/useFooterMenus.ts
import { useQuery } from '@tanstack/react-query';
import API_URL from '../config/api';
import WP_IDS from '../config/wordpressIds';

export interface FooterMenuItem {
id: number;
title: { rendered: string };
url: string;
}

export interface FooterColumn {
title: string;
items: FooterMenuItem[];
}

async function fetchMenuItems(menuId: number): Promise<FooterMenuItem[]> {
const res = await fetch(`${API_URL}/menu-items?menus=${menuId}&per_page=100`);
return res.json();
}

const columnTitles = {
es: ['Soporte Técnico', 'Contáctanos', 'Aliados', 'Blog'],
en: ['Technical Support', 'Contact Us', 'Allies', 'Blog'],
};

function useFooterMenus(lang: 'es' | 'en') {
const ids = lang === 'es'
    ? [WP_IDS.footerMenus.col1Es, WP_IDS.footerMenus.col2Es, WP_IDS.footerMenus.col3Es, WP_IDS.footerMenus.col4Es]
    : [WP_IDS.footerMenus.col1En, WP_IDS.footerMenus.col2En, WP_IDS.footerMenus.col3En, WP_IDS.footerMenus.col4En];

const { data } = useQuery<FooterColumn[]>({
    queryKey: ['footer-menus', lang],
    queryFn: async () => {
const results = await Promise.all(ids.map(fetchMenuItems));
return results.map((items, i) => ({
        title: columnTitles[lang][i],
        items,
    }));
    },
    staleTime: 1000 * 60 * 10,
});

return { footerColumns: data ?? [] };
}

export default useFooterMenus;