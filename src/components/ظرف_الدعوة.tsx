import { useState, useEffect } from 'react';

export default function Envelope() {
  const [isOpen, setIsOpen] = useState(false);
  const [isGone, setIsGone] = useState(false);

  useEffect(() => {
    document.body.classList.add('env-locked');
    return () => {
      document.body.classList.remove('env-locked');
    };
  }, []);

  const openEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      document.body.classList.remove('env-locked');
    }, 1100);
    setTimeout(() => {
      setIsGone(true);
    }, 1900);
  };

  if (isGone) return null;

  return (
    <div
      id="einvite-envelope"
      role="button"
      tabIndex={0}
      aria-label="اضغط لفتح الدعوة"
      onClick={openEnvelope}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEnvelope();
        }
      }}
      className={`${isOpen ? 'open' : ''} ${isGone ? 'gone' : ''}`}
    >
      <div className="envw-paper" aria-hidden="true">
        <div className="envw-flap envw-bottom" />
        <div className="envw-flap envw-left" />
        <div className="envw-flap envw-right" />
        <div className="envw-flap envw-top" />
        <div className="envw-seal">
          <span className="envw-letters" aria-hidden="true">
            {/* # تعديل هنا: الحرف الأول من اسم العروس والعريس على ختم الشمع */}
            إ<span className="envw-amp">و</span>ك
          </span>
        </div>
        <div className="envw-pulse" />
      </div>
      <div className="env-hint">
        {/* # تعديل هنا: نص العبارة أسفل الظرف */}
        اضغط لفتح الدعوة
        <span className="env-subhint">Click to Open</span>
      </div>
    </div>
  );
}
