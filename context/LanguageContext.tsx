import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type SiteLanguage = 'tr' | 'en' | 'uk' | 'ru';

const LANGUAGE_STORAGE_KEY = 'gye_site_language';

const translations: Record<Exclude<SiteLanguage, 'en'>, Record<string, string>> = {
  tr: {
    Home: 'Ana Sayfa', Routes: 'Rotalar', Gallery: 'Galeri', Shop: 'Mağaza', Admin: 'Yönetim',
    'Sign Out': 'Çıkış Yap', 'Sign In': 'Giriş Yap', 'Reservation Form': 'Rezervasyon Formu',
    Explore: 'Keşfet', Support: 'Destek', 'All Activities': 'Tüm Aktiviteler', 'Popular Routes': 'Popüler Rotalar',
    'Call Us': 'Bizi Arayın', 'Email Support': 'E-posta Desteği', 'Admin Panel': 'Yönetim Paneli',
    'Visit Us': 'Bizi Ziyaret Edin', 'Payment Methods': 'Ödeme Yöntemleri',
    'WATER ADVENTURES': 'SU MACERALARI', 'OUTDOOR LIFE': 'DOĞA HAYATI', 'SUMMIT DIVISION': 'ZİRVE EKİBİ',
    "Experience the Thrill of Antalya's Waters": 'Antalya Sularında Macerayı Keşfedin',
    'Premium water sports experiences for groups, private sessions, and coastal explorers. From calm paddling routes to dynamic water adventures, discover Antalya’s waters your way. We recommend reviewing our routes in the “ROUTES” section before booking.': 'Gruplar, özel seanslar ve sahil kaşifleri için seçkin su sporları deneyimleri. Sakin kürek rotalarından hareketli su maceralarına kadar Antalya’yı kendi tarzınızda keşfedin. Rezervasyon öncesinde Rotalar bölümüne göz atmanızı öneririz.',
    'Guided Cycling, Hiking & Climbing Adventures in Antalya': 'Antalya’da Rehberli Bisiklet, Doğa Yürüyüşü ve Tırmanış Maceraları',
    'Curated outdoor experiences for exploration, movement, and connection with nature. Cycling, hiking, camping, and discovery routes designed to enjoy the outdoors your way.': 'Keşif, hareket ve doğayla buluşma için özenle hazırlanan açık hava deneyimleri. Bisiklet, doğa yürüyüşü, kamp ve keşif rotalarını kendi tarzınızda yaşayın.',
    'High Altitude Climbing and Winter Skiing Sports Planning': 'Yüksek İrtifa Tırmanışı ve Kış Kayağı Maceraları',
    'High-altitude adventures built on discipline, endurance, and respect for the mountains. Rock and mountain climbing, skiing, and snowboarding experiences designed to challenge both body and mind.': 'Disiplin, dayanıklılık ve dağlara saygıyla hazırlanan yüksek irtifa maceraları. Bedeni ve zihni zorlayan kaya tırmanışı, dağcılık, kayak ve snowboard deneyimleri.',
    'Why Choose Our Adventures': 'Maceralarımızı Neden Seçmelisiniz?', 'Elite Equipment': 'Üst Düzey Ekipman',
    'We provide only top-of-the-line gear from industry-leading brands to ensure your safety and maximum performance.': 'Güvenliğiniz ve en iyi performansınız için sektörün önde gelen markalarının kaliteli ekipmanlarını sunuyoruz.',
    'Secret Routes': 'Özel Rotalar', 'Our guides know the hidden gems of the Antalya coast that aren\'t on any standard tourist map.': 'Rehberlerimiz Antalya sahilinin standart turist haritalarında yer almayan saklı güzelliklerini bilir.',
    'Transfer Support': 'Transfer Desteği', 'Explore the Mediterranean': 'Akdeniz’i Keşfedin',
    'Ready for your next adventure?': 'Yeni maceranıza hazır mısınız?',
    'Join our community and get exclusive early access to new routes and seasonal discounts.': 'Topluluğumuza katılın; yeni rotalara ve sezon indirimlerine erkenden ulaşın.',
    'Enter your email': 'E-posta adresinizi girin', 'Join Now': 'Şimdi Katıl',
    'Routes and Maps': 'Rotalar ve Haritalar', 'Active day:': 'Seçili tarih:', 'Distance': 'Mesafe', 'Duration': 'Süre', 'Level': 'Seviye', 'Type': 'Tür',
    'Open Route Details': 'Rota Detaylarını Aç', 'Open Pickup In Google Maps': 'Buluşma Noktasını Google Haritalar’da Aç',
    'Request This Route': 'Bu Rota İçin Talep Gönder', 'Ask on WhatsApp': 'WhatsApp’tan Sor', 'Meeting Point': 'Buluşma Noktası', 'Best For': 'Kimler İçin Uygun',
    'Send Reservation Request': 'Rezervasyon Talebi Gönder', 'Group Sessions': 'Grup Seansları', 'Equipment Moments': 'Ekipman Anları',
    'Gear Catalog': 'Ekipman Kataloğu', 'Catalog Info': 'Katalog Bilgisi', 'Rentals, Group Packages and Sales Support': 'Kiralama, Grup Paketleri ve Satış Desteği',
    'WhatsApp Inquiry': 'WhatsApp’tan Bilgi Alın', 'Call for Details': 'Detaylar İçin Arayın', 'Rental / Sale': 'Kiralama / Satış',
    'Inquiry': 'Bilgi Alın', Rental: 'Kiralama', 'Event Calendar': 'Etkinlik Takvimi', 'Prev': 'Önceki', 'Next': 'Sonraki',
    'Select a day to see {activity} events and available slots.': '{activity} etkinliklerini ve uygun yerleri görmek için bir gün seçin.',
    '{activity} schedule': '{activity} programı', 'Active Events': 'Aktif Etkinlik', 'Loading events...': 'Etkinlikler yükleniyor...',
    'Events could not be loaded.': 'Etkinlikler yüklenemedi.', 'No event published for this day.': 'Bu gün için yayımlanmış etkinlik yok.',
    'Complete Reservation': 'Rezervasyonu Tamamla', 'Pickup Stop': 'Alınış Noktası', Participants: 'Katılımcı Sayısı', 'Seats Left': 'Kalan Yer',
    'Name Surname': 'Ad Soyad', 'Participant Name': 'Katılımcı Adı', Email: 'E-posta', Hotel: 'Otel', Phone: 'Telefon', 'Referral Code': 'Referans Kodu',
    'Price on request': 'Fiyat için iletişime geçin', 'Reserve Now': 'Şimdi Rezervasyon Yap', 'Contact us on WhatsApp': 'WhatsApp’tan bize ulaşın',
    'For current service status and details, contact us on WhatsApp.': 'Güncel servis durumu ve detaylar için WhatsApp’tan bize ulaşın.',
    'Reservation Update': 'Rezervasyon Bilgisi', 'Action Required': 'İşlem Gerekli', Notice: 'Bilgi', Tamam: 'Tamam', Close: 'Kapat',
    'Choose language': 'Dil seçin',
  },
  uk: {
    Home: 'Головна', Routes: 'Маршрути', Gallery: 'Галерея', Shop: 'Магазин', Admin: 'Адмін',
    'Sign Out': 'Вийти', 'Sign In': 'Увійти', 'Reservation Form': 'Форма бронювання', Explore: 'Досліджуйте', Support: 'Підтримка',
    'All Activities': 'Усі активності', 'Popular Routes': 'Популярні маршрути', 'Call Us': 'Зателефонуйте', 'Email Support': 'Підтримка електронною поштою',
    'Admin Panel': 'Панель адміністратора', 'Visit Us': 'Завітайте до нас', 'Payment Methods': 'Способи оплати',
    'WATER ADVENTURES': 'ВОДНІ ПРИГОДИ', 'OUTDOOR LIFE': 'АКТИВНИЙ ВІДПОЧИНОК', 'SUMMIT DIVISION': 'ГІРСЬКИЙ НАПРЯМ',
    "Experience the Thrill of Antalya's Waters": 'Відчуйте захоплення водами Анталії',
    'Guided Cycling, Hiking & Climbing Adventures in Antalya': 'Велосипедні, піші та альпіністські пригоди в Анталії з гідом',
    'Why Choose Our Adventures': 'Чому обирають наші пригоди?', 'Elite Equipment': 'Професійне спорядження', 'Secret Routes': 'Таємні маршрути',
    'Transfer Support': 'Трансфер', 'Explore the Mediterranean': 'Відкрийте для себе Середземномор’я',
    'Ready for your next adventure?': 'Готові до наступної пригоди?', 'Enter your email': 'Введіть електронну пошту', 'Join Now': 'Приєднатися',
    'Routes and Maps': 'Маршрути та мапи', 'Distance': 'Відстань', 'Duration': 'Тривалість', 'Level': 'Рівень', 'Type': 'Тип',
    'Open Route Details': 'Переглянути маршрут', 'Open Pickup In Google Maps': 'Відкрити місце зустрічі в Google Maps',
    'Request This Route': 'Запитати про цей маршрут', 'Ask on WhatsApp': 'Запитати у WhatsApp', 'Meeting Point': 'Місце зустрічі', 'Best For': 'Найкраще для',
    'Send Reservation Request': 'Надіслати запит на бронювання', 'Group Sessions': 'Групові заняття', 'Equipment Moments': 'Спорядження',
    'Gear Catalog': 'Каталог спорядження', 'Catalog Info': 'Інформація про каталог', 'Rentals, Group Packages and Sales Support': 'Оренда, групові пакети та продаж',
    'WhatsApp Inquiry': 'Запит у WhatsApp', 'Call for Details': 'Зателефонувати для деталей', 'Rental / Sale': 'Оренда / продаж', 'Inquiry': 'Запит', Rental: 'Оренда',
    'Event Calendar': 'Календар подій', Prev: 'Назад', Next: 'Далі',
    'Select a day to see {activity} events and available slots.': 'Оберіть день, щоб побачити події {activity} та вільні місця.',
    '{activity} schedule': 'Розклад: {activity}', 'Active Events': 'Активні події', 'Loading events...': 'Завантаження подій...',
    'Events could not be loaded.': 'Не вдалося завантажити події.', 'No event published for this day.': 'На цей день подій немає.',
    'Complete Reservation': 'Завершити бронювання', 'Pickup Stop': 'Місце посадки', Participants: 'Кількість учасників', 'Seats Left': 'Вільні місця',
    'Name Surname': 'Ім’я та прізвище', 'Participant Name': 'Ім’я учасника', Email: 'Електронна пошта', Hotel: 'Готель', Phone: 'Телефон', 'Referral Code': 'Реферальний код',
    'Price on request': 'Ціна за запитом', 'Reserve Now': 'Забронювати', 'Contact us on WhatsApp': 'Зв’яжіться з нами у WhatsApp',
    'For current service status and details, contact us on WhatsApp.': 'Щоб дізнатися актуальний статус і деталі послуги, напишіть нам у WhatsApp.',
    'Reservation Update': 'Оновлення бронювання', 'Action Required': 'Потрібна дія', Notice: 'Повідомлення', Tamam: 'Гаразд', Close: 'Закрити', 'Choose language': 'Оберіть мову'
  },
  ru: {
    Home: 'Главная', Routes: 'Маршруты', Gallery: 'Галерея', Shop: 'Магазин', Admin: 'Админ',
    'Sign Out': 'Выйти', 'Sign In': 'Войти', 'Reservation Form': 'Форма бронирования', Explore: 'Исследуйте', Support: 'Поддержка',
    'All Activities': 'Все активности', 'Popular Routes': 'Популярные маршруты', 'Call Us': 'Позвонить', 'Email Support': 'Поддержка по электронной почте',
    'Admin Panel': 'Панель администратора', 'Visit Us': 'Посетите нас', 'Payment Methods': 'Способы оплаты',
    'WATER ADVENTURES': 'ВОДНЫЕ ПРИКЛЮЧЕНИЯ', 'OUTDOOR LIFE': 'АКТИВНЫЙ ОТДЫХ', 'SUMMIT DIVISION': 'ГОРНОЕ НАПРАВЛЕНИЕ',
    "Experience the Thrill of Antalya's Waters": 'Откройте для себя водные приключения Антальи',
    'Guided Cycling, Hiking & Climbing Adventures in Antalya': 'Велосипедные, пешие и альпинистские приключения в Анталье с гидом',
    'Why Choose Our Adventures': 'Почему выбирают наши приключения?', 'Elite Equipment': 'Профессиональное снаряжение', 'Secret Routes': 'Секретные маршруты',
    'Transfer Support': 'Трансфер', 'Explore the Mediterranean': 'Откройте для себя Средиземноморье',
    'Ready for your next adventure?': 'Готовы к следующему приключению?', 'Enter your email': 'Введите электронную почту', 'Join Now': 'Присоединиться',
    'Routes and Maps': 'Маршруты и карты', Distance: 'Расстояние', Duration: 'Длительность', Level: 'Уровень', Type: 'Тип',
    'Open Route Details': 'Открыть маршрут', 'Open Pickup In Google Maps': 'Открыть место встречи в Google Maps',
    'Request This Route': 'Запросить этот маршрут', 'Ask on WhatsApp': 'Спросить в WhatsApp', 'Meeting Point': 'Место встречи', 'Best For': 'Подходит для',
    'Send Reservation Request': 'Отправить запрос на бронирование', 'Group Sessions': 'Групповые занятия', 'Equipment Moments': 'Снаряжение',
    'Gear Catalog': 'Каталог снаряжения', 'Catalog Info': 'Информация о каталоге', 'Rentals, Group Packages and Sales Support': 'Аренда, групповые пакеты и продажа',
    'WhatsApp Inquiry': 'Запрос в WhatsApp', 'Call for Details': 'Позвонить для подробностей', 'Rental / Sale': 'Аренда / продажа', Inquiry: 'Запрос', Rental: 'Аренда',
    'Event Calendar': 'Календарь мероприятий', Prev: 'Назад', Next: 'Далее',
    'Select a day to see {activity} events and available slots.': 'Выберите день, чтобы увидеть мероприятия {activity} и свободные места.',
    '{activity} schedule': 'Расписание: {activity}', 'Active Events': 'Активные мероприятия', 'Loading events...': 'Загрузка мероприятий...',
    'Events could not be loaded.': 'Не удалось загрузить мероприятия.', 'No event published for this day.': 'На этот день мероприятий нет.',
    'Complete Reservation': 'Завершить бронирование', 'Pickup Stop': 'Место посадки', Participants: 'Количество участников', 'Seats Left': 'Свободные места',
    'Name Surname': 'Имя и фамилия', 'Participant Name': 'Имя участника', Email: 'Электронная почта', Hotel: 'Отель', Phone: 'Телефон', 'Referral Code': 'Реферальный код',
    'Price on request': 'Цена по запросу', 'Reserve Now': 'Забронировать', 'Contact us on WhatsApp': 'Свяжитесь с нами в WhatsApp',
    'For current service status and details, contact us on WhatsApp.': 'Уточните актуальный статус и детали услуги в WhatsApp.',
    'Reservation Update': 'Обновление бронирования', 'Action Required': 'Требуется действие', Notice: 'Уведомление', Tamam: 'Хорошо', Close: 'Закрыть', 'Choose language': 'Выберите язык'
  }
};

