// hooks/useMenu.ts
import { useQuery } from '@tanstack/react-query';
import { getMenuItems } from '../services/menuService';
import type { MenuItem } from '../types/menu/menu';
import WP_IDS from '../config/wordpressIds';
import API_URL from '../config/api';

const WP_BASE = API_URL.replace('/wp-json/wp/v2', '');

function useMenu(lang: 'es' | 'en' = 'es') {
  const menuId = lang === 'en' ? WP_IDS.menuIdEn : WP_IDS.menuIdEs;

  const { data: menuItems = [] } = useQuery<MenuItem[]>({
    queryKey: ['menu', lang],
    queryFn: async () => {
      const items = await getMenuItems(menuId);
      return items
        .sort((a, b) => a.menu_order - b.menu_order)
        .map(item => ({
          ...item,
          url: item.url.startsWith(WP_BASE)
            ? item.url.replace(WP_BASE, '')
            : item.url,
        }));
    },
  });

  return { menuItems };
}

export default useMenu;