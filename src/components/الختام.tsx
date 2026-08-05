export default function Footer() {
  // # تعديل هنا: العبارة الختامية والتاريخ
  const CLOSING_MESSAGE = "نتشرف بحضوركم لمشاركتنا فرحتنا"; // العبارة الختامية
  const MONOGRAM = "إو ك"; // اختصار أول الحروف من الاسمين
  const EVENT_DATE = "15/01/2027"; // التاريخ

  return (
    <div className="ev-scheme ev-scheme--secondary bg-[#EDE5D8] py-20 px-6 text-[#581c23] text-center border-t border-[#9c7444]/20 relative">
      <footer data-einvite-section="footer" className="ev-footer max-w-xl mx-auto space-y-6">
        {/* # تعديل هنا: العبارة الختامية */}
        <p className="footer-message text-xl italic font-serif text-[#581c23]/90 leading-relaxed">
          {CLOSING_MESSAGE}
        </p>

        {/* # تعديل هنا: الشعار المدمج الحرفي */}
        <div className="footer-monogram text-5xl md:text-6xl font-light font-serif text-[#581c23] my-4">
          إ<span className="footer-monogram-amp text-2xl italic mx-1 opacity-80">و</span>ك
        </div>

        {/* # تعديل هنا: التاريخ */}
        <p className="footer-date text-sm tracking-[0.3em] uppercase text-[#9c7444] font-medium">
          {EVENT_DATE}
        </p>
      </footer>
    </div>
  );
}