Object.assign(translations.tr, {
  'Events & Dates': 'Etkinlik ve Tarihler', 'Choose a date to view upcoming activities and reserve your place.': 'Yaklaşan etkinlikleri görmek ve yerinizi ayırtmak için bir tarih seçin.',
  'Water Routes': 'Su Rotaları', 'Land Routes': 'Kara Rotaları', 'High Altitude Routes': 'Yüksek İrtifa Rotaları', 'Route categories': 'Rota kategorileri',
  Program: 'Programı', 'Routes and Maps': 'Rotalar ve Haritalar', Route: 'Rota',
  'Active day:': 'Seçili tarih:', 'Review route details and open expanded briefing in-page before sending a reservation request.': 'Rezervasyon talebi göndermeden önce rota ayrıntılarını ve kapsamlı bilgilendirmeyi inceleyin.',
  'Category selector': 'Kategori seçimi', 'Thanks. We saved your email for route updates.': 'Teşekkürler. Rota güncellemeleri için e-posta adresinizi kaydettik.',
  'Active date filter:': 'Seçili tarih:', 'Gallery': 'Galeri', 'Gear Catalog': 'Ekipman Kataloğu',
  'This catalog follows selected category: {category}. Contact our team for live stock and group pricing.': 'Bu katalog seçili kategoriye göre hazırlanmıştır: {category}. Güncel stok ve grup fiyatları için ekibimizle iletişime geçin.',
  'Stable race-friendly board for tours and all-day rentals.': 'Turlar ve günlük kiralama için dengeli, yarışa uygun SUP tahtası.',
  'Lightweight paddle with ergonomic grip and fast response.': 'Ergonomik tutuşlu, hafif ve hızlı tepki veren kürek.',
  'Certified vest set in multiple sizes for group reservations.': 'Grup rezervasyonları için farklı bedenlerde sertifikalı yelekler.',
  'All-terrain MTB setup with responsive hydraulic brakes.': 'Tepkili hidrolik frenlere sahip, her araziye uygun dağ bisikleti.',
  'Light shell helmet for road and city tours.': 'Yol ve şehir turları için hafif kask.',
  'Gloves, lights, and hydration bundle for group rides.': 'Grup sürüşleri için eldiven, ışık ve sıvı taşıma seti.',
  'Balanced ski setup for beginner and intermediate tracks.': 'Başlangıç ve orta seviye pistler için dengeli kayak seti.',
  'Impact-ready winter helmet with anti-fog visor.': 'Buğu önleyici vizörlü, darbelere dayanıklı kış kaskı.',
  'Comfort-fit boots for day programs and slope lessons.': 'Günlük programlar ve pist dersleri için rahat kayak botları.',
  'Beginner Friendly': 'Başlangıç Seviyesi', Scenic: 'Manzaralı', 'Most Popular': 'En Popüler', 'Summit Division': 'Zirve Ekibi',
  'Beach Park Social Loop': 'Beach Park Sosyal Rotası', 'SupClupAntalyaRoute - Lara Balık': 'SupClupAntalya Rotası - Lara Balık',
  'Duden Waterline Route': 'Düden Su Hattı Rotası', 'Beach Park to Lara Coast': 'Beach Park’tan Lara Sahili’ne',
  'Cycling - Güver Cliff / Canyon Route': 'Bisiklet - Güver Uçurumu / Kanyon Rotası', 'Summit Division Route': 'Zirve Ekibi Rotası',
  'Families and social sessions': 'Aileler ve sosyal gruplar', 'Photo and video focused calm-water sessions': 'Sakin suda fotoğraf ve video çekimleri',
  'Advanced paddlers with open-sea experience': 'Açık deniz deneyimli ileri seviye kürekçiler', 'Active groups with prior paddling': 'Kürek deneyimi olan aktif gruplar',
  'Scenic rides and photo-focused cycling groups': 'Manzaralı sürüşler ve fotoğraf odaklı bisiklet grupları', 'Experienced ski groups': 'Deneyimli kayak grupları',
  'Free': 'Ücretsiz', Easy: 'Kolay', Loop: 'Döngü', Beginner: 'Başlangıç', 'One Way': 'Tek Yön', Moderate: 'Orta', Advanced: 'İleri Seviye',
  '2 Hours': '2 Saat', '3 Hours': '3 Saat', '6 Hours': '6 Saat', '2 - 2.5 Hours': '2 - 2,5 Saat', '3-4 Hours': '3-4 Saat',
  'Beach Park Main Gate': 'Beach Park Ana Kapısı', 'Lara Balık - SupClubAntalya Private Access Area': 'Lara Balık - SupClubAntalya Özel Giriş Alanı',
  'Duden Pickup Point': 'Düden Buluşma Noktası', 'Beach Park Start Zone': 'Beach Park Başlangıç Alanı',
  'Guver Cliff Canyon Entrance': 'Güver Uçurumu Kanyon Girişi', 'Upper Lift Exit': 'Üst Telesiyej Çıkışı',
  'A relaxed cycle route is ideal for first-time paddlers and mixed groups with smooth coastal waters. It is a busy route as the most preferred population.': 'Sakin kıyı sularındaki bu rahat rota, ilk kez kürek çekenler ve karma gruplar için uygundur. En çok tercih edilen rotalardan biridir.',
  'The Dover Cliff is an impressive canyon just 15 km from Antalya, formed by water carving rocks over about 1 million years. With a depth of 115 meters, lush vegetation and a waterway extending to the Mediterranean Sea, it is a hidden nature scene that cannot be returned without taking photos, watched from above.': 'Antalya’ya yalnızca 15 km uzaklıktaki Güver Uçurumu, suyun yaklaşık bir milyon yılda kayaları aşındırmasıyla oluşmuş etkileyici bir kanyondur. 115 metre derinliği, yemyeşil bitki örtüsü ve Akdeniz’e uzanan su yolu ile yukarıdan izlenebilen eşsiz bir doğa manzarası sunar.',
  'Ranked among the world\'s top three rock climbing destinations, Geyikbayiri awaits you in the Taurus Mountains with over 1,000 routes designed to push your limits. If you want to reach the summit with us in this extreme experience, reserve your spot.': 'Dünyanın en iyi üç kaya tırmanışı noktasından biri olan Geyikbayırı, Toros Dağları’nda sınırlarınızı zorlayacak 1.000’den fazla rotayla sizi bekliyor. Bu macerada zirveye bizimle ulaşmak için yerinizi ayırtın.',
  'Get Your Extreme is an outdoor equipment and training brand that brings people together with sports such as SUP, Wing Foil, Cycling, Rock and Mountain Climbing, Skiing, and Snowboarding in the unique nature of the Mediterranean.': 'Get Your Extreme; SUP, wing foil, bisiklet, kaya ve dağ tırmanışı, kayak ve snowboard gibi sporlarla insanları Akdeniz’in eşsiz doğasında buluşturan bir outdoor ekipman ve eğitim markasıdır.',
  'Through equipment rental and custom experiences, it aims to offer everyone an enjoyable and unforgettable sports experience in their own way.': 'Ekipman kiralama ve kişiye özel deneyimlerle herkese kendi tarzında keyifli ve unutulmaz bir spor deneyimi sunmayı amaçlar.',
  'What Should You Bring?': 'Yanınızda Ne Getirmelisiniz?', 'Included': 'Dahil Olanlar', 'Not Included': 'Dahil Olmayanlar', 'Important Information': 'Önemli Bilgiler',
  'Outdoor Session 1': 'Outdoor Seansı 1', 'Outdoor Session 2': 'Outdoor Seansı 2', 'Outdoor Session 3': 'Outdoor Seansı 3', 'Outdoor Session 4': 'Outdoor Seansı 4',
  'Outdoor Session 5': 'Outdoor Seansı 5', 'Outdoor Session 6': 'Outdoor Seansı 6', 'Outdoor Session 7': 'Outdoor Seansı 7', 'Outdoor Session 8': 'Outdoor Seansı 8',
  'Outdoor Session 9': 'Outdoor Seansı 9', 'Outdoor Session 10': 'Outdoor Seansı 10', 'Outdoor Session 11': 'Outdoor Seansı 11',
  'Water Gallery': 'Su Galerisi', 'Group Coast Paddle': 'Sahil Grup Kürek Seansı', 'Duden Scenic Session': 'Düden Manzara Seansı',
  'Waterfall SUP Experience': 'Şelalede SUP Deneyimi', 'SUP Equipment Showcase': 'SUP Ekipmanları', 'Antalya Coast Group Paddle': 'Antalya Sahili Grup Kürek Seansı',
  'Sunset SUP Social': 'Gün Batımı SUP Buluşması', 'Ski Group Warmup': 'Grup Kayak Isınması', 'Slope Coaching': 'Pist Eğitimi', 'Winter Program Day': 'Kış Programı', 'Mountain Team Event': 'Dağ Ekip Etkinliği'
});

