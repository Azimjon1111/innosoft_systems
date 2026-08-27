import type { BlogPost } from "./types";

/** Cleanza case study — /blog/cleanza-veb-sayt-loyihasi */
export const CLEANZA_POST: BlogPost = {
  slug: "cleanza-veb-sayt-loyihasi",
  date: "2026-06-25",
  readingMinutes: 5,
  cover: "/assets/img/blog/cleanza-cover.webp",
  content: {
    uz: {
      title: "Cleanza loyihasi: Toshkentdagi tozalash xizmati uchun zamonaviy veb-sayt",
      excerpt:
        "Innosoft Systems Cleanza klining kompaniyasi uchun ko'p tilli, SEO uchun optimallashtirilgan zamonaviy veb-sayt yaratdi. Loyiha qanday amalga oshirilgani haqida batafsil.",
      metaTitle: "Cleanza loyihasi — klining kompaniyasi uchun sayt",
      metaDescription:
        "Toshkentdagi Cleanza klining xizmati uchun Next.js'da qurilgan ikki tilli, SEO poydevorli sayt. Vazifa, yechim, texnologiyalar va natija.",
      category: "Loyiha tahlili",
      coverAlt: "Cleanza saytining bosh sahifasi — professional klining xizmati Toshkentda",
      lead: "Har bir biznesning raqamli dunyodagi «yuzi» — bu uning veb-sayti. Innosoft Systems jamoasi Toshkentdagi Cleanza professional tozalash xizmati uchun aynan shunday «yuz» yaratdi: tez, ishonchli va mijozga buyurtma berishni osonlashtiradigan zamonaviy sayt. Quyida loyiha g'oyadan tayyor mahsulotga qanday aylangani haqida so'zlab beramiz.",
      keywords: [
        "klining sayti",
        "tozalash xizmati sayti",
        "Cleanza",
        "Next.js sayt",
        "veb-sayt yaratish Toshkent",
      ],
      blocks: [
        { k: "h2", text: "Mijoz haqida" },
        {
          k: "p",
          text: "Cleanza — Toshkentda uy, kvartira va ofislarni professional tozalash bo'yicha ishlaydigan kompaniya. Ular ta'mirdan keyingi tozalash, chuqur (general) tozalash va fasad yuvish kabi xizmatlarni taklif etadi. Toshkentdagi klining bozori raqobatli bo'lgani uchun mijozga onlayn ishonchli ko'rinish va qulay aloqa kanali kerak edi.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-xizmatlar.webp",
          alt: "Cleanza saytidagi xizmatlar bo'limi — chuqur tozalash, general tozalash, fasad yuvish",
          caption:
            "Xizmatlar bo'limi: har bir tozalash turi alohida karta bilan, tushunarli tavsif va rasm bilan ko'rsatilgan.",
        },
        { k: "h2", text: "Loyiha oldidagi vazifa" },
        {
          k: "p",
          text: "Mijozning talablari aniq edi: zamonaviy va ishonch uyg'otadigan dizayn; xizmatlar va ularning tafsilotlari aniq ko'rinishi; tez va oson buyurtma berish (qo'ng'iroq, forma, Telegram); ikki tilda — o'zbek va rus tillarida ishlashi; va eng muhimi — qidiruv tizimlarida (Google, Yandex) topiladigan bo'lishi.",
        },
        { k: "h2", text: "Bizning yechimimiz" },
        {
          k: "p",
          text: "Innosoft jamoasi loyihani zamonaviy texnologiyalar asosida noldan ishlab chiqdi. Tayyor mahsulot quyidagilarni o'z ichiga oladi:",
        },
        {
          k: "list",
          items: [
            {
              t: "Moslashuvchan (responsive) dizayn",
              d: "Sayt kompyuter, planshet va telefonda bir xil chiroyli ko'rinadi. Toshkent mijozlarining aksariyati telefon orqali kirgani uchun bu juda muhim.",
            },
            {
              t: "Ikki tilli interfeys",
              d: "Butun sayt o'zbek va rus tillarida ishlaydi, foydalanuvchi o'ziga qulay tilni bir tugma bilan tanlay oladi.",
            },
            {
              t: "Xizmatlar bo'limi",
              d: "Har bir tozalash turi — uy, ofis, ta'mirdan keyin, chuqur tozalash, fasad — tushunarli tavsif bilan ko'rsatilgan.",
            },
            {
              t: "Qulay aloqa",
              d: "Bosh sahifada to'g'ridan-to'g'ri qo'ng'iroq tugmasi, xizmat turini tanlash bilan buyurtma formasi va Telegram havolasi joylashtirildi — mijoz bir necha soniyada bog'lana oladi.",
            },
            {
              t: "Blog tizimi",
              d: "Kompaniya foydali maqolalar e'lon qilib, mijozlar ishonchini oshirishi va qidiruvdan qo'shimcha trafik olishi uchun.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-arxitektura.webp",
          alt: "Cleanza sayti arxitekturasi — Next.js frontend, admin panel va Telegram buyurtma oqimi",
          caption:
            "Uch qism: mijozga ko'rinadigan Next.js sayti, kontent uchun admin panel va buyurtmalarni Telegram'ga yetkazadigan oqim.",
        },
        { k: "h2", text: "Qidiruv tizimlari uchun optimallashtirish (SEO)" },
        {
          k: "p",
          text: "Sayt shunchaki chiroyli bo'lishi yetarli emas — uni odamlar topishi kerak. Shuning uchun loyihaga SEO poydevori joriy etildi: har sahifa uchun mos meta-teglar, sayt xaritasi (sitemap), tuzilgan ma'lumotlar (Schema.org), tezkor yuklanish va toza URL tuzilmasi. Bu Google va Yandex'da kompaniyaning ko'rinishini kuchaytiradi.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-seo.webp",
          alt: "«Klining xizmati Toshkent» so'rovi bo'yicha qidiruv natijasi va texnik SEO ko'rsatkichlari",
          caption:
            "Har sahifaning o'z title va description'i, sitemap, Schema.org va hreflang — qidiruvda ko'rinish shu poydevordan boshlanadi.",
        },
        
        {
          k: "links",
          h: "Aloqador xizmatlar",
          items: [
            { label: "Korporativ sayt yaratish", href: "/uz/xizmatlar/korporativ-saytlar" },
            { label: "SEO xizmatlari", href: "/uz/xizmatlar/seo-xizmatlar" },
            { label: "Barcha loyihalar", href: "/uz/loyihalar" },
          ],
        },
        { k: "h2", text: "Texnologiyalar" },
        {
          k: "p",
          text: "Loyiha Next.js zamonaviy framework'ida qurildi. Bu yondashuv saytga yuqori tezlik, qidiruv tizimlari uchun qulaylik (server-side rendering) va keyinchalik osongina kengaytirilish imkonini beradi. Rasmlar optimallashtirilgan holda yuklanadi, bu sayt tezligini yanada oshiradi.",
        },
        { k: "h2", text: "Natija" },
        {
          k: "p",
          text: "Cleanza endi raqamli dunyoda o'ziga mos, professional ko'rinishga ega. Mijozlar xizmatlar bilan oson tanishadi va bir necha soniyada buyurtma bera oladi. Ikki tilli qo'llab-quvvatlash auditoriyani kengaytiradi, SEO poydevori esa kompaniyaning qidiruvdagi o'rnini mustahkamlash uchun zamin yaratadi.",
        },
        {
          k: "quote",
          text: "Sayt shunchaki vizitka emas — u har kuni, kechayu kunduz ishlaydigan buyurtma kanali.",
        },
        { k: "h2", text: "Siz uchun ham shunday sayt yaratamiz" },
        {
          k: "p",
          text: "Biznesingiz uchun zamonaviy, tez va qidiruvda topiladigan veb-sayt kerakmi? Innosoft Systems jamoasi landing saytlar, korporativ saytlar, internet do'konlar, mobil ilovalar va SEO xizmatlari bo'yicha yordam beradi. Bepul konsultatsiya uchun bog'laning — boshqa ishlarimiz bilan «Loyihalar» bo'limida tanishishingiz mumkin.",
        },
      ],
    },

    ru: {
      title: "Проект Cleanza: современный сайт для клининговой службы в Ташкенте",
      excerpt:
        "Innosoft Systems разработала для клининговой компании Cleanza многоязычный, оптимизированный под SEO современный сайт. Рассказываем, как был реализован проект.",
      metaTitle: "Проект Cleanza — сайт для клининговой компании",
      metaDescription:
        "Двуязычный сайт с SEO-фундаментом на Next.js для клининговой службы Cleanza в Ташкенте. Задача, решение, технологии и результат.",
      category: "Разбор проекта",
      coverAlt: "Главная страница сайта Cleanza — профессиональная клининговая служба в Ташкенте",
      lead: "Лицо любого бизнеса в цифровом мире — это его сайт. Команда Innosoft Systems создала такое «лицо» для ташкентской службы профессиональной уборки Cleanza: быстрый, надёжный сайт, который упрощает клиенту оформление заказа. Ниже рассказываем, как идея превратилась в готовый продукт.",
      keywords: [
        "сайт для клининга",
        "клининговая компания сайт",
        "Cleanza",
        "разработка сайта Ташкент",
        "Next.js",
      ],
      blocks: [
        { k: "h2", text: "О клиенте" },
        {
          k: "p",
          text: "Cleanza — компания, которая занимается профессиональной уборкой квартир, домов и офисов в Ташкенте. Они предлагают уборку после ремонта, генеральную уборку и мойку фасадов. Поскольку рынок клининга в Ташкенте высоко конкурентный, клиенту были нужны надёжное присутствие в интернете и удобный канал связи.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-xizmatlar.webp",
          alt: "Раздел услуг на сайте Cleanza — глубокая уборка, генеральная уборка, мойка фасадов",
          caption:
            "Раздел услуг: каждый вид уборки — отдельная карточка с понятным описанием и изображением.",
        },
        { k: "h2", text: "Задача проекта" },
        {
          k: "p",
          text: "Требования клиента были конкретными: современный, вызывающий доверие дизайн; понятное отображение услуг и их деталей; быстрое и простое оформление заказа (звонок, форма, Telegram); работа на двух языках — узбекском и русском; и, самое главное, чтобы сайт находили в поисковых системах (Google, Яндекс).",
        },
        { k: "h2", text: "Наше решение" },
        {
          k: "p",
          text: "Команда Innosoft разработала проект с нуля на современных технологиях. Готовый продукт включает:",
        },
        {
          k: "list",
          items: [
            {
              t: "Адаптивный (responsive) дизайн",
              d: "Сайт одинаково хорошо выглядит на компьютере, планшете и телефоне. Это особенно важно: большинство клиентов в Ташкенте заходят с телефона.",
            },
            {
              t: "Двуязычный интерфейс",
              d: "Весь сайт работает на узбекском и русском языках, пользователь переключает язык одним нажатием.",
            },
            {
              t: "Раздел услуг",
              d: "Каждый вид уборки — квартиры, офисы, после ремонта, генеральная, фасады — представлен с понятным описанием.",
            },
            {
              t: "Удобная связь",
              d: "На главной странице размещены кнопка прямого звонка, форма заказа с выбором типа услуги и ссылка на Telegram — клиент связывается за считанные секунды.",
            },
            {
              t: "Система блога",
              d: "Чтобы компания публиковала полезные статьи, повышала доверие клиентов и получала дополнительный трафик из поиска.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-arxitektura.webp",
          alt: "Архитектура сайта Cleanza — фронтенд на Next.js, админ-панель и поток заказов в Telegram",
          caption:
            "Три части: клиентский сайт на Next.js, админ-панель для контента и поток заказов, который доставляет заявки в Telegram.",
        },
        { k: "h2", text: "Оптимизация под поисковые системы (SEO)" },
        {
          k: "p",
          text: "Сайту недостаточно быть просто красивым — его должны находить люди. Поэтому в проект заложен SEO-фундамент: корректные мета-теги для каждой страницы, карта сайта (sitemap), структурированные данные (Schema.org), быстрая загрузка и чистая структура URL. Это усиливает видимость компании в Google и Яндекс.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-seo.webp",
          alt: "Выдача по запросу «клининг Ташкент» и технические SEO-показатели сайта",
          caption:
            "Свои title и description на каждой странице, sitemap, Schema.org и hreflang — видимость в поиске начинается с этого фундамента.",
        },
        
        {
          k: "links",
          h: "Связанные услуги",
          items: [
            { label: "Корпоративные сайты", href: "/ru/uslugi/korporativnye-sayty" },
            { label: "SEO-услуги", href: "/ru/uslugi/seo-uslugi" },
            { label: "Все проекты", href: "/ru/proekty" },
          ],
        },
        { k: "h2", text: "Технологии" },
        {
          k: "p",
          text: "Проект построен на современном фреймворке Next.js. Такой подход обеспечивает высокую скорость, удобство для поисковых систем (server-side rendering) и лёгкое масштабирование в будущем. Изображения загружаются в оптимизированном виде, что дополнительно ускоряет сайт.",
        },
        { k: "h2", text: "Результат" },
        {
          k: "p",
          text: "Теперь у Cleanza есть профессиональное присутствие в цифровом мире, соответствующее уровню компании. Клиенты легко знакомятся с услугами и оформляют заказ за считанные секунды. Двуязычная поддержка расширяет аудиторию, а SEO-фундамент создаёт основу для укрепления позиций в поиске.",
        },
        {
          k: "quote",
          text: "Сайт — не просто визитка, а канал заказов, который работает круглосуточно.",
        },
        { k: "h2", text: "Создадим такой сайт и для вас" },
        {
          k: "p",
          text: "Нужен современный, быстрый и заметный в поиске сайт для вашего бизнеса? Команда Innosoft Systems поможет с лендингами, корпоративными сайтами, интернет-магазинами, мобильными приложениями и SEO. Свяжитесь для бесплатной консультации — с другими работами можно ознакомиться в разделе «Проекты».",
        },
      ],
    },

    en: {
      title: "Cleanza Case Study: A Modern Website for a Cleaning Service in Tashkent",
      excerpt:
        "Innosoft Systems built a multilingual, SEO-optimized modern website for the Cleanza cleaning company. Here's how the project came together.",
      metaTitle: "Cleanza Case Study — a website for a cleaning company",
      metaDescription:
        "A bilingual, SEO-ready website built on Next.js for the Cleanza cleaning service in Tashkent. The brief, the solution, the stack and the result.",
      category: "Case study",
      coverAlt: "The Cleanza homepage — professional cleaning service in Tashkent",
      lead: "In the digital world, a website is the face of any business. The Innosoft Systems team created exactly that kind of face for Cleanza, a professional cleaning service in Tashkent: a fast, reliable site that makes ordering effortless. Here is how the idea turned into a finished product.",
      keywords: [
        "cleaning company website",
        "Cleanza",
        "Next.js website",
        "web development Tashkent",
        "SEO",
      ],
      blocks: [
        { k: "h2", text: "About the client" },
        {
          k: "p",
          text: "Cleanza is a company providing professional cleaning of apartments, homes and offices in Tashkent. Their services include post-renovation cleaning, deep (general) cleaning and facade washing. Because the cleaning market in Tashkent is highly competitive, the client needed a trustworthy online presence and a convenient way for customers to get in touch.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-xizmatlar.webp",
          alt: "The services section on the Cleanza website — deep cleaning, general cleaning, facade washing",
          caption:
            "The services section: each type of cleaning gets its own card with a clear description and image.",
        },
        { k: "h2", text: "The challenge" },
        {
          k: "p",
          text: "The client's requirements were specific: a modern, trust-building design; clear presentation of services and their details; fast and easy ordering (call, form, Telegram); support for two languages — Uzbek and Russian; and, most importantly, being discoverable in search engines (Google, Yandex).",
        },
        { k: "h2", text: "Our solution" },
        {
          k: "p",
          text: "The Innosoft team built the project from scratch using modern technologies. The finished product includes:",
        },
        {
          k: "list",
          items: [
            {
              t: "A responsive design",
              d: "The site looks great on desktop, tablet and phone alike. That matters a lot, since most customers in Tashkent browse from their phones.",
            },
            {
              t: "A bilingual interface",
              d: "The entire site works in both Uzbek and Russian, and users switch to their preferred language with a single tap.",
            },
            {
              t: "A services section",
              d: "Each type of cleaning — homes, offices, post-renovation, deep cleaning, facades — is presented with a clear description.",
            },
            {
              t: "Convenient contact options",
              d: "The homepage carries a direct call button, an order form with a service-type selector and a Telegram link, so customers can reach out in seconds.",
            },
            {
              t: "A blog system",
              d: "So the company can publish helpful articles, build customer trust and gain extra traffic from search.",
            },
          ],
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-arxitektura.webp",
          alt: "Cleanza site architecture — Next.js front end, admin panel and the Telegram order flow",
          caption:
            "Three parts: the customer-facing Next.js site, an admin panel for content, and an order flow that delivers enquiries into Telegram.",
        },
        { k: "h2", text: "Search engine optimisation (SEO)" },
        {
          k: "p",
          text: "A site doesn't just need to look good — people need to find it. That's why the project was built on a solid SEO foundation: proper meta tags for each page, a sitemap, structured data (Schema.org), fast loading and a clean URL structure. This strengthens the company's visibility on Google and Yandex.",
        },
        {
          k: "img",
          src: "/assets/img/blog/cleanza-seo.webp",
          alt: "Search results for \"cleaning service Tashkent\" alongside the site's technical SEO scores",
          caption:
            "Per-page titles and descriptions, a sitemap, Schema.org and hreflang — visibility in search starts with this foundation.",
        },
        
        {
          k: "links",
          h: "Related services",
          items: [
            { label: "Corporate websites", href: "/en/services/corporate-websites" },
            { label: "SEO services", href: "/en/services/seo-services" },
            { label: "All projects", href: "/en/projects" },
          ],
        },
        { k: "h2", text: "Technologies" },
        {
          k: "p",
          text: "The project was built on the modern Next.js framework. This approach delivers high speed, search-engine friendliness (server-side rendering) and easy scalability for the future. Images are served in an optimised format, making the site even faster.",
        },
        { k: "h2", text: "The result" },
        {
          k: "p",
          text: "Cleanza now has a professional digital presence that matches the quality of the company. Customers can easily explore the services and place an order in seconds. Bilingual support widens the audience, while the SEO foundation lays the groundwork for stronger search rankings.",
        },
        {
          k: "quote",
          text: "A website is not just a business card — it is an order channel that works around the clock.",
        },
        { k: "h2", text: "We'll build a site like this for you too" },
        {
          k: "p",
          text: "Need a modern, fast and search-friendly website for your business? The Innosoft Systems team can help with landing pages, corporate websites, online stores, mobile apps and SEO. Get in touch for a free consultation — you can explore our other work in the Projects section.",
        },
      ],
    },
  },
};
