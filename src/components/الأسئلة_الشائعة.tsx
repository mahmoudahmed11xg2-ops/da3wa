import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // # تعديل هنا: قائمة الأسئلة والأجوبة الشائعة
  const FAQS_LIST = [
    {
      q: 'هل يتوفر موقف سيارات؟',
      a: 'نعم، يتوفر مواقف مجانية مع خدمة صف السيارات.',
    },
    {
      q: 'هل يمكن اصطحاب الأطفال؟',
      a: 'نسعد بحضور العائلة كاملة.',
    },
  ];

  return (
    <div className="ev-scheme ev-scheme--secondary bg-[#EDE5D8] py-20 px-6 text-[#581c23]">
      <section data-einvite-section="faq" className="ev-faq max-w-3xl mx-auto">
        <div className="faq-header text-center mb-12">
          <p className="section-label text-sm tracking-[0.3em] uppercase text-[#9c7444] mb-2">
            تهمكم معرفته
          </p>
          <h2 className="section-title text-4xl md:text-5xl font-light text-[#581c23]">
            الأسئلة الشائعة
          </h2>
          <div className="gold-line center my-5" />
        </div>

        <div className="faq-list space-y-4">
          {FAQS_LIST.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="faq-item border border-[#9c7444]/30 bg-white/60 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-right font-serif text-xl text-[#581c23] hover:bg-[#9c7444]/5 transition-colors cursor-pointer"
                >
                  {/* # تعديل هنا: السؤال */}
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9c7444] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  /* # تعديل هنا: الإجابة */
                  <div className="faq-answer px-6 pb-6 pt-1 text-base text-[#581c23]/80 font-light border-t border-[#9c7444]/10 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
