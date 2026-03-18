// types/price/price.ts

export interface PriceForm {
  title: string;
  description: string;
  mobile_image: string;
  tablet_image: string;
  desktop_image: string;
}

export interface PricePageData {
  form: PriceForm;
  translations: {
    es?: { id: number; link: string };
    en?: { id: number; link: string };
  };
}