import type { BlogPost } from "./types";

/** uMehmon taqdimoti — Innosoft Systems'ning Hotel PMS mahsuloti (2026-11-08) */
export const UMEHMON_POST: BlogPost = {
  slug: "umehmon-mehmonxona-boshqaruv-tizimi",
  date: "2026-11-08",
  readingMinutes: 6,
  cover: "/assets/img/blog/umehmon-cover.webp",
  content: {
    uz: {
      title: "uMehmon taqdim etildi — O'zbekiston mehmonxonalari uchun bulutli boshqaruv tizimi",
      excerpt:
        "Innosoft Systems yangi mahsulotini ishga tushirdi: uMehmon — mehmonxona, hostel va guest house'lar uchun Hotel PMS. Shaxmatka, E-mehmon, Booking.com sinxronizatsiyasi va moliyaviy tahlil — bitta platformada.",
      metaTitle: "uMehmon — mehmonxona boshqaruv tizimi (Hotel PMS) | Innosoft Systems",
      metaDescription:
        "uMehmon: O'zbekiston mehmonxonalari uchun bulutli PMS — shaxmatka, bronlar, kassa, E-mehmon avtomatik ro'yxati, Booking.com va Expedia channel manager. 14 kun bepul.",
      category: "Yangilik",
      coverAlt: "uMehmon — Hotel PMS, Channel Manager va E-mehmon bitta platformada, Innosoft Systems mahsuloti",
      lead: "Biz uzoq vaqt tayyorlagan mahsulotimizni rasman taqdim etamiz: uMehmon — O'zbekiston mehmonxona, hostel va guest house'lari uchun maxsus yaratilgan bulutli boshqaruv tizimi (Hotel PMS). Resepshn, kassa, davlat tizimlariga hisobot va onlayn kanallar — endi hammasi bitta ekranda. Birinchi 14 kun — barcha imkoniyatlar bilan, bepul va karta talab qilinmasdan.",
      keywords: [
        "mehmonxona dasturi",
        "hotel PMS",
        "mehmonxona boshqaruv tizimi",
        "uMehmon",
        "channel manager",
        "E-mehmon integratsiyasi",
        "hostel dasturi",
      ],
      blocks: [
        { k: "h2", text: "uMehmon nima?" },
        {
          k: "p",
          text: "uMehmon — mehmondo'stlik biznesi uchun to'liq boshqaruv platformasi. Unda resepshn bronlarni shaxmatkada boshqaradi, kassir so'm va valyutadagi to'lovlarni qayd etadi, mehmonlar E-mehmonda avtomatik ro'yxatga olinadi, Booking.com va Expedia'dan kelgan bronlar esa o'z-o'zidan bo'sh xonaga joylashadi. Rahbar esa telefonidan Occupancy, ADR va RevPAR kabi ko'rsatkichlarni real vaqtda kuzatadi.",
        },
        {
          k: "p",
          text: "Tizim bulutli — hech narsa o'rnatish shart emas: brauzer, telefon yoki planshet yetarli. Interfeys o'zbek va rus tillarida, Google Material Design asosida qurilgan, shuning uchun resepshn xodimi uni bir kunda o'rganib oladi.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-shaxmatka.webp",
          alt: "uMehmon shaxmatkasi: xonalar, bronlar va bandlik bir ekranda, 14 kunlik ko'rinish",
          caption: "Shaxmatka — qaysi xona qachon bo'sh, kim keladi, kim ketadi: bir qarashda. Bronni sudrab boshqa xonaga o'tkazish mumkin.",
        },
        { k: "h2", text: "Asosiy imkoniyatlar" },
        {
          k: "list",
          items: [
            {
              t: "Shaxmatka — barcha xonalar bir ekranda",
              d: "7/14/30/60 kunlik ko'rinish, overbooking ogohlantirishi, jonli yangilanish — butun jamoa bir xil holatni ko'radi.",
            },
            {
              t: "Bronlar: kunlik, soatlik, guruh",
              d: "Walk-in, guruh bronlari, xona almashtirish, muddat uzaytirish, kech chiqish, no-show — resepshnning barcha jarayonlari qamrab olingan.",
            },
            {
              t: "E-mehmon — avtomatik ro'yxat",
              d: "Check-in paytida mehmon E-mehmonda avtomatik ro'yxatga olinadi, check-out'da chiqariladi. IIV bazasidan pasport bo'yicha to'ldirish, xorijliklar uchun viza va KPP maydonlari.",
            },
            {
              t: "Kassa: so'm, valyuta, karta, terminal",
              d: "Markaziy bank kurslari bir tugmada, firma blankasida invoys, operatsiyalarni o'chirib bo'lmaydi — faqat sabab ko'rsatib bekor qilinadi.",
            },
            {
              t: "Moliyaviy tahlil — 24 ko'rsatkich",
              d: "Occupancy, ADR, RevPAR, GOP, GOPPAR, ALOS va boshqalar — USALI standartiga asoslangan hisobotlar, oldingi davr bilan taqqoslash.",
            },
            {
              t: "Channel manager: Booking.com va Expedia",
              d: "OTA'dan kelgan bron avtomatik shaxmatkaga tushadi, sizdagi bandlik kanalga qaytariladi — ikki marta sotish yo'q.",
            },
            {
              t: "Hostel rejimi",
              d: "Bitta xonada o'nlab mehmon: har biri alohida bron va alohida E-mehmon ro'yxati bilan. Narx va bandlik yotoq bo'yicha hisoblanadi.",
            },
            {
              t: "Rollar va o'zgarmas faoliyat jurnali",
              d: "Superadmin, direktor, menejer, moliya, resepshn — har kim faqat o'z ishini ko'radi. Har bir amal kim va qachon bajargani bilan saqlanadi.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-integratsiya.webp",
          alt: "uMehmon integratsiyalari: E-mehmon, Booking.com, Expedia va iCal sinxronizatsiyasi",
          caption: "Davlat tizimlari va OTA kanallar — avtomatik. Agoda, Airbnb va boshqa kanallar ketma-ket qo'shilmoqda.",
        },
        { k: "h2", text: "Kimlar uchun mo'ljallangan?" },
        {
          k: "p",
          text: "uMehmon kichik guest house'dan tortib mehmonxonalar tarmog'igacha o'sishga mo'ljallab qurilgan: bitta hisobda bir nechta obyektni boshqarish mumkin. Hostellar uchun alohida rejim, apart-hotellar uchun soatlik (day-use) bronlar, korporativ mijozlar uchun chegirma tizimlari bor.",
        },
        {
          k: "stats",
          items: [
            { v: "14 kun", l: "barcha imkoniyatlar bepul, karta talab qilinmaydi" },
            { v: "24", l: "moliyaviy ko'rsatkich USALI standartida" },
            { v: "1 daqiqa", l: "ro'yxatdan o'tish va boshlash uchun yetarli" },
          ],
        },
        { k: "h2", text: "Narxlar — so'mda va shaffof" },
        {
          k: "p",
          text: "Ko'pchilik xorijiy PMS tizimlari narxni dollar yoki evroda belgilaydi va kurs o'zgarishi bilan xarajat ham o'zgaradi. uMehmon'da hammasi so'mda: Start — 290 000, Pro — 590 000, Business — 990 000 so'm/oy. Hech qanday yashirin to'lov, o'rnatish yoki litsenziya haqi yo'q.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-narxlar.webp",
          alt: "uMehmon tariflari: Start 290 000, Pro 590 000, Business 990 000 so'm oyiga",
          caption: "Barcha tariflarda 14 kunlik bepul sinov. Pro tarifdan boshlab channel manager ham kiradi.",
        },
        {
          k: "quote",
          text: "Biz uMehmon'ni «O'zbekiston uchun» emas, «O'zbekistonda» yaratdik: E-mehmon, so'm kassasi, MB kurslari, o'zbek tilidagi qo'llab-quvvatlash — bular keyin qo'shilgan modullar emas, tizimning poydevori.",
        },
        { k: "h2", text: "Qanday boshlash mumkin?" },
        {
          k: "list",
          items: [
            { t: "1. Ro'yxatdan o'ting", d: "umehmon.uz saytida email va parol bilan — 1 daqiqa." },
            { t: "2. Xonalarni qo'shing", d: "Xona turlari, narx diapazoni — tayyor namunalar bilan." },
            { t: "3. Jamoani taklif qiling", d: "Resepshn, moliya va menejerlarga rol bering." },
            { t: "4. Kanallarni ulang", d: "E-mehmon va Booking.com / Expedia — sozlamalardan." },
          ],
        },
        {
          k: "links",
          h: "Foydali havolalar",
          items: [
            { label: "uMehmon rasmiy sayti", href: "https://umehmon.uz" },
            { label: "Biznes avtomatlashtirish xizmati", href: "/uz/xizmatlar/biznes-avtomatlashtirish" },
            { label: "Biz bilan bog'lanish", href: "/uz/aloqa" },
          ],
        },
      ],
    },
    ru: {
      title: "Представляем uMehmon — облачная система управления отелями Узбекистана",
      excerpt:
        "Innosoft Systems запустила новый продукт: uMehmon — Hotel PMS для гостиниц, хостелов и гостевых домов. Шахматка, E-mehmon, синхронизация с Booking.com и финансовая аналитика — на одной платформе.",
      metaTitle: "uMehmon — система управления отелем (Hotel PMS) | Innosoft Systems",
      metaDescription:
        "uMehmon: облачная PMS для отелей Узбекистана — шахматка, брони, касса, автоматическая регистрация E-mehmon, channel manager Booking.com и Expedia. 14 дней бесплатно.",
      category: "Новости",
      coverAlt: "uMehmon — Hotel PMS, Channel Manager и E-mehmon на одной платформе, продукт Innosoft Systems",
      lead: "Официально представляем продукт, над которым мы долго работали: uMehmon — облачная система управления (Hotel PMS), созданная специально для гостиниц, хостелов и гостевых домов Узбекистана. Ресепшн, касса, отчётность в государственные системы и онлайн-каналы — теперь всё на одном экране. Первые 14 дней — со всеми возможностями, бесплатно и без карты.",
      keywords: [
        "программа для гостиницы",
        "hotel PMS",
        "система управления отелем",
        "uMehmon",
        "channel manager",
        "интеграция E-mehmon",
        "программа для хостела",
      ],
      blocks: [
        { k: "h2", text: "Что такое uMehmon?" },
        {
          k: "p",
          text: "uMehmon — полноценная платформа управления гостиничным бизнесом. Ресепшн ведёт брони в шахматке, кассир фиксирует платежи в сумах и валюте, гости автоматически регистрируются в E-mehmon, а брони с Booking.com и Expedia сами занимают свободные номера. Руководитель при этом видит Occupancy, ADR и RevPAR в реальном времени прямо с телефона.",
        },
        {
          k: "p",
          text: "Система облачная — ничего устанавливать не нужно: достаточно браузера, телефона или планшета. Интерфейс на узбекском и русском языках, построен на Google Material Design, поэтому сотрудник ресепшн осваивает его за один день.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-shaxmatka.webp",
          alt: "Шахматка uMehmon: номера, брони и загрузка на одном экране, вид на 14 дней",
          caption: "Шахматка — какой номер когда свободен, кто заезжает, кто выезжает: с первого взгляда. Бронь можно перетащить в другой номер.",
        },
        { k: "h2", text: "Ключевые возможности" },
        {
          k: "list",
          items: [
            {
              t: "Шахматка — все номера на одном экране",
              d: "Вид на 7/14/30/60 дней, предупреждение об овербукинге, живое обновление — вся команда видит одно и то же состояние.",
            },
            {
              t: "Брони: суточные, почасовые, групповые",
              d: "Walk-in, группы, перенос в другой номер, продление, поздний выезд, no-show — все процессы ресепшн учтены.",
            },
            {
              t: "E-mehmon — автоматическая регистрация",
              d: "При заселении гость автоматически регистрируется в E-mehmon, при выезде — выписывается. Заполнение по паспорту из базы МВД, для иностранцев — виза и КПП.",
            },
            {
              t: "Касса: сум, валюта, карта, терминал",
              d: "Курсы Центробанка одной кнопкой, инвойс на фирменном бланке, операции нельзя удалить — только отменить с указанием причины.",
            },
            {
              t: "Финансовая аналитика — 24 показателя",
              d: "Occupancy, ADR, RevPAR, GOP, GOPPAR, ALOS и другие — отчётность по стандарту USALI, сравнение с прошлым периодом.",
            },
            {
              t: "Channel manager: Booking.com и Expedia",
              d: "Бронь из OTA автоматически попадает в шахматку, ваша загрузка возвращается в канал — двойных продаж нет.",
            },
            {
              t: "Режим хостела",
              d: "Десятки гостей в одном номере: у каждого отдельная бронь и отдельная запись в E-mehmon. Цена и загрузка считаются по койкам.",
            },
            {
              t: "Роли и неизменяемый журнал действий",
              d: "Суперадмин, директор, менеджер, финансист, ресепшн — каждый видит только своё. Каждое действие сохраняется с автором и временем.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-integratsiya.webp",
          alt: "Интеграции uMehmon: E-mehmon, Booking.com, Expedia и синхронизация iCal",
          caption: "Государственные системы и OTA-каналы — автоматически. Agoda, Airbnb и другие каналы подключаются один за другим.",
        },
        { k: "h2", text: "Для кого создан uMehmon?" },
        {
          k: "p",
          text: "uMehmon построен с расчётом на рост: от небольшого гостевого дома до сети отелей — в одном аккаунте можно управлять несколькими объектами. Для хостелов есть отдельный режим, для апарт-отелей — почасовые (day-use) брони, для корпоративных клиентов — системы скидок.",
        },
        {
          k: "stats",
          items: [
            { v: "14 дней", l: "все возможности бесплатно, карта не требуется" },
            { v: "24", l: "финансовых показателя по стандарту USALI" },
            { v: "1 минута", l: "достаточно для регистрации и старта" },
          ],
        },
        { k: "h2", text: "Цены — в сумах и прозрачные" },
        {
          k: "p",
          text: "Большинство зарубежных PMS назначают цену в долларах или евро — и расходы меняются вместе с курсом. В uMehmon всё в сумах: Start — 290 000, Pro — 590 000, Business — 990 000 сум/мес. Никаких скрытых платежей, установки или лицензий.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-narxlar.webp",
          alt: "Тарифы uMehmon: Start 290 000, Pro 590 000, Business 990 000 сум в месяц",
          caption: "Во всех тарифах — 14 дней бесплатно. Начиная с Pro включён channel manager.",
        },
        {
          k: "quote",
          text: "Мы создали uMehmon не «для Узбекистана», а «в Узбекистане»: E-mehmon, касса в сумах, курсы ЦБ, поддержка на узбекском — это не модули, добавленные потом, а фундамент системы.",
        },
        { k: "h2", text: "Как начать?" },
        {
          k: "list",
          items: [
            { t: "1. Зарегистрируйтесь", d: "На umehmon.uz — email и пароль, 1 минута." },
            { t: "2. Добавьте номера", d: "Типы номеров, диапазон цен — с готовыми шаблонами." },
            { t: "3. Пригласите команду", d: "Назначьте роли ресепшн, финансам и менеджерам." },
            { t: "4. Подключите каналы", d: "E-mehmon и Booking.com / Expedia — в настройках." },
          ],
        },
        {
          k: "links",
          h: "Полезные ссылки",
          items: [
            { label: "Официальный сайт uMehmon", href: "https://umehmon.uz" },
            { label: "Автоматизация бизнеса", href: "/ru/uslugi/avtomatizaciya-biznesa" },
            { label: "Связаться с нами", href: "/ru/kontakty" },
          ],
        },
      ],
    },
    en: {
      title: "Introducing uMehmon — a Cloud Hotel Management System Built for Uzbekistan",
      excerpt:
        "Innosoft Systems has launched a new product: uMehmon — a Hotel PMS for hotels, hostels and guest houses. Room grid, E-mehmon, Booking.com sync and financial analytics — on a single platform.",
      metaTitle: "uMehmon — Hotel Management System (Hotel PMS) | Innosoft Systems",
      metaDescription:
        "uMehmon: cloud PMS for hotels in Uzbekistan — room grid, bookings, cash desk, automatic E-mehmon registration, Booking.com and Expedia channel manager. 14 days free.",
      category: "News",
      coverAlt: "uMehmon — Hotel PMS, Channel Manager and E-mehmon on one platform, a product by Innosoft Systems",
      lead: "We are officially introducing the product we have been building for a long time: uMehmon — a cloud hotel management system (Hotel PMS) created specifically for hotels, hostels and guest houses in Uzbekistan. Front desk, cash desk, government reporting and online channels — all on one screen. The first 14 days include every feature, free, no card required.",
      keywords: [
        "hotel management software",
        "hotel PMS",
        "property management system",
        "uMehmon",
        "channel manager",
        "E-mehmon integration",
        "hostel software Uzbekistan",
      ],
      blocks: [
        { k: "h2", text: "What is uMehmon?" },
        {
          k: "p",
          text: "uMehmon is a complete management platform for hospitality businesses. The front desk manages bookings on a visual room grid, the cashier records payments in soums and foreign currency, guests are automatically registered in E-mehmon, and reservations from Booking.com and Expedia place themselves into vacant rooms. Meanwhile, the owner watches Occupancy, ADR and RevPAR in real time from their phone.",
        },
        {
          k: "p",
          text: "The system is cloud-based — nothing to install: a browser, phone or tablet is enough. The interface is available in Uzbek and Russian, built on Google Material Design, so a receptionist learns it in a single day.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-shaxmatka.webp",
          alt: "uMehmon room grid: rooms, bookings and occupancy on one screen, 14-day view",
          caption: "The room grid — which room is free and when, who arrives, who departs: at a glance. Drag a booking to move it to another room.",
        },
        { k: "h2", text: "Key features" },
        {
          k: "list",
          items: [
            {
              t: "Room grid — every room on one screen",
              d: "7/14/30/60-day views, overbooking warnings, live updates — the whole team sees the same state.",
            },
            {
              t: "Bookings: daily, hourly, group",
              d: "Walk-ins, group bookings, room moves, extensions, late check-out, no-shows — every front-desk workflow is covered.",
            },
            {
              t: "E-mehmon — automatic guest registration",
              d: "Guests are automatically registered in the national E-mehmon system at check-in and deregistered at check-out. Passport lookup from the government database; visa and entry-point fields for foreign guests.",
            },
            {
              t: "Cash desk: soum, currency, card, terminal",
              d: "Central Bank exchange rates in one click, invoices on company letterhead, operations can never be deleted — only cancelled with a reason.",
            },
            {
              t: "Financial analytics — 24 KPIs",
              d: "Occupancy, ADR, RevPAR, GOP, GOPPAR, ALOS and more — USALI-based reporting with period-over-period comparison.",
            },
            {
              t: "Channel manager: Booking.com and Expedia",
              d: "An OTA reservation lands on the room grid automatically, and your availability flows back to the channel — no double-selling.",
            },
            {
              t: "Hostel mode",
              d: "Dozens of guests in one room: each with a separate booking and a separate E-mehmon record. Rates and occupancy are calculated per bed.",
            },
            {
              t: "Roles and an immutable activity log",
              d: "Superadmin, director, manager, finance, front desk — everyone sees only their own work. Every action is stored with who did it and when.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-integratsiya.webp",
          alt: "uMehmon integrations: E-mehmon, Booking.com, Expedia and iCal synchronization",
          caption: "Government systems and OTA channels — automatic. Agoda, Airbnb and other channels are being added one by one.",
        },
        { k: "h2", text: "Who is it for?" },
        {
          k: "p",
          text: "uMehmon is built to grow with you: from a small guest house to a hotel chain — several properties can be managed under one account. There is a dedicated mode for hostels, hourly (day-use) bookings for apart-hotels, and discount schemes for corporate clients.",
        },
        {
          k: "stats",
          items: [
            { v: "14 days", l: "every feature free, no card required" },
            { v: "24", l: "financial KPIs based on the USALI standard" },
            { v: "1 minute", l: "is enough to sign up and get started" },
          ],
        },
        { k: "h2", text: "Pricing — in soums and transparent" },
        {
          k: "p",
          text: "Most foreign PMS products price in dollars or euros, so your costs move with the exchange rate. With uMehmon everything is in soums: Start — 290,000, Pro — 590,000, Business — 990,000 UZS/month. No hidden fees, no installation, no license costs.",
        },
        {
          k: "img",
          src: "/assets/img/blog/umehmon-narxlar.webp",
          alt: "uMehmon pricing: Start 290,000, Pro 590,000, Business 990,000 UZS per month",
          caption: "Every plan starts with a 14-day free trial. The channel manager is included from the Pro plan up.",
        },
        {
          k: "quote",
          text: "We built uMehmon not merely 'for Uzbekistan' but 'in Uzbekistan': E-mehmon, a soum cash desk, Central Bank rates and Uzbek-language support are not add-on modules — they are the foundation of the system.",
        },
        { k: "h2", text: "How to get started" },
        {
          k: "list",
          items: [
            { t: "1. Sign up", d: "At umehmon.uz with email and password — 1 minute." },
            { t: "2. Add your rooms", d: "Room types and rate ranges — with ready-made templates." },
            { t: "3. Invite your team", d: "Assign roles to front desk, finance and managers." },
            { t: "4. Connect the channels", d: "E-mehmon and Booking.com / Expedia — from settings." },
          ],
        },
        {
          k: "links",
          h: "Useful links",
          items: [
            { label: "uMehmon official website", href: "https://umehmon.uz" },
            { label: "Business automation services", href: "/en/services/business-automation" },
            { label: "Contact us", href: "/en/contact" },
          ],
        },
      ],
    },
  },
};
