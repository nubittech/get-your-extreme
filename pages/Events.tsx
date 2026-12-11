import React, { useEffect } from 'react';
import EventCalendarPanel from '../components/EventCalendarPanel';
import { useExperience } from '../context/ExperienceContext';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE_THEMES, ExperienceCategory } from '../data/experienceThemes';

const eventCategories: Array<{ key: ExperienceCategory; label: string; icon: string }> = [
  { key: 'SUP', label: 'Water Routes', icon: 'water' },
  { key: 'BIKE', label: 'Land Routes', icon: 'directions_bike' },
  { key: 'SKI', label: 'High Altitude Routes', icon: 'landscape' }
];

const Events: React.FC = () => {
  const { activeCategory, setActiveCategory } = useExperience();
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
      <div className="mx-auto max-w-6xl pt-8 md:pt-12">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" role="group" aria-label={t('Route categories')}>
          {eventCategories.map((category) => {
            const isSelected = activeCategory === category.key;
            return (
              <button
                key={category.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(category.key)}
                className={`flex min-h-16 items-center justify-center gap-3 rounded-2xl border px-5 py-4 text-base font-extrabold shadow-lg transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e87924]/35 ${
                  isSelected
                    ? 'text-white'
                    : 'border-white/10 bg-[#142236] text-white/85 hover:border-[#276749] hover:bg-[#276749]'
                }`}
                style={isSelected ? { backgroundColor: EXPERIENCE_THEMES[category.key].accent, borderColor: EXPERIENCE_THEMES[category.key].accent } : undefined}
              >
                <span className="material-symbols-outlined text-2xl">{category.icon}</span>
                <span>{t(category.label)}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <h1 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            {t('Events & Dates')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            {t('Choose a date to view upcoming activities and reserve your place.')}
          </p>
        </div>
      </div>
      <div id="booking-form" className="mx-auto mt-8 max-w-6xl scroll-mt-28 md:mt-10">
        <EventCalendarPanel embedded />
      </div>
    </section>
  );
};

export default Events;
