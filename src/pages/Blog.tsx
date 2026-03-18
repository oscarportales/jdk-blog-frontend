// pages/Blog.tsx
import Layout from '../components/Layout';
import Hero from '../components/blog/Hero';
import PostCard from '../components/blog/PostCard';
import useBlog from '../hooks/blog/useBlog';
import { useLangStore } from '../store/useLangStore';
import usePageTranslations from '../hooks/usePageTranslations';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import WP_IDS from '../config/wordpressIds';

function Blog() {
  const { lang } = useLangStore();
  const { pageInfo, heroImage, posts } = useBlog(lang);
  const navigate = useNavigate();

  const pageId = lang === 'es' ? WP_IDS.blogPageIdEs : WP_IDS.blogPageIdEn;
  const { translations } = usePageTranslations(pageId);

  // Cuando cambia el idioma, navega a la URL de la traducción sin recargar
  useEffect(() => {
    if (!translations[lang]) return;
    const path = new URL(translations[lang]!.link).pathname;
    if (window.location.pathname !== path) {
      navigate(path, { replace: true });
    }
  }, [lang, translations, navigate]);

  return (
    <Layout>
      {pageInfo && (
        <>
          <Hero
            title={pageInfo.hero.title}
            description={pageInfo.hero.description}
            backgroundImage={heroImage}
          />

          {pageInfo.features?.title && (
            <h2 className="block w-full text-center text-[28px] md:text-[36px] font-semibold leading-[1.3] text-black px-6 pt-12 pb-[80px] max-w-[1200px] mx-auto">
              {pageInfo.features.title}
            </h2>
          )}

          <div className="max-w-6xl mx-auto px-6 pb-12">
            {posts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {posts.map(post => (
                  <PostCard
                    key={post.id}
                    imagen={post._embedded?.['wp:featuredmedia']?.[0]?.source_url}
                    titulo={post.title?.rendered}
                    subtitulo={post.acf?.subtitle}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </Layout>
  );
}

export default Blog;