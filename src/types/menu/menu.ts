// types/menu.ts

export interface MenuItem {
  id: number;
  title: { rendered: string };
  url: string;
  parent: number | string;
  menu_order: number;
}