Object.assign(translations.uk, {
  'Events & Dates': 'Події та дати', 'Choose a date to view upcoming activities and reserve your place.': 'Оберіть дату, щоб переглянути майбутні заходи та забронювати місце.',
  'Water Routes': 'Водні маршрути', 'Land Routes': 'Наземні маршрути', 'High Altitude Routes': 'Висотні маршрути', 'Route categories': 'Категорії маршрутів'
});

Object.assign(translations.ru, {
  'Events & Dates': 'События и даты', 'Choose a date to view upcoming activities and reserve your place.': 'Выберите дату, чтобы посмотреть предстоящие мероприятия и забронировать место.',
  'Water Routes': 'Водные маршруты', 'Land Routes': 'Наземные маршруты', 'High Altitude Routes': 'Высотные маршруты', 'Route categories': 'Категории маршрутов'
});

Object.assign(translations.uk, {
  Program: 'програма', 'Routes and Maps': 'Маршрути та мапи', Route: 'Маршрут', 'Active day:': 'Обрана дата:',
  'Review route details and open expanded briefing in-page before sending a reservation request.': 'Перегляньте деталі маршруту та повний опис перед надсиланням запиту на бронювання.',
  'Category selector': 'Вибір категорії', 'Thanks. We saved your email for route updates.': 'Дякуємо! Ми зберегли вашу електронну адресу для оновлень маршрутів.',
  'Active date filter:': 'Обрана дата:', Gallery: 'Галерея', 'Gear Catalog': 'Каталог спорядження',
  'This catalog follows selected category: {category}. Contact our team for live stock and group pricing.': 'Каталог відповідає вибраній категорії: {category}. Зверніться до нас, щоб дізнатися про наявність і ціни для груп.',
  'Stable race-friendly board for tours and all-day rentals.': 'Стабільна дошка для турів і оренди на цілий день.',
  'Lightweight paddle with ergonomic grip and fast response.': 'Легке весло з ергономічною ручкою та швидкою реакцією.',
  'Certified vest set in multiple sizes for group reservations.': 'Сертифіковані жилети різних розмірів для групових бронювань.',
  'All-terrain MTB setup with responsive hydraulic brakes.': 'Гірський велосипед для різних типів місцевості з чутливими гідравлічними гальмами.',
  'Light shell helmet for road and city tours.': 'Легкий шолом для шосейних і міських турів.',
  'Gloves, lights, and hydration bundle for group rides.': 'Набір рукавичок, ліхтарів і пляшки для групових поїздок.',
  'Balanced ski setup for beginner and intermediate tracks.': 'Збалансований комплект лиж для початкового та середнього рівня.',
  'Impact-ready winter helmet with anti-fog visor.': 'Зимовий шолом із захистом від ударів і протитуманним візором.',
  'Comfort-fit boots for day programs and slope lessons.': 'Зручні черевики для денних програм і занять на схилі.',
  'Beginner Friendly': 'Для початківців', Scenic: 'Мальовничий', 'Most Popular': 'Найпопулярніший', Beginner: 'Початковий',
  'Beach Park Social Loop': 'Соціальний маршрут Beach Park', 'SupClupAntalyaRoute - Lara Balık': 'Маршрут SupClupAntalya - Lara Balık',
  'Duden Waterline Route': 'Водний маршрут Дюден', 'Beach Park to Lara Coast': 'Від Beach Park до узбережжя Лара',
  'Cycling - Güver Cliff / Canyon Route': 'Веломаршрут каньйоном Гювер', 'Summit Division Route': 'Маршрут гірського напряму',
  'Families and social sessions': 'Сім’ї та групові прогулянки', 'Advanced paddlers with open-sea experience': 'Досвідчені веслувальники з досвідом відкритого моря',
  'Active Events': 'Активні події', 'Loading events...': 'Завантаження подій...', 'No event published for this day.': 'На цей день подій немає.',
  'Complete Reservation': 'Завершити бронювання', 'Pickup Stop': 'Місце посадки', Participants: 'Кількість учасників', 'Seats Left': 'Вільні місця',
  'Name Surname': 'Ім’я та прізвище', 'Participant Name': 'Ім’я учасника', Email: 'Електронна пошта', Hotel: 'Готель', Phone: 'Телефон', 'Referral Code': 'Реферальний код',
  'For current service status and details, contact us on WhatsApp.': 'Щоб дізнатися актуальний статус та деталі послуги, напишіть нам у WhatsApp.'
});

