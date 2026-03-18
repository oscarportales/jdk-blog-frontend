// pages/Price.tsx
import Layout from '../components/Layout';
import usePricePage from '../hooks/price/usePricePage';
import { useLangStore } from '../store/useLangStore';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Price() {
  const { lang } = useLangStore();
  const { pageData } = usePricePage(lang);
  const navigate = useNavigate();

  // Cuando cambia el idioma, navega a la URL de la traducción sin recargar
  useEffect(() => {
    if (!pageData) return;
    const translation = pageData.translations[lang];
    if (translation) {
      const path = new URL(translation.link).pathname;
      if (window.location.pathname !== path) {
        navigate(path, { replace: true });
      }
    }
  }, [lang, pageData, navigate]);

  if (!pageData) return null;

  const { form } = pageData;

  return (
    <Layout>
      <div className="max-w-[1400px] mx-auto px-12 md:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Texto */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#1a3a6b] mb-4">
              {form.title}
            </h1>
            <p className="text-gray-600 text-lg">
              {form.description}
            </p>
          </div>

          {/* Imagen responsive */}
          <div>
            <picture>
              <source media="(min-width: 1024px)" srcSet={form.desktop_image} />
              <source media="(min-width: 768px)" srcSet={form.tablet_image} />
              <img
                src={form.mobile_image}
                alt={form.title}
                className="w-full h-auto rounded-lg"
              />
            </picture>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default Price;