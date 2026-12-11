import React, { useEffect } from 'react';
import EventCalendarPanel from '../components/EventCalendarPanel';
import { useExperience } from '../context/ExperienceContext';
import { useLanguage } from '../context/LanguageContext';

const Events: React.FC = () => {
  const { theme } = useExperience();
  const { t } = useLanguage();

  useEffect(() => {
    if (window.location.hash === '#booking-form') {
      window.requestAnimationFrame(() => {
        document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  return (
    <section className="min-h-[calc(100vh-176px)] bg-[#101a22] px-4 pb-16 text-white md:px-8">
      <div className="mx-auto max-w-6xl pt-8 text-center md:pt-12">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e87924]/40 bg-[#e87924]/10 px-4 py-2 text-sm font-bold text-[#f28a35]">
          <span className="material-symbols-outlined text-lg">event_available</span>
          {t(theme.label)}
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white md:text-5xl">
          {t('Events & Dates')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
          {t('Choose a date to view upcoming activities and reserve your place.')}
        </p>
      </div>
      <div id="booking-form" className="mx-auto mt-8 max-w-6xl scroll-mt-28 md:mt-10">
        <EventCalendarPanel embedded />
      </div>
    </section>
  );
};

export default Events;
