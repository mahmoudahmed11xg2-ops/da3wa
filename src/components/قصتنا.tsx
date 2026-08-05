export default function Story() {
  // # تعديل هنا: أحداث قصة التعارف/الخطوبة
  const STORY_EVENTS = [
    {
      number: "١",
      title: "اللقاء الأول",
      description: "مش عارف.",
    },
    {
      number: "٢",
      title: "الخطوبة",
      description: "مش عارف امتى او حصلت ازاي .",
    },
  ];

  return (
    <div className="ev-scheme ev-scheme--secondary bg-[#EDE5D8] py-24 px-6 text-[#581c23]">
      <section data-einvite-section="story" className="ev-story max-w-4xl mx-auto">
        <div className="story-header text-center max-w-xl mx-auto mb-16">
          <p className="section-label text-sm tracking-[0.3em] uppercase text-[#9c7444] mb-2">
            كيف بدأت
          </p>
          <h2 className="section-title text-4xl md:text-5xl font-light text-[#581c23]">
            قصتنا
          </h2>
          <div className="gold-line center my-5" />
        </div>

        <div className="timeline relative space-y-12 before:absolute before:right-1/2 before:translate-x-1/2 before:top-0 before:bottom-0 before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-[#9c7444]/40 before:to-transparent">
          {STORY_EVENTS.map((event, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div key={idx} className="timeline-item grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
                {isEven ? (
                  <>
                    <div className="hidden md:flex justify-center items-center order-2 md:order-1">
                      <div className="w-12 h-12 rounded-full bg-[#EDE5D8] border-2 border-[#9c7444] flex items-center justify-center font-serif text-xl italic text-[#9c7444] z-10 shadow-md">
                        {event.number}
                      </div>
                    </div>
                    <div className="tl-content text-right bg-white/60 p-6 md:p-8 rounded-xl border border-[#9c7444]/20 shadow-sm order-1 md:order-2">
                      <h3 className="text-2xl font-light italic text-[#581c23] mb-3">
                        {event.title}
                      </h3>
                      <p className="text-lg leading-relaxed text-[#581c23]/80 font-light">
                        {event.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="tl-content text-right md:text-left bg-white/60 p-6 md:p-8 rounded-xl border border-[#9c7444]/20 shadow-sm">
                      <h3 className="text-2xl font-light italic text-[#581c23] mb-3">
                        {event.title}
                      </h3>
                      <p className="text-lg leading-relaxed text-[#581c23]/80 font-light">
                        {event.description}
                      </p>
                    </div>
                    <div className="hidden md:flex justify-center items-center">
                      <div className="w-12 h-12 rounded-full bg-[#EDE5D8] border-2 border-[#9c7444] flex items-center justify-center font-serif text-xl italic text-[#9c7444] z-10 shadow-md">
                        {event.number}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
