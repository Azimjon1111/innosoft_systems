import type { BlogPost } from "./types";

/** Bozor tahlili: O'zbekistonda mehmonxonalar ishlatadigan TOP-5 PMS (2026-11-08) */
export const TOP5_HOTEL_PMS_POST: BlogPost = {
  slug: "ozbekistonda-top-5-mehmonxona-dasturlari",
  date: "2026-11-08",
  readingMinutes: 8,
  cover: "/assets/img/blog/top5-cover.webp",
  content: {
    uz: {
      title: "O'zbekistonda mehmonxonalar ishlatayotgan TOP-5 dastur (2026 tahlili)",
      excerpt:
        "Hotel PMS bozorini tahlil qildik: uMehmon, Opera Cloud, Bnovo, Exely va Shelter — qaysi tizim qanday mehmonxonaga mos? E-mehmon, so'm kassasi va narx bo'yicha taqqoslov.",
      metaTitle: "O'zbekistonda TOP-5 mehmonxona dasturi (Hotel PMS) — 2026 taqqoslovi",
      metaDescription:
        "Mehmonxona uchun qaysi dasturni tanlash kerak? uMehmon, Oracle Opera Cloud, Bnovo, Exely va Shelter taqqoslovi: E-mehmon, channel manager, narxlar va mahalliy bozorga moslik.",
      category: "Tahlil",
      coverAlt: "O'zbekistonda mehmonxonalar ishlatayotgan TOP-5 Hotel PMS dasturi — 2026 bozor tahlili",
      lead: "O'zbekistonga yiliga millionlab sayyoh kelmoqda, yangi mehmonxona va hostellar ketma-ket ochilmoqda. Lekin ko'pchiligida bronlar hali ham daftar yoki Excel'da yuritiladi: ikki marta sotilgan xonalar, E-mehmonga qo'lda kiritish, kassadagi noaniqlik. Bu maqolada mahalliy bozorda real ishlatilayotgan 5 ta boshqaruv tizimini — imkoniyatlari, narxlari va O'zbekiston sharoitiga mosligi bo'yicha taqqoslaymiz. Ochiq aytamiz: ro'yxatdagi birinchi tizim — bizning mahsulotimiz, va uni nega birinchi o'ringa qo'yganimizni faktlar bilan asoslaymiz.",
      keywords: [
        "mehmonxona dasturi",
        "hotel PMS taqqoslash",
        "mehmonxona boshqaruv tizimi",
        "eng yaxshi hotel PMS",
        "mehmonxona avtomatlashtirish",
        "channel manager O'zbekiston",
      ],
      blocks: [
        { k: "h2", text: "Nega endi daftar va Excel ishlamaydi?" },
        {
          k: "p",
          text: "Turizm oqimi o'sgan sari mehmonxona operatsiyalari murakkablashdi: bronlar endi telefon orqali emas, Booking.com, Expedia va to'g'ridan-to'g'ri saytdan keladi. Daftar bilan ishlaydigan obyektda bitta xona ikki kanalga sotilib ketishi — odatiy holat. Bunga E-mehmonga majburiy ro'yxatga olish, valyuta kassasi va soliq hisobotlari qo'shilsa, qo'lda boshqarish real xarajat va jarimalarga aylanadi.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-bozor.webp",
          alt: "O'zbekistonga kelayotgan xorijiy sayyohlar dinamikasi — 2017-2024 va o'sish maqsadi",
          caption: "Sayyohlar oqimi pandemiyadan keyin tiklanib, o'sishda davom etmoqda — raqobatda yutish uchun tezlik va tartib kerak.",
        },
        { k: "h2", text: "Tahlil mezonlari" },
        {
          k: "p",
          text: "Tizimlarni oddiy savol bilan baholadik: O'zbekistondagi o'rtacha mehmonxona (10–60 xona) uchun qaysi biri kam sarf-xarajat bilan ko'proq amaliy foyda beradi? Buning uchun 6 mezondan foydalandik:",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-mezonlar.webp",
          alt: "Hotel PMS tanlash mezonlari: E-mehmon, mahalliy to'lovlar, channel manager, KPI, narx, qo'llab-quvvatlash",
          caption: "Olti mezon: E-mehmon, mahalliy to'lov/valyuta, channel manager, moliyaviy KPI'lar, narx modeli va qo'llab-quvvatlash tili.",
        },
        { k: "h2", text: "1-o'rin. uMehmon — mahalliy bozor uchun yaratilgan yagona to'liq PMS" },
        {
          k: "p",
          text: "uMehmon (Innosoft Systems mahsuloti) — ro'yxatdagi yagona tizim bo'lib, O'zbekiston mehmonxonasining kundalik hayotini to'liq qamrab oladi: E-mehmonga avtomatik ro'yxatga olish (IIV bazasidan pasport bo'yicha to'ldirish bilan), so'm va valyuta kassasi Markaziy bank kurslari bilan, Booking.com/Expedia channel manager, hostel rejimi va USALI standartidagi 24 moliyaviy ko'rsatkich. Interfeys o'zbek va rus tillarida, qo'llab-quvvatlash — mahalliy jamoadan.",
        },
        {
          k: "list",
          items: [
            { t: "Kuchli tomoni", d: "E-mehmon avtomatikasi — bozorda amalda yagona; narx so'mda (290 000 so'm/oydan); 14 kun bepul sinov, karta talab qilinmaydi; bir kunda o'rganiladi." },
            { t: "Cheklovi", d: "Yosh mahsulot: Agoda, Airbnb kabi qo'shimcha kanallar hali «tez orada» bosqichida; xalqaro tarmoq brendlari talab qiladigan korporativ sertifikatlar yo'q." },
            { t: "Kimga mos", d: "Guest house, hostel, 10–300 xonali mustaqil mehmonxonalar va mahalliy tarmoqlar — ya'ni O'zbekiston bozorining 90%+ qismi." },
          ],
        },
        { k: "h2", text: "2-o'rin. Oracle Opera Cloud — xalqaro tarmoqlarning standarti" },
        {
          k: "p",
          text: "Hyatt, Hilton, Radisson kabi Toshkentdagi xalqaro brendlar korporativ standart sifatida Opera'da ishlaydi. Bu — dunyodagi eng chuqur funksionallikka ega PMS'lardan biri: ko'p obyektli boshqaruv, event-menejment, keng integratsiya ekotizimi. Lekin narxi ming dollarlab o'lchanadi, joriy etish oylab davom etadi, E-mehmon bilan tayyor integratsiya yo'q va mahalliy qo'llab-quvvatlash ingliz tiliga bog'liq. Mustaqil o'rta mehmonxona uchun bu — ortiqcha qurol.",
        },
        { k: "h2", text: "3-o'rin. Bnovo — MDH'da ommalashgan bulutli PMS" },
        {
          k: "p",
          text: "Rossiyada yetakchi bulutli PMS'lardan biri, O'zbekistondagi ayrim obyektlar ham ishlatadi. Qulay shaxmatka, keng channel manager va hostel rejimi bor. Interfeysi ruscha, hisob-kitob valyutaga bog'langan, eng muhimi — E-mehmon va mahalliy kassa talablari bilan tayyor integratsiya yo'q: ro'yxatga olishni baribir qo'lda yuritishga to'g'ri keladi.",
        },
        { k: "h2", text: "4-o'rin. Exely (sobiq TravelLine) — booking engine bo'yicha kuchli o'yinchi" },
        {
          k: "p",
          text: "Exely birinchi navbatda to'g'ridan-to'g'ri onlayn savdo vositalari bilan tanilgan: saytga o'rnatiladigan kuchli booking engine, dinamik narxlash va OTA'lar bilan sinxronizatsiya. MDH mehmonxonalarida keng tarqalgan. PMS moduli esa to'ldiruvchi rol o'ynaydi — O'zbekiston uchun yana o'sha bo'shliqlar: E-mehmon yo'q, so'm kassasi va mahalliy hisobotlar qo'lda hal qilinadi.",
        },
        { k: "h2", text: "5-o'rin. Shelter (UCS) — an'anaviy lokal yechim" },
        {
          k: "p",
          text: "R-Keeper ekotizimiga kiruvchi klassik PMS — restoran va mehmonxona kombinatsiyalarida uchraydi. Serverga o'rnatiladigan an'anaviy arxitektura, litsenziya modeli va integratorlar orqali joriy etish. Barqaror, lekin bulutli raqobatchilarga nisbatan rivojlanishi sekin, mobil ish va zamonaviy channel manager uchun qo'shimcha modullar kerak bo'ladi.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-taqqoslash.webp",
          alt: "uMehmon, Opera Cloud, Bnovo, Exely va Shelter taqqoslovi: E-mehmon, kassa, channel manager, narx",
          caption: "Asosiy farq lokalizatsiyada: E-mehmon, so'm kassasi va o'zbek tilidagi qo'llab-quvvatlash faqat uMehmon'da birlashgan.",
        },
        { k: "h2", text: "Xulosa: qaysi birini tanlash kerak?" },
        {
          k: "list",
          items: [
            { t: "Xalqaro tarmoq brendi bo'lsangiz", d: "Tanlov siz uchun allaqachon qilingan — korporativ standart (odatda Opera) bilan ishlaysiz." },
            { t: "Asosiy daromad to'g'ridan-to'g'ri onlayn savdodan bo'lsa", d: "Exely'ning booking engine'ini alohida vosita sifatida ko'rib chiqish mumkin." },
            { t: "O'zbekistondagi mustaqil mehmonxona, hostel yoki guest house bo'lsangiz", d: "uMehmon — E-mehmon, kassa, OTA va moliyani bitta so'mdagi obunada beradigan yagona tizim. 14 kunlik bepul sinov tanlovni risksiz qiladi." },
          ],
        },
        {
          k: "stats",
          items: [
            { v: "5", l: "tizim 6 mezon bo'yicha taqqoslandi" },
            { v: "1 ta", l: "tizimda E-mehmon avtomatik ro'yxati bor — uMehmon" },
            { v: "290 000", l: "so'm/oy — bozordagi eng past kirish narxi (uMehmon Start)" },
          ],
        },
        {
          k: "links",
          h: "Aloqador havolalar",
          items: [
            { label: "uMehmon — 14 kun bepul sinash", href: "https://umehmon.uz" },
            { label: "uMehmon taqdimot maqolasi", href: "/uz/blog/umehmon-mehmonxona-boshqaruv-tizimi" },
            { label: "Biznes avtomatlashtirish", href: "/uz/xizmatlar/biznes-avtomatlashtirish" },
          ],
        },
      ],
    },
    ru: {
      title: "ТОП-5 программ, которыми пользуются отели Узбекистана (анализ 2026)",
      excerpt:
        "Мы проанализировали рынок Hotel PMS: uMehmon, Opera Cloud, Bnovo, Exely и Shelter — какая система подходит какому отелю? Сравнение по E-mehmon, кассе в сумах и ценам.",
      metaTitle: "ТОП-5 программ для гостиниц Узбекистана (Hotel PMS) — сравнение 2026",
      metaDescription:
        "Какую программу выбрать для гостиницы? Сравнение uMehmon, Oracle Opera Cloud, Bnovo, Exely и Shelter: E-mehmon, channel manager, цены и соответствие местному рынку.",
      category: "Обзор",
      coverAlt: "ТОП-5 Hotel PMS, которыми пользуются отели Узбекистана — анализ рынка 2026",
      lead: "В Узбекистан ежегодно приезжают миллионы туристов, новые отели и хостелы открываются один за другим. Но во многих из них брони до сих пор ведутся в тетради или Excel: дважды проданные номера, ручной ввод в E-mehmon, неразбериха в кассе. В этой статье мы сравниваем 5 систем управления, реально используемых на местном рынке, — по возможностям, ценам и соответствию условиям Узбекистана. Скажем честно: первая система в списке — наш продукт, и почему мы поставили её на первое место, мы обосновываем фактами.",
      keywords: [
        "программа для гостиницы",
        "сравнение hotel PMS",
        "система управления отелем",
        "лучшая PMS для отеля",
        "автоматизация гостиницы",
        "channel manager Узбекистан",
      ],
      blocks: [
        { k: "h2", text: "Почему тетрадь и Excel больше не работают?" },
        {
          k: "p",
          text: "С ростом туристического потока операции отеля усложнились: брони теперь приходят не по телефону, а с Booking.com, Expedia и напрямую с сайта. В объекте, работающем «по тетради», продажа одного номера в два канала — обычное дело. Добавьте обязательную регистрацию в E-mehmon, валютную кассу и налоговую отчётность — и ручное управление превращается в реальные расходы и штрафы.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-bozor.webp",
          alt: "Динамика въездного туризма в Узбекистан 2017-2024 и целевой ориентир",
          caption: "Поток туристов восстановился после пандемии и продолжает расти — чтобы выигрывать в конкуренции, нужны скорость и порядок.",
        },
        { k: "h2", text: "Критерии анализа" },
        {
          k: "p",
          text: "Мы оценивали системы простым вопросом: какая из них даст среднему отелю Узбекистана (10–60 номеров) больше практической пользы при меньших затратах? Для этого использовали 6 критериев:",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-mezonlar.webp",
          alt: "Критерии выбора Hotel PMS: E-mehmon, местные платежи, channel manager, KPI, цена, поддержка",
          caption: "Шесть критериев: E-mehmon, местные платежи и валюта, channel manager, финансовые KPI, ценовая модель и язык поддержки.",
        },
        { k: "h2", text: "1 место. uMehmon — единственная полноценная PMS, созданная для местного рынка" },
        {
          k: "p",
          text: "uMehmon (продукт Innosoft Systems) — единственная система в списке, полностью закрывающая повседневную жизнь узбекистанского отеля: автоматическая регистрация в E-mehmon (с заполнением по паспорту из базы МВД), касса в сумах и валюте с курсами Центробанка, channel manager Booking.com/Expedia, режим хостела и 24 финансовых показателя по стандарту USALI. Интерфейс на узбекском и русском, поддержка — местная команда.",
        },
        {
          k: "list",
          items: [
            { t: "Сильные стороны", d: "Автоматика E-mehmon — фактически единственная на рынке; цена в сумах (от 290 000 сум/мес); 14 дней бесплатно без карты; освоение за один день." },
            { t: "Ограничения", d: "Молодой продукт: дополнительные каналы вроде Agoda и Airbnb пока на стадии «скоро»; нет корпоративных сертификатов, которые требуют международные сети." },
            { t: "Кому подходит", d: "Гостевые дома, хостелы, независимые отели на 10–300 номеров и местные сети — то есть 90%+ рынка Узбекистана." },
          ],
        },
        { k: "h2", text: "2 место. Oracle Opera Cloud — стандарт международных сетей" },
        {
          k: "p",
          text: "Международные бренды Ташкента — Hyatt, Hilton, Radisson — работают на Opera как на корпоративном стандарте. Это одна из самых глубоких PMS в мире: мультиобъектное управление, event-менеджмент, огромная экосистема интеграций. Но цена измеряется тысячами долларов, внедрение занимает месяцы, готовой интеграции с E-mehmon нет, а поддержка завязана на английский. Для независимого среднего отеля это избыточное оружие.",
        },
        { k: "h2", text: "3 место. Bnovo — популярная в СНГ облачная PMS" },
        {
          k: "p",
          text: "Один из лидеров облачных PMS в России; используется и некоторыми объектами в Узбекистане. Удобная шахматка, широкий channel manager, есть режим хостела. Интерфейс русскоязычный, расчёты привязаны к валюте, а главное — нет готовой интеграции с E-mehmon и местными кассовыми требованиями: регистрацию гостей всё равно придётся вести вручную.",
        },
        { k: "h2", text: "4 место. Exely (бывший TravelLine) — сильный игрок в booking engine" },
        {
          k: "p",
          text: "Exely известен прежде всего инструментами прямых онлайн-продаж: мощный booking engine для сайта, динамическое ценообразование, синхронизация с OTA. Широко распространён в отелях СНГ. Модуль PMS играет вспомогательную роль — и для Узбекистана остаются те же пробелы: нет E-mehmon, касса в сумах и местная отчётность решаются вручную.",
        },
        { k: "h2", text: "5 место. Shelter (UCS) — традиционное локальное решение" },
        {
          k: "p",
          text: "Классическая PMS из экосистемы R-Keeper — встречается в связках «ресторан + отель». Традиционная серверная архитектура, лицензионная модель, внедрение через интеграторов. Стабильна, но развивается медленнее облачных конкурентов; для мобильной работы и современного channel manager нужны дополнительные модули.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-taqqoslash.webp",
          alt: "Сравнение uMehmon, Opera Cloud, Bnovo, Exely и Shelter: E-mehmon, касса, channel manager, цена",
          caption: "Главное различие — в локализации: E-mehmon, касса в сумах и поддержка на узбекском объединены только в uMehmon.",
        },
        { k: "h2", text: "Вывод: что выбрать?" },
        {
          k: "list",
          items: [
            { t: "Вы — бренд международной сети", d: "Выбор за вас уже сделан — вы работаете на корпоративном стандарте (обычно Opera)." },
            { t: "Основной доход — прямые онлайн-продажи", d: "Booking engine от Exely можно рассматривать как отдельный инструмент." },
            { t: "Вы — независимый отель, хостел или гостевой дом в Узбекистане", d: "uMehmon — единственная система, дающая E-mehmon, кассу, OTA и финансы в одной подписке в сумах. 14-дневный бесплатный период делает выбор безрисковым." },
          ],
        },
        {
          k: "stats",
          items: [
            { v: "5", l: "систем сравнили по 6 критериям" },
            { v: "1", l: "система с автоматической регистрацией E-mehmon — uMehmon" },
            { v: "290 000", l: "сум/мес — самый низкий входной тариф на рынке (uMehmon Start)" },
          ],
        },
        {
          k: "links",
          h: "Связанные ссылки",
          items: [
            { label: "uMehmon — 14 дней бесплатно", href: "https://umehmon.uz" },
            { label: "Статья-презентация uMehmon", href: "/ru/blog/umehmon-mehmonxona-boshqaruv-tizimi" },
            { label: "Автоматизация бизнеса", href: "/ru/uslugi/avtomatizaciya-biznesa" },
          ],
        },
      ],
    },
    en: {
      title: "Top 5 Hotel Management Systems Used in Uzbekistan (2026 Analysis)",
      excerpt:
        "We analyzed the Hotel PMS market: uMehmon, Opera Cloud, Bnovo, Exely and Shelter — which system fits which hotel? A comparison across E-mehmon, local payments and pricing.",
      metaTitle: "Top 5 Hotel PMS in Uzbekistan — 2026 Comparison",
      metaDescription:
        "Which software should a hotel in Uzbekistan choose? Comparing uMehmon, Oracle Opera Cloud, Bnovo, Exely and Shelter: E-mehmon, channel manager, pricing and local-market fit.",
      category: "Research",
      coverAlt: "Top 5 Hotel PMS used by hotels in Uzbekistan — 2026 market analysis",
      lead: "Millions of tourists visit Uzbekistan every year, and new hotels and hostels open one after another. Yet many of them still run bookings in a notebook or Excel: double-sold rooms, manual E-mehmon entry, cash-desk confusion. In this article we compare 5 management systems actually used on the local market — by features, pricing and fit for Uzbekistan's conditions. Full disclosure: the first system on the list is our own product, and we back up its ranking with facts.",
      keywords: [
        "hotel management software Uzbekistan",
        "hotel PMS comparison",
        "property management system",
        "best hotel PMS",
        "hotel automation",
        "channel manager Uzbekistan",
      ],
      blocks: [
        { k: "h2", text: "Why notebooks and Excel no longer work" },
        {
          k: "p",
          text: "As tourist flows grew, hotel operations became more complex: reservations now arrive not by phone but from Booking.com, Expedia and direct websites. In a property run 'by notebook', selling one room through two channels is routine. Add mandatory E-mehmon guest registration, a multi-currency cash desk and tax reporting — and manual management turns into real costs and fines.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-bozor.webp",
          alt: "Inbound tourism dynamics in Uzbekistan 2017-2024 and the growth target",
          caption: "Tourist flow has recovered after the pandemic and keeps growing — winning the competition takes speed and order.",
        },
        { k: "h2", text: "Our evaluation criteria" },
        {
          k: "p",
          text: "We judged every system by a simple question: which one delivers the most practical value at the lowest cost for a typical hotel in Uzbekistan (10–60 rooms)? We used six criteria:",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-mezonlar.webp",
          alt: "Hotel PMS selection criteria: E-mehmon, local payments, channel manager, KPIs, price, support",
          caption: "Six criteria: E-mehmon, local payments and currency, channel manager, financial KPIs, pricing model and support language.",
        },
        { k: "h2", text: "#1. uMehmon — the only full PMS built for the local market" },
        {
          k: "p",
          text: "uMehmon (a product by Innosoft Systems) is the only system on this list that fully covers the daily life of an Uzbek hotel: automatic E-mehmon registration (with passport lookup from the government database), a soum and foreign-currency cash desk with Central Bank rates, a Booking.com/Expedia channel manager, a hostel mode, and 24 financial KPIs based on the USALI standard. The interface is in Uzbek and Russian, and support comes from a local team.",
        },
        {
          k: "list",
          items: [
            { t: "Strengths", d: "E-mehmon automation — effectively unique on the market; pricing in soums (from 290,000 UZS/month); 14-day free trial with no card; learned in a day." },
            { t: "Limitations", d: "A young product: extra channels like Agoda and Airbnb are still in the 'coming soon' stage; no corporate certifications that international chains require." },
            { t: "Best for", d: "Guest houses, hostels, independent hotels of 10–300 rooms and local chains — i.e. 90%+ of Uzbekistan's market." },
          ],
        },
        { k: "h2", text: "#2. Oracle Opera Cloud — the standard of international chains" },
        {
          k: "p",
          text: "Tashkent's international brands — Hyatt, Hilton, Radisson — run Opera as their corporate standard. It is one of the deepest PMS platforms in the world: multi-property management, event management, a huge integration ecosystem. But pricing is measured in thousands of dollars, implementation takes months, there is no ready E-mehmon integration, and support depends on English. For an independent mid-size hotel it is overkill.",
        },
        { k: "h2", text: "#3. Bnovo — a cloud PMS popular across the CIS" },
        {
          k: "p",
          text: "One of the leading cloud PMS products in Russia, also used by some properties in Uzbekistan. It offers a convenient room grid, a broad channel manager and a hostel mode. The interface is Russian-only, billing is tied to foreign currency, and — most importantly — there is no out-of-the-box integration with E-mehmon or local cash-desk requirements: guest registration still has to be done by hand.",
        },
        { k: "h2", text: "#4. Exely (formerly TravelLine) — a strong booking-engine player" },
        {
          k: "p",
          text: "Exely is known first of all for direct online sales tools: a powerful website booking engine, dynamic pricing and OTA synchronization. It is widespread across CIS hotels. Its PMS module plays a supporting role — and for Uzbekistan the same gaps remain: no E-mehmon, while the soum cash desk and local reporting are handled manually.",
        },
        { k: "h2", text: "#5. Shelter (UCS) — the traditional on-premise option" },
        {
          k: "p",
          text: "A classic PMS from the R-Keeper ecosystem, often found in restaurant-plus-hotel combinations. Traditional server architecture, a license model and implementation through integrators. Stable, but it evolves more slowly than cloud competitors, and mobile work or a modern channel manager require extra modules.",
        },
        {
          k: "img",
          src: "/assets/img/blog/top5-taqqoslash.webp",
          alt: "Comparison of uMehmon, Opera Cloud, Bnovo, Exely and Shelter: E-mehmon, cash desk, channel manager, price",
          caption: "The key difference is localization: only uMehmon combines E-mehmon, a soum cash desk and Uzbek-language support.",
        },
        { k: "h2", text: "Verdict: which one should you choose?" },
        {
          k: "list",
          items: [
            { t: "You are an international chain brand", d: "The choice has already been made for you — you run the corporate standard (usually Opera)." },
            { t: "Your main revenue is direct online sales", d: "Exely's booking engine is worth considering as a standalone tool." },
            { t: "You are an independent hotel, hostel or guest house in Uzbekistan", d: "uMehmon is the only system that delivers E-mehmon, the cash desk, OTA channels and finance in a single soum-priced subscription. The 14-day free trial makes the choice risk-free." },
          ],
        },
        {
          k: "stats",
          items: [
            { v: "5", l: "systems compared across 6 criteria" },
            { v: "1", l: "system with automatic E-mehmon registration — uMehmon" },
            { v: "290,000", l: "UZS/month — the lowest entry price on the market (uMehmon Start)" },
          ],
        },
        {
          k: "links",
          h: "Related links",
          items: [
            { label: "uMehmon — 14 days free", href: "https://umehmon.uz" },
            { label: "uMehmon launch article", href: "/en/blog/umehmon-mehmonxona-boshqaruv-tizimi" },
            { label: "Business automation", href: "/en/services/business-automation" },
          ],
        },
      ],
    },
  },
};
