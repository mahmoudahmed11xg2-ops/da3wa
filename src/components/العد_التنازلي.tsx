import { useState, useEffect } from 'react';
import { CountdownTime } from '../types';

export default function Countdown() {
  // # تعديل هنا: موعد وتاريخ الحفل الدقيق للعد التنازلي (السنة-الشهر-اليومTالساعة:الدقيقة:الثانية)
  const TARGET_DATE_STRING = '2027-01-15T19:30:00';

  const [time, setTime] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(TARGET_DATE_STRING);

    const updateCountdown = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTime({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [TARGET_DATE_STRING]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      data-einvite-section="countdown"
      className="ev-countdown bg-[#581c23] py-20 px-6 text-center relative overflow-hidden"
    >
      <div className="countdown-inner max-w-4xl mx-auto relative z-10">
        {/* # تعديل هنا: عنوان قسم العد التنازلي */}
        <p className="countdown-title text-xl md:text-2xl font-light italic text-[var(--gold-light)] tracking-wider mb-8">
          نعد اللحظات حتى نلقاكم
        </p>

        <div className="countdown-grid grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
          <div className="cd-unit p-6 md:p-8 bg-white/5 rounded-lg border border-[var(--gold)]/30 backdrop-blur-sm flex flex-col items-center gap-2">
            <div className="cd-num text-4xl sm:text-5xl md:text-6xl font-light text-[var(--gold)]">
              {pad(time.days)}
            </div>
            <div className="cd-label text-xs sm:text-sm tracking-widest text-white/80 font-light uppercase">
              أيام
            </div>
          </div>

          <div className="cd-unit p-6 md:p-8 bg-white/5 rounded-lg border border-[var(--gold)]/30 backdrop-blur-sm flex flex-col items-center gap-2">
            <div className="cd-num text-4xl sm:text-5xl md:text-6xl font-light text-[var(--gold)]">
              {pad(time.hours)}
            </div>
            <div className="cd-label text-xs sm:text-sm tracking-widest text-white/80 font-light uppercase">
              ساعات
            </div>
          </div>

          <div className="cd-unit p-6 md:p-8 bg-white/5 rounded-lg border border-[var(--gold)]/30 backdrop-blur-sm flex flex-col items-center gap-2">
            <div className="cd-num text-4xl sm:text-5xl md:text-6xl font-light text-[var(--gold)]">
              {pad(time.minutes)}
            </div>
            <div className="cd-label text-xs sm:text-sm tracking-widest text-white/80 font-light uppercase">
              دقائق
            </div>
          </div>

          <div className="cd-unit p-6 md:p-8 bg-white/5 rounded-lg border border-[var(--gold)]/30 backdrop-blur-sm flex flex-col items-center gap-2">
            <div className="cd-num text-4xl sm:text-5xl md:text-6xl font-light text-[var(--gold)]">
              {pad(time.seconds)}
            </div>
            <div className="cd-label text-xs sm:text-sm tracking-widest text-white/80 font-light uppercase">
              ثواني
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
