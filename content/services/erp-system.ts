import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "ERP tizim" xizmat sahifasi.
 * SEO: "ERP tizim", "ERP yaratish", "ERP joriy qilish", "korxona
 * boshqaruv tizimi", "1C alternativa", "ombor va ishlab chiqarish
 * hisobi", "ERP narxi".
 */

const uz: ServiceContent = {
  meta: {
    title: "ERP tizim yaratish va joriy qilish — 45 mln so'mdan",
    description:
      "Korxona uchun individual ERP tizim yaratish 45 mln so'mdan. Ombor, ishlab chiqarish, moliya, xaridlar va HR bitta bazada. To'liq versiya — 90 mln so'm. Toshkent, 1C bilan integratsiya.",
  },
  hero: {
    eyebrow: "ERP tizim / Korxona boshqaruvi",
    h1: "ERP tizim yaratish — 45 mln so'mdan",
    lead:
      "Excel jadvallari, 1C va alohida dasturlar o'rtasida ma'lumot yo'qolayaptimi? ERP butun korxonani bitta bazaga yig'adi: xaridan omborga, ishlab chiqarishdan sotuvga va moliyagacha — har bir raqam bir marta kiritiladi va hamma joyda to'g'ri turadi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "1C va ombor tizimlari bilan integratsiya",
      "Kod va ma'lumot to'liq sizniki",
    ],
  },
  intro: {
    h: "ERP tizim nima va u korxonaga nima beradi?",
    p: [
      "ERP (Enterprise Resource Planning) — korxonaning barcha resurslarini bitta tizimda boshqaradigan dastur. CRM faqat mijoz va sotuv bilan ishlasa, ERP undan kengroq: xaridlar, ombor, ishlab chiqarish, moliya, kadrlar va hisobot — hammasi bitta ma'lumotlar bazasida bog'langan holda yuritiladi.",
      "Ko'p korxonada bugun holat shunday: sotuv Excel'da, ombor daftar yoki alohida dasturda, buxgalteriya 1C'da, ishlab chiqarish esa usta boshining xotirasida. Natijada har bir hisobot qo'lda yig'iladi, raqamlar mos kelmaydi va qaror kechikadi. ERP aynan shu bo'shliqni yopadi.",
      "Innosoft Systems tayyor «qutidagi» ERP sotmaydi — biz korxonangizning haqiqiy jarayonini o'rganib, tizimni shunga moslab quramiz. Modullar bosqichma-bosqich ishga tushiriladi: avval eng og'riqli joy (ko'pincha ombor yoki ishlab chiqarish), keyin qolganlari. Shunda ishlab chiqarish to'xtamaydi va xodimlar tizimga asta-sekin o'rganadi.",
    ],
  },
  definition: {
    term: "ERP tizim nima?",
    text:
      "ERP — korxonaning xaridlar, ombor, ishlab chiqarish, sotuv, moliya va kadrlar jarayonlarini bitta ma'lumotlar bazasida birlashtirib boshqaradigan tizim.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "ERP tizimning afzalliklari",
    sub: "Nima uchun o'sgan korxona Excel va alohida dasturlardan voz kechadi:",
    items: [
      "Barcha bo'limlar bitta bazada ishlaydi",
      "Ma'lumot bir marta kiritiladi",
      "Ombor qoldig'i real vaqtda to'g'ri",
      "Tannarx aniq hisoblanadi",
      "Hisobot qo'lda yig'ilmaydi",
      "O'g'irlik va kamomad ko'rinadi",
      "1C va bank bilan bog'lanadi",
      "Rahbar istalgan paytda ko'rsatkichni ko'radi",
      "Modullar bosqichma-bosqich ulanadi",
      "Kod va ma'lumot korxonaniki",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan boshqaruv tizimlari",
    sub: "Har bir tizim noldan: jarayon tahlili, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "suvmash-jsc", "uzfiltr"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "ERP korxonaga nima beradi?",
    sub: "ERP — dastur emas, boshqaruv usuli. Quyida u aniq nimani hal qiladi.",
    items: [
      {
        t: "Bitta haqiqat manbasi",
        d: "Ombor, sotuv va buxgalteriya bitta bazadan o'qiydi. «Sizda boshqa raqam, bizda boshqa» degan bahs tugaydi.",
      },
      {
        t: "Tannarx va foyda aniq",
        d: "Xom ashyo, ish haqi, energiya va logistika bir mahsulotga yig'iladi. Qaysi mahsulot foyda keltirayotgani raqam bilan ko'rinadi.",
      },
      {
        t: "Ombor nazorati",
        d: "Qoldiq real vaqtda, inventarizatsiya tez, kamomad va ortiqcha zaxira darhol ko'zga tashlanadi.",
      },
      {
        t: "Ishlab chiqarish rejasi",
        d: "Buyurtma → xom ashyo → bosqichlar → tayyor mahsulot. Muddat va yuklama oldindan ko'rinadi, kechikish kamayadi.",
      },
      {
        t: "Rahbar uchun shaffoflik",
        d: "Boshqaruv paneli: sotuv, qarzdorlik, ombor, ishlab chiqarish yuklamasi. Hisobot so'rab kutish shart emas.",
      },
      {
        t: "O'sishga tayyorlik",
        d: "Yangi filial, ombor yoki yo'nalish qo'shilganda tizim kengayadi — jarayonni yana Excel'ga qaytarish kerak bo'lmaydi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa korxonalar ERP quradi",
    sub: "Jarayoni murakkablashgan va Excel bilan boshqarib bo'lmay qolgan tashkilotlar.",
    items: [
      {
        t: "Ishlab chiqarish korxonalari",
        d: "Xom ashyo, retsept/kalkulyatsiya, ishlab chiqarish bosqichlari, brak va tayyor mahsulot hisobi.",
      },
      {
        t: "Ulgurji savdo va distribyutsiya",
        d: "Ko'p ombor, dilerlar, individual narxlar, qarzdorlik va yetkazib berish nazorati.",
      },
      {
        t: "Qurilish va montaj",
        d: "Obyektlar bo'yicha smeta, material sarfi, pudratchilar va bajarilgan ish aktlari.",
      },
      {
        t: "Qishloq xo'jaligi va qayta ishlash",
        d: "Mavsumiy xarid, saqlash, qayta ishlash va partiyalar bo'yicha kuzatuv.",
      },
      {
        t: "Logistika va transport",
        d: "Avtopark, yoqilg'i, marshrut, ta'mirlash va reyslar bo'yicha xarajat hisobi.",
      },
      {
        t: "Ko'p filialli tarmoqlar",
        d: "Filiallar o'rtasida tovar harakati, markazlashgan narx siyosati va yagona hisobot.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "ERP tizim narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Foydalanuvchi soni uchun oylik to'lov olinmaydi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul jarayon tahlilidan keyin, modullar va integratsiyalar ro'yxatiga qarab tasdiqlanadi. To'lov modullar bo'yicha bosqichma-bosqich. Server yoki bulut xarajati alohida bo'lib, provayderga to'g'ridan-to'g'ri to'lanadi.",
    tiers: [
      {
        name: "Core",
        tagline: "Ombor va sotuv moduli",
        price: "45 000 000",
        priceNote: "so'mdan",
        term: "3–5 oy",
        best: "Excel'dan chiqib, ombor va sotuvni tartibga solish",
        cta: "Core'ni tanlash",
        features: [
          "Jarayon tahlili va modullarni prioritetlash",
          "Nomenklatura, kategoriya va o'lchov birliklari",
          "Ombor hisobi: kirim, chiqim, ko'chirish, inventarizatsiya",
          "Xaridlar va ta'minotchilar bilan hisob-kitob",
          "Sotuv: buyurtma, hisob-faktura, jo'natma",
          "Mijozlar va qarzdorlik nazorati",
          "Rollar va kirish huquqlari",
          "Asosiy hisobotlar: qoldiq, aylanma, qarzdorlik",
          "Excel'dan ma'lumot ko'chirish",
          "Xodimlarni o'qitish va 6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Enterprise",
        tagline: "To'liq korxona boshqaruvi",
        price: "90 000 000",
        priceNote: "so'm",
        term: "6–10 oy",
        best: "Ishlab chiqarish, moliya va ko'p filialni bitta tizimga yig'ish",
        cta: "Enterprise'ni tanlash",
        featured: true,
        features: [
          "Barcha Core modullari",
          "Ishlab chiqarish: kalkulyatsiya, bosqichlar, xom ashyo sarfi, brak",
          "Tannarx va rentabellik hisobi",
          "Moliya: kassa, bank, byudjet, to'lov kalendari",
          "Ko'p ombor va ko'p filial bo'yicha bo'lish",
          "Kadrlar: shtat, davomat, ish haqi hisobi asoslari",
          "1C va bank-mijoz tizimlari bilan integratsiya",
          "Hujjatlarni avtomatik shakllantirish va tasdiqlash zanjiri",
          "Rahbar paneli: real vaqtdagi ko'rsatkichlar (KPI)",
          "Mobil qurilmaga moslashuv (ombor va dala xodimlari uchun)",
          "Texnik hujjatlar va kodni topshirish",
          "Xodimlarni o'qitish va 6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Holding",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Bir nechta yuridik shaxs, ishlab chiqarish majmuasi va murakkab integratsiya",
        cta: "Taklif so'rash",
        features: [
          "Bir nechta yuridik shaxs va konsolidatsiyalangan hisobot",
          "Ishlab chiqarish uskunalari va IoT ma'lumotlarini yig'ish",
          "B2B portal: dilerlar va ta'minotchilar uchun",
          "Sun'iy intellekt: talab bashorati va zaxira optimizatsiyasi",
          "Ma'lumotlarni o'z serveringizda joylashtirish (on-premise)",
          "Xavfsizlik auditi, audit jurnali va zaxira siyosati",
          "Bosqichma-bosqich migratsiya rejasi va parallel ishlash",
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
      "Bepul konsultatsiya va biznes-jarayon tahlili",
      "Modullarni prioritetlash: avval qaysi bo'lim ishga tushadi",
      "Jarayon xaritasi va texnik topshiriq",
      "Figma'da interfeys dizayni va prototip",
      "Mavjud ma'lumotlarni (Excel, 1C, eski dastur) ko'chirish",
      "Rollar va kirish huquqlari sozlamasi",
      "Server yoki bulutga o'rnatish va HTTPS himoyasi",
      "Zaxira nusxa (backup) tizimini sozlash",
      "Bo'limlar bo'yicha o'qitish sessiyalari va video-qo'llanma",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "ERP qanday joriy qilinadi",
    sub: "Bosqichma-bosqich: bir vaqtning o'zida butun korxonani to'xtatmaymiz.",
    steps: [
      {
        t: "Jarayon tahlili",
        time: "2–4 hafta",
        d: "Bo'lim boshliqlari bilan birga jarayonlarni chizamiz: material qayerdan kelib, qanday yo'l bosib, qanday hujjat bilan yopiladi.",
      },
      {
        t: "Modullarni prioritetlash",
        time: "1 hafta",
        d: "Eng og'riqli joy aniqlanadi va birinchi bo'lib shu modul ishga tushiriladi. Qolganlari yo'l xaritasiga yoziladi.",
      },
      {
        t: "Dizayn va prototip",
        time: "2–4 hafta",
        d: "Figma'da interfeys. Xodimlar sinab ko'radi — noqulaylik kod yozilmasdan tuzatiladi.",
      },
      {
        t: "Modullarni qurish",
        time: "2–6 oy",
        d: "Modullar navbat bilan ishlab chiqiladi va har biri alohida ishga tushiriladi. Integratsiyalar (1C, bank) ulanadi.",
      },
      {
        t: "Ma'lumot ko'chirish va parallel ishlash",
        time: "2–4 hafta",
        d: "Eski baza ko'chiriladi, bir muddat eski va yangi tizim parallel ishlaydi — raqamlar solishtiriladi.",
      },
      {
        t: "To'liq o'tish va kuzatuv",
        time: "davomiy",
        d: "Korxona to'liq yangi tizimga o'tadi. Birinchi oylarda foydalanish kuzatiladi va tuzatishlar kiritiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "ERP joriy qilish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "ERP tizim yaratish qancha turadi?",
        a: "Bizda narxlar 45 000 000 so'mdan boshlanadi — bu ombor, xaridlar va sotuv modullari bilan ishlaydigan yadro. Ishlab chiqarish, moliya, kadrlar va ko'p filial bilan to'liq versiya 90 000 000 so'm turadi. Holding, bir nechta yuridik shaxs yoki IoT integratsiyasi kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "ERP bilan CRM orasida farq nima?",
        a: "CRM mijoz va sotuv bilan ishlaydi: lidlar, voronka, bitimlar. ERP esa butun korxonani qamraydi: xarid, ombor, ishlab chiqarish, moliya va kadrlar. Ko'p korxona CRM'dan boshlaydi, keyin ERP'ga kengayadi — biz ikkalasini bitta tizim sifatida ham quramiz.",
      },
      {
        q: "Bizda 1C bor, ERP ham kerakmi?",
        a: "1C asosan buxgalteriya va soliq hisoboti uchun kuchli, lekin operativ boshqaruv (ombor harakati, ishlab chiqarish bosqichlari, ichki tasdiqlash) uchun ko'pincha noqulay. Biz ERP'ni 1C bilan bog'laymiz: operativ ish ERP'da, buxgalteriya esa 1C'da qoladi va ma'lumot avtomatik almashadi.",
      },
      {
        q: "Joriy qilish qancha vaqt oladi?",
        a: "Core moduli 3–5 oyda, to'liq Enterprise versiyasi 6–10 oyda ishga tushadi. Lekin siz birinchi natijani ancha erta ko'rasiz: modullar navbat bilan ishga tushiriladi, ya'ni ombor moduli tayyor bo'lishi bilan undan foydalanishni boshlaysiz.",
      },
      {
        q: "Ishlab chiqarish to'xtab qolmaydimi?",
        a: "Yo'q. Biz bir vaqtning o'zida hammasini almashtirmaymiz: modullar bosqichma-bosqich ishga tushadi, ma'lumot ko'chirilgandan keyin bir muddat eski va yangi tizim parallel ishlaydi. Faqat raqamlar mos kelgandan keyin to'liq o'tiladi.",
      },
      {
        q: "Xodimlar yangi tizimga o'rganadimi?",
        a: "Aynan shuning uchun interfeys prototipi bosqichida xodimlarning o'zi sinab ko'radi. Har bir bo'lim uchun alohida o'qitish sessiyasi va video-qo'llanma beriladi, birinchi oylarda esa foydalanish kuzatib boriladi.",
      },
      {
        q: "Ma'lumotlar qayerda saqlanadi?",
        a: "Siz tanlaysiz: bulut serverida yoki korxonaning o'z serverida (on-premise). Ishlab chiqarish korxonalari ko'pincha ikkinchisini tanlaydi. Ikkala holatda ham baza sizga tegishli va zaxira nusxa tizimi sozlanadi.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq korxonaga o'tadi. Kelajakda boshqa jamoa ham tizimni davom ettira oladi.",
      },
    ],
  },
  cta: {
    h: "Korxonangizni bitta tizimga yig'amizmi?",
    p: "Bepul konsultatsiyada jarayonlaringizni ko'rib chiqamiz, qaysi moduldan boshlash kerakligini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка и внедрение ERP — от 45 млн сум",
    description:
      "Разработка индивидуальной ERP-системы для предприятия от 45 млн сум. Склад, производство, финансы, закупки и HR в одной базе. Полная версия — 90 млн сум. Ташкент, интеграция с 1С.",
  },
  hero: {
    eyebrow: "ERP-система / Управление предприятием",
    h1: "Разработка ERP-системы — от 45 млн сум",
    lead:
      "Данные теряются между Excel, 1С и отдельными программами? ERP собирает предприятие в одну базу: от закупки до склада, от производства до продаж и финансов — каждая цифра вводится один раз и остаётся верной везде.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Интеграция с 1С и складскими системами",
      "Код и данные полностью ваши",
    ],
  },
  intro: {
    h: "Что такое ERP и что она даёт предприятию?",
    p: [
      "ERP (Enterprise Resource Planning) — система, управляющая всеми ресурсами предприятия. Если CRM работает только с клиентами и продажами, то ERP шире: закупки, склад, производство, финансы, кадры и отчётность ведутся связанно в одной базе данных.",
      "На многих предприятиях сегодня так: продажи в Excel, склад в тетради или отдельной программе, бухгалтерия в 1С, а производство — в голове у начальника цеха. В результате каждый отчёт собирается вручную, цифры не сходятся, а решения запаздывают. ERP закрывает именно этот разрыв.",
      "Innosoft Systems не продаёт «коробочную» ERP — мы разбираем реальные процессы вашего предприятия и строим систему под них. Модули запускаются поэтапно: сначала самое болезненное место (чаще склад или производство), затем остальные. Так производство не останавливается, а сотрудники осваивают систему постепенно.",
    ],
  },
  definition: {
    term: "Что такое ERP-система?",
    text:
      "ERP — система, объединяющая закупки, склад, производство, продажи, финансы и кадры предприятия в одной базе данных и управляющая ими как единым целым.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества ERP-системы",
    sub: "Почему выросшее предприятие отказывается от Excel и разрозненных программ:",
    items: [
      "Все отделы работают в одной базе",
      "Данные вводятся один раз",
      "Складские остатки верны в реальном времени",
      "Себестоимость считается точно",
      "Отчёты не собираются вручную",
      "Недостачи и хищения становятся видны",
      "Связывается с 1С и банком",
      "Руководитель видит показатели в любой момент",
      "Модули подключаются поэтапно",
      "Код и данные принадлежат предприятию",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Системы управления, которые мы построили",
    sub: "Каждая система с нуля: анализ процессов, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "suvmash-jsc", "uzfiltr"],
  },
  benefits: {
    eyebrow: "Зачем нужна",
    h: "Что ERP даёт предприятию",
    sub: "ERP — не программа, а способ управления. Ниже — что она решает конкретно.",
    items: [
      {
        t: "Единый источник правды",
        d: "Склад, продажи и бухгалтерия читают одну базу. Спор «у вас одна цифра, у нас другая» заканчивается.",
      },
      {
        t: "Точная себестоимость",
        d: "Сырьё, зарплата, энергия и логистика сводятся к единице продукции. Видно в цифрах, какой товар действительно прибылен.",
      },
      {
        t: "Контроль склада",
        d: "Остатки в реальном времени, быстрая инвентаризация, недостачи и излишние запасы сразу заметны.",
      },
      {
        t: "Планирование производства",
        d: "Заказ → сырьё → этапы → готовая продукция. Сроки и загрузка видны заранее, срывов меньше.",
      },
      {
        t: "Прозрачность для руководителя",
        d: "Панель управления: продажи, задолженность, склад, загрузка производства. Не нужно ждать отчёт.",
      },
      {
        t: "Готовность к росту",
        d: "Новый филиал, склад или направление подключаются к системе — не приходится возвращать процесс в Excel.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Каким предприятиям нужна ERP",
    sub: "Организациям, чьи процессы усложнились и больше не помещаются в Excel.",
    items: [
      {
        t: "Производственные предприятия",
        d: "Сырьё, рецептуры и калькуляции, этапы производства, брак и учёт готовой продукции.",
      },
      {
        t: "Оптовая торговля и дистрибуция",
        d: "Несколько складов, дилеры, индивидуальные цены, задолженность и контроль доставки.",
      },
      {
        t: "Строительство и монтаж",
        d: "Сметы по объектам, расход материалов, подрядчики и акты выполненных работ.",
      },
      {
        t: "Сельское хозяйство и переработка",
        d: "Сезонные закупки, хранение, переработка и отслеживание по партиям.",
      },
      {
        t: "Логистика и транспорт",
        d: "Автопарк, топливо, маршруты, ремонты и учёт затрат по рейсам.",
      },
      {
        t: "Сети с филиалами",
        d: "Перемещение товара между филиалами, централизованная ценовая политика и единая отчётность.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость ERP-системы — 3 тарифа",
    sub: "Цены открытые и разовые. Ежемесячная плата за пользователей не берётся.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа процессов и зависит от списка модулей и интеграций. Оплата поэтапная, по модулям. Расходы на сервер или облако оплачиваются провайдеру отдельно.",
    tiers: [
      {
        name: "Core",
        tagline: "Модуль склада и продаж",
        price: "45 000 000",
        priceNote: "сум",
        term: "3–5 месяцев",
        best: "Уйти из Excel и навести порядок на складе и в продажах",
        cta: "Выбрать Core",
        features: [
          "Анализ процессов и приоритизация модулей",
          "Номенклатура, категории и единицы измерения",
          "Складской учёт: приход, расход, перемещение, инвентаризация",
          "Закупки и расчёты с поставщиками",
          "Продажи: заказ, счёт-фактура, отгрузка",
          "Клиенты и контроль задолженности",
          "Роли и права доступа",
          "Базовые отчёты: остатки, обороты, задолженность",
          "Перенос данных из Excel",
          "Обучение сотрудников и 6 месяцев техподдержки",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Полное управление предприятием",
        price: "90 000 000",
        priceNote: "сум",
        term: "6–10 месяцев",
        best: "Собрать производство, финансы и филиалы в одну систему",
        cta: "Выбрать Enterprise",
        featured: true,
        features: [
          "Все модули Core",
          "Производство: калькуляция, этапы, расход сырья, брак",
          "Расчёт себестоимости и рентабельности",
          "Финансы: касса, банк, бюджет, платёжный календарь",
          "Разделение по нескольким складам и филиалам",
          "Кадры: штат, посещаемость, основа расчёта зарплаты",
          "Интеграция с 1С и системами банк-клиент",
          "Автоматическое формирование документов и цепочка согласования",
          "Панель руководителя: показатели (KPI) в реальном времени",
          "Адаптация под мобильные (для склада и выездных сотрудников)",
          "Техническая документация и передача кода",
          "Обучение сотрудников и 6 месяцев техподдержки",
        ],
      },
      {
        name: "Holding",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Нескольким юрлицам, производственным комплексам и сложным интеграциям",
        cta: "Запросить предложение",
        features: [
          "Несколько юридических лиц и консолидированная отчётность",
          "Сбор данных с производственного оборудования и IoT",
          "B2B-портал для дилеров и поставщиков",
          "Искусственный интеллект: прогноз спроса и оптимизация запасов",
          "Размещение данных на вашем сервере (on-premise)",
          "Аудит безопасности, журнал аудита и политика резервных копий",
          "План поэтапной миграции и параллельной работы",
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
      "Бесплатная консультация и анализ бизнес-процессов",
      "Приоритизация модулей: какой отдел запускается первым",
      "Карта процессов и техническое задание",
      "Дизайн интерфейса и прототип в Figma",
      "Перенос существующих данных (Excel, 1С, старая программа)",
      "Настройка ролей и прав доступа",
      "Установка на сервер или в облако и защита HTTPS",
      "Настройка системы резервного копирования",
      "Обучающие сессии по отделам и видеоинструкция",
      "Git-репозиторий и полное владение кодом на вашей стороне",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как внедряется ERP",
    sub: "Поэтапно: мы не останавливаем всё предприятие разом.",
    steps: [
      {
        t: "Анализ процессов",
        time: "2–4 недели",
        d: "Вместе с руководителями отделов описываем процессы: откуда приходит материал, какой путь проходит и каким документом закрывается.",
      },
      {
        t: "Приоритизация модулей",
        time: "1 неделя",
        d: "Определяем самое болезненное место и запускаем этот модуль первым. Остальные попадают в дорожную карту.",
      },
      {
        t: "Дизайн и прототип",
        time: "2–4 недели",
        d: "Интерфейс в Figma. Сотрудники пробуют — неудобства правятся до написания кода.",
      },
      {
        t: "Разработка модулей",
        time: "2–6 месяцев",
        d: "Модули разрабатываются по очереди и запускаются отдельно. Подключаются интеграции (1С, банк).",
      },
      {
        t: "Миграция и параллельная работа",
        time: "2–4 недели",
        d: "Переносим старую базу, какое-то время старая и новая системы работают параллельно — цифры сверяются.",
      },
      {
        t: "Полный переход и сопровождение",
        time: "постоянно",
        d: "Предприятие полностью переходит на новую систему. В первые месяцы наблюдаем за использованием и вносим правки.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о внедрении ERP.",
    items: [
      {
        q: "Сколько стоит разработка ERP-системы?",
        a: "У нас цены начинаются от 45 000 000 сум — это ядро с модулями склада, закупок и продаж. Полная версия с производством, финансами, кадрами и филиалами стоит 90 000 000 сум. Для холдинга, нескольких юрлиц или интеграции с IoT цена определяется по договору.",
      },
      {
        q: "Чем ERP отличается от CRM?",
        a: "CRM работает с клиентами и продажами: лиды, воронка, сделки. ERP охватывает всё предприятие: закупки, склад, производство, финансы и кадры. Многие начинают с CRM и позже расширяются до ERP — мы строим их и как единую систему.",
      },
      {
        q: "У нас есть 1С — ERP тоже нужна?",
        a: "1С сильна в бухгалтерии и налоговой отчётности, но для оперативного управления (движение по складу, этапы производства, внутренние согласования) часто неудобна. Мы связываем ERP с 1С: оперативная работа идёт в ERP, бухгалтерия остаётся в 1С, данные обмениваются автоматически.",
      },
      {
        q: "Сколько времени занимает внедрение?",
        a: "Модуль Core запускается за 3–5 месяцев, полная версия Enterprise — за 6–10 месяцев. Но первый результат вы увидите заметно раньше: модули запускаются по очереди, и складским модулем можно пользоваться сразу после его готовности.",
      },
      {
        q: "Не остановится ли производство?",
        a: "Нет. Мы не меняем всё одновременно: модули запускаются поэтапно, а после переноса данных старая и новая системы какое-то время работают параллельно. Полный переход происходит только после сверки цифр.",
      },
      {
        q: "Освоят ли сотрудники новую систему?",
        a: "Именно поэтому сотрудники сами пробуют интерфейс ещё на стадии прототипа. Для каждого отдела проводится отдельная обучающая сессия, выдаётся видеоинструкция, а в первые месяцы использование сопровождается.",
      },
      {
        q: "Где хранятся данные?",
        a: "Выбираете вы: облачный сервер или собственный сервер предприятия (on-premise). Производственные компании чаще выбирают второе. В обоих случаях база принадлежит вам и настраивается резервное копирование.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, при сдаче весь код, документация и доступы полностью переходят предприятию. В будущем систему сможет развивать и другая команда.",
      },
    ],
  },
  cta: {
    h: "Соберём предприятие в одну систему?",
    p: "На бесплатной консультации разберём ваши процессы, скажем, с какого модуля начать, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "ERP system development — from 45M UZS",
    description:
      "Custom ERP system development for your enterprise from 45M UZS. Warehouse, production, finance, purchasing and HR in one database. Full version — 90M UZS. Tashkent, 1C integration.",
  },
  hero: {
    eyebrow: "ERP system / Enterprise management",
    h1: "ERP system development — from 45M UZS",
    lead:
      "Losing data between Excel, 1C and separate programs? An ERP brings the whole enterprise into one database: from purchasing to warehouse, from production to sales and finance — every figure is entered once and stays correct everywhere.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Integration with 1C and warehouse systems",
      "Code and data fully yours",
    ],
  },
  intro: {
    h: "What is an ERP system and what does it give an enterprise?",
    p: [
      "ERP (Enterprise Resource Planning) manages all of a company's resources in one system. Where a CRM handles only customers and sales, an ERP goes wider: purchasing, warehouse, production, finance, HR and reporting are all connected in a single database.",
      "In many enterprises the picture today is this: sales in Excel, stock in a notebook or a separate program, accounting in 1C, and production in the shop manager's head. Every report is assembled by hand, the numbers disagree and decisions arrive late. An ERP closes exactly that gap.",
      "Innosoft Systems does not sell boxed ERP — we study your real processes and build the system around them. Modules go live in stages: first the most painful area (usually warehouse or production), then the rest. That way production never stops and staff adapt gradually.",
    ],
  },
  definition: {
    term: "What is an ERP system?",
    text:
      "An ERP is a system that unites an enterprise's purchasing, warehouse, production, sales, finance and HR processes in a single database and manages them as one whole.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of an ERP system",
    sub: "Why a grown enterprise abandons Excel and scattered programs:",
    items: [
      "Every department works in one database",
      "Data is entered once",
      "Stock levels are correct in real time",
      "Unit costs are calculated accurately",
      "Reports are not assembled by hand",
      "Shortages and losses become visible",
      "Connects to 1C and banking systems",
      "Management sees the numbers at any moment",
      "Modules are connected in stages",
      "The code and data belong to the enterprise",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Management systems we have built",
    sub: "Every system from scratch: process analysis, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["logistatrans-app", "suvmash-jsc", "uzfiltr"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What an ERP does for an enterprise",
    sub: "An ERP is not software — it is a way of running the business. Here is what it solves.",
    items: [
      {
        t: "A single source of truth",
        d: "Warehouse, sales and accounting read the same database. The argument about whose number is right simply ends.",
      },
      {
        t: "Accurate unit costs",
        d: "Materials, wages, energy and logistics are attributed per product. Which lines are genuinely profitable becomes visible in numbers.",
      },
      {
        t: "Stock control",
        d: "Real-time balances, fast stocktaking, and shortages or excess inventory that stand out immediately.",
      },
      {
        t: "Production planning",
        d: "Order → materials → stages → finished goods. Deadlines and capacity are visible in advance, so delays fall.",
      },
      {
        t: "Transparency for management",
        d: "A dashboard with sales, receivables, stock and production load. No waiting for someone to compile a report.",
      },
      {
        t: "Ready for growth",
        d: "New branches, warehouses or product lines plug into the system — no going back to Excel.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which enterprises need an ERP",
    sub: "Organisations whose processes have outgrown spreadsheets.",
    items: [
      {
        t: "Manufacturing",
        d: "Materials, recipes and costing, production stages, defects and finished-goods accounting.",
      },
      {
        t: "Wholesale and distribution",
        d: "Multiple warehouses, dealers, individual pricing, receivables and delivery control.",
      },
      {
        t: "Construction and installation",
        d: "Budgets per site, material consumption, subcontractors and completion certificates.",
      },
      {
        t: "Agriculture and processing",
        d: "Seasonal purchasing, storage, processing and batch traceability.",
      },
      {
        t: "Logistics and transport",
        d: "Fleet, fuel, routes, maintenance and cost accounting per trip.",
      },
      {
        t: "Branch networks",
        d: "Stock movement between branches, central pricing policy and unified reporting.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "ERP system price — three plans",
    sub: "Pricing is transparent and one-off. There is no monthly charge per user.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free process analysis and depends on the modules and integrations. Payment is staged by module. Server or cloud costs are paid to the provider separately.",
    tiers: [
      {
        name: "Core",
        tagline: "Warehouse and sales modules",
        price: "45,000,000",
        priceNote: "UZS and up",
        term: "3–5 months",
        best: "Leaving Excel behind and bringing order to stock and sales",
        cta: "Choose Core",
        features: [
          "Process analysis and module prioritisation",
          "Item master, categories and units of measure",
          "Warehouse accounting: receipts, issues, transfers, stocktaking",
          "Purchasing and supplier settlements",
          "Sales: orders, invoices, shipments",
          "Customers and receivables control",
          "Roles and access rights",
          "Core reports: balances, turnover, receivables",
          "Data migration from Excel",
          "Staff training and 6 months of technical support",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Full enterprise management",
        price: "90,000,000",
        priceNote: "UZS",
        term: "6–10 months",
        best: "Bringing production, finance and branches into one system",
        cta: "Choose Enterprise",
        featured: true,
        features: [
          "All Core modules",
          "Production: costing, stages, material consumption, defects",
          "Unit cost and profitability calculation",
          "Finance: cash, bank, budgets, payment calendar",
          "Separation across multiple warehouses and branches",
          "HR: headcount, attendance, payroll basics",
          "Integration with 1C and bank-client systems",
          "Automatic document generation and approval chains",
          "Management dashboard with real-time KPIs",
          "Mobile adaptation for warehouse and field staff",
          "Technical documentation and code handover",
          "Staff training and 6 months of technical support",
        ],
      },
      {
        name: "Holding",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Multiple legal entities, production complexes and complex integrations",
        cta: "Request a quote",
        features: [
          "Multiple legal entities and consolidated reporting",
          "Data capture from production equipment and IoT",
          "B2B portal for dealers and suppliers",
          "AI: demand forecasting and inventory optimisation",
          "On-premise data hosting on your own servers",
          "Security audit, audit log and backup policy",
          "A staged migration plan with parallel running",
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
      "Free consultation and business process analysis",
      "Module prioritisation: which department goes live first",
      "A process map and technical brief",
      "Interface design and a prototype in Figma",
      "Migration of existing data (Excel, 1C, legacy software)",
      "Roles and access rights configuration",
      "Server or cloud deployment with HTTPS protection",
      "Backup system configuration",
      "Training sessions per department and a video guide",
      "A Git repository with full code ownership on your side",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How an ERP is implemented",
    sub: "In stages — we never halt the whole enterprise at once.",
    steps: [
      {
        t: "Process analysis",
        time: "2–4 weeks",
        d: "With your department heads we map the processes: where material comes from, what path it takes and which document closes it.",
      },
      {
        t: "Module prioritisation",
        time: "1 week",
        d: "We identify the most painful area and launch that module first. The rest goes on the roadmap.",
      },
      {
        t: "Design and prototype",
        time: "2–4 weeks",
        d: "The interface in Figma. Staff try it, and anything awkward is fixed before code is written.",
      },
      {
        t: "Building modules",
        time: "2–6 months",
        d: "Modules are developed in turn and launched separately. Integrations (1C, banking) are connected.",
      },
      {
        t: "Migration and parallel running",
        time: "2–4 weeks",
        d: "The old database is migrated and both systems run in parallel for a period while the numbers are reconciled.",
      },
      {
        t: "Full cutover and follow-up",
        time: "ongoing",
        d: "The enterprise moves fully to the new system. In the first months we monitor usage and make adjustments.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about ERP implementation.",
    items: [
      {
        q: "How much does ERP development cost?",
        a: "Our pricing starts at 45,000,000 UZS — a core with warehouse, purchasing and sales modules. The full version with production, finance, HR and branches costs 90,000,000 UZS. For holdings, multiple legal entities or IoT integration the price is agreed per project.",
      },
      {
        q: "How does an ERP differ from a CRM?",
        a: "A CRM handles customers and sales: leads, pipeline, deals. An ERP covers the whole enterprise: purchasing, warehouse, production, finance and HR. Many companies start with a CRM and expand into an ERP later — we also build the two as a single system.",
      },
      {
        q: "We already use 1C — do we still need an ERP?",
        a: "1C is strong for accounting and tax reporting but often awkward for operational management (stock movements, production stages, internal approvals). We connect the ERP to 1C: operations run in the ERP, accounting stays in 1C, and data is exchanged automatically.",
      },
      {
        q: "How long does implementation take?",
        a: "The Core module goes live in 3–5 months and the full Enterprise version in 6–10 months. You see results much earlier, though: modules launch in sequence, so the warehouse module can be used as soon as it is ready.",
      },
      {
        q: "Will production have to stop?",
        a: "No. We do not swap everything at once: modules go live in stages, and after migration the old and new systems run in parallel for a period. Full cutover happens only once the numbers reconcile.",
      },
      {
        q: "Will staff adopt the new system?",
        a: "That is why staff try the interface at the prototype stage. Each department gets its own training session and a video guide, and usage is supported closely in the first months.",
      },
      {
        q: "Where is the data stored?",
        a: "You choose: a cloud server or your own on-premise server. Manufacturers usually choose the latter. In both cases the database is yours and backups are configured.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository, and on delivery all code, documentation and access transfer fully to the enterprise. Another team can develop the system later.",
      },
    ],
  },
  cta: {
    h: "Shall we bring your enterprise into one system?",
    p: "In a free consultation we review your processes, tell you which module to start with and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const ERP_SYSTEM: Record<Locale, ServiceContent> = { uz, ru, en };
