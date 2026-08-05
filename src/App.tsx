import Cursor from './components/المؤشر';
import PetalsCanvas from './components/خلفية_البتلات';
import Envelope from './components/ظرف_الدعوة';
import Navbar from './components/شريط_التنقل';
import Hero from './components/الواجهة_الرئيسية';
import Families from './components/العائلتان';
import Countdown from './components/العد_التنازلي';
import Story from './components/قصتنا';
import Details from './components/التفاصيل';
import MapSection from './components/الموقع_والخريطة';
import Agenda from './components/برنامج_الحفل';
import FAQ from './components/الأسئلة_الشائعة';
import RSVP from './components/تأكيد_الحضور';
import Footer from './components/الختام';
import QuickNav from './components/التنقل_السريع';

export default function App() {
  return (
    <div className="relative min-h-screen text-right dir-rtl selection:bg-[var(--gold)] selection:text-[#581c23]">
      <Cursor />
      <PetalsCanvas />
      <Envelope />
      <Navbar />

      <main id="top" className="relative z-10">
        <Hero />
        <Families />
        <Countdown />
        <Story />
        <Details />
        <MapSection />
        <Agenda />
        <FAQ />
        <RSVP />
      </main>

      <Footer />
      <QuickNav />
    </div>
  );
}
