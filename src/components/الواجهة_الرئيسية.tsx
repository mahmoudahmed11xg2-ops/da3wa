import { CSSProperties } from 'react';

export default function Hero() {
  // # تعديل هنا: معلومات الواجهة الرئيسية
  const BRIDE_AND_GROOM_NAMES = "إيمان وكريم"; // اسم العروس والعريس
  const EVENT_DATE = "15/01/2027"; // تاريخ الحفل
  const SUBTITLE = "يتشرفان بدعوتكم لحضور حفل زفافهما"; // النص الترحيبي

  const scrollToNext = () => {
    const nextEl = document.querySelector('[data-einvite-section="families"]');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section data-einvite-section="hero" className="ev-hero relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="hero-bg" />
      <div className="hero-dust" aria-hidden="true" />

      {/* القلوب المتطايرة */}
      <div className="ev-hearts" aria-hidden="true">
        {[
          { x: '6%', s: 0.9, t: '13s', d: '0s' },
          { x: '15%', s: 0.65, t: '16s', d: '3s' },
          { x: '24%', s: 1.15, t: '12s', d: '6s' },
          { x: '33%', s: 0.8, t: '16s', d: '1.5s' },
          { x: '43%', s: 1, t: '14s', d: '8s' },
          { x: '52%', s: 0.7, t: '17s', d: '4s' },
          { x: '61%', s: 1.2, t: '12s', d: '10s' },
          { x: '70%', s: 0.85, t: '15s', d: '2s' },
          { x: '79%', s: 1.05, t: '13s', d: '7s' },
          { x: '88%', s: 0.7, t: '16s', d: '5s' },
          { x: '94%', s: 0.95, t: '14s', d: '9s' },
        ].map((item, idx) => (
          <span
            key={idx}
            className="ev-heart"
            style={{
              '--x': item.x,
              '--s': item.s,
              '--t': item.t,
              '--d': item.d,
            } as CSSProperties}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto my-auto py-12 flex flex-col items-center justify-center">
        {/* # تعديل هنا: العبارة الترحيبية */}
        <p className="hero-subtitle text-lg md:text-xl tracking-widest text-[var(--cream-text)] uppercase mb-6 font-light">
          {SUBTITLE}
        </p>

        {/* # تعديل هنا: أسماء العروسين */}
        <h1 className="hero-names text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-light text-white leading-tight my-4">
          {BRIDE_AND_GROOM_NAMES}
        </h1>

        <div className="hero-divider w-32 h-[1px] bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent my-6 opacity-80" />

        {/* # تعديل هنا: تاريخ الزفاف */}
        <p className="hero-date-tag text-lg md:text-xl tracking-[0.3em] text-[var(--gold)] font-medium uppercase">
          {EVENT_DATE}
        </p>
      </div>

      <button
        type="button"
        onClick={scrollToNext}
        className="hero-scroll-hint ev-scroll-btn absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors cursor-pointer"
        aria-label="اسحب للتفاصيل"
      >
        <span className="text-sm tracking-widest font-light">اسحب للتفاصيل</span>
        <span className="ev-chevs flex flex-col items-center" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
    </section>
  );
}
