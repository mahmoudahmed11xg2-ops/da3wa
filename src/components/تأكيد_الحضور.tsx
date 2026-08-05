import { useState, FormEvent } from 'react';
import { Check, Calendar as CalendarIcon, Heart } from 'lucide-react';
import { RSVPFormData } from '../types';

export default function RSVP() {
  // # تعديل هنا: بيانات ومحتوى تقويم جوجل والرسالة
  const WEDDING_TITLE = 'حفل زفاف إيمان وكريم'; // عنوان المناسبة
  const WEDDING_LOCATION = 'قاعة الفيصلية طريق الملك فهد، الرياض'; // موقع المناسبة
  const RSVP_DEADLINE_NOTE = 'نرجو تأكيد حضوركم قبل أسبوع من الحفل'; // تنبيه الموعد النهائي لتأكيد الحضور

  const [formData, setFormData] = useState<RSVPFormData>({
    name: '',
    phone: '',
    phoneCountryCode: 'SA',
    attending: 'yes',
    partySize: 1,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // # تعديل هنا: مفاتيح الدول المتاحة
  const countryCodes = [
    { code: 'SA', dial: '+966', name: 'المملكة العربية السعودية' },
    { code: 'AE', dial: '+971', name: 'الإمارات العربية المتحدة' },
    { code: 'KW', dial: '+965', name: 'الكويت' },
    { code: 'QA', dial: '+974', name: 'قطر' },
    { code: 'BH', dial: '+973', name: 'البحرين' },
    { code: 'OM', dial: '+968', name: 'عُمان' },
    { code: 'EG', dial: '+20', name: 'مصر' },
    { code: 'JO', dial: '+962', name: 'الأردن' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const calendarTitleEncoded = encodeURIComponent(WEDDING_TITLE);
  const calendarLocationEncoded = encodeURIComponent(WEDDING_LOCATION);
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitleEncoded}&dates=20270115T193000/20270115T233000&location=${calendarLocationEncoded}`;

  return (
    <section data-einvite-section="rsvp" className="ev-rsvp bg-[#581c23] py-24 px-6 text-white relative overflow-hidden">
      <div className="rsvp-inner max-w-2xl mx-auto text-center relative z-10">
        <p className="section-label text-sm tracking-[0.3em] uppercase text-[var(--gold-light)] mb-2">
          شاركونا
        </p>
        <h2 className="section-title text-4xl md:text-5xl font-light text-white mb-3">
          تأكيد الحضور
        </h2>
        <div className="gold-line center my-4" />
        
        {/* # تعديل هنا: التنبيه أسفل العنوان */}
        <p className="rsvp-note text-lg text-white/80 font-light mb-10">
          {RSVP_DEADLINE_NOTE}
        </p>

        {submitted ? (
          formData.attending === 'yes' ? (
            <div className="rsvp-success bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-[var(--gold)]/40 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full border-2 border-[var(--gold)] mx-auto mb-6 flex items-center justify-center text-[var(--gold)] bg-black/20">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-light italic text-white mb-3 font-serif">
                شكراً لكم
              </h3>
              <p className="text-lg text-white/90 font-light mb-8">
                تم استلام ردكم، نلقاكم قريباً في {WEDDING_TITLE}
              </p>
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-[var(--gold)] px-6 py-3.5 border border-[var(--gold)]/50 rounded-xl hover:bg-[var(--gold)] hover:text-[#581c23] transition-all duration-300 font-medium"
              >
                <CalendarIcon className="w-4 h-4" />
                أضيفوها إلى تقويمكم
              </a>
            </div>
          ) : (
            <div className="rsvp-success bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-[var(--gold)]/40 text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full border-2 border-[var(--gold)] mx-auto mb-6 flex items-center justify-center text-[var(--gold)] bg-black/20">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-light italic text-white mb-3 font-serif">
                شكرًا لإعلامنا
              </h3>
              <p className="text-lg text-white/90 font-light">
                نأمل أن نراكم في المناسبات القادمة بإذن الله.
              </p>
            </div>
          )
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rsvp-form bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/15 text-right space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group flex flex-col gap-2">
                <label htmlFor="rsvp-name" className="text-xs uppercase tracking-widest text-[var(--gold)] font-medium">
                  الاسم
                </label>
                <input
                  type="text"
                  id="rsvp-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="اسمكم الكريم"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[var(--gold)] focus:bg-white/15 transition-all text-base"
                />
              </div>

              <div className="form-group flex flex-col gap-2">
                <label htmlFor="rsvp-phone" className="text-xs uppercase tracking-widest text-[var(--gold)] font-medium">
                  رقم الجوال
                </label>
                <div className="flex gap-2 dir-ltr">
                  <select
                    value={formData.phoneCountryCode}
                    onChange={(e) => setFormData({ ...formData, phoneCountryCode: e.target.value })}
                    className="bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white focus:outline-none focus:border-[var(--gold)] text-sm shrink-0"
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#3d141e] text-white">
                        {c.dial}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    id="rsvp-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="5x xxx xxxx"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[var(--gold)] focus:bg-white/15 transition-all text-base text-right dir-rtl"
                  />
                </div>
              </div>
            </div>

            <div className="form-group flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[var(--gold)] font-medium">
                الحضور
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: 'yes' })}
                  className={`p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                    formData.attending === 'yes'
                      ? 'bg-[var(--gold)] text-[#581c23] border-[var(--gold)] font-semibold shadow-md'
                      : 'border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  سأحضر بكل سرور
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: 'no' })}
                  className={`p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                    formData.attending === 'no'
                      ? 'bg-[var(--gold)] text-[#581c23] border-[var(--gold)] font-semibold shadow-md'
                      : 'border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  أعتذر عن الحضور
                </button>
              </div>
            </div>

            {formData.attending === 'yes' && (
              <div className="form-group flex flex-col gap-2">
                <label htmlFor="rsvp-party" className="text-xs uppercase tracking-widest text-[var(--gold)] font-medium">
                  عدد الأشخاص
                </label>
                <select
                  id="rsvp-party"
                  value={formData.partySize}
                  onChange={(e) => setFormData({ ...formData, partySize: Number(e.target.value) })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--gold)] text-base cursor-pointer"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num} className="bg-[#3d141e] text-white">
                      {num}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group flex flex-col gap-2">
              <label htmlFor="rsvp-message" className="text-xs uppercase tracking-widest text-[var(--gold)] font-medium">
                كلمة للعروسين
              </label>
              <textarea
                id="rsvp-message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="شاركونا تمنياتكم وكلماتكم الجميلة لإيمان وكريم…"
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-white/40 focus:outline-none focus:border-[var(--gold)] focus:bg-white/15 transition-all text-base resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[var(--gold)] text-[#581c23] font-semibold text-base uppercase tracking-widest rounded-xl hover:bg-[var(--gold-light)] transition-all duration-300 shadow-lg cursor-pointer mt-4"
            >
              {isSubmitting ? 'جاري الإرسال…' : 'إرسال التأكيد'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
