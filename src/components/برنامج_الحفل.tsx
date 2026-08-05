export default function Agenda() {
  // # تعديل هنا: فقرات وأوقات برنامج الحفل
  const AGENDA_ITEMS = [
    { time: '7:30 PM', label: 'استقبال الضيوف' },
    { time: '8:30 PM', label: 'الزفة' },
    { time: '10:30 PM', label: 'العشاء' },
  ];

  return (
    <section data-einvite-section="agenda" className="ev-agenda bg-[#581c23] py-24 px-6 text-white relative overflow-hidden">
      <div className="agenda-header text-center max-w-xl mx-auto mb-16 relative z-10">
        <p className="section-label text-sm tracking-[0.3em] uppercase text-[var(--gold-light)] mb-2">
          البرنامج
        </p>
        <h2 className="section-title text-4xl md:text-5xl font-light text-white">
          برنامج الحفل
        </h2>
        <div className="gold-line center my-5" />
      </div>

      <div className="agenda-list max-w-2xl mx-auto relative z-10 space-y-8">
        {AGENDA_ITEMS.map((item, idx) => (
          <div key={idx} className="agenda-item grid grid-cols-3 items-center gap-4 py-4 border-b border-[var(--gold)]/20 last:border-none">
            {/* # تعديل هنا: وقت الفقرة */}
            <div className="agenda-time font-serif italic text-xl md:text-2xl text-[var(--gold)] text-right dir-ltr">
              {item.time}
            </div>
            <div className="agenda-marker w-3 h-3 border border-[var(--gold)] bg-[#581c23] rotate-45 mx-auto" />
            {/* # تعديل هنا: اسم الفقرة */}
            <div className="agenda-label text-lg md:text-xl font-light text-white text-left font-serif">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