Object.assign(translations.ru, {
  Program: 'программа', 'Routes and Maps': 'Маршруты и карты', Route: 'Маршрут', 'Active day:': 'Выбранная дата:',
  'Review route details and open expanded briefing in-page before sending a reservation request.': 'Перед отправкой запроса на бронирование изучите описание и подробности маршрута.',
  'Category selector': 'Выбор категории', 'Thanks. We saved your email for route updates.': 'Спасибо! Мы сохранили вашу почту для новостей о маршрутах.',
  'Active date filter:': 'Выбранная дата:', Gallery: 'Галерея', 'Gear Catalog': 'Каталог снаряжения',
  'This catalog follows selected category: {category}. Contact our team for live stock and group pricing.': 'Каталог соответствует выбранной категории: {category}. Свяжитесь с нами, чтобы узнать о наличии и групповых ценах.',
  'Stable race-friendly board for tours and all-day rentals.': 'Устойчивая доска для туров и аренды на целый день.',
  'Lightweight paddle with ergonomic grip and fast response.': 'Лёгкое весло с эргономичной рукояткой и быстрой реакцией.',
  'Certified vest set in multiple sizes for group reservations.': 'Сертифицированные жилеты разных размеров для групповых бронирований.',
  'All-terrain MTB setup with responsive hydraulic brakes.': 'Горный велосипед для разных типов местности с отзывчивыми гидравлическими тормозами.',
  'Light shell helmet for road and city tours.': 'Лёгкий шлем для шоссейных и городских туров.',
  'Gloves, lights, and hydration bundle for group rides.': 'Комплект перчаток, фонарей и бутылки для групповых поездок.',
  'Balanced ski setup for beginner and intermediate tracks.': 'Сбалансированный комплект лыж для начинающих и среднего уровня.',
  'Impact-ready winter helmet with anti-fog visor.': 'Зимний шлем с защитой от ударов и противотуманным визором.',
  'Comfort-fit boots for day programs and slope lessons.': 'Удобные ботинки для дневных программ и занятий на склоне.',
  'Beginner Friendly': 'Для начинающих', Scenic: 'Живописный', 'Most Popular': 'Популярный', Beginner: 'Начальный',
  'Beach Park Social Loop': 'Прогулочный маршрут Beach Park', 'SupClupAntalyaRoute - Lara Balık': 'Маршрут SupClupAntalya - Lara Balık',
  'Duden Waterline Route': 'Водный маршрут Дюден', 'Beach Park to Lara Coast': 'От Beach Park до побережья Лара',
  'Cycling - Güver Cliff / Canyon Route': 'Веломаршрут по каньону Гювер', 'Summit Division Route': 'Маршрут горного направления',
  'Families and social sessions': 'Семьи и групповые прогулки', 'Advanced paddlers with open-sea experience': 'Опытные участники с опытом открытого моря',
  'Active Events': 'Активные мероприятия', 'Loading events...': 'Загрузка мероприятий...', 'No event published for this day.': 'На этот день мероприятий нет.',
  'Complete Reservation': 'Завершить бронирование', 'Pickup Stop': 'Место посадки', Participants: 'Количество участников', 'Seats Left': 'Свободные места',
  'Name Surname': 'Имя и фамилия', 'Participant Name': 'Имя участника', Email: 'Электронная почта', Hotel: 'Отель', Phone: 'Телефон', 'Referral Code': 'Реферальный код',
  'For current service status and details, contact us on WhatsApp.': 'Уточните актуальный статус и подробности услуги в WhatsApp.'
});

