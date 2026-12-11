import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useExperience } from '../context/ExperienceContext';
import { ExperienceCategory, EXPERIENCE_CATEGORY_LABELS } from '../data/experienceThemes';
import { useLanguage } from '../context/LanguageContext';

const heroCategoryItems: Array<{
  key: ExperienceCategory;
  label: string;
  icon: string;
}> = [
  { key: 'BIKE', label: EXPERIENCE_CATEGORY_LABELS.BIKE, icon: 'directions_bike' },
  { key: 'SUP', label: EXPERIENCE_CATEGORY_LABELS.SUP, icon: 'surfing' },
  { key: 'SKI', label: EXPERIENCE_CATEGORY_LABELS.SKI, icon: 'downhill_skiing' }
];

const Home: React.FC = () => {
  const { activeCategory, setActiveCategory, theme } = useExperience();
  const { t } = useLanguage();
  const activeCategoryIndex = heroCategoryItems.findIndex((item) => item.key === activeCategory);

  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      alert(t('Enter your email'));
      return;
    }
    alert(t('Thanks. We saved your email for route updates.'));
    setNewsletterEmail('');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="relative -mt-24 md:-mt-44 min-h-[850px] w-full flex flex-col items-center justify-center bg-[#101a22] overflow-hidden">
        {/* Background media */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={theme.heroImage}
            alt={`${theme.label} hero cover`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
          {theme.heroVideo && (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={theme.heroVideo}
              poster={theme.heroImage}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
          )}
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#101a22]/40 via-[#101a22]/20 to-[#101a22]/70"></div>
        </div>

        {/* Keep the branch selector anchored to the hero, independent of title wrapping. */}
        <div className="absolute left-1/2 top-24 z-20 w-[calc(100%-3rem)] max-w-[980px] -translate-x-1/2">
          <div
            className="relative grid grid-cols-3 p-1.5 rounded-2xl border border-white/20 bg-[#142236]/80 shadow-2xl backdrop-blur-md"
            aria-label={t('Category selector')}
          >
            <span
              className="absolute top-1.5 bottom-1.5 left-1.5 rounded-xl shadow-lg transition-transform duration-300 ease-out"
              style={{
                width: 'calc((100% - 0.5rem) / 3)',
                transform: `translateX(${activeCategoryIndex * 100}%)`,
                backgroundColor: theme.accent
              }}
            ></span>
            {heroCategoryItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveCategory(item.key)}
                className={`relative z-10 h-20 px-2 md:px-4 py-2 rounded-xl flex items-center justify-center gap-2 text-xs md:text-sm font-extrabold tracking-wide leading-tight text-center transition-colors ${
                  activeCategory === item.key ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                <span>{t(item.label)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute left-1/2 top-[200px] z-10 flex w-full max-w-[1200px] -translate-x-1/2 flex-col items-center px-6 text-center">
          <div className="flex min-h-[132px] w-full items-start justify-center md:min-h-[150px]">
            <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-[-0.033em] mb-4 drop-shadow-2xl">
              <span className="drop-shadow-md" style={{ color: '#f28a35' }}>{t(theme.heroTitle)}</span>
            </h1>
          </div>
          <p className="min-h-[120px] md:min-h-[96px] text-white text-lg md:text-lg font-medium leading-relaxed max-w-2xl mb-8 drop-shadow-lg text-shadow-sm">
            {t(theme.heroSubtitle)}
          </p>
          <Link
            to="/events"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/20 bg-[#e87924] px-7 py-4 text-base font-extrabold text-white shadow-2xl transition-all hover:-translate-y-1 hover:bg-[#f28a35] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <span className="material-symbols-outlined text-xl">event_available</span>
            {t('Events & Dates')}
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-[#f6f7f8] dark:bg-[#101a22]">
        <div className="max-w-[1200px] mx-auto px-10">
          <div className="text-center mb-16">
            <h2 className="font-bold tracking-widest text-sm uppercase mb-3" style={{ color: theme.accent }}>{t(theme.label)} {t('Program')}</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white">{t('Why Choose Our Adventures')}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-2xl bg-[#276749]/10 flex items-center justify-center text-[#276749] mb-6 group-hover:bg-[#276749] group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">surfing</span>
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{t('Elite Equipment')}</h4>
              <p className="text-slate-600 dark:text-white/60 leading-relaxed">{t('We provide only top-of-the-line gear from industry-leading brands to ensure your safety and maximum performance.')}</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-2xl bg-[#276749]/10 flex items-center justify-center text-[#276749] mb-6 group-hover:bg-[#276749] group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">map</span>
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{t('Secret Routes')}</h4>
              <p className="text-slate-600 dark:text-white/60 leading-relaxed">{t("Our guides know the hidden gems of the Antalya coast that aren't on any standard tourist map.")}</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="size-16 rounded-2xl bg-[#276749]/10 flex items-center justify-center text-[#276749] mb-6 group-hover:bg-[#276749] group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">airport_shuttle</span>
              </div>
              <h4 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{t('Transfer Support')}</h4>
              <p className="text-slate-600 dark:text-white/60 leading-relaxed">{t("We offer transportation support for our international guests. All of our transfers are carried out with well-maintained vehicles that prioritize our guests' comfort.")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Showcase - Updated with Lifestyle/Social images */}
      <section className="py-24 bg-white/5 dark:bg-white/5">
        <div className="max-w-[1200px] mx-auto px-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
                {t('Explore the Mediterranean')}
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-white/70 text-lg leading-relaxed">
                <p>
                  {t('We turn outdoor sports into a smooth, enjoyable, and unforgettable experience. Our goal is to make you feel safe, comfortable, and completely present in the moment.')}
                </p>
                <p>
                  {t("In some of Antalya's most unique locations, we offer experiences for every level including SUP, climbing, cycling, and outdoor adventures. With carefully designed routes, you don't just do sports — you truly experience nature.")}
                </p>
                <p>
                  {t('Throughout the activity, we capture your moments with photo and video, while our team supports you to make your experience the best it can be.')}
                </p>
                <p>
                  {t('Whether you find peace in the middle of the sea, reach the top of the rocks, or ride through nature... Every experience is designed to give you a sense of freedom.')}
                </p>
                <p>
                  {t('Swim, explore, have fun, meet new people, and connect with nature.')}
                </p>
                <p className="font-semibold text-slate-800 dark:text-white">
                  {t('This is not just an activity.')}
                  <br />
                  {t('Wherever you are, freedom is with you.')}
                </p>
              </div>
              <div className="pt-4">
                <Link to="/events#booking-form" className="min-h-14 px-8 py-4 border-2 border-[#e87924] text-[#e87924] font-extrabold text-base rounded-xl hover:bg-[#e87924] hover:text-white transition-all flex items-center gap-2 w-fit">
                {t('Our Story')} <span className="material-symbols-outlined">trending_flat</span>
                </Link>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden h-64 shadow-xl">
                  {/* Social Breakfast/Picnic Vibe */}
                  <img className="w-full h-full object-cover" src="/yenianasayfa.jpg" alt="Group paddling" />
                </div>
                <div className="rounded-2xl overflow-hidden h-48 shadow-xl">
                  {/* Diver */}
                  <img className="w-full h-full object-cover" src="/yenianasayfa2.jpg" alt="Diver underwater" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-48 shadow-xl">
                  {/* Couple by Car Vibe */}
                  <img className="w-full h-full object-cover" src="/yenianasayfa3.png" alt="Relaxing on SUP" />
                </div>
                <div className="rounded-2xl overflow-hidden h-64 shadow-xl">
                  {/* Cliffs */}
                  <img className="w-full h-full object-cover" src="/yenianasayfa4.jpg" alt="Antalya Cliffs" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact CTA */}
      <section className="py-20 bg-[#f6f7f8] dark:bg-[#101a22]">
        <div className="max-w-[1000px] mx-auto px-10">
          <div className="bg-[#142236] rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <span className="material-symbols-outlined text-[200px] rotate-12">sailing</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">{t('Ready for your next adventure?')}</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">{t('Join our community and get exclusive early access to new routes and seasonal discounts.')}</p>
            <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={handleNewsletterSubmit}>
              <input
                className="flex-1 px-6 py-4 rounded-xl bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:ring-0 focus:border-white"
                placeholder={t('Enter your email')}
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button className="min-h-14 bg-[#e87924] text-white font-extrabold text-base px-8 py-4 rounded-xl hover:brightness-110 transition-colors">{t('Join Now')}</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
