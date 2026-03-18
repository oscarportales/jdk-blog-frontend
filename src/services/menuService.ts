// services/menuService.ts
import API_URL from '../config/api';
import type { MenuItem } from '../types/menu/menu';

export async function getMenuItems(menuId: number): Promise<MenuItem[]> {
  const res = await fetch(`${API_URL}/menu-items?menus=${menuId}`);
  const data = await res.json();
  return data;
}