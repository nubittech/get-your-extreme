import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import SpecialRequestDrawer from './SpecialRequestDrawer';
import { useExperience } from '../context/ExperienceContext';
import { useAuth } from '../context/AuthContext';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { SiteLanguage, useLanguage } from '../context/LanguageContext';

const languageOptions: Array<{ code: SiteLanguage; label: string }> = [
  { code: 'tr', label: 'TR' }, { code: 'en', label: 'EN' }, { code: 'uk', label: 'УК' }, { code: 'ru', label: 'РУ' }
];

const PublicLayout: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme } = useExperience();
  const { language, setLanguage, t } = useLanguage();
  const { user, profile, openAuthModal, signOut } = useAuth();

  // Helper to highlight active link
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display">
      {/* Header */}
      <header className="absolute top-0 left-0 z-50 w-full px-4 md:px-8 py-3 pointer-events-none">
        <div className="flex w-full items-start justify-between">
          {/* Logo */}
          <Link to="/" className="-ml-2 md:-ml-4 flex items-center group pointer-events-auto">
            <img src={MEDIA_ASSETS.logo} alt="Get Your Extreme logo" className="h-24 w-24 md:h-40 md:w-40 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden 2xl:flex flex-1 justify-end gap-4 items-center pr-4 2xl:pr-8 pointer-events-auto">
            <nav className="flex items-center gap-2">
              <Link to="/" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/') ? { backgroundColor: '#e87924' } : undefined}>{t('Home')}</Link>
              <Link to="/routes" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/routes') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/routes') ? { backgroundColor: '#e87924' } : undefined}>{t('Routes')}</Link>
              <Link to="/events" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/events') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/events') ? { backgroundColor: '#e87924' } : undefined}>{t('Events & Dates')}</Link>
              <Link to="/gallery" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/gallery') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/gallery') ? { backgroundColor: '#e87924' } : undefined}>{t('Gallery')}</Link>
              <Link to="/shop" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/shop') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/shop') ? { backgroundColor: '#e87924' } : undefined}>{t('Shop')}</Link>
              {profile?.role === 'admin' && (
                <Link to="/admin" className={`min-h-12 px-4 rounded-xl border inline-flex items-center text-base font-bold shadow-md transition-all hover:-translate-y-0.5 ${isActive('/admin') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90 hover:border-[#276749] hover:bg-[#276749]'}`} style={isActive('/admin') ? { backgroundColor: '#e87924' } : undefined}>{t('Admin')}</Link>
              )}
            </nav>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-white/20 bg-black/35 px-2.5 py-1 text-xs font-semibold text-white">
                  {profile?.refCode ?? 'No Ref'}
                </span>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="min-h-11 rounded-lg border border-white/20 bg-[#142236]/85 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1d3149]"
                >
                  {t('Sign Out')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal('signin')}
                className="min-h-11 rounded-lg border border-white/20 bg-[#142236]/85 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1d3149]"
              >
                {t('Sign In')}
              </button>
            )}
            <a
              href="/events#booking-form"
              className="flex min-h-12 min-w-[176px] items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-white text-base font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: '#e87924' }}
            >
              {t('Reservation Form')}
            </a>
            <div className="flex items-center gap-1.5 rounded-xl border border-white/20 bg-[#142236]/85 p-1.5 shadow-lg backdrop-blur" role="group" aria-label={t('Choose language')}>
              {languageOptions.map((option) => (
                <button key={option.code} type="button" onClick={() => setLanguage(option.code)} aria-pressed={language === option.code}
                  className={`min-h-10 min-w-12 rounded-lg px-3 text-sm font-extrabold transition-all ${language === option.code ? 'text-white shadow-md' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
                  style={language === option.code ? { backgroundColor: '#e87924' } : undefined}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="2xl:hidden mt-1 ml-auto flex items-center gap-2 text-white pointer-events-auto">
            <div className="flex items-center gap-0.5 rounded-xl border border-white/20 bg-[#142236]/90 p-1 shadow-lg" role="group" aria-label={t('Choose language')}>
              {languageOptions.map((option) => (
                <button key={option.code} type="button" onClick={() => setLanguage(option.code)} aria-pressed={language === option.code}
                  className={`min-h-9 min-w-9 rounded-lg px-1.5 text-[11px] font-extrabold ${language === option.code ? 'text-white' : 'text-white/85'}`}
                  style={language === option.code ? { backgroundColor: '#e87924' } : undefined}>
                  {option.label}
                </button>
              ))}
            </div>
            <button type="button" aria-label="Open menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className="material-symbols-outlined cursor-pointer">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
           <div className="2xl:hidden absolute top-full left-0 w-full bg-[#101a22]/95 backdrop-blur-sm p-4 flex flex-col gap-2 shadow-xl pointer-events-auto">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/') ? { backgroundColor: '#e87924' } : undefined}>{t('Home')}</Link>
              <Link to="/routes" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/routes') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/routes') ? { backgroundColor: '#e87924' } : undefined}>{t('Routes')}</Link>
              <Link to="/events" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/events') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/events') ? { backgroundColor: '#e87924' } : undefined}>{t('Events & Dates')}</Link>
              <Link to="/gallery" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/gallery') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/gallery') ? { backgroundColor: '#e87924' } : undefined}>{t('Gallery')}</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/shop') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/shop') ? { backgroundColor: '#e87924' } : undefined}>{t('Shop')}</Link>
              {profile?.role === 'admin' && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className={`min-h-12 flex items-center px-4 rounded-xl border text-base font-bold ${isActive('/admin') ? 'border-[#f28a35] text-white' : 'border-white/15 bg-[#142236]/80 text-white/90'}`} style={isActive('/admin') ? { backgroundColor: '#e87924' } : undefined}>{t('Admin')}</Link>
              )}
              {!user ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    openAuthModal('signin');
                  }}
                  className="rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white/90 text-left"
                >
                  {t('Sign In')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    signOut();
                  }}
                  className="rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white/90 text-left"
                >
                  {t('Sign Out')} ({profile?.refCode ?? 'No Ref'})
                </button>
              )}
           </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full pt-24 md:pt-44 bg-[#f6f7f8] dark:bg-[#101a22]">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#101a22] border-t border-white/5 py-12 text-white w-full">
        <div className="max-w-[1200px] mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="space-y-6 max-w-xs">
              <div className="flex items-center gap-2">
                <img src={MEDIA_ASSETS.logo} alt="Get Your Extreme logo" className="size-7 rounded object-cover ring-1 ring-white/15" />
                <span className="text-xl font-extrabold tracking-tight">GET YOUR EXTREME</span>
              </div>
              <p className="text-white/40 text-sm">
                {t('Get Your Extreme is an outdoor equipment and training brand that brings people together with sports such as SUP, Wing Foil, Cycling, Rock and Mountain Climbing, Skiing, and Snowboarding in the unique nature of the Mediterranean.')}
                <br />
                <br />
                {t('Through equipment rental and custom experiences, it aims to offer everyone an enjoyable and unforgettable sports experience in their own way.')}
              </p>
              <div className="flex gap-4">
                <a
                  className="text-white/60 hover:text-[#1183d4] transition-colors"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <span className="material-symbols-outlined">photo_camera</span>
                </a>
                <a
                  className="text-white/60 hover:text-[#1183d4] transition-colors"
                  href="https://wa.me/905425550000"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <span className="material-symbols-outlined">chat</span>
                </a>
                <a
                  className="text-white/60 hover:text-[#1183d4] transition-colors"
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <span className="material-symbols-outlined">play_circle</span>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-4">
                <h5 className="font-bold text-white">{t('Explore')}</h5>
                <ul className="space-y-2 text-white/40 text-sm">
                  <li><Link className="hover:text-[#1183d4] transition-colors" to="/routes">{t('All Activities')}</Link></li>
                  <li><Link className="hover:text-[#1183d4] transition-colors" to="/routes">{t('Popular Routes')}</Link></li>
                  <li><Link className="hover:text-[#e87924] transition-colors" to="/events#booking-form">{t('Reservation Form')}</Link></li>
                  <li><Link className="hover:text-[#e87924] transition-colors" to="/events">{t('Events & Dates')}</Link></li>
                  <li><Link className="hover:text-[#1183d4] transition-colors" to="/gallery">{t('Gallery')}</Link></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h5 className="font-bold text-white">{t('Support')}</h5>
                <ul className="space-y-2 text-white/40 text-sm">
                  <li><a className="hover:text-[#1183d4] transition-colors" href="tel:+905461363407">{t('Call Us')}</a></li>
                  <li><a className="hover:text-[#1183d4] transition-colors" href="mailto:booking@getyourextreme.com">{t('Email Support')}</a></li>
                  <li><a className="hover:text-[#1183d4] transition-colors" href="https://wa.me/905425550000" target="_blank" rel="noreferrer">WhatsApp</a></li>
                  {profile?.role === 'admin' && (
                    <li><Link className="hover:text-[#1183d4] transition-colors" to="/admin">{t('Admin Panel')}</Link></li>
                  )}
                </ul>
              </div>
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-white">{t('Visit Us')}</h5>
              <p className="text-white/40 text-sm flex items-start gap-2 max-w-[200px]">
                <span className="material-symbols-outlined text-[#1183d4] text-lg">location_on</span>
                Kışla, 53/1 Sk., 07040 Muratpaşa/Antalya
              </p>
              <p className="text-white/40 text-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-[#1183d4] text-lg">call</span>
                +90 546 136 34 07
              </p>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 text-center text-white/20 text-xs">
            © 2024 GET YOUR EXTREME. All rights reserved. Professional Watersports Association Member.
          </div>
          <div className="mt-6 flex items-center justify-center gap-8 md:gap-12 pb-2">
            <img
              src="/sup-club-antalya.png"
              alt="SUP Club Antalya"
              className="h-12 w-auto object-contain opacity-90"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <img
              src="/skatinger.png"
              alt="Skatinger"
              className="h-10 w-auto object-contain opacity-90"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <div className="mt-4 flex flex-col items-center gap-3 text-white/60 text-xs">
            <span className="uppercase tracking-[0.25em]">{t('Payment Methods')}</span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <img
                src="/visa.jpeg"
                alt="Visa"
                className="h-8 w-auto rounded bg-white/90 px-2 py-1 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <img
                src="/master.jpeg"
                alt="Mastercard"
                className="h-8 w-auto rounded bg-white/90 px-2 py-1 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <img
                src="/iyizico.png"
                alt="iyzico ile öde"
                className="h-8 w-auto rounded bg-white/90 px-2 py-1 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </footer>
      <SpecialRequestDrawer />
    </div>
  );
};

export default PublicLayout;