Object.assign(translations.tr, {
  'Full Name': 'Ad Soyad', Total: 'Toplam', 'Additional Participant Names': 'Diğer Katılımcıların Adları',
  'Hotel Name (Optional)': 'Otel Adı (İsteğe Bağlı)', 'e.g. Rixos Sungate': 'örn. Rixos Sungate', 'Phone Number': 'Telefon Numarası',
  'Referral Code (Optional)': 'Referans Kodu (İsteğe Bağlı)', Participant: 'Katılımcı', 'Read Distance Sales & Service Agreement (KVKK)': 'Mesafeli Satış ve Hizmet Sözleşmesini Oku (KVKK)',
  'I have read and accept the Distance Sales and Service Agreement.': 'Mesafeli Satış ve Hizmet Sözleşmesini okudum ve kabul ediyorum.',
  'I have read and understood the Personal Data Protection Information Notice.': 'Kişisel Verilerin Korunması Aydınlatma Metnini okudum ve anladım.',
  'Credit card payments via iyzico are temporarily under development. Please complete your reservation without payment for now.': 'iyzico ile kredi kartı ödemeleri geçici olarak geliştirme aşamasındadır. Lütfen şimdilik ödemenizi tamamlamadan rezervasyon oluşturun.',
  'View Details': 'Detayları Gör', Hours: 'Saat', Intermediate: 'Orta Seviye', Seats: 'Yer', Price: 'Fiyat', 'Swipe to switch language': 'Dili değiştirmek için kaydırın',
  'Please complete pickup, participant count, name, email and phone.': 'Lütfen alınış noktası, katılımcı sayısı, ad, e-posta ve telefon alanlarını doldurun.',
  'Please enter full names for all additional participants.': 'Lütfen diğer tüm katılımcıların ad ve soyadlarını girin.',
  'Please confirm that you have read and accepted the required terms.': 'Lütfen gerekli koşulları okuyup kabul ettiğinizi onaylayın.',
  'Participant count must be at least 1.': 'Katılımcı sayısı en az 1 olmalıdır.', 'Only {count} seats available for this event.': 'Bu etkinlikte yalnızca {count} kişilik yer kaldı.',
  'Please enter a valid email address.': 'Lütfen geçerli bir e-posta adresi girin.', 'Please enter a valid phone number.': 'Lütfen geçerli bir telefon numarası girin.',
  'Reservation completed. Your ticket is ready to download.': 'Rezervasyon tamamlandı. Biletinizi indirebilirsiniz.',
  'We offer transportation support for our international guests. All of our transfers are carried out with well-maintained vehicles that prioritize our guests\' comfort.': 'Uluslararası misafirlerimize ulaşım desteği sunuyoruz. Transferlerimiz misafirlerimizin konforunu önceleyen bakımlı araçlarla gerçekleştirilir.',
  'Our Story': 'Hikâyemiz', 'Join our community and get exclusive early access to new routes and seasonal discounts.': 'Topluluğumuza katılın; yeni rotalara ve sezon indirimlerine erkenden ulaşın.',
  'Please enter your email address.': 'Lütfen e-posta adresinizi girin.'
});

