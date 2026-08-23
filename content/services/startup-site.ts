import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Startap sayti va MVP" xizmat sahifasi.
 *
 * SEO: "startap uchun sayt", "startap sayt yaratish", "MVP yaratish",
 * "MVP ishlab chiqish", "investor uchun sayt", "SaaS sayt",
 * "startap uchun ilova", "g'oyani sinash" so'rovlariga qaratilgan.
 * Narx yuqori bo'lgani uchun matn «sayt» emas, «mahsulot» tilida yozilgan.
 */

const uz: ServiceContent = {
  meta: {
    title: "Startap uchun sayt va MVP yaratish — 25 mln so'mdan",
    description:
      "Startap uchun sayt va MVP yaratish 25 mln so'mdan. Investorga tayyor taqdimot, ishlaydigan mahsulot prototipi, foydalanuvchi ro'yxatdan o'tishi va analitika. To'liq MVP — 45 mln so'm.",
  },
  hero: {
    eyebrow: "Startap sayti / MVP",
    h1: "Startap uchun sayt va MVP — 25 mln so'mdan",
    lead:
      "G'oyani yillar davomida mukammallashtirishning hojati yo'q. Biz 6–10 haftada ishlaydigan MVP quramiz: haqiqiy foydalanuvchi ro'yxatdan o'tadi, mahsulotdan foydalanadi va sizga birinchi raqamlarni beradi — investor bilan gaplashish uchun ham, davom etish yoki burilish haqida qaror qilish uchun ham.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "6–10 haftada MVP",
      "Kengayishga tayyor arxitektura",
    ],
  },
  intro: {
    h: "Startap uchun sayt va MVP nima?",
    p: [
      "Startapda sayt ikki xil vazifani bajaradi. Birinchisi — taqdimot: investor, hamkor va birinchi mijozlar g'oyangizni tushunadigan, muammo va yechim aniq ko'rsatilgan sahifa. Ikkinchisi — mahsulotning o'zi: foydalanuvchi ro'yxatdan o'tadigan, tizimga kiradigan va real qiymat oladigan ishlaydigan versiya.",
      "MVP (Minimum Viable Product) — bu «arzon va yarim tayyor mahsulot» emas. Bu g'oyaning eng muhim gipotezasini tekshirish uchun yetarli bo'lgan, lekin haqiqatan ishlaydigan versiya. Ortiqcha funksiya olib tashlanadi, asosiy stsenariy esa oxirigacha, sifatli qilinadi. Chunki bozor sizga faqat bitta savolga javob beradi: odamlar bundan foydalanadimi?",
      "Innosoft Systems startap loyihalarida ikki narsaga urg'u beradi: tezlik va kengayish imkoniyati. Tez — chunki har oy kechikish raqobat va byudjet demak. Kengayish — chunki MVP muvaffaqiyatli chiqsa, uni noldan qayta yozish kerak bo'lmasligi kerak. Arxitektura, ma'lumotlar bazasi va API dastlabdan o'sishni hisobga olib quriladi.",
    ],
  },
  definition: {
    term: "MVP nima?",
    text:
      "MVP — g'oyaning asosiy gipotezasini haqiqiy foydalanuvchilarda tekshirish uchun yetarli bo'lgan, ishlaydigan va kengaytirilishi mumkin bo'lgan mahsulotning birinchi versiyasi.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Startap uchun MVP nima beradi",
    sub: "Nima uchun tajribali jamoalar to'liq mahsulotdan emas, MVP'dan boshlaydi:",
    items: [
      "G'oya bozorda tez tekshiriladi",
      "Investor bilan raqamlar tilida gaplashasiz",
      "Byudjet tejaladi — ortiqchasi qurilmaydi",
      "Birinchi foydalanuvchilar erta keladi",
      "Fikr-mulohaza asosida yo'nalish tuzatiladi",
      "Raqobatchidan oldin bozorga chiqasiz",
      "Kengayishga tayyor texnik asos",
      "Analitika birinchi kundan ishlaydi",
      "Jamoaga texnik hamkor qo'shiladi",
      "Muvaffaqiyatsizlik ham arzon tushadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan mahsulotlar",
    sub: "Har bir loyiha noldan: mahsulot mantiqi, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "MVP startapga nima beradi?",
    sub: "Sayt xarajat emas — u eng arzon tekshiruv usuli. Quyida u aniq nimani hal qiladi.",
    items: [
      {
        t: "G'oyani haqiqatda tekshirish",
        d: "So'rovnoma va fikr emas, haqiqiy xatti-harakat: odam ro'yxatdan o'tdimi, qaytib keldimi, to'ladimi. Faqat shu ma'lumot g'oyaning qiymatini ko'rsatadi.",
      },
      {
        t: "Investor uchun dalil",
        d: "Pitch deck faqat va'da. Ishlaydigan mahsulot va birinchi foydalanuvchi raqamlari esa dalil — muzokara butunlay boshqacha ohangda boshlanadi.",
      },
      {
        t: "Byudjetni tejash",
        d: "To'liq mahsulotning 80% funksiyasi odatda ishlatilmaydi. MVP faqat asosiy stsenariyni quradi — pul keraksiz kodga ketmaydi.",
      },
      {
        t: "Tezlik — raqobat ustunligi",
        d: "6–10 hafta ichida bozorda bo'lish, bir yil mukammallashtirishdan ko'ra ko'p narsa o'rgatadi. Har bir hafta kechikish — raqobatchiga fora.",
      },
      {
        t: "Kengayishga tayyor asos",
        d: "MVP «tashlab yuboriladigan» kod emas. API, ma'lumotlar bazasi va infratuzilma o'sishni hisobga olib quriladi — muvaffaqiyat kelganda qayta yozmaysiz.",
      },
      {
        t: "Texnik hamkor",
        d: "Texnik ta'sischi (CTO) yo'q bo'lsa, biz shu rolni loyiha davomida bajaramiz: arxitektura, baholash, texnologiya tanlovi va yo'l xaritasi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa loyihalar MVP bilan boshlaydi",
    sub: "G'oyasi bor, lekin bozor javobini hali bilmagan jamoalar.",
    items: [
      {
        t: "SaaS va B2B platformalar",
        d: "Obuna asosidagi xizmat: shaxsiy kabinet, tariflar, to'lov va foydalanuvchi analitikasi bilan.",
      },
      {
        t: "Marketpleys va agregatorlar",
        d: "Ikki tomonli bozor: sotuvchi va xaridor, e'lon, qidiruv, kelishuv va komissiya modeli.",
      },
      {
        t: "Fintech va to'lov yechimlari",
        d: "To'lov oqimi, identifikatsiya, xavfsizlik va hisobotlar — regulyatsiyani hisobga olgan holda.",
      },
      {
        t: "Ta'lim va onlayn kurslar",
        d: "Kurs platformasi: dars, test, sertifikat, o'qituvchi kabineti va to'lov tizimi.",
      },
      {
        t: "Tibbiyot va sog'liq ilovalari",
        d: "Navbat, telemeditsina, kuzatuv va bemor kabineti — maxfiylik talablariga rioya qilgan holda.",
      },
      {
        t: "Grant va akselerator loyihalari",
        d: "IT Park, grant yoki akseleratorga ariza uchun ishlaydigan prototip va taqdimot sahifasi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Startap loyihasi narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga texnik konsultatsiya, kengayishga tayyor arxitektura va qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul texnik konsultatsiya va funksiyalar ro'yxati kelishilgandan keyin tasdiqlanadi. To'lov bosqichma-bosqich (sprintlar bo'yicha) — bu startap uchun moliyaviy xavfni kamaytiradi.",
    tiers: [
      {
        name: "Launch",
        tagline: "Taqdimot sayti + birinchi funksiya",
        price: "25 000 000",
        priceNote: "so'mdan",
        term: "4–6 hafta",
        best: "G'oyani bozorga chiqarish, waitlist yig'ish va investor bilan birinchi suhbat",
        cta: "Launch'ni tanlash",
        features: [
          "Investorga tayyor taqdimot sayti (muammo, yechim, bozor, jamoa)",
          "Individual dizayn va mahsulot tili (product copywriting)",
          "Waitlist / erta kirish uchun ro'yxatdan o'tish",
          "Foydalanuvchi hisobi va autentifikatsiya",
          "Bitta asosiy mahsulot stsenariysi ishlaydigan holatda",
          "Admin panel: foydalanuvchilar va arizalar",
          "Analitika va konversiya kuzatuvi (birinchi kundan)",
          "Ko'p tillilik (o'zbek / rus / ingliz)",
          "Kengayishga tayyor arxitektura va API",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "MVP",
        tagline: "To'liq ishlaydigan mahsulot",
        price: "45 000 000",
        priceNote: "so'm",
        term: "8–12 hafta",
        best: "Haqiqiy foydalanuvchi va to'lov bilan bozorda gipotezani tekshirish",
        cta: "MVP'ni tanlash",
        featured: true,
        features: [
          "Barcha Launch imkoniyatlari",
          "Mahsulotning to'liq asosiy funksionali (3–6 ta asosiy stsenariy)",
          "Rollar tizimi: foydalanuvchi, menejer, administrator",
          "Onlayn to'lov va obuna (Payme, Click, karta)",
          "Bildirishnomalar: Telegram, email, push",
          "Ichki analitika paneli va biznes hisobotlari",
          "Tashqi tizimlar bilan integratsiya (CRM, xarita, SMS va b.)",
          "Mobil qurilmaga to'liq moslashuv yoki PWA",
          "Yuklama uchun infratuzilma (monitoring, zaxira nusxa, CI/CD)",
          "Texnik hujjatlar va kodni topshirish",
          "Ishga tushgandan keyingi 2 sprint tuzatish",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Scale",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Investitsiya olgan, mobil ilova va yuqori yuklamaga tayyorlanayotgan loyihalar",
        cta: "Taklif so'rash",
        features: [
          "Mobil ilova (iOS / Android) va veb-mahsulot bitta API'da",
          "Mikroservis arxitekturasi va yuqori yuklamaga tayyorlash",
          "Sun'iy intellekt modullari va tavsiya tizimi",
          "Ko'p mamlakat / ko'p valyuta qo'llab-quvvatlash",
          "Xavfsizlik auditi va shaxsiy ma'lumotlar himoyasi",
          "Doimiy mahsulot jamoasi (dedicated team) modeli",
          "Texnik due diligence uchun tayyorgarlik",
          "Kelishilgan SLA bo'yicha qo'llab-quvvatlash",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul texnik konsultatsiya va g'oyani baholash",
      "Funksiyalarni prioritetlash: MVP'ga nima kiradi, nima keyinga qoladi",
      "Kengayishga tayyor arxitektura va ma'lumotlar bazasi loyihasi",
      "Figma'da dizayn va interaktiv prototip",
      "Domen, hosting va SSL sozlash",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
      "Analitika (Google Analytics, hodisalar kuzatuvi) sozlamasi",
      "Texnik SEO va taqdimot sahifasi optimizatsiyasi",
      "Loyiha davomida haftalik demo va hisobot",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "MVP qanday quriladi",
    sub: "Sprintlar bo'yicha ishlaymiz — har 1–2 haftada ishlaydigan natijani ko'rasiz.",
    steps: [
      {
        t: "Discovery",
        time: "3–5 kun",
        d: "G'oya, bozor, raqobatchilar va maqsadli foydalanuvchi tahlil qilinadi. Qaysi gipotezani tekshirayotganimizni aniq yozib olamiz.",
      },
      {
        t: "Doirani belgilash",
        time: "2–4 kun",
        d: "Funksiyalar prioritetlanadi: MVP'ga faqat gipotezani tekshirish uchun zarurlari kiradi. Qolgani yo'l xaritasiga o'tadi.",
      },
      {
        t: "Dizayn va prototip",
        time: "1–2 hafta",
        d: "Figma'da interaktiv prototip. Uni real odamlarga ko'rsatib, kod yozilmasdan oldin tuzatamiz.",
      },
      {
        t: "Sprintlar bo'yicha dasturlash",
        time: "4–8 hafta",
        d: "Har 1–2 haftada ishlaydigan versiya. Siz sinab ko'rasiz, fikr bildirasiz, keyingi sprint shunga qarab rejalashtiriladi.",
      },
      {
        t: "Sinov va ishga tushirish",
        time: "1 hafta",
        d: "Yuklama, xavfsizlik va to'lov oqimi sinovdan o'tkaziladi. Mahsulot ishga tushiriladi, analitika ulanadi.",
      },
      {
        t: "O'lchash va keyingi qadam",
        time: "davomiy",
        d: "Birinchi foydalanuvchilar raqamlari tahlil qilinadi. Nimani kuchaytirish, nimadan voz kechish kerakligini birgalikda hal qilamiz.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Startap loyihalari bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "MVP yaratish qancha turadi?",
        a: "Bizda startap loyihalari 25 000 000 so'mdan boshlanadi — bu investorga tayyor taqdimot sayti, foydalanuvchi hisobi va bitta asosiy mahsulot stsenariysi ishlaydigan holatda. To'liq MVP (3–6 ta asosiy stsenariy, to'lov, rollar, analitika) 45 000 000 so'm turadi. Mobil ilova, mikroservis arxitekturasi yoki AI modullari kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "MVP necha vaqtda tayyor bo'ladi?",
        a: "Launch tarifi 4–6 haftada, to'liq MVP 8–12 haftada topshiriladi. Sprintlar bo'yicha ishlaganimiz uchun siz birinchi ishlaydigan versiyani 2–3 hafta ichida ko'ra boshlaysiz — oxirigacha kutish shart emas.",
      },
      {
        q: "Nega startap sayti oddiy saytdan qimmatroq?",
        a: "Chunki bu sayt emas, mahsulot. Oddiy saytda kontent ko'rsatiladi; startap loyihasida esa foydalanuvchi ro'yxatdan o'tadi, ma'lumot yaratadi, to'laydi va tizim bilan o'zaro ishlaydi. Bu ma'lumotlar bazasi, xavfsizlik, rollar, to'lov oqimi va sinov demak — hajmi bir necha barobar katta.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha boshidanoq sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi. Hech qanday bog'liqlik yoki «kalit bizda» sxemasi yo'q.",
      },
      {
        q: "Texnik ta'sischim (CTO) yo'q, bu muammomi?",
        a: "Yo'q. Ko'p mijozimizda texnik ta'sischi yo'q — biz loyiha davomida shu rolni bajaramiz: texnologiya tanlash, arxitektura, baholash va yo'l xaritasi bo'yicha qaror qabul qilishda yordam beramiz va hammasini oddiy tilda tushuntiramiz.",
      },
      {
        q: "MVP muvaffaqiyatli chiqsa, keyin nima bo'ladi?",
        a: "MVP kengayishni hisobga olib quriladi, shuning uchun noldan qayta yozish shart emas. Keyingi bosqichda funksiyalar qo'shiladi, mobil ilova ustiga quriladi va infratuzilma yuklamaga moslashtiriladi. Bir nechta mijozimiz shu yo'l bilan doimiy mahsulot jamoasi modeliga o'tgan.",
      },
      {
        q: "Investor uchun nima tayyorlab berasiz?",
        a: "Taqdimot sahifasi (muammo, yechim, bozor, biznes-model, jamoa), ishlaydigan demo va birinchi foydalanuvchilar bo'yicha analitika. Zarur bo'lsa, texnik due diligence uchun arxitektura hujjatlarini ham tayyorlaymiz.",
      },
      {
        q: "Grant yoki IT Park arizasi uchun mos keladimi?",
        a: "Ha. Ko'p mijozimiz aynan grant, akselerator yoki IT Park rezidentligi uchun ishlaydigan prototip bilan ariza topshiradi. Zarur texnik tavsif va hujjatlarni tayyorlashda yordam beramiz.",
      },
      {
        q: "To'lov qanday amalga oshiriladi?",
        a: "Bosqichma-bosqich, sprintlar bo'yicha. Bu startap uchun xavfni kamaytiradi: har bosqichda natijani ko'rib, davom etish yoki doirani o'zgartirish haqida qaror qilasiz.",
      },
    ],
  },
  cta: {
    h: "G'oyangizni bozorda sinab ko'ramizmi?",
    p: "Bepul texnik konsultatsiyada g'oyangizni baholaymiz, MVP'ga nima kirishi kerakligini aniqlaymiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Сайт для стартапа и разработка MVP — от 25 млн сум",
    description:
      "Сайт для стартапа и разработка MVP от 25 млн сум. Презентация для инвестора, работающий прототип продукта, регистрация пользователей и аналитика. Полный MVP — 45 млн сум.",
  },
  hero: {
    eyebrow: "Сайт для стартапа / MVP",
    h1: "Сайт для стартапа и MVP — от 25 млн сум",
    lead:
      "Не нужно годами доводить идею до совершенства. Мы за 6–10 недель собираем работающий MVP: реальные пользователи регистрируются, пользуются продуктом и дают вам первые цифры — и для разговора с инвестором, и для решения продолжать или менять курс.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "MVP за 6–10 недель",
      "Архитектура, готовая к росту",
    ],
  },
  intro: {
    h: "Что такое сайт для стартапа и MVP?",
    p: [
      "В стартапе сайт решает две задачи. Первая — презентация: страница, где инвестор, партнёр и первые клиенты понимают вашу идею, где ясно показаны проблема и решение. Вторая — сам продукт: работающая версия, в которой пользователь регистрируется, входит и получает реальную пользу.",
      "MVP (Minimum Viable Product) — это не «дешёвый полуфабрикат». Это версия, достаточная для проверки главной гипотезы, но действительно работающая. Лишние функции убираются, а основной сценарий доводится до конца и делается качественно. Потому что рынок отвечает вам только на один вопрос: будут ли этим пользоваться?",
      "В стартап-проектах Innosoft Systems делает акцент на двух вещах: скорость и возможность роста. Скорость — потому что каждый месяц задержки это конкуренты и бюджет. Рост — потому что если MVP выстрелит, переписывать его с нуля не должно понадобиться. Архитектура, база данных и API проектируются с запасом.",
    ],
  },
  definition: {
    term: "Что такое MVP?",
    text:
      "MVP — это первая работающая версия продукта, достаточная, чтобы проверить главную гипотезу идеи на реальных пользователях, и построенная с возможностью дальнейшего роста.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Что даёт MVP стартапу",
    sub: "Почему опытные команды начинают не с полного продукта, а с MVP:",
    items: [
      "Идея быстро проверяется на рынке",
      "С инвестором говорите языком цифр",
      "Бюджет экономится — лишнее не строится",
      "Первые пользователи приходят рано",
      "Курс корректируется по обратной связи",
      "Вы выходите раньше конкурентов",
      "Техническая база готова к росту",
      "Аналитика работает с первого дня",
      "В команде появляется технический партнёр",
      "Даже неудача обходится дёшево",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Продукты, которые мы построили",
    sub: "Каждый проект с нуля: продуктовая логика, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что MVP даёт стартапу",
    sub: "Это не расход, а самый дешёвый способ проверки. Ниже — что он решает конкретно.",
    items: [
      {
        t: "Реальная проверка идеи",
        d: "Не опросы и мнения, а фактическое поведение: зарегистрировался ли человек, вернулся ли, заплатил ли. Только эти данные показывают ценность идеи.",
      },
      {
        t: "Доказательство для инвестора",
        d: "Питч-дек — это обещание. Работающий продукт и первые пользовательские метрики — доказательство, и переговоры идут совсем в другом тоне.",
      },
      {
        t: "Экономия бюджета",
        d: "До 80% функций полного продукта обычно не используются. MVP строит только основной сценарий — деньги не уходят в ненужный код.",
      },
      {
        t: "Скорость как преимущество",
        d: "Оказаться на рынке за 6–10 недель учит большему, чем год доработок. Каждая неделя промедления — фора конкуренту.",
      },
      {
        t: "База, готовая к росту",
        d: "MVP — не «одноразовый» код. API, база данных и инфраструктура проектируются с учётом роста, чтобы при успехе ничего не переписывать.",
      },
      {
        t: "Технический партнёр",
        d: "Если технического сооснователя (CTO) нет, эту роль на время проекта берём мы: архитектура, оценка, выбор технологий и дорожная карта.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какие проекты начинают с MVP",
    sub: "Команды с идеей, которые ещё не знают ответа рынка.",
    items: [
      {
        t: "SaaS и B2B-платформы",
        d: "Сервис по подписке: личный кабинет, тарифы, оплата и пользовательская аналитика.",
      },
      {
        t: "Маркетплейсы и агрегаторы",
        d: "Двусторонний рынок: продавец и покупатель, объявления, поиск, сделка и модель комиссии.",
      },
      {
        t: "Финтех и платёжные решения",
        d: "Платёжный поток, идентификация, безопасность и отчётность — с учётом регулирования.",
      },
      {
        t: "Образование и онлайн-курсы",
        d: "Платформа обучения: уроки, тесты, сертификаты, кабинет преподавателя и оплата.",
      },
      {
        t: "Медицина и приложения для здоровья",
        d: "Запись, телемедицина, мониторинг и кабинет пациента — с соблюдением требований к конфиденциальности.",
      },
      {
        t: "Грантовые и акселерационные проекты",
        d: "Работающий прототип и презентационная страница для заявки в IT Park, на грант или в акселератор.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость стартап-проекта — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входят техническая консультация, архитектура с запасом на рост и поддержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной технической консультации и согласования списка функций. Оплата поэтапная (по спринтам) — это снижает финансовый риск для стартапа.",
    tiers: [
      {
        name: "Launch",
        tagline: "Презентационный сайт + первая функция",
        price: "25 000 000",
        priceNote: "сум",
        term: "4–6 недель",
        best: "Выходу идеи на рынок, сбору waitlist и первому разговору с инвестором",
        cta: "Выбрать Launch",
        features: [
          "Презентационный сайт для инвестора (проблема, решение, рынок, команда)",
          "Индивидуальный дизайн и продуктовые тексты",
          "Регистрация в waitlist / ранний доступ",
          "Аккаунты пользователей и аутентификация",
          "Один основной продуктовый сценарий в рабочем виде",
          "Админ-панель: пользователи и заявки",
          "Аналитика и отслеживание конверсий с первого дня",
          "Мультиязычность (узбекский / русский / английский)",
          "Архитектура и API с запасом на рост",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "MVP",
        tagline: "Полноценно работающий продукт",
        price: "45 000 000",
        priceNote: "сум",
        term: "8–12 недель",
        best: "Проверке гипотезы на реальных пользователях и платежах",
        cta: "Выбрать MVP",
        featured: true,
        features: [
          "Все возможности Launch",
          "Полный основной функционал продукта (3–6 ключевых сценариев)",
          "Система ролей: пользователь, менеджер, администратор",
          "Онлайн-оплата и подписки (Payme, Click, карта)",
          "Уведомления: Telegram, email, push",
          "Внутренняя панель аналитики и бизнес-отчёты",
          "Интеграции с внешними системами (CRM, карты, SMS и др.)",
          "Полная адаптация под мобильные или PWA",
          "Инфраструктура под нагрузку (мониторинг, бэкапы, CI/CD)",
          "Техническая документация и передача кода",
          "2 спринта правок после запуска",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Scale",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Проектам, получившим инвестиции и готовящимся к мобильному приложению и нагрузке",
        cta: "Запросить предложение",
        features: [
          "Мобильное приложение (iOS / Android) и веб-продукт на одном API",
          "Микросервисная архитектура и подготовка к высоким нагрузкам",
          "Модули искусственного интеллекта и рекомендательная система",
          "Поддержка нескольких стран и валют",
          "Аудит безопасности и защита персональных данных",
          "Модель выделенной продуктовой команды (dedicated team)",
          "Подготовка к техническому due diligence",
          "Поддержка по согласованному SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная техническая консультация и оценка идеи",
      "Приоритизация функций: что входит в MVP, а что откладывается",
      "Архитектура и проект базы данных с запасом на рост",
      "Дизайн и интерактивный прототип в Figma",
      "Настройка домена, хостинга и SSL",
      "Git-репозиторий и полное владение кодом на вашей стороне",
      "Настройка аналитики (Google Analytics, отслеживание событий)",
      "Техническое SEO и оптимизация презентационной страницы",
      "Еженедельные демо и отчёты в ходе проекта",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как строится MVP",
    sub: "Работаем спринтами — каждые 1–2 недели вы видите работающий результат.",
    steps: [
      {
        t: "Discovery",
        time: "3–5 дней",
        d: "Разбираем идею, рынок, конкурентов и целевого пользователя. Чётко фиксируем, какую гипотезу проверяем.",
      },
      {
        t: "Определение объёма",
        time: "2–4 дня",
        d: "Приоритизируем функции: в MVP попадает только необходимое для проверки гипотезы. Остальное уходит в дорожную карту.",
      },
      {
        t: "Дизайн и прототип",
        time: "1–2 недели",
        d: "Интерактивный прототип в Figma. Показываем его реальным людям и правим до того, как написан код.",
      },
      {
        t: "Разработка спринтами",
        time: "4–8 недель",
        d: "Каждые 1–2 недели — работающая версия. Вы её пробуете, даёте обратную связь, следующий спринт планируется по ней.",
      },
      {
        t: "Тестирование и запуск",
        time: "1 неделя",
        d: "Проверяем нагрузку, безопасность и платёжный поток. Запускаем продукт и подключаем аналитику.",
      },
      {
        t: "Измерение и следующий шаг",
        time: "постоянно",
        d: "Анализируем метрики первых пользователей. Вместе решаем, что усиливать, а от чего отказаться.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о стартап-проектах.",
    items: [
      {
        q: "Сколько стоит разработка MVP?",
        a: "Стартап-проекты у нас начинаются от 25 000 000 сум — это презентационный сайт для инвестора, аккаунты пользователей и один основной продуктовый сценарий в рабочем виде. Полный MVP (3–6 ключевых сценариев, оплата, роли, аналитика) стоит 45 000 000 сум. Для мобильного приложения, микросервисной архитектуры или AI-модулей цена определяется по договору.",
      },
      {
        q: "За сколько времени будет готов MVP?",
        a: "Тариф Launch сдаётся за 4–6 недель, полный MVP — за 8–12 недель. Мы работаем спринтами, поэтому первую работающую версию вы увидите уже через 2–3 недели, а не в самом конце.",
      },
      {
        q: "Почему сайт для стартапа дороже обычного сайта?",
        a: "Потому что это не сайт, а продукт. Обычный сайт показывает контент; в стартап-проекте пользователь регистрируется, создаёт данные, платит и взаимодействует с системой. Это база данных, безопасность, роли, платёжный поток и тестирование — объём в разы больше.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект с самого начала ведётся в вашем Git-репозитории, а при сдаче весь код, документация и доступы полностью переходят к вам. Никакой привязки и схемы «ключи у нас».",
      },
      {
        q: "У меня нет технического сооснователя — это проблема?",
        a: "Нет. У многих наших клиентов CTO нет — на время проекта эту роль берём мы: помогаем с выбором технологий, архитектурой, оценкой и дорожной картой и объясняем всё простым языком.",
      },
      {
        q: "Что будет, если MVP выстрелит?",
        a: "MVP строится с запасом на рост, поэтому переписывать с нуля не придётся. На следующем этапе добавляются функции, поверх строится мобильное приложение, а инфраструктура готовится к нагрузке. Несколько наших клиентов так перешли к модели постоянной продуктовой команды.",
      },
      {
        q: "Что вы готовите для инвестора?",
        a: "Презентационную страницу (проблема, решение, рынок, бизнес-модель, команда), работающее демо и аналитику по первым пользователям. При необходимости готовим и архитектурную документацию для технического due diligence.",
      },
      {
        q: "Подходит ли это для гранта или заявки в IT Park?",
        a: "Да. Многие клиенты подают заявку именно с работающим прототипом — на грант, в акселератор или на резидентство IT Park. Помогаем подготовить необходимое техническое описание и документы.",
      },
      {
        q: "Как происходит оплата?",
        a: "Поэтапно, по спринтам. Для стартапа это снижает риск: на каждом этапе вы видите результат и решаете, продолжать или менять объём.",
      },
    ],
  },
  cta: {
    h: "Проверим вашу идею на рынке?",
    p: "На бесплатной технической консультации оценим идею, определим, что должно войти в MVP, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Startup website and MVP development — from 25M UZS",
    description:
      "Startup website and MVP development from 25M UZS. An investor-ready presentation, a working product prototype, user sign-up and analytics. Full MVP — 45M UZS.",
  },
  hero: {
    eyebrow: "Startup website / MVP",
    h1: "Startup website and MVP — from 25M UZS",
    lead:
      "You do not need years to perfect an idea. In 6–10 weeks we build a working MVP: real users sign up, use the product and give you the first numbers — both for the conversation with investors and for deciding whether to continue or pivot.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "MVP in 6–10 weeks",
      "Architecture ready to scale",
    ],
  },
  intro: {
    h: "What is a startup website and an MVP?",
    p: [
      "In a startup, a website does two jobs. First, presentation: a page where investors, partners and early customers grasp your idea, with the problem and the solution stated clearly. Second, the product itself: a working version where users sign up, log in and get real value.",
      "An MVP (Minimum Viable Product) is not a cheap half-finished thing. It is a version that is genuinely functional but limited to what is needed to test the core hypothesis. Extra features are stripped out and the main scenario is finished properly — because the market answers only one question: will people actually use this?",
      "On startup projects Innosoft Systems focuses on two things: speed and room to grow. Speed, because every month of delay means competitors and budget. Growth, because if the MVP works you should not have to rewrite it from scratch — the architecture, database and API are designed with headroom from day one.",
    ],
  },
  definition: {
    term: "What is an MVP?",
    text:
      "An MVP is the first working version of a product — enough to test the core hypothesis with real users, and built so it can grow from there.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "What an MVP gives a startup",
    sub: "Why experienced teams start with an MVP rather than a full product:",
    items: [
      "The idea is tested on the market quickly",
      "You talk to investors in numbers",
      "Budget is saved — nothing extra is built",
      "First users arrive early",
      "Direction is corrected by real feedback",
      "You reach the market before competitors",
      "A technical base ready to scale",
      "Analytics work from day one",
      "The team gains a technical partner",
      "Even failure stays cheap",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Products we have built",
    sub: "Every project from scratch: product logic, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What an MVP does for a startup",
    sub: "It is not a cost — it is the cheapest way to find out. Here is what it actually solves.",
    items: [
      {
        t: "A real test of the idea",
        d: "Not surveys and opinions but actual behaviour: did they sign up, did they come back, did they pay. Only that data shows what the idea is worth.",
      },
      {
        t: "Proof for investors",
        d: "A pitch deck is a promise. A working product and first user metrics are evidence — and the conversation takes on an entirely different tone.",
      },
      {
        t: "Budget saved",
        d: "Up to 80% of a full product's features typically go unused. An MVP builds only the core scenario, so money does not go into unnecessary code.",
      },
      {
        t: "Speed as an advantage",
        d: "Being on the market in 6–10 weeks teaches you more than a year of refinement. Every week of delay is a head start for a competitor.",
      },
      {
        t: "A base ready to scale",
        d: "An MVP is not throwaway code. The API, database and infrastructure are designed for growth, so success does not force a rewrite.",
      },
      {
        t: "A technical partner",
        d: "If you have no technical co-founder, we take that role for the duration of the project: architecture, estimation, technology choices and roadmap.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which projects start with an MVP",
    sub: "Teams with an idea who do not yet know the market's answer.",
    items: [
      {
        t: "SaaS and B2B platforms",
        d: "Subscription services: user accounts, plans, payments and product analytics.",
      },
      {
        t: "Marketplaces and aggregators",
        d: "Two-sided markets: sellers and buyers, listings, search, transactions and a commission model.",
      },
      {
        t: "Fintech and payment solutions",
        d: "Payment flows, identity, security and reporting — designed around regulation.",
      },
      {
        t: "Education and online courses",
        d: "A learning platform: lessons, tests, certificates, an instructor portal and payments.",
      },
      {
        t: "Health and medical apps",
        d: "Appointments, telemedicine, monitoring and a patient portal — built to privacy requirements.",
      },
      {
        t: "Grant and accelerator projects",
        d: "A working prototype and presentation page for an IT Park, grant or accelerator application.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Startup project price — three plans",
    sub: "Pricing is transparent. Every plan includes technical consulting, architecture with headroom and support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free technical consultation and once the feature list is agreed. Payment is staged by sprint — which lowers the financial risk for a startup.",
    tiers: [
      {
        name: "Launch",
        tagline: "Presentation site + first feature",
        price: "25,000,000",
        priceNote: "UZS and up",
        term: "4–6 weeks",
        best: "Taking the idea to market, collecting a waitlist and starting investor conversations",
        cta: "Choose Launch",
        features: [
          "Investor-ready presentation site (problem, solution, market, team)",
          "Bespoke design and product copywriting",
          "Waitlist / early-access sign-up",
          "User accounts and authentication",
          "One core product scenario, fully working",
          "Admin panel: users and enquiries",
          "Analytics and conversion tracking from day one",
          "Multilingual (Uzbek / Russian / English)",
          "Architecture and API with headroom to grow",
          "6 months of technical support",
        ],
      },
      {
        name: "MVP",
        tagline: "A fully working product",
        price: "45,000,000",
        priceNote: "UZS",
        term: "8–12 weeks",
        best: "Testing the hypothesis with real users and real payments",
        cta: "Choose MVP",
        featured: true,
        features: [
          "Everything in Launch",
          "The full core functionality (3–6 key scenarios)",
          "Role system: user, manager, administrator",
          "Online payments and subscriptions (Payme, Click, card)",
          "Notifications: Telegram, email, push",
          "Internal analytics panel and business reports",
          "Integrations with external systems (CRM, maps, SMS and more)",
          "Full mobile adaptation or PWA",
          "Infrastructure for load (monitoring, backups, CI/CD)",
          "Technical documentation and code handover",
          "Two sprints of fixes after launch",
          "6 months of technical support",
        ],
      },
      {
        name: "Scale",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Funded projects preparing for a mobile app and higher load",
        cta: "Request a quote",
        features: [
          "Mobile app (iOS / Android) and web product on one API",
          "Microservice architecture and high-load readiness",
          "AI modules and a recommendation engine",
          "Multi-country and multi-currency support",
          "Security audit and personal data protection",
          "Dedicated product team model",
          "Preparation for technical due diligence",
          "Support under an agreed SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free technical consultation and idea assessment",
      "Feature prioritisation: what goes into the MVP and what waits",
      "Architecture and database design with headroom",
      "Design and an interactive prototype in Figma",
      "Domain, hosting and SSL setup",
      "A Git repository with full code ownership on your side",
      "Analytics setup (Google Analytics, event tracking)",
      "Technical SEO and presentation page optimisation",
      "Weekly demos and reports throughout the project",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How an MVP is built",
    sub: "We work in sprints — you see a working result every one to two weeks.",
    steps: [
      {
        t: "Discovery",
        time: "3–5 days",
        d: "We analyse the idea, market, competitors and target user, and write down exactly which hypothesis we are testing.",
      },
      {
        t: "Scoping",
        time: "2–4 days",
        d: "Features are prioritised: only what is needed to test the hypothesis goes into the MVP. The rest moves to the roadmap.",
      },
      {
        t: "Design and prototype",
        time: "1–2 weeks",
        d: "An interactive prototype in Figma. We show it to real people and fix it before any code is written.",
      },
      {
        t: "Development in sprints",
        time: "4–8 weeks",
        d: "A working version every one to two weeks. You try it, give feedback, and the next sprint is planned around it.",
      },
      {
        t: "Testing and launch",
        time: "1 week",
        d: "Load, security and payment flows are tested. The product goes live and analytics are connected.",
      },
      {
        t: "Measure and decide",
        time: "ongoing",
        d: "We analyse first-user metrics and decide together what to double down on and what to drop.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about startup projects.",
    items: [
      {
        q: "How much does MVP development cost?",
        a: "Our startup projects start at 25,000,000 UZS — an investor-ready presentation site, user accounts and one core product scenario fully working. A full MVP (3–6 key scenarios, payments, roles, analytics) costs 45,000,000 UZS. For a mobile app, microservice architecture or AI modules the price is agreed per project.",
      },
      {
        q: "How long does an MVP take?",
        a: "The Launch plan is delivered in 4–6 weeks and a full MVP in 8–12 weeks. Because we work in sprints, you see the first working version after two to three weeks rather than at the very end.",
      },
      {
        q: "Why is a startup site more expensive than a normal website?",
        a: "Because it is a product, not a site. A normal website displays content; in a startup project users register, create data, pay and interact with the system. That means a database, security, roles, payment flows and testing — several times the scope.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository from the start, and on delivery all code, documentation and access transfer fully to you. No lock-in and no 'we hold the keys' arrangement.",
      },
      {
        q: "I have no technical co-founder — is that a problem?",
        a: "No. Many of our clients have no CTO — we take that role for the duration of the project, helping with technology choices, architecture, estimation and roadmap, and explaining everything in plain language.",
      },
      {
        q: "What happens if the MVP takes off?",
        a: "The MVP is built with headroom, so no rewrite is needed. The next stage adds features, builds a mobile app on top and prepares the infrastructure for load. Several clients have moved this way to a dedicated product team model.",
      },
      {
        q: "What do you prepare for investors?",
        a: "A presentation page (problem, solution, market, business model, team), a working demo and analytics on your first users. If needed we also prepare architecture documentation for technical due diligence.",
      },
      {
        q: "Does this suit a grant or IT Park application?",
        a: "Yes. Many clients apply with exactly this — a working prototype — for grants, accelerators or IT Park residency. We help prepare the technical description and documents required.",
      },
      {
        q: "How does payment work?",
        a: "In stages, by sprint. For a startup that lowers risk: at each stage you see the result and decide whether to continue or change scope.",
      },
    ],
  },
  cta: {
    h: "Shall we test your idea on the market?",
    p: "In a free technical consultation we assess the idea, define what belongs in the MVP and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const STARTUP_SITE: Record<Locale, ServiceContent> = { uz, ru, en };
