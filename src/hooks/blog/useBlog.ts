// hooks/blog/useBlog.ts
import { useQuery } from '@tanstack/react-query';
import { getBlogPage, getMediaUrl, getBlogPosts } from '../../services/blog/blogService';
import type { BlogPageACF, BlogPost } from '../../types/blog/blog';
import WP_IDS from '../../config/wordpressIds';

interface UseBlogReturn {
  pageInfo: BlogPageACF | null;
  heroImage: string;
  posts: BlogPost[];
  isLoading: boolean;
  isError: boolean;
}

function useBlog(lang: 'es' | 'en' = 'es'): UseBlogReturn {
  const pageId = lang === 'en' ? WP_IDS.blogPageIdEn : WP_IDS.blogPageIdEs;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['blog', lang],
    queryFn: async () => {
      const [acf, blogPosts] = await Promise.all([
        getBlogPage(pageId),
        getBlogPosts(lang),
      ]);
      const heroImage = await getMediaUrl(acf.hero.background_image);
      return { pageInfo: acf, heroImage, posts: blogPosts };
    },
  });

  return {
    pageInfo: data?.pageInfo ?? null,
    heroImage: data?.heroImage ?? '',
    posts: data?.posts ?? [],
    isLoading,
    isError,
  };
}

export default useBlog;