// types/blog.ts

export interface HeroData {
  title: string;
  description: string;
  background_image: number;
}

export interface FeaturesData {
  title: string;
}

export interface BlogPageACF {
  hero: HeroData;
  features: FeaturesData;
}

export interface BlogPost {
  id: number;
  link: string;
  title: { rendered: string };
  acf: { subtitle: string };
  _embedded?: {
    'wp:featuredmedia'?: { source_url: string }[];
  };
}

// Theme Settings
export interface ThemeHeader {
  brand_mobile: string;
  brand_desktop: string;
  brand_mobile_v2: string;
  brand_desktop_v2: string;
  button_text: {
    title: string;
    url: string;
    target: string;
  };
  button_text_es?: {
    title: string;
    url: string;
    target: string;
  };
}

export interface ThemeFooterLinks {
  whatsapp_url?: string;
  instagram_url?: string;
  facebook_url?: string;
  linkedin_url?: string;
  youtube_url?: string;
}

export interface ThemeFooter {
  mobile: string;
  desktop: string;
  text_primary_button: string;
  text_secondary_button: string;
  text_primary_button_es: string;
  text_secondary_button_es: string;
  copyright?: string;
  links?: ThemeFooterLinks;
}

export interface ThemeSettings {
  header: ThemeHeader;
  footer: ThemeFooter;
}