Object.assign(translations.uk, {
  'Full Name': 'Повне ім’я', Total: 'Разом', 'Additional Participant Names': 'Імена інших учасників',
  'Hotel Name (Optional)': 'Назва готелю (необов’язково)', 'e.g. Rixos Sungate': 'наприклад, Rixos Sungate', 'Phone Number': 'Номер телефону',
  'Referral Code (Optional)': 'Реферальний код (необов’язково)', Participant: 'Учасник', 'Read Distance Sales & Service Agreement (KVKK)': 'Прочитати договір дистанційного продажу та обслуговування',
  'I have read and accept the Distance Sales and Service Agreement.': 'Я прочитав(-ла) та приймаю договір дистанційного продажу й обслуговування.',
  'I have read and understood the Personal Data Protection Information Notice.': 'Я прочитав(-ла) та зрозумів(-ла) повідомлення про захист персональних даних.',
  'Credit card payments via iyzico are temporarily under development. Please complete your reservation without payment for now.': 'Оплата карткою через iyzico тимчасово розробляється. Поки що створіть бронювання без оплати.',
  'View Details': 'Деталі', Hours: 'год', Intermediate: 'Середній', Seats: 'Місця', Price: 'Ціна', 'Swipe to switch language': 'Проведіть, щоб змінити мову',
  'Please complete pickup, participant count, name, email and phone.': 'Заповніть місце посадки, кількість учасників, ім’я, електронну пошту й телефон.',
  'Please enter full names for all additional participants.': 'Введіть повні імена всіх інших учасників.',
  'Please confirm that you have read and accepted the required terms.': 'Підтвердьте, що ви прочитали та прийняли необхідні умови.',
  'Participant count must be at least 1.': 'Кількість учасників має бути не меншою за 1.', 'Only {count} seats available for this event.': 'Для цієї події залишилося місць: {count}.',
  'Please enter a valid email address.': 'Введіть коректну адресу електронної пошти.', 'Please enter a valid phone number.': 'Введіть коректний номер телефону.',
  'Reservation completed. Your ticket is ready to download.': 'Бронювання завершено. Ваш квиток готовий до завантаження.',
  'We offer transportation support for our international guests. All of our transfers are carried out with well-maintained vehicles that prioritize our guests\' comfort.': 'Ми надаємо трансфер для іноземних гостей. Поїздки здійснюються доглянутими автомобілями з турботою про ваш комфорт.',
  'Our Story': 'Наша історія', 'Please enter your email address.': 'Введіть електронну пошту.'
});

