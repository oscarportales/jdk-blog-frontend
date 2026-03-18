// services/blogService.ts
import API_URL from '../../config/api';
import type { BlogPageACF, BlogPost } from '../../types/blog/blog';

export async function getBlogPage(pageId: number): Promise<BlogPageACF> {
  const res = await fetch(`${API_URL}/pages/${pageId}`);
  const data = await res.json();
  return data.acf;
}

export async function getMediaUrl(imageId: number): Promise<string> {
  const res = await fetch(`${API_URL}/media/${imageId}`);
  const data = await res.json();
  return data.source_url;
}

export async function getBlogPosts(lang: 'es' | 'en' = 'es'): Promise<BlogPost[]> {
  const res = await fetch(`${API_URL}/posts?_embed&acf_format=standard&per_page=100`);
  const data: BlogPost[] = await res.json();

  return data.filter(post => {
    const isEnglish = post.link?.includes('/en/');
    return lang === 'en' ? isEnglish : !isEnglish;
  }).slice(0, 9);
}