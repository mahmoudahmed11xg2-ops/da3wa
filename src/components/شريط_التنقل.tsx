import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`einvite-nav fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 py-5 transition-all duration-500 ${
        scrolled
          ? 'scrolled bg-[#581c23]/90 backdrop-blur-md py-3 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#top"
        className={`nav-monogram text-2xl font-light tracking-widest text-[var(--gold)] transition-all duration-400 ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-90'
        }`}
        aria-label="حفل زفاف إيمان وكريم"
      >
        {/* # تعديل هنا: رمز الشعار في الأعلى */}
        إ<span className="mono-amp text-[0.7em] mx-1">و</span>ك
      </a>

      <div className="lang-switcher flex items-center border border-[var(--gold)]/40 rounded overflow-hidden">
        <button
          type="button"
          onClick={() => setLang('en')}
          className={`lang-btn text-xs tracking-widest px-3 py-1.5 transition-colors ${
            lang === 'en'
              ? 'bg-[var(--gold)] text-[#581c23] font-medium'
              : 'text-white hover:bg-white/10'
          }`}
        >
          EN
        </button>
        <div className="w-[1px] h-4 bg-[var(--gold)]/40" />
        <button
          type="button"
          onClick={() => setLang('ar')}
          className={`lang-btn text-xs tracking-widest px-3 py-1.5 transition-colors ${
            lang === 'ar'
              ? 'bg-[var(--gold)] text-[#581c23] font-medium'
              : 'text-white hover:bg-white/10'
          }`}
        >
          ع
        </button>
      </div>
    </nav>
  );
}
