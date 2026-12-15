import type { Locale } from "@/i18n/routing";

/** «Biz haqimizda» va «Aloqa» sahifalari kontenti */
export interface AboutContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; lead: string };
  stats: { v: string; suffix?: string; l: string }[];
  mission: { h: string; p: string[] };
  values: { h: string; sub: string; items: { t: string; d: string }[] };
  timeline: { h: string; sub: string; items: { y: string; t: string; d: string }[] };
  proof: { h: string; items: { t: string; d: string }[] };
  cta: { h: string; p: string; contact: string; portfolio: string };
}

export interface ContactContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; lead: string };
  cards: { phoneL: string; phoneD: string; tgL: string; tgD: string; mailL: string; mailD: string; addrL: string; hoursL: string; hours: string };
  map: { h: string; sub: string; open: string };
  offices: { h: string; sub: string; open: string };
  form: { h: string; sub: string };
}

export const ABOUT: Record<Locale, AboutContent> = {
  uz: {
    meta: {
      title: "Biz haqimizda — Innosoft Systems jamoasi",
      description:
        "Innosoft Systems — Toshkentdagi dasturiy ta'minot kompaniyasi: 200+ loyiha, IT Park rezidenti, 10+ mutaxassis. Qanday ishlashimiz va nimaga ishonishimiz haqida.",
    },
    hero: {
      eyebrow: "Biz haqimizda",
      h1: "Biznes o'sishi uchun dasturiy ta'minot yaratamiz",
      lead: "Innosoft Systems — Toshkentda joylashgan dasturiy ta'minot kompaniyasi. Veb-saytlar, CRM/ERP tizimlar, mobil ilovalar va AI yechimlarni loyihalaymiz, quramiz va qo'llab-quvvatlaymiz. Biz uchun har bir loyiha — mijoz biznesining o'lchanadigan o'sishi.",
    },
    stats: [
      { v: "200", suffix: "+", l: "Bajarilgan loyiha" },
      { v: "5", suffix: "+", l: "Yillik tajriba" },
      { v: "10", suffix: "+", l: "Mutaxassis jamoada" },
      { v: "9", l: "Soha bo'yicha yechim" },
    ],
    mission: {
      h: "Nimaga ishonamiz",
      p: [
        "Dastur — o'z-o'zidan maqsad emas. Sayt ariza olib kelishi, CRM sotuvni tartibga solishi, tizim xarajatni kamaytirishi kerak. Shuning uchun har loyihani texnologiyadan emas, biznes-natijadan boshlaymiz: nima o'lchanadi, qachan o'zini oqlaydi.",
        "Ikkinchi tamoyilimiz — ochiqlik. Narx va muddat shartnomada, jarayon bosqichma-bosqich ko'rinadi, kod topshirilganda mijozniki bo'ladi. «Keyin aytamiz» degan javob bizda yo'q.",
      ],
    },
    values: {
      h: "Qanday ishlaymiz",
      sub: "To'rt tamoyil — har loyihada o'zgarmas.",
      items: [
        { t: "Muddat — va'da emas, shartnoma", d: "Har bosqich sanasi yozma belgilanadi. Kechikish bizning hisobimizdan." },
        { t: "SEO va tezlik birinchi kundan", d: "Poydevor qurilish paytida qo'yiladi: 90+ PageSpeed, to'g'ri semantika, schema." },
        { t: "Kod sifati", d: "Zamonaviy stack (Next.js, Nest.js, React Native), kod-review va hujjatlashtirish — keyin boshqa jamoa ham davom ettira oladi." },
        { t: "Topshirgach ham yonma-yon", d: "O'rgatamiz, kuzatamiz, yangilaymiz. Mijozlarimizning aksariyati ikkinchi loyihaga qaytadi." },
      ],
    },
    timeline: {
      h: "Yo'limiz",
      sub: "Kichik jamoadan soha yechimlari studiyasigacha.",
      items: [
        { y: "2021", t: "Boshlanish", d: "Birinchi buyurtma saytlar va Telegram botlar. Kichik jamoa, katta maqsad." },
        { y: "2022", t: "IT Park rezidentligi", d: "O'zbekiston IT Park rezidenti bo'ldik — soliq imtiyozlari mijoz narxiga aylandi." },
        { y: "2023", t: "Tizimlarga o'tish", d: "Birinchi yirik CRM va ERP loyihalari: savdo, ombor, ishlab chiqarish." },
        { y: "2024", t: "Mobil va AI", d: "React Native ilovalar va AI chatbotlar yo'nalishi ochildi." },
        { y: "2025", t: "100+ loyiha", d: "Portfolio yuzdan oshdi; yirik korporativ mijozlar va davlat tenderlari." },
        { y: "2026", t: "Soha yechimlari", d: "9 soha uchun tayyor yechim qoliplari: restoran, klinika, logistika va boshqalar." },
      ],
    },
    proof: {
      h: "Nega bizga ishonishadi",
      items: [
        { t: "IT Park rezidenti", d: "O'zbekiston IT Park'ining rasmiy rezidenti — bu soliq imtiyozlari va davlat tenderlariga yo'l degani." },
        { t: "Ochiq portfolio", d: "200+ loyihaning 56 tasi saytda skrinshotlari bilan ochiq turibdi — har va'dani ish bilan ko'rsatamiz." },
        { t: "Rasmiy shartnoma", d: "Yuridik shaxs sifatida ishlaymiz: shartnoma, hisob-faktura, akt — buxgalteriyangiz uchun hammasi tartibli." },
        { t: "Uch tilda xizmat", d: "Loyihalar va muloqot — o'zbek, rus va ingliz tillarida." },
      ],
    },
    cta: {
      h: "Keling, tanishamiz",
      p: "Loyihangizni muhokama qilish uchun bog'laning — bepul konsultatsiyada aniq narx va muddatni aytamiz.",
      contact: "Bog'lanish",
      portfolio: "Portfolioni ko'rish",
    },
  },

  ru: {
    meta: {
      title: "О компании — команда Innosoft Systems",
      description:
        "Innosoft Systems — компания-разработчик ПО в Ташкенте: 200+ проектов, резидент IT Park, 10+ специалистов. Как мы работаем и во что верим.",
    },
    hero: {
      eyebrow: "О компании",
      h1: "Создаём программное обеспечение для роста бизнеса",
      lead: "Innosoft Systems — компания-разработчик из Ташкента. Проектируем, строим и поддерживаем сайты, CRM/ERP-системы, мобильные приложения и AI-решения. Для нас каждый проект — это измеримый рост бизнеса клиента.",
    },
    stats: [
      { v: "200", suffix: "+", l: "Выполненных проектов" },
      { v: "5", suffix: "+", l: "Лет опыта" },
      { v: "10", suffix: "+", l: "Специалистов в команде" },
      { v: "9", l: "Отраслевых решений" },
    ],
    mission: {
      h: "Во что мы верим",
      p: [
        "Программа — не самоцель. Сайт должен приводить заявки, CRM — упорядочивать продажи, система — снижать затраты. Поэтому каждый проект мы начинаем не с технологии, а с бизнес-результата: что измеряется и когда окупается.",
        "Второй принцип — открытость. Цена и сроки в договоре, процесс виден поэтапно, код после сдачи принадлежит клиенту. Ответа «потом скажем» у нас нет.",
      ],
    },
    values: {
      h: "Как мы работаем",
      sub: "Четыре принципа — неизменны в каждом проекте.",
      items: [
        { t: "Сроки — не обещание, а договор", d: "Дата каждого этапа фиксируется письменно. Задержка — за наш счёт." },
        { t: "SEO и скорость с первого дня", d: "Фундамент закладывается при строительстве: 90+ PageSpeed, правильная семантика, schema." },
        { t: "Качество кода", d: "Современный стек (Next.js, Nest.js, React Native), код-ревью и документация — продолжить сможет и другая команда." },
        { t: "Рядом и после сдачи", d: "Обучаем, мониторим, обновляем. Большинство клиентов возвращаются со вторым проектом." },
      ],
    },
    timeline: {
      h: "Наш путь",
      sub: "От маленькой команды до студии отраслевых решений.",
      items: [
        { y: "2021", t: "Начало", d: "Первые сайты на заказ и Telegram-боты. Маленькая команда, большая цель." },
        { y: "2022", t: "Резидентство IT Park", d: "Стали резидентом IT Park Узбекистана — налоговые льготы превратились в цену для клиента." },
        { y: "2023", t: "Переход к системам", d: "Первые крупные CRM и ERP проекты: продажи, склад, производство." },
        { y: "2024", t: "Мобильные и AI", d: "Открыто направление React Native приложений и AI-чатботов." },
        { y: "2025", t: "100+ проектов", d: "Портфолио перевалило за сотню; крупные корпоративные клиенты и госзаказы." },
        { y: "2026", t: "Отраслевые решения", d: "Готовые шаблоны решений для 9 отраслей: рестораны, клиники, логистика и другие." },
      ],
    },
    proof: {
      h: "Почему нам доверяют",
      items: [
        { t: "Резидент IT Park", d: "Официальный резидент IT Park Узбекистана — это налоговые льготы и допуск к госзакупкам." },
        { t: "Открытое портфолио", d: "56 из 200+ проектов открыто показаны на сайте со скриншотами — каждое обещание подтверждаем работой." },
        { t: "Официальный договор", d: "Работаем как юридическое лицо: договор, счета, акты — всё в порядке для вашей бухгалтерии." },
        { t: "Сервис на трёх языках", d: "Проекты и коммуникация — на узбекском, русском и английском." },
      ],
    },
    cta: {
      h: "Давайте познакомимся",
      p: "Свяжитесь, чтобы обсудить проект — на бесплатной консультации назовём точную цену и сроки.",
      contact: "Связаться",
      portfolio: "Смотреть портфолио",
    },
  },

  en: {
    meta: {
      title: "About Us — the Innosoft Systems Team",
      description:
        "Innosoft Systems is a software company in Tashkent: 200+ projects, an IT Park resident, a team of 10+. How we work and what we believe in.",
    },
    hero: {
      eyebrow: "About us",
      h1: "We Build Software That Grows Businesses",
      lead: "Innosoft Systems is a software development company based in Tashkent. We design, build and support websites, CRM/ERP systems, mobile apps and AI solutions. To us, every project means measurable growth for the client's business.",
    },
    stats: [
      { v: "200", suffix: "+", l: "Delivered projects" },
      { v: "5", suffix: "+", l: "Years of experience" },
      { v: "10", suffix: "+", l: "Specialists on the team" },
      { v: "9", l: "Industry solutions" },
    ],
    mission: {
      h: "What we believe",
      p: [
        "Software is not a goal in itself. A website should bring enquiries, a CRM should organise sales, a system should cut costs. That's why every project starts not with technology but with the business outcome: what gets measured, and when it pays back.",
        "Our second principle is openness. Price and deadlines live in the contract, the process is visible stage by stage, and the code belongs to the client after delivery. \"We'll tell you later\" is not an answer we give.",
      ],
    },
    values: {
      h: "How we work",
      sub: "Four principles — constant in every project.",
      items: [
        { t: "Deadlines are contracts, not promises", d: "Every stage date is fixed in writing. Delays are on us." },
        { t: "SEO and speed from day one", d: "The foundation is laid during the build: 90+ PageSpeed, proper semantics, schema." },
        { t: "Code quality", d: "A modern stack (Next.js, Nest.js, React Native), code review and documentation — another team could continue the work." },
        { t: "With you after delivery", d: "We train, monitor and update. Most of our clients come back with a second project." },
      ],
    },
    timeline: {
      h: "Our journey",
      sub: "From a small team to an industry-solutions studio.",
      items: [
        { y: "2021", t: "The start", d: "First custom websites and Telegram bots. A small team with a big goal." },
        { y: "2022", t: "IT Park residency", d: "Became a resident of IT Park Uzbekistan — tax benefits turned into client pricing." },
        { y: "2023", t: "Moving into systems", d: "First large CRM and ERP projects: sales, inventory, production." },
        { y: "2024", t: "Mobile and AI", d: "Opened the React Native apps and AI chatbot practice." },
        { y: "2025", t: "100+ projects", d: "The portfolio passed one hundred; large corporate clients and public tenders." },
        { y: "2026", t: "Industry solutions", d: "Ready solution blueprints for 9 industries: restaurants, clinics, logistics and more." },
      ],
    },
    proof: {
      h: "Why clients trust us",
      items: [
        { t: "IT Park resident", d: "An official resident of IT Park Uzbekistan — tax benefits and eligibility for public procurement." },
        { t: "An open portfolio", d: "56 of our 200+ projects are shown openly on the site with screenshots — we back every promise with work." },
        { t: "A formal contract", d: "We operate as a legal entity: contract, invoices, acts — everything in order for your accounting." },
        { t: "Service in three languages", d: "Projects and communication in Uzbek, Russian and English." },
      ],
    },
    cta: {
      h: "Let's get acquainted",
      p: "Get in touch to discuss your project — in a free consultation we'll give you an exact price and timeline.",
      contact: "Contact us",
      portfolio: "View the portfolio",
    },
  },
};

