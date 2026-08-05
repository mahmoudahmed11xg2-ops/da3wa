import { useState } from 'react';
import { LayoutGrid, X, Home, Users, Clock, BookOpen, MapPin, ListOrdered, HelpCircle, CheckCircle, Heart } from 'lucide-react';

export default function QuickNav() {
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    { target: 'hero', label: 'البداية', icon: Home },
    { target: 'families', label: 'العائلتان', icon: Users },
    { target: 'countdown', label: 'العد التنازلي', icon: Clock },
    { target: 'story', label: 'قصتنا', icon: BookOpen },
    { target: 'details', label: 'التفاصيل', icon: MapPin },
    { target: 'agenda', label: 'البرنامج', icon: ListOrdered },
    { target: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
    { target: 'rsvp', label: 'تأكيد الحضور', icon: CheckCircle },
    { target: 'footer', label: 'الختام', icon: Heart },
  ];

  const scrollTo = (target: string) => {
    const el = document.querySelector(`[data-einvite-section="${target}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[9000] dir-rtl">
      {isOpen && (
        <div className="flex flex-col gap-2 mb-3 animate-fade-in items-start">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollTo(item.target)}
                className="flex items-center gap-2.5 bg-black/80 backdrop-blur-md text-white border border-white/20 rounded-full px-4 py-2 text-xs font-medium hover:bg-black/95 transition-all shadow-lg cursor-pointer whitespace-nowrap"
              >
                <Icon className="w-4 h-4 text-[var(--gold)]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="التنقل السريع"
        className="w-12 h-12 rounded-full border border-white/20 bg-black/80 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/95 transition-all shadow-xl cursor-pointer"
      >
        {isOpen ? <X className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
      </button>
    </div>
  );
}