Object.assign(translations.ru, {
  'Full Name': 'Имя и фамилия', Total: 'Итого', 'Additional Participant Names': 'Имена остальных участников',
  'Hotel Name (Optional)': 'Название отеля (необязательно)', 'e.g. Rixos Sungate': 'например, Rixos Sungate', 'Phone Number': 'Номер телефона',
  'Referral Code (Optional)': 'Реферальный код (необязательно)', Participant: 'Участник', 'Read Distance Sales & Service Agreement (KVKK)': 'Прочитать договор дистанционной продажи и обслуживания',
  'I have read and accept the Distance Sales and Service Agreement.': 'Я прочитал(-а) и принимаю договор дистанционной продажи и обслуживания.',
  'I have read and understood the Personal Data Protection Information Notice.': 'Я прочитал(-а) и понял(-а) уведомление о защите персональных данных.',
  'Credit card payments via iyzico are temporarily under development. Please complete your reservation without payment for now.': 'Оплата картой через iyzico временно находится в разработке. Пока создайте бронирование без оплаты.',
  'View Details': 'Подробнее', Hours: 'ч', Intermediate: 'Средний', Seats: 'Места', Price: 'Цена', 'Swipe to switch language': 'Проведите, чтобы сменить язык',
  'Please complete pickup, participant count, name, email and phone.': 'Укажите место посадки, число участников, имя, электронную почту и телефон.',
  'Please enter full names for all additional participants.': 'Введите полные имена всех остальных участников.',
  'Please confirm that you have read and accepted the required terms.': 'Подтвердите, что вы прочитали и приняли необходимые условия.',
  'Participant count must be at least 1.': 'Количество участников должно быть не меньше 1.', 'Only {count} seats available for this event.': 'На это мероприятие осталось мест: {count}.',
  'Please enter a valid email address.': 'Введите корректный адрес электронной почты.', 'Please enter a valid phone number.': 'Введите корректный номер телефона.',
  'Reservation completed. Your ticket is ready to download.': 'Бронирование завершено. Билет готов к скачиванию.',
  'We offer transportation support for our international guests. All of our transfers are carried out with well-maintained vehicles that prioritize our guests\' comfort.': 'Мы предоставляем трансфер для иностранных гостей. Поездки выполняются на ухоженных автомобилях с заботой о вашем комфорте.',
  'Our Story': 'Наша история', 'Please enter your email address.': 'Введите электронную почту.'
});

Object.assign(translations.tr, {
  "We turn outdoor sports into a smooth, enjoyable, and unforgettable experience. Our goal is to make you feel safe, comfortable, and completely present in the moment.": 'Açık hava sporlarını rahat, keyifli ve unutulmaz bir deneyime dönüştürüyoruz. Amacımız kendinizi güvende, rahat ve anın içinde hissetmeniz.',
  "In some of Antalya's most unique locations, we offer experiences for every level including SUP, climbing, cycling, and outdoor adventures. With carefully designed routes, you don't just do sports — you truly experience nature.": 'Antalya’nın en özel noktalarında SUP, tırmanış, bisiklet ve doğa maceralarıyla her seviyeye uygun deneyimler sunuyoruz. Özenle tasarlanmış rotalarda yalnızca spor yapmaz, doğayı gerçekten yaşarsınız.',
  'Throughout the activity, we capture your moments with photo and video, while our team supports you to make your experience the best it can be.': 'Etkinlik boyunca anılarınızı fotoğraf ve videolarla ölümsüzleştiriyor, ekibimizle deneyiminizin en iyi şekilde geçmesine yardımcı oluyoruz.',
  'Swim, explore, have fun, meet new people, and connect with nature.': 'Yüzün, keşfedin, eğlenin, yeni insanlarla tanışın ve doğayla bağ kurun.',
  'This is not just an activity.': 'Bu yalnızca bir aktivite değil.', 'Wherever you are, freedom is with you.': 'Nerede olursanız olun, özgürlük sizinle.',
  'SUP moments from groups, sunrise sessions and coast routes.': 'Grup seanslarından, gün doğumu küreklerinden ve sahil rotalarından SUP anları.',
  'Bike tours, city rides and forest route highlights.': 'Bisiklet turları, şehir sürüşleri ve orman rotalarından kareler.',
  'Ski days, slope coaching and winter team events.': 'Kayak günleri, pist eğitimleri ve kış ekip etkinlikleri.',
  'SUP gear catalog for rental and sales inquiries.': 'Kiralama ve satış talepleri için SUP ekipman kataloğu.',
  'Bike equipment and accessories for guided tours.': 'Rehberli turlar için bisiklet ekipmanları ve aksesuarlar.',
  'Ski and winter gear catalog for seasonal planning.': 'Sezon planlaması için kayak ve kış ekipmanları kataloğu.'
});