export const CONTACT_PAGE: Record<Locale, ContactContent> = {
  uz: {
    meta: {
      title: "Aloqa — telefon, manzil va xarita",
      description:
        "Innosoft Systems bilan bog'laning: +998 91 055 55 11, Toshkentdagi 3 ta ofis manzili. Du–Sha 09:00–21:00. Ariza qoldiring — 30 daqiqada javob beramiz.",
    },
    hero: {
      eyebrow: "Aloqa",
      h1: "Biz bilan bog'laning",
      lead: "Savolingiz bormi yoki loyihani muhokama qilmoqchimisiz? Qo'ng'iroq qiling, Telegram'da yozing yoki formani to'ldiring — ish vaqtida 30 daqiqa ichida javob beramiz.",
    },
    cards: {
      phoneL: "Telefon",
      phoneD: "Du–Sha, 09:00–21:00",
      tgL: "Telegram",
      tgD: "Eng tezkor javob kanali",
      mailL: "Elektron pochta",
      mailD: "Hujjat va takliflar uchun",
      addrL: "Manzil",
      hoursL: "Ish vaqti",
      hours: "Dushanba–Shanba: 09:00–21:00 (yakshanba — dam olish)",
    },
    map: { h: "Asosiy ofisimiz xaritada", sub: "U-ENTER innovatsion markazi, Shahrisabz ko'chasi, 25, Toshkent", open: "Google Maps'da ochish" },
    offices: { h: "Bizning 3 ta ofisimiz", sub: "Toshkentdagi uchala ofisda telefon va ish vaqti bir xil — o'zingizga yaqinini tanlang.", open: "Xaritada ochish" },
    form: { h: "Ariza qoldiring", sub: "Ism va raqamingizni yozing — o'zimiz bog'lanamiz." },
  },
  ru: {
    meta: {
      title: "Контакты — телефон, адрес и карта",
      description:
        "Свяжитесь с Innosoft Systems: +998 91 055 55 11, адреса 3 офисов в Ташкенте. Пн–Сб 09:00–21:00. Оставьте заявку — ответим за 30 минут.",
    },
    hero: {
      eyebrow: "Контакты",
      h1: "Свяжитесь с нами",
      lead: "Есть вопрос или хотите обсудить проект? Позвоните, напишите в Telegram или заполните форму — в рабочее время ответим в течение 30 минут.",
    },
    cards: {
      phoneL: "Телефон",
      phoneD: "Пн–Сб, 09:00–21:00",
      tgL: "Telegram",
      tgD: "Самый быстрый канал ответа",
      mailL: "Электронная почта",
      mailD: "Для документов и предложений",
      addrL: "Адрес",
      hoursL: "Часы работы",
      hours: "Понедельник–Суббота: 09:00–21:00 (воскресенье — выходной)",
    },
    map: { h: "Главный офис на карте", sub: "Инновационный центр U-ENTER, улица Шахрисабз, 25, Ташкент", open: "Открыть в Google Maps" },
    offices: { h: "Наши 3 офиса", sub: "Во всех трёх офисах Ташкента одинаковые телефон и часы работы — выберите ближайший.", open: "Открыть на карте" },
    form: { h: "Оставьте заявку", sub: "Напишите имя и номер — мы свяжемся сами." },
  },
  en: {
    meta: {
      title: "Contact — Phone, Address and Map",
      description:
        "Contact Innosoft Systems: +998 91 055 55 11, addresses of our 3 offices in Tashkent. Mon–Sat 09:00–21:00. Leave a request — we reply within 30 minutes.",
    },
    hero: {
      eyebrow: "Contact",
      h1: "Get in Touch",
      lead: "Have a question or want to discuss a project? Call, write on Telegram or fill in the form — we reply within 30 minutes during working hours.",
    },
    cards: {
      phoneL: "Phone",
      phoneD: "Mon–Sat, 09:00–21:00",
      tgL: "Telegram",
      tgD: "The fastest reply channel",
      mailL: "Email",
      mailD: "For documents and proposals",
      addrL: "Address",
      hoursL: "Working hours",
      hours: "Monday–Saturday: 09:00–21:00 (Sunday — closed)",
    },
    map: { h: "Our main office on the map", sub: "U-ENTER Innovation Center, 25 Shakhrisabz Street, Tashkent", open: "Open in Google Maps" },
    offices: { h: "Our 3 offices", sub: "All three Tashkent offices share the same phone and working hours — pick the one closest to you.", open: "Open on map" },
    form: { h: "Leave a request", sub: "Write your name and number — we'll call you back." },
  },
};

