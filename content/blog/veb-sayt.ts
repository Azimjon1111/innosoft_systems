import type { BlogPost } from "./types";

/** Eski API'dan migratsiya (2026-06-05) — slug saqlangan, ru tarjimasi qo'shilgan */
export const VEB_SAYT_POST: BlogPost = {
  slug: "veb-sayt-yaratish-xizmati",
  date: "2026-06-05",
  readingMinutes: 6,
  cover: "/assets/img/blog/web-cover.webp",
  content: {
    uz: {
      title: "Veb sayt yaratish xizmati — professional saytlar Toshkent va O'zbekiston bo'ylab",
      excerpt:
        "Bugungi raqamli dunyoda veb sayt — zamonaviylik belgisi emas, mijozlar bilan bog'lanishning eng samarali yo'li. Qanday saytlar yaratamiz, jarayon va narxlar haqida.",
      metaTitle: "Veb sayt yaratish xizmati — professional saytlar Toshkentda",
      metaDescription:
        "Korporativ saytlar, internet-do'konlar, landing sahifalar — SEO optimallashtirilgan, 90+ PageSpeed ball bilan.",
      category: "Xizmatlar",
      coverAlt: "Professional veb sayt: kompyuter va telefonda bir xil chiroyli, PageSpeed 90+ ball",
      lead: "Bugungi raqamli dunyoda har qanday biznes uchun veb sayt — bu nafaqat zamonaviylik belgisi, balki mijozlar bilan bog'lanishning eng samarali yo'lidir. Agar siz hali ham o'z biznesingiz uchun sayt yaratmagan bo'lsangiz, demak raqobatchilaringiz sizdan oldinda.",
      keywords: [
        "veb sayt yaratish",
        "sayt yaratish Toshkent",
        "korporativ sayt",
        "landing page yaratish",
        "sayt narxi",
      ],
      blocks: [
        { k: "h2", text: "Nima uchun veb sayt kerak?" },
        {
          k: "p",
          text: "Statistikaga ko'ra, O'zbekistonda internet foydalanuvchilar soni yildan-yilga oshib bormoqda: aholining 70% dan ortig'i har kuni internet orqali xizmat va mahsulot izlaydi. Agar biznesingiz onlayn ko'rinmasa, bu mijozlarni yo'qotasiz.",
        },
        {
          k: "list",
          items: [
            { t: "24/7 ishlash", d: "Saytingiz tun-u kun mijozlarga xizmat ko'rsatadi." },
            { t: "Ishonch oshirish", d: "Professional sayt kompaniyangiz obro'sini mustahkamlaydi." },
            { t: "Geografiyani kengaytirish", d: "Mahalliy bozordan tashqari butun O'zbekiston va xorijiy mijozlarga yetib borasiz." },
            { t: "Xarajatlarni kamaytirish", d: "An'anaviy reklama usullariga nisbatan ancha tejamkor." },
            { t: "Analitika", d: "Kim, qachon va qanday saytingizga kirganini kuzatib borasiz." },
          ],
        },
        { k: "h2", text: "Biz qanday saytlar yaratamiz?" },
        {
          k: "list",
          items: [
            {
              t: "Korporativ saytlar",
              d: "Kompaniyangizni professional taqdim etuvchi, to'liq ma'lumot va aloqa imkoniyatiga ega saytlar. Dizayn brendingizga mos, kontent SEO talablariga javob beradi.",
            },
            {
              t: "Landing page (bir sahifali sayt)",
              d: "Bitta xizmat yoki mahsulotni sotishga yo'naltirilgan, konversiyani maksimal oshiruvchi sahifalar. Reklama kampaniyalari uchun ideal.",
            },
            {
              t: "Onlayn do'konlar",
              d: "To'liq e-commerce funksionallik: katalog, savatcha, to'lov integratsiyasi (Payme, Click, Uzum Bank), buyurtma boshqaruvi.",
            },
            {
              t: "Vizitka saytlar",
              d: "Kichik biznes va mutaxassislar uchun sodda, lekin samarali saytlar. Tez yuklanadi, mobil qurilmalarda chiroyli ko'rinadi.",
            },
            {
              t: "Bloglar va axborot portallari",
              d: "Kontent-marketing strategiyasi uchun maqbul, SEO optimallashtirilgan axborot saytlari.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/web-process.webp",
          alt: "Sayt yaratish jarayoni: konsultatsiya, dizayn, dasturlash, SEO, sinov, topshirish — va sayt turlari jadvali",
          caption:
            "Olti bosqichli jarayon va sayt turlari: vizitka 3–5 kun, korporativ sayt 2–3 hafta, internet-do'kon 2–4 hafta.",
        },
        { k: "h2", text: "Bizning ish jarayonimiz" },
        {
          k: "list",
          items: [
            { t: "1. Konsultatsiya", d: "Maqsadlaringiz, auditoriyangiz va raqobatchilaringizni tahlil qilamiz." },
            { t: "2. Dizayn", d: "Brendingizga mos UI/UX dizayn yaratamiz — siz tasdiqlaysiz." },
            { t: "3. Dasturlash", d: "Zamonaviy texnologiyalar yordamida saytni quramiz." },
            { t: "4. Kontent", d: "SEO'ga mos matnlar, rasmlar va videolar joylashtiramiz." },
            { t: "5. Sinov", d: "Barcha qurilma va brauzerlarda ishlashini tekshiramiz." },
            { t: "6. Topshirish", d: "Saytni sizga topshiramiz va doimiy texnik yordam beramiz." },
          ],
        },
        { k: "h2", text: "SEO va tezlik — asosiy ustunligimiz" },
        {
          k: "p",
          text: "Biz yaratgan har bir sayt Google va Yandex uchun optimallashtiriladi. Bu degani, potentsial mijozlaringiz «veb sayt yaratish Toshkent» yoki «onlayn do'kon ochish» kabi so'rovlarni qidirganda siz birinchi sahifada ko'rinasiz. Bundan tashqari, saytlarimiz Google PageSpeed Insights bo'yicha 90+ ball oladi — bu foydalanuvchi tajribasi va SEO reytingi uchun juda muhim.",
        },
        {
          k: "img",
          src: "/assets/img/blog/web-seo.webp",
          alt: "Qidiruv natijasida birinchi o'rin va PageSpeed 92 ball — SEO poydevor elementlari bilan",
          caption:
            "Title, sitemap, Schema.org, hreflang, toza URL — har sahifaga birinchi kundan qo'yiladigan poydevor.",
        },
        {
          k: "stats",
          items: [
            { v: "90+", l: "PageSpeed Insights ball" },
            { v: "70%+", l: "mijozlar xizmatni internetdan qidiradi" },
            { v: "3–5 kun", l: "vizitka sayt tayyor bo'ladi" },
          ],
        },
        
        {
          k: "links",
          h: "Aloqador xizmatlar",
          items: [
            { label: "Landing page yaratish", href: "/uz/xizmatlar/lending-saytlar" },
            { label: "Korporativ sayt", href: "/uz/xizmatlar/korporativ-saytlar" },
            { label: "Internet-do\'kon", href: "/uz/xizmatlar/internet-dukonlar" },
          ],
        },
        { k: "h2", text: "Narxlar va muddatlar" },
        {
          k: "p",
          text: "Sayt narxi uning murakkabligiga bog'liq. Oddiy vizitka sayt 3–5 kun ichida tayyorlanadi va narxi hamyonga mos. Murakkab e-commerce loyihalar esa 2–4 hafta davom etishi mumkin. Bepul konsultatsiya uchun hoziroq bog'laning — ehtiyojlaringizni tinglab, aniq narx va muddatni aytib beramiz.",
        },
        {
          k: "quote",
          text: "Sayt — uzoq muddatli investitsiya: u har kuni ishlaydi, siz esa biznesga e'tibor qaratasiz.",
        },
      ],
    },

    ru: {
      title: "Создание веб-сайтов — профессиональные сайты в Ташкенте и по Узбекистану",
      excerpt:
        "В цифровом мире сайт — не признак современности, а самый эффективный канал связи с клиентами. Какие сайты мы создаём, как устроен процесс и сколько это стоит.",
      metaTitle: "Создание веб-сайтов — профессиональные сайты в Ташкенте",
      metaDescription:
        "Корпоративные сайты, интернет-магазины, лендинги — SEO-оптимизация и 90+ баллов PageSpeed. Полная информация о процессе, сроках и ценах.",
      category: "Услуги",
      coverAlt: "Профессиональный сайт: одинаково хорош на компьютере и телефоне, PageSpeed 90+",
      lead: "В сегодняшнем цифровом мире веб-сайт для любого бизнеса — не просто признак современности, а самый эффективный способ связи с клиентами. Если у вашего бизнеса до сих пор нет сайта — конкуренты уже впереди.",
      keywords: [
        "создание сайта",
        "разработка сайта Ташкент",
        "корпоративный сайт",
        "создание лендинга",
        "цена сайта",
      ],
      blocks: [
        { k: "h2", text: "Зачем нужен веб-сайт?" },
        {
          k: "p",
          text: "По статистике число интернет-пользователей в Узбекистане растёт из года в год: более 70% населения ежедневно ищут услуги и товары в интернете. Если ваш бизнес не виден онлайн — вы теряете этих клиентов.",
        },
        {
          k: "list",
          items: [
            { t: "Работа 24/7", d: "Сайт обслуживает клиентов днём и ночью." },
            { t: "Рост доверия", d: "Профессиональный сайт укрепляет репутацию компании." },
            { t: "Расширение географии", d: "Вы доступны клиентам по всему Узбекистану и за рубежом." },
            { t: "Снижение затрат", d: "Значительно экономичнее традиционной рекламы." },
            { t: "Аналитика", d: "Видно, кто, когда и как заходит на ваш сайт." },
          ],
        },
        { k: "h2", text: "Какие сайты мы создаём?" },
        {
          k: "list",
          items: [
            {
              t: "Корпоративные сайты",
              d: "Многостраничные сайты, профессионально представляющие компанию: полная информация, формы связи, дизайн под бренд, контент по требованиям SEO.",
            },
            {
              t: "Лендинги (одностраничные сайты)",
              d: "Страницы, нацеленные на продажу одной услуги или товара с максимальной конверсией. Идеальны для рекламных кампаний.",
            },
            {
              t: "Интернет-магазины",
              d: "Полный e-commerce функционал: каталог, корзина, интеграция платежей (Payme, Click, Uzum Bank), управление заказами.",
            },
            {
              t: "Сайты-визитки",
              d: "Простые, но эффективные сайты для малого бизнеса и специалистов. Быстро загружаются, отлично выглядят на мобильных.",
            },
            {
              t: "Блоги и порталы",
              d: "SEO-оптимизированные информационные сайты для стратегии контент-маркетинга.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/web-process.webp",
          alt: "Процесс создания сайта: консультация, дизайн, разработка, SEO, тесты, сдача — и таблица типов сайтов",
          caption:
            "Шесть этапов и типы сайтов: визитка 3–5 дней, корпоративный сайт 2–3 недели, интернет-магазин 2–4 недели.",
        },
        { k: "h2", text: "Наш процесс работы" },
        {
          k: "list",
          items: [
            { t: "1. Консультация", d: "Анализируем цели, аудиторию и конкурентов." },
            { t: "2. Дизайн", d: "Создаём UI/UX под ваш бренд — вы утверждаете." },
            { t: "3. Разработка", d: "Строим сайт на современных технологиях." },
            { t: "4. Контент", d: "Размещаем SEO-тексты, изображения и видео." },
            { t: "5. Тестирование", d: "Проверяем работу на всех устройствах и браузерах." },
            { t: "6. Сдача", d: "Передаём сайт и обеспечиваем постоянную поддержку." },
          ],
        },
        { k: "h2", text: "SEO и скорость — наше главное преимущество" },
        {
          k: "p",
          text: "Каждый созданный нами сайт оптимизирован под Google и Яндекс. Когда потенциальные клиенты ищут «создание сайта Ташкент» или «открыть интернет-магазин», вы появляетесь на первой странице. Кроме того, наши сайты набирают 90+ баллов в Google PageSpeed Insights — это критично для пользовательского опыта и SEO-рейтинга.",
        },
        {
          k: "img",
          src: "/assets/img/blog/web-seo.webp",
          alt: "Первое место в поисковой выдаче и 92 балла PageSpeed — с элементами SEO-фундамента",
          caption:
            "Title, sitemap, Schema.org, hreflang, чистые URL — фундамент, который закладывается на каждой странице с первого дня.",
        },
        {
          k: "stats",
          items: [
            { v: "90+", l: "баллов PageSpeed Insights" },
            { v: "70%+", l: "клиентов ищут услуги в интернете" },
            { v: "3–5 дней", l: "готовность сайта-визитки" },
          ],
        },
        
        {
          k: "links",
          h: "Связанные услуги",
          items: [
            { label: "Создание лендинга", href: "/ru/uslugi/lending-sayty" },
            { label: "Корпоративный сайт", href: "/ru/uslugi/korporativnye-sayty" },
            { label: "Интернет-магазин", href: "/ru/uslugi/internet-magazini" },
          ],
        },
        { k: "h2", text: "Цены и сроки" },
        {
          k: "p",
          text: "Стоимость сайта зависит от его сложности. Простой сайт-визитка готов за 3–5 дней по доступной цене. Сложные e-commerce проекты занимают 2–4 недели. Свяжитесь с нами для бесплатной консультации — выслушаем задачи и назовём точную цену и сроки.",
        },
        {
          k: "quote",
          text: "Сайт — долгосрочная инвестиция: он работает каждый день, пока вы занимаетесь бизнесом.",
        },
      ],
    },

    en: {
      title: "Website Development Services in Tashkent — Build Your Digital Presence",
      excerpt:
        "A professional website is the cornerstone of any successful business strategy. What we build, how the process works, and what it costs.",
      metaTitle: "Website Development Services in Tashkent — Professional Websites",
      metaDescription:
        "Corporate websites, online stores and landing pages — SEO-optimised with 90+ PageSpeed scores. Full details on our process, timelines and pricing.",
      category: "Services",
      coverAlt: "A professional website looking equally sharp on desktop and phone, with a 90+ PageSpeed score",
      lead: "In today's competitive market, a professional website is the cornerstone of any successful business strategy. Whether you are a startup, a growing SME or an established enterprise in Uzbekistan, your online presence directly impacts your revenue, credibility and customer reach.",
      keywords: [
        "website development Tashkent",
        "web development Uzbekistan",
        "corporate website",
        "landing page development",
        "website cost",
      ],
      blocks: [
        { k: "h2", text: "Why your business needs a professional website" },
        {
          k: "p",
          text: "Studies show that over 70% of consumers research businesses online before making a purchasing decision. Without a well-designed, fast and informative website, you are invisible to a huge portion of your potential customers. A professional website works 24/7, never takes a day off, and consistently delivers your brand message to the right audience.",
        },
        {
          k: "list",
          items: [
            { t: "Increased visibility", d: "Appear in Google and Yandex results when customers look for your services." },
            { t: "Credibility and trust", d: "A polished website signals professionalism and reliability." },
            { t: "Lead generation", d: "Capture enquiries, bookings and sales around the clock." },
            { t: "Competitive edge", d: "Stand out from competitors with outdated or no online presence." },
            { t: "Data-driven insights", d: "Track visitor behaviour and optimise your marketing strategy." },
          ],
        },
        { k: "h2", text: "Our website development services" },
        {
          k: "list",
          items: [
            {
              t: "Corporate websites",
              d: "Multi-page, content-rich websites presenting your company's identity, services, team and achievements — built to scale as your business grows.",
            },
            {
              t: "E-commerce stores",
              d: "Full-featured online shops with catalogues, carts, secure checkout and integration with Payme, Click and Uzum Bank.",
            },
            {
              t: "Landing pages",
              d: "High-conversion single-page websites that turn visitors into leads. Ideal for Google Ads, social media and Telegram campaigns.",
            },
            {
              t: "Business card websites",
              d: "Clean, fast, mobile-friendly sites for freelancers and small businesses that need a strong presence without complexity.",
            },
            {
              t: "News portals and blogs",
              d: "SEO-focused content platforms built for long-term organic traffic growth.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/web-process.webp",
          alt: "The development process — consultation, design, build, SEO, testing, delivery — with a site-type comparison table",
          caption:
            "Six stages, and typical timelines: a business-card site in 3–5 days, a corporate site in 2–3 weeks, an online store in 2–4 weeks.",
        },
        { k: "h2", text: "Our development process" },
        {
          k: "p",
          text: "Our workflow is transparent and collaborative. We begin with a discovery session to understand your goals, audience and competition. Designers then craft a custom UI/UX concept for your approval. Developers build the site on modern technologies such as React and Next.js — whichever fits best. Before launch, we rigorously test every page across devices and browsers.",
        },
        { k: "h2", text: "Performance and SEO from day one" },
        {
          k: "p",
          text: "Every website we deliver is optimised for speed and search engines: proper heading structure, meta tags, alt attributes, schema markup and XML sitemaps. Our sites consistently score 90+ on Google PageSpeed Insights, which directly contributes to better rankings and lower bounce rates.",
        },
        {
          k: "img",
          src: "/assets/img/blog/web-seo.webp",
          alt: "First place in search results and a 92 PageSpeed score, with the SEO foundation elements listed",
          caption:
            "Titles, sitemap, Schema.org, hreflang and clean URLs — the foundation laid on every page from day one.",
        },
        {
          k: "stats",
          items: [
            { v: "90+", l: "PageSpeed Insights score" },
            { v: "70%+", l: "of customers research services online" },
            { v: "3–5 days", l: "for a business-card website" },
          ],
        },
        
        {
          k: "links",
          h: "Related services",
          items: [
            { label: "Landing pages", href: "/en/services/landing-websites" },
            { label: "Corporate websites", href: "/en/services/corporate-websites" },
            { label: "E-commerce", href: "/en/services/e-commerce" },
          ],
        },
        { k: "h2", text: "Ongoing support" },
        {
          k: "p",
          text: "Your website is a long-term investment, and we are committed to protecting it. Monthly maintenance plans include security monitoring, software updates, content changes and performance reporting. You focus on running your business — we handle the technical side. Ready to launch? Contact us today for a free consultation and project estimate.",
        },
        {
          k: "quote",
          text: "A website is a long-term investment: it works every day while you run the business.",
        },
      ],
    },
  },
};
