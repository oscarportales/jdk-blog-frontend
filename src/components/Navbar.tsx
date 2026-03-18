// components/Navbar.tsx
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useMenu from '../hooks/useMenu';
import { useLangStore } from '../store/useLangStore';
import useThemeSettings from '../hooks/useThemeSettings';
import '../styles/navbar.css';

function Navbar() {
  const { lang, setLang } = useLangStore();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLLIElement>(null);

  const { menuItems } = useMenu(lang);
  const { themeSettings } = useThemeSettings();

  const logoDesktop = themeSettings?.header?.brand_desktop ?? '/Logo.png';
  const logoMobile = themeSettings?.header?.brand_mobile ?? '/Logo mobile.png';

  const btnUrl = (lang === 'es' ? themeSettings?.header?.button_text_es?.url : themeSettings?.header?.button_text?.url) ?? '/contactanos';
  const btnTitle = ((lang === 'es' ? themeSettings?.header?.button_text_es?.title : themeSettings?.header?.button_text?.title) ?? (lang === 'es' ? 'REGÍSTRATE' : 'REGISTER')).toUpperCase();

  const topItems = menuItems.filter(
    (item) => item.parent === 0 || item.parent === '0'
  );

  const getChildren = (parentId: number) =>
    menuItems.filter(item => item.parent === parentId || item.parent === String(parentId));

  const getPath = (url: string) => {
    try { return new URL(url).pathname; } catch { return url; }
  };

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const isActive = (url: string) => {
    const path = getPath(url);
    return currentPath === path || currentPath.startsWith(path + '/');
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectLang = (selected: 'es' | 'en') => {
    setLang(selected);
    setLangDropdownOpen(false);
    setMobileLangOpen(false);
  };

  const toggleMobileItem = (id: number) => {
    setMobileExpanded(mobileExpanded === id ? null : id);
  };

  return (
    <nav className="navbar w-full bg-white">
      <div className="max-w-[1400px] mx-auto px-16 md:px-24 py-12 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src={logoDesktop} alt="JDK Business Hub" className="hidden md:block h-10 w-auto" />
          <img src={logoMobile} alt="JDK Business Hub" className="block md:hidden h-8 w-auto" />
        </Link>

        {/* Menú desktop */}
        <ul className="hidden md:flex items-center gap-12 list-none m-0 p-0">
          {topItems.map((item) => {
            const active = isActive(item.url);
            const children = getChildren(item.id);
            const hasChildren = children.length > 0;

            return (
              <li
                key={item.id}
                className="relative"
                onMouseEnter={() => hasChildren && setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {hasChildren ? (
                  <button
                    className={[
                      'navbar-link text-[14px] font-medium transition-colors flex items-center gap-1 bg-transparent border-none cursor-pointer p-0',
                      active ? 'text-[#1a3a6b]' : 'text-gray-700 hover:text-[#1a3a6b]',
                    ].join(' ')}
                  >
                    <span dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
                    <svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                      style={{ transform: hoveredItem === item.id ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                    >
                      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    to={getPath(item.url)}
                    className={[
                      'navbar-link text-[14px] font-medium transition-colors no-underline',
                      active ? 'text-[#1a3a6b]' : 'text-gray-700 hover:text-[#1a3a6b]',
                    ].join(' ')}
                    dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                  />
                )}

                {/* Sub-menú dropdown desktop */}
                {hasChildren && hoveredItem === item.id && (
                  <div className="absolute left-0 top-full bg-white border border-gray-200 rounded shadow-lg py-2 min-w-[200px] z-50">
                    {children.map(child => (
                      <Link
                        key={child.id}
                        to={getPath(child.url)}
                        className={[
                          'block px-4 py-2 text-sm transition-colors no-underline',
                          isActive(child.url) ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600',
                        ].join(' ')}
                        dangerouslySetInnerHTML={{ __html: child.title.rendered }}
                      />
                    ))}
                  </div>
                )}
              </li>
            );
          })}

          {/* Dropdown idioma desktop */}
          <li ref={langDropdownRef} className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 text-[14px] font-medium text-gray-700 hover:text-[#1a3a6b] transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              {lang.toUpperCase()}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                style={{ transform: langDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {langDropdownOpen && (
              <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded shadow-md py-1 min-w-[120px] z-50">
                <button onClick={() => selectLang('es')} className={`w-full text-left px-4 py-2 text-sm cursor-pointer bg-transparent border-none ${lang === 'es' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>Español</button>
                <button onClick={() => selectLang('en')} className={`w-full text-left px-4 py-2 text-sm cursor-pointer bg-transparent border-none ${lang === 'en' ? 'text-blue-600 font-semibold' : 'text-gray-700 hover:text-blue-600'}`}>Inglés</button>
              </div>
            )}
          </li>
        </ul>

        {/* Botón REGÍSTRATE desktop */}
        <Link
          to={getPath(btnUrl)}
          className="hidden md:block bg-[#0e1d3a] hover:bg-[#0a1528] text-white text-[16px] font-medium leading-[1.4] uppercase py-2 px-5 rounded transition-colors tracking-wide no-underline"
        >
          {btnTitle}
        </Link>

        {/* Hamburguesa mobile */}
        <button
          className="md:hidden bg-transparent border-none cursor-pointer p-1 text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menú"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Menú mobile */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col list-none m-0 p-0">
            {topItems.map((item) => {
              const children = getChildren(item.id);
              const active = isActive(item.url);
              const isExpanded = mobileExpanded === item.id;

              return (
                <li key={item.id} className="border-b border-gray-100">
                  <div
                    className="flex items-center justify-between px-6 py-4 cursor-pointer"
                    onClick={() => children.length > 0 && toggleMobileItem(item.id)}
                  >
                    {children.length > 0 ? (
                      <span className="text-base font-medium text-gray-800" dangerouslySetInnerHTML={{ __html: item.title.rendered }} />
                    ) : (
                      <Link
                        to={getPath(item.url)}
                        className={`text-base font-medium no-underline ${active ? 'text-blue-600' : 'text-gray-800'}`}
                        dangerouslySetInnerHTML={{ __html: item.title.rendered }}
                        onClick={() => setMobileOpen(false)}
                      />
                    )}
                    {children.length > 0 && (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                        style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                      >
                        <path d="M2 4l4 4 4-4" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>

                  {children.length > 0 && isExpanded && (
                    <ul className="list-none m-0 p-0 bg-gray-50">
                      {children.map(child => (
                        <li key={child.id} className="border-t border-gray-100">
                          <Link
                            to={getPath(child.url)}
                            className="block px-10 py-3 text-sm text-gray-600 hover:text-blue-600 no-underline"
                            dangerouslySetInnerHTML={{ __html: child.title.rendered }}
                            onClick={() => setMobileOpen(false)}
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}

            {/* Selector idioma mobile */}
            <li className="border-b border-gray-100">
              <div
                className="flex items-center justify-between px-6 py-4 cursor-pointer"
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
              >
                <span className="text-base font-medium text-gray-800">{lang.toUpperCase()}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
                  style={{ transform: mobileLangOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                >
                  <path d="M2 4l4 4 4-4" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {mobileLangOpen && (
                <ul className="list-none m-0 p-0 bg-gray-50">
                  <li className="border-t border-gray-100">
                    <button onClick={() => selectLang('es')} className={`block w-full text-left px-10 py-3 text-sm bg-transparent border-none cursor-pointer ${lang === 'es' ? 'text-[#1a3a6b] font-medium' : 'text-gray-700 hover:text-[#1a3a6b]'}`}>Español</button>
                  </li>
                  <li className="border-t border-gray-100">
                    <button onClick={() => selectLang('en')} className={`block w-full text-left px-10 py-3 text-sm bg-transparent border-none cursor-pointer ${lang === 'en' ? 'text-blue-600 font-semibold' : 'text-gray-600'}`}>Inglés</button>
                  </li>
                </ul>
              )}
            </li>

            {/* CTA mobile */}
            <li className="px-6 py-4">
              <Link
                to={getPath(btnUrl)}
                className="block w-full text-center bg-[#1a3a6b] text-white text-sm font-bold py-3 rounded tracking-wide no-underline"
                onClick={() => setMobileOpen(false)}
              >
                {btnTitle}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;