/** Alohida ofis sahifasi (/aloqa/{ofis}) — har bir haqiqiy ofis uchun lokal sahifa */
export interface OfficePageContent {
  crumbContact: string;
  titleSuffix: string;
  descTpl: string;
  leadTpl: string;
  addressL: string;
  phoneL: string;
  hoursL: string;
  hours: string;
  mapH: string;
  showMap: string;
  mapNote: string;
  route: string;
  othersH: string;
  othersSub: string;
  seeOffice: string;
  servicesH: string;
  servicesP: string;
  formH: string;
  formSub: string;
  allContacts: string;
}

export const OFFICE_PAGE: Record<Locale, OfficePageContent> = {
  uz: {
    crumbContact: "Aloqa",
    titleSuffix: "manzil, telefon va xarita",
    descTpl: "{name}: {address}. Tel. +998 91 055 55 11, Du–Sha 09:00–21:00 (yakshanba — dam). Innosoft Systems ofisiga keling yoki ariza qoldiring.",
    leadTpl: "{address}. Shu ofisda loyihangizni yuzma-yuz muhokama qilib, aniq narx va muddatni belgilaymiz. Oldindan qo'ng'iroq qiling yoki ariza qoldiring — vaqtni kelishib olamiz.",
    addressL: "Manzil",
    phoneL: "Telefon",
    hoursL: "Ish vaqti",
    hours: "Dushanba–Shanba: 09:00–21:00. Yakshanba — dam olish kuni.",
    mapH: "Xaritada",
    showMap: "Xaritani ko'rsatish",
    mapNote: "Xarita Google Maps'dan yuklanadi",
    route: "Yo'nalishni ochish",
    othersH: "Boshqa ofislarimiz",
    othersSub: "Uchala ofisda ham telefon va ish vaqti bir xil.",
    seeOffice: "Ofis sahifasi",
    servicesH: "Bu ofisda nimalarni muhokama qilamiz",
    servicesP: "Veb-saytlar, CRM va ERP tizimlar, mobil ilovalar, Telegram botlar va AI yechimlar — to'liq ro'yxat va narxlar:",
    formH: "Ariza qoldiring",
    formSub: "Ism va raqamingizni yozing — qaysi ofisga kelish qulayligini birga kelishamiz.",
    allContacts: "Barcha aloqa ma'lumotlari",
  },
  ru: {
    crumbContact: "Контакты",
    titleSuffix: "адрес, телефон и карта",
    descTpl: "{name}: {address}. Тел. +998 91 055 55 11, Пн–Сб 09:00–21:00 (воскресенье — выходной). Приезжайте в офис Innosoft Systems или оставьте заявку.",
    leadTpl: "{address}. В этом офисе мы обсудим проект лично и зафиксируем точную цену и сроки. Позвоните заранее или оставьте заявку — договоримся о времени.",
    addressL: "Адрес",
    phoneL: "Телефон",
    hoursL: "Часы работы",
    hours: "Понедельник–Суббота: 09:00–21:00. Воскресенье — выходной.",
    mapH: "На карте",
    showMap: "Показать карту",
    mapNote: "Карта загружается из Google Maps",
    route: "Открыть маршрут",
    othersH: "Другие офисы",
    othersSub: "Во всех офисах одинаковые телефон и часы работы.",
    seeOffice: "Страница офиса",
    servicesH: "Что мы обсуждаем в этом офисе",
    servicesP: "Сайты, CRM и ERP-системы, мобильные приложения, Telegram-боты и AI-решения — полный список и цены:",
    formH: "Оставьте заявку",
    formSub: "Напишите имя и номер — вместе выберем удобный офис и время.",
    allContacts: "Все контакты",
  },
  en: {
    crumbContact: "Contact",
    titleSuffix: "address, phone and map",
    descTpl: "{name}: {address}. Phone +998 91 055 55 11, Mon–Sat 09:00–21:00 (Sunday closed). Visit the Innosoft Systems office or leave a request.",
    leadTpl: "{address}. At this office we discuss your project in person and fix an exact price and timeline. Call ahead or leave a request and we'll agree on a time.",
    addressL: "Address",
    phoneL: "Phone",
    hoursL: "Working hours",
    hours: "Monday–Saturday: 09:00–21:00. Closed on Sunday.",
    mapH: "On the map",
    showMap: "Show map",
    mapNote: "The map loads from Google Maps",
    route: "Open directions",
    othersH: "Our other offices",
    othersSub: "All three offices share the same phone and working hours.",
    seeOffice: "Office page",
    servicesH: "What we discuss at this office",
    servicesP: "Websites, CRM and ERP systems, mobile apps, Telegram bots and AI solutions — the full list and prices:",
    formH: "Leave a request",
    formSub: "Write your name and number — we'll pick the most convenient office and time together.",
    allContacts: "All contact details",
  },
};
