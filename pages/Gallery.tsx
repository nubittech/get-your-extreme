import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { ExperienceCategory } from '../data/experienceThemes';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

type GalleryItem = {
  image: string;
  caption: string;
};

const outdoorGalleryImages: GalleryItem[] = [
  { image: '/outdoor.jpeg', caption: 'Outdoor Session 1' },
  { image: '/outdoor2.jpeg', caption: 'Outdoor Session 2' },
  { image: '/outdoor3.jpeg', caption: 'Outdoor Session 3' },
  { image: '/outdoor4.jpeg', caption: 'Outdoor Session 4' },
  { image: '/outdoor5.jpeg', caption: 'Outdoor Session 5' },
  { image: '/outdoor6.jpeg', caption: 'Outdoor Session 6' },
  { image: '/outdoor7.jpeg', caption: 'Outdoor Session 7' },
  { image: '/outdoor8.jpeg', caption: 'Outdoor Session 8' },
  { image: '/outdoor9.jpeg', caption: 'Outdoor Session 9' },
  { image: '/outdoor10.jpeg', caption: 'Outdoor Session 10' },
  { image: '/outdoor11.jpeg', caption: 'Outdoor Session 11' }
];

const waterWhatsappImages: GalleryItem[] = [
  'WhatsApp Image 2026-03-08 at 15.26.34 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.34.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.35 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.35.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.36 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.36 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.36.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.37 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.37 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.37.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.38 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.38 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.38.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.39 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.39 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.39.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.40 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.40 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.40.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.41 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.41 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.41 (3).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.41.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.42 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.42 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.42.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.43 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.43 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.43 (3).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.43.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.44 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.44 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.44 (3).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.44.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.45 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.45 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.45.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.46 (1).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.46 (2).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.46 (3).jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.46.jpeg',
  'WhatsApp Image 2026-03-08 at 15.26.47.jpeg'
].map((fileName, index) => ({
  image: encodeURI(`/${fileName}`),
  caption: `Water Gallery ${index + 1}`
}));

const galleryByCategory: Record<ExperienceCategory, GalleryItem[]> = {
  SUP: [
    { image: MEDIA_ASSETS.routeBeachparkLara, caption: 'Group Coast Paddle' },
    { image: MEDIA_ASSETS.routeDuden, caption: 'Duden Scenic Session' },
    { image: '/sub1.jpeg', caption: 'Waterfall SUP Experience' },
    { image: '/sub2.jpeg', caption: 'SUP Equipment Showcase' },
    { image: '/sub3.jpeg', caption: 'Antalya Coast Group Paddle' },
    { image: '/SUP-tour.jpg', caption: 'Sunset SUP Social' },
    ...waterWhatsappImages
  ],
  BIKE: outdoorGalleryImages,
  SKI: [
    { image: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&w=1974&auto=format&fit=crop', caption: 'Ski Group Warmup' },
    { image: 'https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=1974&auto=format&fit=crop', caption: 'Slope Coaching' },
    { image: 'https://images.unsplash.com/photo-1488441770602-aed21fc49bd5?q=80&w=1974&auto=format&fit=crop', caption: 'Winter Program Day' },
    { image: 'https://images.unsplash.com/photo-1455156218388-5e61b526818b?q=80&w=2070&auto=format&fit=crop', caption: 'Mountain Team Event' }
  ]
};

const Gallery: React.FC = () => {
  const { activeCategory, activeDate, theme } = useExperience();
  const { t } = useLanguage();
  const items = galleryByCategory[activeCategory];

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 md:py-20">
      <div className="flex flex-col gap-4 mb-12">
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
          {t(theme.label)} {t('Gallery')}
        </h1>
        <p className="text-slate-500 dark:text-[#9dadb9] text-lg max-w-2xl leading-relaxed">
          {t(theme.galleryHeadline)} {t('Active date filter:')} {activeDate}.
        </p>
      </div>

      <div className="mb-10 rounded-xl border border-slate-200 dark:border-[#3b4954] bg-white/60 dark:bg-[#1b232a]/40 px-5 py-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
            {t(theme.label)} {t('Program')}
          </span>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
            {t('Group Sessions')}
          </span>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ backgroundColor: theme.accentSoft, color: theme.accent }}>
            {t('Equipment Moments')}
          </span>
        </div>
      </div>

      <div className="columns-2 md:columns-3 gap-4 space-y-4">
        {items.map((item) => (
          <div key={item.image} className="break-inside-avoid">
            <div className="group relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 shadow-sm transition-transform hover:scale-[1.02]">
              <img className="w-full object-cover" src={item.image} alt={item.caption} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-semibold">{item.caption}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/events#booking-form"
          className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-bold text-white"
          style={{ backgroundColor: theme.accent }}
        >
          {t('Send Reservation Request')}
        </a>
      </div>
    </div>
  );
};

export default Gallery;
