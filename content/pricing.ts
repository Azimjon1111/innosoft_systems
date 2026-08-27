import type { Locale } from "@/i18n/routing";
import type { serviceRoutes } from "@/lib/routes";

/** Narxlar sahifasi — barcha xizmatlar narxlari bitta jamlovchi jadvalda */
export interface PricingContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; h1: string; lead: string };
  note: string;
  groups: {
    h: string;
    rows: {
      key: keyof typeof serviceRoutes;
      name: string;
      from: string;
      time: string;
      d: string;
    }[];
  }[];
  consulting: { h: string; p: string; items: { t: string; v: string }[] };
  faq: { h: string; items: { q: string; a: string }[] };
  cta: { h: string; p: string };
}

export const PRICING: Record<Locale, PricingContent> = {
  uz: {
    meta: {
      title: "Narxlar — sayt, CRM va mobil ilova qancha turadi?",
      description:
        "2026 yil narxlari bitta jadvalda: landing 4 mln, korporativ sayt 8 mln, internet-do'kon 15 mln, CRM 25 mln so'mdan. Muddatlar bilan. Bepul konsultatsiya.",
    },
    hero: {
      eyebrow: "Narxlar",
      h1: "Xizmatlar narxlari — 2026",
      lead: "Hech qanday yashirin to'lovsiz: barcha yo'nalishlar bo'yicha boshlang'ich narxlar va muddatlar bitta sahifada. Aniq summa texnik topshiriqdan keyin shartnomada qat'iy belgilanadi.",
    },
    note: "Narxlar boshlang'ich («dan boshlab»). Yakuniy qiymat funksiyalar hajmi, integratsiyalar va muddatga bog'liq — konsultatsiyada bir kun ichida aniq taklif beramiz.",
    groups: [
      {
        h: "Veb-saytlar",
        rows: [
          { key: "lending-saytlar", name: "Landing page", from: "4 mln so'm", time: "1–2 hafta", d: "Bitta xizmatni sotadigan bir sahifali sayt; adminka va animatsiyali varianti 12 mln" },
          { key: "vizitka-saytlar", name: "Vizitka sayt", from: "4 mln so'm", time: "1–2 hafta", d: "Kichik biznes uchun ixcham sayt" },
          { key: "korporativ-saytlar", name: "Korporativ sayt", from: "8 mln so'm", time: "2–3 hafta", d: "Admin panelli varianti 18 mln; individual dizayn — kelishuv asosida" },
          { key: "internet-dukonlar", name: "Internet-do'kon", from: "15 mln so'm", time: "3–4 hafta", d: "Katalog, savat, Payme/Click/Uzum; kengaytirilgani 30 mln" },
          { key: "startap-saytlar", name: "Startap sayti", from: "25 mln so'm", time: "3–5 hafta", d: "MVP va investor-taqdimot uchun; keng varianti 45 mln" },
        ],
      },
      {
        h: "Biznes tizimlari",
        rows: [
          { key: "crm-tizimlar", name: "CRM tizim", from: "25 mln so'm", time: "1,5–3 oy", d: "Individual CRM — shablon sotmaymiz; kengaytirilgani 45 mln" },
          { key: "erp-tizimlar", name: "ERP tizim", from: "Kelishuv asosida", time: "3+ oy", d: "Ombor, ishlab chiqarish, moliya — modullar bo'yicha" },
          { key: "biznes-avtomatlashtirish", name: "Biznes avtomatlashtirish", from: "Kelishuv asosida", time: "Loyihaga qarab", d: "Jarayonlar audit qilinib, bosqichlab avtomatlashtiriladi" },
          { key: "veb-ilovalar", name: "Veb-ilova", from: "Kelishuv asosida", time: "2+ oy", d: "Kabinetlar, hisob-kitoblar, ichki panellar" },
        ],
      },
      {
        h: "Mobil va AI",
        rows: [
          { key: "mobile-ilovlar", name: "Mobil ilova (iOS + Android)", from: "Kelishuv asosida", time: "2–4 oy", d: "Bitta kod bazasida ikki platforma" },
          { key: "telegram-botlar", name: "Telegram bot", from: "Kelishuv asosida", time: "2–6 hafta", d: "Buyurtma, to'lov va CRM integratsiyasi bilan" },
          { key: "ai-chatbotlar", name: "AI chatbot", from: "Kelishuv asosida", time: "1–2 oy", d: "Savollarga o'z bazangizdan javob beradigan yordamchi" },
        ],
      },
      {
        h: "Marketing va qo'llab-quvvatlash",
        rows: [
          { key: "seo-xizmatlar", name: "SEO xizmatlari", from: "Individual", time: "Oylik", d: "Audit, semantika, kontent va texnik SEO" },
          { key: "kontekst-reklama", name: "Kontekst reklama", from: "Individual", time: "Oylik", d: "Google Ads sozlash va yuritish" },
          { key: "sayt-texnik-xizmat", name: "Texnik qo'llab-quvvatlash", from: "Individual", time: "Oylik", d: "Yangilanish, zaxira, monitoring, kichik o'zgarishlar" },
        ],
      },
    ],
    consulting: {
      h: "IT konsalting",
      p: "Offlayn konsultatsiya: TZ tayyorlab beramiz, raqobatchilar nimadan foydalanayotganini tahlil qilamiz, biznesingizga nima to'g'ri kelishini aytamiz.",
      items: [
        { t: "Toshkent bo'ylab", v: "$200" },
        { t: "Viloyatlarga", v: "$400" },
      ],
    },
    faq: {
      h: "Narxlar bo'yicha savollar",
      items: [
        { q: "Nega narxlar «dan boshlab» ko'rsatilgan?", a: "Har loyiha hajmi har xil: sahifalar soni, integratsiyalar, tillar. Boshlang'ich narx odatiy hajmga mos keladi; aniq summa texnik topshiriqdan keyin shartnomada belgilanadi va keyin o'zgarmaydi." },
        { q: "To'lov qanday bo'linadi?", a: "Bosqichma-bosqich: shartnomada belgilangan oldindan to'lov, qolgani bosqichlar topshirilganda. Yuridik va jismoniy shaxslar bilan ishlaymiz." },
        { q: "Narxga nimalar kiradi?", a: "Dizayn, dasturlash, SEO poydevor, sinov, domenga joylash va jamoangizni o'rgatish. Hosting va domen alohida (yiliga arzon), xohlasangiz biz rasmiylashtiramiz." },
        { q: "Keyinchalik qo'llab-quvvatlash shartmi?", a: "Yo'q, majburiy emas — topshirilgandan keyin sayt sizniki. Istasangiz, oylik texnik qo'llab-quvvatlash xizmatini alohida kelishamiz." },
      ],
    },
    cta: { h: "Aniq narxni bilmoqchimisiz?", p: "15 daqiqalik suhbatdan keyin bir kun ichida loyihangiz uchun aniq narx va muddat taklifini beramiz — bepul." },
  },

  ru: {
    meta: {
      title: "Цены — сколько стоит сайт, CRM и мобильное приложение?",
      description:
        "Цены 2026 в одной таблице: лендинг от 4 млн, корпоративный сайт от 8 млн, интернет-магазин от 15 млн, CRM от 25 млн сум. Со сроками. Бесплатная консультация.",
    },
    hero: {
      eyebrow: "Цены",
      h1: "Цены на услуги — 2026",
      lead: "Без скрытых платежей: стартовые цены и сроки по всем направлениям на одной странице. Точная сумма фиксируется в договоре после ТЗ и больше не меняется.",
    },
    note: "Цены стартовые («от»). Итоговая стоимость зависит от объёма функций, интеграций и сроков — на консультации дадим точное предложение в течение дня.",
    groups: [
      {
        h: "Веб-сайты",
        rows: [
          { key: "lending-saytlar", name: "Лендинг", from: "4 млн сум", time: "1–2 недели", d: "Одностраничный продающий сайт; вариант с админкой и анимациями — 12 млн" },
          { key: "vizitka-saytlar", name: "Сайт-визитка", from: "4 млн сум", time: "1–2 недели", d: "Компактный сайт для малого бизнеса" },
          { key: "korporativ-saytlar", name: "Корпоративный сайт", from: "8 млн сум", time: "2–3 недели", d: "С админ-панелью — 18 млн; индивидуальный дизайн — по договорённости" },
          { key: "internet-dukonlar", name: "Интернет-магазин", from: "15 млн сум", time: "3–4 недели", d: "Каталог, корзина, Payme/Click/Uzum; расширенный — 30 млн" },
          { key: "startap-saytlar", name: "Сайт для стартапа", from: "25 млн сум", time: "3–5 недель", d: "Для MVP и презентации инвесторам; расширенный — 45 млн" },
        ],
      },
      {
        h: "Бизнес-системы",
        rows: [
          { key: "crm-tizimlar", name: "CRM-система", from: "25 млн сум", time: "1,5–3 мес", d: "Индивидуальная CRM — шаблоны не продаём; расширенная — 45 млн" },
          { key: "erp-tizimlar", name: "ERP-система", from: "По договорённости", time: "от 3 мес", d: "Склад, производство, финансы — по модулям" },
          { key: "biznes-avtomatlashtirish", name: "Автоматизация бизнеса", from: "По договорённости", time: "По проекту", d: "Аудит процессов и поэтапная автоматизация" },
          { key: "veb-ilovalar", name: "Веб-приложение", from: "По договорённости", time: "от 2 мес", d: "Кабинеты, расчёты, внутренние панели" },
        ],
      },
      {
        h: "Мобильные и AI",
        rows: [
          { key: "mobile-ilovlar", name: "Мобильное приложение (iOS + Android)", from: "По договорённости", time: "2–4 мес", d: "Две платформы на одной кодовой базе" },
          { key: "telegram-botlar", name: "Telegram-бот", from: "По договорённости", time: "2–6 недель", d: "С заказами, оплатой и интеграцией с CRM" },
          { key: "ai-chatbotlar", name: "AI-чатбот", from: "По договорённости", time: "1–2 мес", d: "Ассистент, отвечающий по вашей базе знаний" },
        ],
      },
      {
        h: "Маркетинг и поддержка",
        rows: [
          { key: "seo-xizmatlar", name: "SEO-услуги", from: "Индивидуально", time: "Ежемесячно", d: "Аудит, семантика, контент и технический SEO" },
          { key: "kontekst-reklama", name: "Контекстная реклама", from: "Индивидуально", time: "Ежемесячно", d: "Настройка и ведение Google Ads" },
          { key: "sayt-texnik-xizmat", name: "Техническая поддержка", from: "Индивидуально", time: "Ежемесячно", d: "Обновления, бэкапы, мониторинг, мелкие правки" },
        ],
      },
    ],
    consulting: {
      h: "IT-консалтинг",
      p: "Офлайн-консультация: подготовим ТЗ, разберём, чем пользуются конкуренты, и скажем, что подойдёт вашему бизнесу.",
      items: [
        { t: "По Ташкенту", v: "$200" },
        { t: "Выезд в регионы", v: "$400" },
      ],
    },
    faq: {
      h: "Вопросы о ценах",
      items: [
        { q: "Почему цены указаны «от»?", a: "Объём у каждого проекта разный: число страниц, интеграции, языки. Стартовая цена соответствует типовому объёму; точная сумма фиксируется в договоре после ТЗ и не меняется." },
        { q: "Как делится оплата?", a: "Поэтапно: предоплата по договору, остальное — по мере сдачи этапов. Работаем с юридическими и физическими лицами." },
        { q: "Что входит в цену?", a: "Дизайн, разработка, SEO-фундамент, тестирование, размещение на домене и обучение команды. Хостинг и домен отдельно (недорого в год), при желании оформим мы." },
        { q: "Обязательна ли поддержка потом?", a: "Нет — после сдачи сайт ваш. При желании отдельно договоримся о ежемесячной технической поддержке." },
      ],
    },
    cta: { h: "Хотите точную цену?", p: "После 15-минутного разговора в течение дня дадим точное предложение по цене и срокам — бесплатно." },
  },

  en: {
    meta: {
      title: "Pricing — How Much Does a Website, CRM or Mobile App Cost?",
      description:
        "2026 prices in one table: landing pages from 4M, corporate sites from 8M, online stores from 15M, CRM from 25M UZS. With timelines. Free consultation.",
    },
    hero: {
      eyebrow: "Pricing",
      h1: "Service Pricing — 2026",
      lead: "No hidden fees: starting prices and timelines for every service on one page. The exact figure is fixed in the contract after the specification and never changes.",
    },
    note: "Prices are starting points (“from”). The final cost depends on scope, integrations and timeline — we'll give you an exact proposal within a day of the consultation.",
    groups: [
      {
        h: "Websites",
        rows: [
          { key: "lending-saytlar", name: "Landing page", from: "4M UZS", time: "1–2 weeks", d: "A one-page selling site; the admin-panel + animated version is 12M" },
          { key: "vizitka-saytlar", name: "Business-card site", from: "4M UZS", time: "1–2 weeks", d: "A compact site for small business" },
          { key: "korporativ-saytlar", name: "Corporate website", from: "8M UZS", time: "2–3 weeks", d: "With an admin panel — 18M; custom design on request" },
          { key: "internet-dukonlar", name: "Online store", from: "15M UZS", time: "3–4 weeks", d: "Catalogue, cart, Payme/Click/Uzum; extended — 30M" },
          { key: "startap-saytlar", name: "Startup website", from: "25M UZS", time: "3–5 weeks", d: "For MVPs and investor pitches; extended — 45M" },
        ],
      },
      {
        h: "Business systems",
        rows: [
          { key: "crm-tizimlar", name: "CRM system", from: "25M UZS", time: "1.5–3 months", d: "Custom CRM — we don't sell templates; extended — 45M" },
          { key: "erp-tizimlar", name: "ERP system", from: "On request", time: "3+ months", d: "Inventory, production, finance — by module" },
          { key: "biznes-avtomatlashtirish", name: "Business automation", from: "On request", time: "Per project", d: "Process audit and staged automation" },
          { key: "veb-ilovalar", name: "Web application", from: "On request", time: "2+ months", d: "Portals, calculations, internal panels" },
        ],
      },
      {
        h: "Mobile and AI",
        rows: [
          { key: "mobile-ilovlar", name: "Mobile app (iOS + Android)", from: "On request", time: "2–4 months", d: "Two platforms from one codebase" },
          { key: "telegram-botlar", name: "Telegram bot", from: "On request", time: "2–6 weeks", d: "With orders, payments and CRM integration" },
          { key: "ai-chatbotlar", name: "AI chatbot", from: "On request", time: "1–2 months", d: "An assistant answering from your own knowledge base" },
        ],
      },
      {
        h: "Marketing and support",
        rows: [
          { key: "seo-xizmatlar", name: "SEO services", from: "Individual", time: "Monthly", d: "Audit, keywords, content and technical SEO" },
          { key: "kontekst-reklama", name: "Google Ads", from: "Individual", time: "Monthly", d: "Setup and management" },
          { key: "sayt-texnik-xizmat", name: "Technical support", from: "Individual", time: "Monthly", d: "Updates, backups, monitoring, small changes" },
        ],
      },
    ],
    consulting: {
      h: "IT consulting",
      p: "An offline consultation: we prepare the specification, analyse what your competitors use and tell you what fits your business.",
      items: [
        { t: "Within Tashkent", v: "$200" },
        { t: "Travel to the regions", v: "$400" },
      ],
    },
    faq: {
      h: "Pricing questions",
      items: [
        { q: "Why are prices shown as “from”?", a: "Every project's scope differs: page count, integrations, languages. The starting price matches a typical scope; the exact figure is fixed in the contract after the specification and never changes." },
        { q: "How is payment split?", a: "In stages: a prepayment set in the contract, the rest as stages are delivered. We work with companies and individuals." },
        { q: "What does the price include?", a: "Design, development, the SEO foundation, testing, deployment to your domain and team training. Hosting and domain are separate (cheap per year) — we can register them for you." },
        { q: "Is ongoing support mandatory?", a: "No — after delivery the site is yours. If you wish, we agree on monthly technical support separately." },
      ],
    },
    cta: { h: "Want an exact price?", p: "After a 15-minute conversation we'll send an exact price and timeline proposal within a day — free." },
  },
};
