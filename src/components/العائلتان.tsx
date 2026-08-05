export default function Families() {
  // # تعديل هنا: أسماء العائلات
  const GROOM_FAMILY = "عائلة آل مش عارف "; // عائلة العريس
  const BRIDE_FAMILY = "عائلة آل مش عارف بردو"; // عائلة العروس

  return (
    <div className="ev-scheme ev-scheme--secondary bg-[#EDE5D8] py-24 px-6 text-[#581c23]">
      <section data-einvite-section="families" className="ev-families max-w-5xl mx-auto text-center">
        <div className="families-header mb-14">
          <p className="section-label text-sm tracking-[0.3em] uppercase text-[#9c7444] mb-3">
            بكل الحب
          </p>
          <h2 className="section-title text-4xl md:text-5xl font-light text-[#581c23]">
            عائلتا العروسين
          </h2>
          <div className="gold-line center my-5" />
        </div>

        <div className="families-grid flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {/* كارت العريس */}
          <div className="family-card flex-1 min-w-[260px] max-w-sm text-center p-8 md:p-10 border border-[#9c7444]/30 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:border-[#9c7444] transition-all duration-300">
            <p className="family-role text-xs tracking-widest text-[#9c7444] uppercase mb-3 font-semibold">
              العريس
            </p>
            {/* # تعديل هنا: اسم عائلة العريس */}
            <h3 className="family-names text-3xl md:text-4xl font-normal text-[#581c23] leading-snug">
              {GROOM_FAMILY}
            </h3>
          </div>

          <div className="family-amp text-3xl md:text-4xl text-[#9c7444] font-serif font-light px-2" aria-hidden="true">
            و
          </div>

          {/* كارت العروس */}
          <div className="family-card flex-1 min-w-[260px] max-w-sm text-center p-8 md:p-10 border border-[#9c7444]/30 bg-white/50 backdrop-blur-sm rounded-lg shadow-sm hover:border-[#9c7444] transition-all duration-300">
            <p className="family-role text-xs tracking-widest text-[#9c7444] uppercase mb-3 font-semibold">
              العروس
            </p>
            {/* # تعديل هنا: اسم عائلة العروس */}
            <h3 className="family-names text-3xl md:text-4xl font-normal text-[#581c23] leading-snug">
              {BRIDE_FAMILY}
            </h3>
          </div>
        </div>
      </section>
    </div>
  );
}
