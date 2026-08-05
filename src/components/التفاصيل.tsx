import { Calendar, MapPin, Heart } from 'lucide-react';

export default function Details() {
  // # تعديل هنا: تفاصيل الزفاف (الموعد، قاعة الاحتفال، العنوان، نوع اللباس)
  const DATE_TIME_TEXT = "15/01/2027 · 7:30 م"; // التاريخ والوقت
  const HALL_NAME = "قاعة في المعادي (مش فاكر اسمها )"; // اسم القاعة
  const ADDRESS_TEXT = "في مصر ان شاء الله "; // العنوان
  const DRESS_CODE_TEXT = "فستان تقريبا "; // نوع اللباس

  return (
    <section data-einvite-section="details" className="ev-details bg-[#581c23] py-24 px-6 text-white relative">
      <div className="details-header text-center mb-16">
        <p className="section-label text-sm tracking-[0.3em] uppercase text-[var(--gold-light)] mb-2">
          التفاصيل
        </p>
        <h2 className="section-title text-4xl md:text-5xl font-light text-white">
          كل ما يهمكم
        </h2>
        <div className="gold-line center my-5" />
      </div>

      <div className="details-grid max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* الموعد */}
        <div className="detail-card bg-white/5 p-8 text-center rounded-xl border border-[var(--gold)]/30 backdrop-blur-sm hover:border-[var(--gold)] transition-all duration-300">
          <div className="detail-icon w-14 h-14 mx-auto mb-6 rounded-full border border-[var(--gold)]/40 flex items-center justify-center text-[var(--gold)] bg-black/10">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-light italic text-[var(--gold-light)] mb-3">
            الموعد
          </h3>
          {/* # تعديل هنا: التاريخ والتوقيت */}
          <span className="detail-primary text-2xl font-light text-white block">
            {DATE_TIME_TEXT}
          </span>
        </div>

        {/* المكان */}
        <div className="detail-card bg-white/5 p-8 text-center rounded-xl border border-[var(--gold)]/30 backdrop-blur-sm hover:border-[var(--gold)] transition-all duration-300">
          <div className="detail-icon w-14 h-14 mx-auto mb-6 rounded-full border border-[var(--gold)]/40 flex items-center justify-center text-[var(--gold)] bg-black/10">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-light italic text-[var(--gold-light)] mb-3">
            المكان
          </h3>
          {/* # تعديل هنا: اسم القاعة والعنوان */}
          <span className="detail-primary text-2xl font-light text-white block mb-1">
            {HALL_NAME}
          </span>
          <p className="text-sm text-white/80 font-light">
            {ADDRESS_TEXT}
          </p>
        </div>

        {/* اللباس */}
        <div className="detail-card bg-white/5 p-8 text-center rounded-xl border border-[var(--gold)]/30 backdrop-blur-sm hover:border-[var(--gold)] transition-all duration-300">
          <div className="detail-icon w-14 h-14 mx-auto mb-6 rounded-full border border-[var(--gold)]/40 flex items-center justify-center text-[var(--gold)] bg-black/10">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-light italic text-[var(--gold-light)] mb-3">
            اللباس
          </h3>
          {/* # تعديل هنا: اللباس المطلـوب */}
          <span className="detail-primary text-2xl font-light text-white block">
            {DRESS_CODE_TEXT}
          </span>
        </div>
      </div>
    </section>
  );
}