Object.assign(translations.uk, {
  "We turn outdoor sports into a smooth, enjoyable, and unforgettable experience. Our goal is to make you feel safe, comfortable, and completely present in the moment.": 'Ми перетворюємо активний відпочинок на легкий, приємний і незабутній досвід. Наша мета — щоб ви почувалися безпечно, комфортно та повністю були присутні в моменті.',
  "In some of Antalya's most unique locations, we offer experiences for every level including SUP, climbing, cycling, and outdoor adventures. With carefully designed routes, you don't just do sports — you truly experience nature.": 'У найунікальніших місцях Анталії ми пропонуємо пригоди для будь-якого рівня: SUP, скелелазіння, велопрогулянки та відпочинок на природі. На продуманих маршрутах ви не просто займаєтеся спортом — ви відчуваєте природу.',
  'Throughout the activity, we capture your moments with photo and video, while our team supports you to make your experience the best it can be.': 'Під час активності ми знімаємо ваші моменти на фото й відео, а наша команда допомагає зробити досвід якнайкращим.',
  'Swim, explore, have fun, meet new people, and connect with nature.': 'Плавайте, досліджуйте, розважайтеся, знайомтеся та єднайтеся з природою.',
  'This is not just an activity.': 'Це не просто активність.', 'Wherever you are, freedom is with you.': 'Де б ви не були, свобода поруч.',
  'SUP moments from groups, sunrise sessions and coast routes.': 'Моменти SUP із групових занять, світанкових сесій і прибережних маршрутів.',
  'Bike tours, city rides and forest route highlights.': 'Велотури, міські поїздки та найкращі моменти лісових маршрутів.',
  'Ski days, slope coaching and winter team events.': 'Дні катання, тренування на схилах і зимові командні події.',
  'SUP gear catalog for rental and sales inquiries.': 'Каталог SUP-спорядження для оренди та купівлі.',
  'Bike equipment and accessories for guided tours.': 'Велосипеди й аксесуари для турів із гідом.',
  'Ski and winter gear catalog for seasonal planning.': 'Каталог лижного та зимового спорядження.'
});

Object.assign(translations.ru, {
  "We turn outdoor sports into a smooth, enjoyable, and unforgettable experience. Our goal is to make you feel safe, comfortable, and completely present in the moment.": 'Мы превращаем активный отдых в лёгкое, приятное и незабываемое приключение. Наша цель — чтобы вы чувствовали себя в безопасности, комфортно и полностью погрузились в момент.',
  "In some of Antalya's most unique locations, we offer experiences for every level including SUP, climbing, cycling, and outdoor adventures. With carefully designed routes, you don't just do sports — you truly experience nature.": 'В самых красивых местах Антальи мы предлагаем занятия для любого уровня: SUP, скалолазание, велопрогулки и приключения на природе. На продуманных маршрутах вы не просто занимаетесь спортом — вы чувствуете природу.',
  'Throughout the activity, we capture your moments with photo and video, while our team supports you to make your experience the best it can be.': 'Во время занятия мы сохраняем ваши впечатления на фото и видео, а наша команда поможет сделать отдых по-настоящему удачным.',
  'Swim, explore, have fun, meet new people, and connect with nature.': 'Плавайте, исследуйте, веселитесь, знакомьтесь и общайтесь с природой.',
  'This is not just an activity.': 'Это не просто активность.', 'Wherever you are, freedom is with you.': 'Где бы вы ни были, свобода рядом.',
  'SUP moments from groups, sunrise sessions and coast routes.': 'Моменты SUP с групповых занятий, рассветных сессий и прибрежных маршрутов.',
  'Bike tours, city rides and forest route highlights.': 'Велотуры, поездки по городу и лучшие моменты лесных маршрутов.',
  'Ski days, slope coaching and winter team events.': 'Дни катания, тренировки на склонах и зимние командные события.',
  'SUP gear catalog for rental and sales inquiries.': 'Каталог SUP-снаряжения для аренды и покупки.',
  'Bike equipment and accessories for guided tours.': 'Велосипеды и аксессуары для туров с гидом.',
  'Ski and winter gear catalog for seasonal planning.': 'Каталог лыжного и зимнего снаряжения.'
});

type LanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
  t: (key: string, values?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLanguage = (): SiteLanguage => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'tr' || stored === 'en' || stored === 'uk' || stored === 'ru') return stored;
  } catch {
    // Storage may be unavailable in private browsing.
  }
  return 'tr';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SiteLanguage>(getInitialLanguage);
  const setLanguage = (next: SiteLanguage) => {
    setLanguageState(next);
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Ignore unavailable storage. */ }
  };

  useEffect(() => { document.documentElement.lang = language; }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (key, values = {}) => {
      let output = language === 'en' ? key : (translations[language][key] ?? key);
      Object.entries(values).forEach(([name, replacement]) => {
        output = output.split(`{${name}}`).join(String(replacement));
      });
      return output;
    }
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
