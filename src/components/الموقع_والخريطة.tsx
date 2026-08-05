import { MapPin, Navigation } from 'lucide-react';

export default function MapSection() {
  // # تعديل هنا: رابط وقيمة الخريطة والمعلومات
  const MAPS_URL = "https://maps.google.com/?q=24.6905,46.6853"; // رابط خريطة جوجل للموقع
  const VENUE_NAME = "الوصول للقاعة"; // العنوان الرئيسي
  const VENUE_SUBTEXT = "في المعادي في ميدان مؤمن جنب قهوة خلول"; // الوصف المختصر للموقع

  return (
    <div className="ev-scheme ev-scheme--secondary bg-[#EDE5D8] py-20 px-6 text-[#581c23]">
      <section data-einvite-section="map" className="ev-map max-w-4xl mx-auto">
        <div className="map-header text-center mb-12">
          <p className="section-label text-sm tracking-[0.3em] uppercase text-[#9c7444] mb-2">
            الموقع
          </p>
          <h2 className="section-title text-4xl md:text-5xl font-light text-[#581c23]">
            كيف تصلون إلينا
          </h2>
          <div className="gold-line center my-5" />
        </div>

        <div className="map-row bg-white/60 border border-[#9c7444]/30 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4 text-right">
            <div className="w-12 h-12 rounded-full border border-[#9c7444]/40 flex items-center justify-center text-[#9c7444] bg-[#9c7444]/10 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              {/* # تعديل هنا: اسم وتفاصيل المكان */}
              <h3 className="text-2xl font-light italic text-[#581c23]">
                {VENUE_NAME}
              </h3>
              <p className="text-sm text-[#581c23]/70 font-light mt-1">
                {VENUE_SUBTEXT}
              </p>
            </div>
          </div>

          {/* # تعديل هنا: رابط خريطة Google Maps */}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="map-directions inline-flex items-center gap-2 text-sm tracking-widest uppercase text-[#581c23] px-6 py-3 border border-[#9c7444] rounded-xl hover:bg-[#9c7444] hover:text-white transition-all duration-300 font-medium shrink-0"
          >
            <Navigation className="w-4 h-4" />
            الاتجاهات
          </a>
        </div>
      </section>
    </div>
  );
}
