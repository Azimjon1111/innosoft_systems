import type { Locale } from "@/i18n/routing";
import type { serviceRoutes } from "@/lib/routes";

/** «Sayt buyurtma berish» — tijoriy konversiya sahifasi kontenti */
export interface OrderContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    lead: string;
    call: string;
    proof: string[];
  };
  steps: { h: string; sub: string; items: { t: string; d: string }[] };
  types: {
    h: string;
    sub: string;
    fromLabel: string;
    items: { key: keyof typeof serviceRoutes; name: string; d: string; from: string }[];
  };
  why: { h: string; items: { t: string; d: string }[] };
  faq: { h: string; items: { q: string; a: string }[] };
  cta: { h: string; p: string };
}

export const ORDER_SITE: Record<Locale, OrderContent> = {
  uz: {
    meta: {
      title: "Sayt buyurtma berish — narxlar va muddatlar",
      description:
        "Sayt buyurtma qilish: landing 4 mln, korporativ 8 mln, internet-do'kon 15 mln so'mdan. Shartnoma, aniq muddat, SEO poydevor. Bepul konsultatsiya.",
    },
    hero: {
      eyebrow: "Sayt buyurtma",
      h1: "Sayt buyurtma berish",
      lead: "Biznesingizga sayt keraku qayerdan boshlashni bilmayapsizmi? Bitta qo'ng'iroq yetadi: vazifani tinglaymiz, mos turini tavsiya qilamiz va aniq narx bilan muddatni aytamiz. Shartnoma bilan, SEO poydevori bilan, kechikmasdan.",
      call: "Qo'ng'iroq qilish",
      proof: ["Shartnoma va kafolat", "Aniq muddat", "SEO poydevor birinchi kundan", "3 tilda sayt"],
    },
    steps: {
      h: "Qanday ishlaymiz",
      sub: "Bog'lanishdan topshirishgacha — to'rt qadam.",
      items: [
        { t: "Bog'lanish", d: "Qo'ng'iroq yoki Telegram orqali vazifangizni aytasiz — 15 daqiqalik suhbat kifoya." },
        { t: "Taklif va narx", d: "Bir kun ichida texnik topshiriq skeleti, aniq narx va muddat bilan qaytamiz." },
        { t: "Shartnoma va ish", d: "Bosqichlar shartnomada belgilanadi; dizaynni tasdiqlaysiz, jarayonni kuzatib borasiz." },
        { t: "Topshirish", d: "Sayt domeningizda ishga tushadi, o'rgatamiz va texnik qo'llab-quvvatlashda qolamiz." },
      ],
    },
    types: {
      h: "Qaysi sayt turini tanlash kerak?",
      sub: "Narxlar boshlang'ich — aniq summa texnik topshiriqdan keyin belgilanadi.",
      fromLabel: "dan boshlab",
      items: [
        { key: "lending-saytlar", name: "Landing page", d: "Bitta xizmatni sotadigan bir sahifali sayt — reklama uchun ideal", from: "4 mln so'm" },
        { key: "vizitka-saytlar", name: "Vizitka sayt", d: "Kichik biznes uchun ixcham, tez va ishonchli sayt", from: "4 mln so'm" },
        { key: "korporativ-saytlar", name: "Korporativ sayt", d: "Ko'p sahifali sayt: xizmatlar, loyihalar, blog", from: "8 mln so'm" },
        { key: "internet-dukonlar", name: "Internet-do'kon", d: "Katalog, savat, Payme/Click/Uzum to'lovlari", from: "15 mln so'm" },
        { key: "startap-saytlar", name: "Startap uchun sayt", d: "MVP va investorga taqdimot uchun mahsulot sayti", from: "25 mln so'm" },
      ],
    },
    why: {
      h: "Nega bizga buyurtma berishadi",
      items: [
        { t: "Muddat shartnomada", d: "Har bosqich sanasi yozma belgilanadi — «keyinroq bo'ladi» degan javob bo'lmaydi." },
        { t: "SEO birinchi kundan", d: "Title, sitemap, schema, tezlik — poydevor qurilish paytida qo'yiladi, keyin emas." },
        { t: "200+ tayyor loyiha", d: "Portfolio ochiq: har va'damizni ishlagan loyihalar bilan ko'rsatamiz." },
        { t: "Topshirgach ham yonma-yon", d: "Texnik qo'llab-quvvatlash, yangilanishlar va maslahat — sayt bilan yolg'iz qolmaysiz." },
      ],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        { q: "Sayt qancha vaqtda tayyor bo'ladi?", a: "Landing va vizitka 1–2 hafta, korporativ sayt 2–3 hafta, internet-do'kon 3–4 hafta. Aniq muddat texnik topshiriqda yozma belgilanadi." },
        { q: "To'lov qanday amalga oshiriladi?", a: "Bosqichma-bosqich: shartnomada belgilangan oldindan to'lov, qolgani bosqichlar topshirilganda. Yuridik va jismoniy shaxslar bilan ishlaymiz." },
        { q: "Domen va hosting kimdan bo'ladi?", a: "Xohlasangiz o'zingiz olasiz, xohlasangiz biz rasmiylashtiramiz — ikkala holatda ham egalik hujjatlari sizning nomingizda bo'ladi." },
        { q: "Saytni keyin o'zimiz boshqara olamizmi?", a: "Ha — kontent admin panel orqali boshqariladi, topshirishda jamoangizni o'rgatamiz. Murakkab o'zgarishlar uchun texnik qo'llab-quvvatlash xizmati bor." },
      ],
    },
    cta: {
      h: "Loyihani bugun boshlaylik",
      p: "Bepul konsultatsiyada vazifangizni tinglaymiz va bir kun ichida aniq narx-muddat taklifini beramiz.",
    },
  },

  ru: {
    meta: {
      title: "Заказать сайт — цены и сроки",
      description:
        "Заказать сайт: лендинг от 4 млн, корпоративный от 8 млн, интернет-магазин от 15 млн сум. Договор, точные сроки, SEO-фундамент. Бесплатная консультация.",
    },
    hero: {
      eyebrow: "Заказать сайт",
      h1: "Заказать сайт",
      lead: "Нужен сайт, но не знаете, с чего начать? Достаточно одного звонка: выслушаем задачу, порекомендуем подходящий тип и назовём точную цену со сроком. С договором, SEO-фундаментом и без срывов сроков.",
      call: "Позвонить",
      proof: ["Договор и гарантия", "Точные сроки", "SEO-фундамент с первого дня", "Сайт на 3 языках"],
    },
    steps: {
      h: "Как мы работаем",
      sub: "От обращения до сдачи — четыре шага.",
      items: [
        { t: "Обращение", d: "Рассказываете задачу по телефону или в Telegram — достаточно 15-минутного разговора." },
        { t: "Предложение и цена", d: "В течение дня возвращаемся со скелетом ТЗ, точной ценой и сроком." },
        { t: "Договор и работа", d: "Этапы фиксируются в договоре; вы утверждаете дизайн и следите за процессом." },
        { t: "Сдача", d: "Сайт запускается на вашем домене, обучаем команду и остаёмся на техподдержке." },
      ],
    },
    types: {
      h: "Какой тип сайта выбрать?",
      sub: "Цены стартовые — точная сумма определяется после ТЗ.",
      fromLabel: "от",
      items: [
        { key: "lending-saytlar", name: "Лендинг", d: "Одностраничный сайт, продающий одну услугу — идеален для рекламы", from: "4 млн сум" },
        { key: "vizitka-saytlar", name: "Сайт-визитка", d: "Компактный, быстрый и надёжный сайт для малого бизнеса", from: "4 млн сум" },
        { key: "korporativ-saytlar", name: "Корпоративный сайт", d: "Многостраничный сайт: услуги, проекты, блог", from: "8 млн сум" },
        { key: "internet-dukonlar", name: "Интернет-магазин", d: "Каталог, корзина, оплата Payme/Click/Uzum", from: "15 млн сум" },
        { key: "startap-saytlar", name: "Сайт для стартапа", d: "Продуктовый сайт для MVP и презентации инвесторам", from: "25 млн сум" },
      ],
    },
    why: {
      h: "Почему заказывают у нас",
      items: [
        { t: "Сроки в договоре", d: "Дата каждого этапа фиксируется письменно — ответа «будет позже» не бывает." },
        { t: "SEO с первого дня", d: "Title, sitemap, schema, скорость — фундамент закладывается при строительстве, а не потом." },
        { t: "200+ готовых проектов", d: "Портфолио открыто: каждое обещание показываем работающими проектами." },
        { t: "Рядом и после сдачи", d: "Техподдержка, обновления и советы — с сайтом один на один не останетесь." },
      ],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        { q: "Сколько времени займёт сайт?", a: "Лендинг и визитка — 1–2 недели, корпоративный сайт — 2–3 недели, интернет-магазин — 3–4 недели. Точный срок фиксируется в ТЗ письменно." },
        { q: "Как происходит оплата?", a: "Поэтапно: предоплата по договору, остальное — по мере сдачи этапов. Работаем с юридическими и физическими лицами." },
        { q: "Чьи будут домен и хостинг?", a: "Хотите — оформляете сами, хотите — оформим мы; в обоих случаях права владения будут на ваше имя." },
        { q: "Сможем ли мы сами управлять сайтом?", a: "Да — контент управляется через админ-панель, при сдаче обучаем вашу команду. Для сложных изменений есть услуга техподдержки." },
      ],
    },
    cta: {
      h: "Начнём проект сегодня",
      p: "На бесплатной консультации выслушаем задачу и в течение дня дадим точное предложение по цене и срокам.",
    },
  },

  en: {
    meta: {
      title: "Order a Website — Pricing and Timelines",
      description:
        "Order a website: landing pages from 4M, corporate sites from 8M, online stores from 15M UZS. A contract, firm deadlines and an SEO foundation. Free consultation.",
    },
    hero: {
      eyebrow: "Order a website",
      h1: "Order a Website",
      lead: "You need a website but don't know where to start? One call is enough: we'll listen to the task, recommend the right type and give you an exact price and timeline. With a contract, an SEO foundation and no missed deadlines.",
      call: "Call us",
      proof: ["Contract and warranty", "Firm deadlines", "SEO foundation from day one", "Site in 3 languages"],
    },
    steps: {
      h: "How we work",
      sub: "From first contact to delivery — four steps.",
      items: [
        { t: "Get in touch", d: "Tell us the task by phone or Telegram — a 15-minute conversation is enough." },
        { t: "Proposal and price", d: "Within a day we come back with a specification outline, an exact price and a timeline." },
        { t: "Contract and build", d: "Stages are fixed in the contract; you approve the design and follow the process." },
        { t: "Delivery", d: "The site goes live on your domain, we train your team and stay on for support." },
      ],
    },
    types: {
      h: "Which type of website do you need?",
      sub: "Starting prices — the exact figure is set after the specification.",
      fromLabel: "from",
      items: [
        { key: "lending-saytlar", name: "Landing page", d: "A one-page site selling a single service — ideal for advertising", from: "4M UZS" },
        { key: "vizitka-saytlar", name: "Business-card site", d: "A compact, fast and reliable site for small business", from: "4M UZS" },
        { key: "korporativ-saytlar", name: "Corporate website", d: "A multi-page site: services, projects, blog", from: "8M UZS" },
        { key: "internet-dukonlar", name: "Online store", d: "Catalogue, cart, Payme/Click/Uzum payments", from: "15M UZS" },
        { key: "startap-saytlar", name: "Startup website", d: "A product site for your MVP and investor pitch", from: "25M UZS" },
      ],
    },
    why: {
      h: "Why clients order from us",
      items: [
        { t: "Deadlines in the contract", d: "Every stage date is fixed in writing — there is no \"it'll be ready later\"." },
        { t: "SEO from day one", d: "Titles, sitemap, schema, speed — the foundation is laid during the build, not after." },
        { t: "200+ delivered projects", d: "The portfolio is open: we back every promise with working projects." },
        { t: "With you after delivery", d: "Support, updates and advice — you won't be left alone with the site." },
      ],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        { q: "How long will the website take?", a: "A landing or business-card site takes 1–2 weeks, a corporate site 2–3 weeks, an online store 3–4 weeks. The exact deadline is fixed in the specification." },
        { q: "How does payment work?", a: "In stages: a prepayment set in the contract, the rest as stages are delivered. We work with companies and individuals." },
        { q: "Who owns the domain and hosting?", a: "You can register them yourself or we can do it for you — either way, ownership stays in your name." },
        { q: "Can we manage the site ourselves afterwards?", a: "Yes — content is managed through an admin panel and we train your team at handover. For complex changes there is a support service." },
      ],
    },
    cta: {
      h: "Let's start the project today",
      p: "In a free consultation we'll listen to your task and come back within a day with an exact price and timeline.",
    },
  },
};
