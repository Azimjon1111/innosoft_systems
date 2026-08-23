import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Maxsus dasturiy ta'minot" xizmat sahifasi.
 * SEO: "dasturiy ta'minot ishlab chiqish", "maxsus dastur yaratish",
 * "buyurtma asosida dastur", "individual dastur", "dastur yaratish narxi",
 * "software development Uzbekistan".
 */

const uz: ServiceContent = {
  meta: {
    title: "Dasturiy ta'minot ishlab chiqish — 30 mln so'mdan",
    description:
      "Buyurtma asosida individual dasturiy ta'minot ishlab chiqish 30 mln so'mdan. Tayyor dasturga sig'mayotgan jarayonlar uchun. To'liq yechim — 60 mln so'm. Kod va huquqlar to'liq sizniki.",
  },
  hero: {
    eyebrow: "Maxsus dasturiy ta'minot",
    h1: "Dasturiy ta'minot ishlab chiqish — 30 mln so'mdan",
    lead:
      "Bozorda mos dastur topilmayaptimi yoki bor dasturlar sizning ishingizga «yarim mos» keladimi? Biz jarayoningizni o'rganib, aynan shu vazifa uchun dastur yozamiz — ortiqchasisiz, cheklovsiz va kodni sizga topshirgan holda.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Kod va huquqlar to'liq sizniki",
      "6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  intro: {
    h: "Maxsus dasturiy ta'minot nima va u qachon kerak bo'ladi?",
    p: [
      "Maxsus (individual) dasturiy ta'minot — bu tayyor mahsulotni sozlash emas, aniq bir vazifa uchun noldan yoziladigan dastur. U sizning ish tartibingizni takrorlaydi: qanday hisob-kitob qilasiz, qanday tasdiqlash zanjiri bor, qanday hujjat chiqadi, kim nimani ko'radi.",
      "Tayyor dasturlar universal bo'lgani uchun ko'p hollarda yetarli. Lekin uchta holatda ular ishlamaydi: jarayoningiz bozordagi hech bir dasturga o'xshamaydi; bir necha dastur orasida qo'lda ko'chirish qilib yuribsiz; yoki tayyor dastur uchun to'lov va cheklovlar o'sib ketgan. Aynan shu holatlarda maxsus dastur arzonroq va qulayroq bo'ladi.",
      "Innosoft Systems maxsus dasturni ish quroli sifatida quradi: chiroyli, lekin ortiqcha funksiyalarsiz. Loyiha boshida qaysi vazifa hal qilinishi kerakligini yozma kelishib olamiz, keyin bosqichma-bosqich ishlab chiqamiz. Kod, hujjatlar va barcha huquqlar topshirishda to'liq sizga o'tadi.",
    ],
  },
  definition: {
    term: "Maxsus dasturiy ta'minot nima?",
    text:
      "Maxsus dasturiy ta'minot — tayyor mahsulotni sozlash emas, kompaniyaning aniq vazifasi va ish tartibi uchun noldan ishlab chiqiladigan, kodi buyurtmachiga tegishli dastur.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Maxsus dasturning afzalliklari",
    sub: "Nima uchun kompaniyalar tayyor dasturdan o'zinikiga o'tadi:",
    items: [
      "Aynan sizning vazifangiz uchun",
      "Ortiqcha funksiya va chalkashlik yo'q",
      "Foydalanuvchi soni cheklanmaydi",
      "Oylik litsenziya to'lovi yo'q",
      "Mavjud tizimlar bilan bog'lanadi",
      "Kod va ma'lumot sizniki",
      "Istalgan vaqtda o'zgartiriladi",
      "Boshqa jamoa ham davom ettira oladi",
      "Ma'lumot chet el serverida emas",
      "Bosqichma-bosqich ishga tushadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz yozgan dasturlar",
    sub: "Har bir loyiha noldan: vazifa tahlili, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Maxsus dastur nima beradi?",
    sub: "Dastur — xarajat emas, ish usulingizni tezlashtiradigan vosita.",
    items: [
      {
        t: "Jarayonga to'liq mos",
        d: "Tayyor dasturda ishlaganda odam «dasturga moslashadi». Maxsus dasturda esa aksincha — dastur odamning ishiga moslashadi.",
      },
      {
        t: "Ortiqcha narsa yo'q",
        d: "Xodim faqat o'ziga kerakli ekran va tugmani ko'radi. O'rganish tez, xato kam.",
      },
      {
        t: "Litsenziya to'lovi yo'q",
        d: "Foydalanuvchi qo'shilgani uchun oylik to'lamaysiz. Jamoa o'sgan sari tejamkorlik ortadi.",
      },
      {
        t: "Bog'liqlik yo'q",
        d: "Kod va hujjatlar sizda. Vendorning narx siyosati yoki mahsulotni yopishi sizga ta'sir qilmaydi.",
      },
      {
        t: "Integratsiya cheklanmaydi",
        d: "1C, bank, davlat portallari, marketpleys va uskunalar bilan bog'lash — imkoniyat vendorga emas, vazifaga bog'liq.",
      },
      {
        t: "Cheksiz rivojlanadi",
        d: "Yangi talab paydo bo'lganda dastur o'zgartiriladi. «Bunday funksiya yo'q» degan javob bo'lmaydi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa vazifalar uchun maxsus dastur yoziladi",
    sub: "Tayyor mahsulotga sig'magan yoki bozorda umuman mavjud bo'lmagan yechimlar.",
    items: [
      {
        t: "Ichki boshqaruv tizimlari",
        d: "Kompaniyaning o'ziga xos hisob, nazorat va tasdiqlash jarayonlari uchun portal.",
      },
      {
        t: "Hisob-kitob va kalkulyatorlar",
        d: "Murakkab narx, smeta yoki tarif hisoblagichi — o'z formulalaringiz bo'yicha.",
      },
      {
        t: "Uskuna va qurilmalar bilan ishlash",
        d: "Skaner, tarozi, terminal, ishlab chiqarish stanogi yoki IoT sensorlaridan ma'lumot yig'ish.",
      },
      {
        t: "Portal va shaxsiy kabinetlar",
        d: "Mijozlar, dilerlar, hamkorlar yoki xodimlar uchun alohida kirish va funksional.",
      },
      {
        t: "Tizimlar orasidagi integratsiya",
        d: "Bir necha dastur o'rtasida ma'lumot almashinuvi va ularni bitta interfeysga yig'ish.",
      },
      {
        t: "Davlat talablariga moslashtirish",
        d: "Hisobot shakllari, elektron hujjat va soliq talablariga mos maxsus modullar.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Dasturiy ta'minot narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Litsenziya yoki foydalanuvchi uchun oylik to'lov yo'q.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul tahlil va texnik topshiriq kelishilgandan keyin tasdiqlanadi. To'lov bosqichma-bosqich (sprintlar bo'yicha). Server yoki bulut xarajati alohida to'lanadi.",
    tiers: [
      {
        name: "Modul",
        tagline: "Bitta aniq vazifa uchun dastur",
        price: "30 000 000",
        priceNote: "so'mdan",
        term: "2–4 oy",
        best: "Bitta jarayonni yoki hisob-kitobni to'liq yopadigan yechim",
        cta: "Modul'ni tanlash",
        features: [
          "Vazifa tahlili va texnik topshiriq",
          "Bitta asosiy jarayonni to'liq qamrab olish",
          "Ma'lumotlar bazasi va veb-interfeys",
          "Rollar va kirish huquqlari",
          "Hujjat va hisobotlarni shakllantirish",
          "Bitta tashqi tizim bilan integratsiya (1C, sayt yoki Telegram)",
          "Ma'lumotlarni ko'chirish (Excel yoki eski dastur)",
          "Texnik hujjatlar va kodni topshirish",
          "Xodimlarni o'qitish",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Platforma",
        tagline: "Bir necha modulli tizim",
        price: "60 000 000",
        priceNote: "so'm",
        term: "4–8 oy",
        best: "Bir necha bo'lim ishlaydigan, integratsiyalari ko'p tizim",
        cta: "Platforma'ni tanlash",
        featured: true,
        features: [
          "Barcha Modul imkoniyatlari",
          "3–6 ta bog'liq modul va yagona ma'lumotlar bazasi",
          "Shaxsiy kabinetlar (mijoz, hamkor yoki xodim uchun)",
          "Tasdiqlash zanjirlari va avtomatik qoidalar",
          "Bir nechta tashqi tizim bilan integratsiya",
          "Boshqaruv paneli va kengaytirilgan hisobotlar",
          "Mobil qurilmaga to'liq moslashuv yoki PWA",
          "Fayl va hujjatlar arxivi",
          "Yuklama uchun infratuzilma (monitoring, zaxira nusxa, CI/CD)",
          "Bosqichma-bosqich ishga tushirish rejasi",
          "Bo'limlar bo'yicha o'qitish va 6 oylik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Individual",
        tagline: "Murakkab yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Uskuna, sun'iy intellekt yoki yuqori yuklama talab qiladigan loyihalar",
        cta: "Taklif so'rash",
        features: [
          "Uskuna va IoT qurilmalari bilan ishlash",
          "Mobil ilova (iOS / Android) va veb bitta API'da",
          "Sun'iy intellekt modullari (tahlil, bashorat, hujjat o'qish)",
          "Mikroservis arxitekturasi va yuqori yuklamaga tayyorlash",
          "On-premise o'rnatish va yopiq tarmoqda ishlash",
          "Xavfsizlik auditi va audit jurnali",
          "Doimiy mahsulot jamoasi (dedicated team) modeli",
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
      "Bepul konsultatsiya va vazifa tahlili",
      "Yozma texnik topshiriq — narx va muddat shunga asoslanadi",
      "Ma'lumotlar bazasi va arxitektura loyihasi",
      "Figma'da interfeys dizayni va prototip",
      "Mavjud ma'lumotlarni ko'chirish",
      "Rollar va kirish huquqlari sozlamasi",
      "Server yoki bulutga o'rnatish va HTTPS himoyasi",
      "Zaxira nusxa (backup) tizimini sozlash",
      "Texnik hujjat, o'qitish sessiyasi va video-qo'llanma",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Dastur qanday ishlab chiqiladi",
    sub: "Sprintlar bo'yicha ishlaymiz — har 2 haftada ishlaydigan natijani ko'rasiz.",
    steps: [
      {
        t: "Vazifa tahlili",
        time: "1–2 hafta",
        d: "Muammoni va uni kim, qanday hal qilayotganini o'rganamiz. Dastur nimani yopishi kerakligini aniq belgilaymiz.",
      },
      {
        t: "Texnik topshiriq",
        time: "3–7 kun",
        d: "Funksiyalar, rollar, integratsiyalar va hisobotlar yozma tasdiqlanadi. Narx va muddat shu hujjatga bog'lanadi.",
      },
      {
        t: "Dizayn va prototip",
        time: "1–3 hafta",
        d: "Figma'da interfeys. Foydalanuvchilar sinab ko'radi — noqulaylik kod yozilmasdan tuzatiladi.",
      },
      {
        t: "Sprintlar bo'yicha dasturlash",
        time: "1–6 oy",
        d: "Har 2 haftada ishlaydigan versiya. Siz sinaysiz, fikr bildirasiz, keyingi sprint shunga qarab rejalashtiriladi.",
      },
      {
        t: "Sinov va ma'lumot ko'chirish",
        time: "1–3 hafta",
        d: "Yuklama, xavfsizlik va integratsiyalar sinovdan o'tkaziladi, eski ma'lumot ko'chiriladi.",
      },
      {
        t: "Ishga tushirish va topshirish",
        time: "1–2 hafta",
        d: "Dastur ishga tushiriladi, xodimlar o'qitiladi, kod va hujjatlar to'liq sizga topshiriladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Maxsus dasturiy ta'minot bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Dasturiy ta'minot ishlab chiqish qancha turadi?",
        a: "Bizda narxlar 30 000 000 so'mdan boshlanadi — bu bitta aniq jarayonni to'liq yopadigan dastur: ma'lumotlar bazasi, veb-interfeys, rollar, hujjatlar va bitta integratsiya. Bir necha modulli platforma (shaxsiy kabinetlar, tasdiqlash zanjirlari, ko'p integratsiya) 60 000 000 so'm turadi. Uskuna, AI yoki yuqori yuklama kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Tayyor dastur olganim arzonroq emasmi?",
        a: "Ko'pincha ha — va biz shuni ochiq aytamiz. Agar bozordagi mahsulot vazifangizni 80–90% yopsa, uni olish to'g'ri qaror. Maxsus dastur uchta holatda oqlanadi: jarayoningiz noyob bo'lsa; bir necha dastur orasida qo'lda ko'chirish qilsangiz; yoki litsenziya to'lovi va cheklovlar o'sib ketgan bo'lsa.",
      },
      {
        q: "Dastur necha vaqtda tayyor bo'ladi?",
        a: "Modul tarifi 2–4 oyda, Platforma tarifi 4–8 oyda topshiriladi. Sprintlar bo'yicha ishlaganimiz uchun birinchi ishlaydigan versiyani 3–4 hafta ichida ko'ra boshlaysiz.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi. Bizga bog'lanib qolmaysiz — kelajakda boshqa jamoa ham davom ettira oladi.",
      },
      {
        q: "Mavjud dasturlarimiz bilan bog'lash mumkinmi?",
        a: "Ha. 1C, buxgalteriya tizimi, bank-mijoz, sayt, Telegram, marketpleys va davlat portallari bilan integratsiya odatiy vazifalarimiz. Qaysi tizimda API bor-yo'qligini tahlil bosqichida tekshiramiz.",
      },
      {
        q: "Narx nima uchun o'zgarishi mumkin?",
        a: "Narx yozma texnik topshiriqqa bog'lanadi. Agar loyiha davomida yangi talab qo'shilsa, uni alohida baholaymiz va siz qaror qilasiz. Kelishilgan doira ichidagi ishlar uchun qo'shimcha to'lov bo'lmaydi.",
      },
      {
        q: "Loyiha davomida talab o'zgarsa nima bo'ladi?",
        a: "Bu normal holat. Sprintlar bo'yicha ishlaganimiz uchun har 2 haftada yo'nalishni tuzatish mumkin — qolgan ishlar ro'yxati qayta prioritetlanadi.",
      },
      {
        q: "Kafolat bormi?",
        a: "Ha. Topshirilgandan keyin 6 oy davomida texnik qo'llab-quvvatlash beriladi: kelishilgan doiradagi xatolar bepul tuzatiladi. Keyingi rivojlantirish alohida kelishiladi.",
      },
    ],
  },
  cta: {
    h: "Vazifangizni muhokama qilamizmi?",
    p: "Bepul konsultatsiyada vazifangizni tahlil qilamiz va ochiq aytamiz: tayyor mahsulot yetarlimi yoki maxsus dastur kerakmi. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка программного обеспечения — от 30 млн сум",
    description:
      "Разработка индивидуального программного обеспечения на заказ от 30 млн сум. Для процессов, которые не помещаются в готовые продукты. Полное решение — 60 млн сум. Код полностью ваш.",
  },
  hero: {
    eyebrow: "Индивидуальное ПО",
    h1: "Разработка программного обеспечения — от 30 млн сум",
    lead:
      "Не находите подходящую программу, а существующие подходят вам «наполовину»? Мы разбираем ваш процесс и пишем программу именно под эту задачу — без лишнего, без ограничений и с передачей кода вам.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Код и права полностью ваши",
      "6 месяцев техподдержки",
    ],
  },
  intro: {
    h: "Что такое индивидуальное ПО и когда оно нужно?",
    p: [
      "Индивидуальное программное обеспечение — это не настройка готового продукта, а программа, написанная с нуля под конкретную задачу. Она повторяет ваш порядок работы: как вы считаете, какая цепочка согласования, какой документ получается на выходе, кто что видит.",
      "Готовые программы универсальны, и часто их достаточно. Но в трёх случаях они не работают: ваш процесс не похож ни на одну программу на рынке; вы вручную переносите данные между несколькими программами; или плата за лицензии и ограничения выросли слишком сильно. Именно тогда индивидуальное ПО оказывается дешевле и удобнее.",
      "Innosoft Systems делает индивидуальную программу рабочим инструментом: аккуратно, но без лишних функций. В начале проекта письменно фиксируем, какую задачу нужно закрыть, и разрабатываем поэтапно. Код, документация и все права при сдаче полностью переходят к вам.",
    ],
  },
  definition: {
    term: "Что такое индивидуальное ПО?",
    text:
      "Индивидуальное программное обеспечение — программа, разработанная с нуля под конкретную задачу и порядок работы компании, а не настроенная из готового продукта; код принадлежит заказчику.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества индивидуального ПО",
    sub: "Почему компании переходят с готовых программ на собственные:",
    items: [
      "Точно под вашу задачу",
      "Нет лишних функций и путаницы",
      "Количество пользователей не ограничено",
      "Нет ежемесячной платы за лицензию",
      "Связывается с существующими системами",
      "Код и данные принадлежат вам",
      "Меняется в любой момент",
      "Проект может продолжить другая команда",
      "Данные не на зарубежном сервере",
      "Запускается поэтапно",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Программы, которые мы написали",
    sub: "Каждый проект с нуля: анализ задачи, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Зачем нужно",
    h: "Что даёт индивидуальная программа",
    sub: "Программа — не расход, а инструмент, ускоряющий вашу работу.",
    items: [
      {
        t: "Полное соответствие процессу",
        d: "В готовой программе человек подстраивается под софт. В индивидуальной наоборот — софт подстраивается под работу человека.",
      },
      {
        t: "Ничего лишнего",
        d: "Сотрудник видит только нужные экраны и кнопки. Освоение быстрое, ошибок меньше.",
      },
      {
        t: "Нет платы за лицензии",
        d: "Вы не платите ежемесячно за каждого пользователя. Чем больше команда, тем заметнее экономия.",
      },
      {
        t: "Нет зависимости от вендора",
        d: "Код и документация у вас. Изменение цен или закрытие продукта поставщиком вас не затрагивает.",
      },
      {
        t: "Интеграции без ограничений",
        d: "Связка с 1С, банком, госпорталами, маркетплейсами и оборудованием зависит от задачи, а не от разрешения вендора.",
      },
      {
        t: "Развивается без предела",
        d: "Появилось новое требование — программа меняется. Ответа «такой функции нет» не бывает.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Под какие задачи пишут индивидуальное ПО",
    sub: "Решения, которые не помещаются в готовый продукт или которых на рынке просто нет.",
    items: [
      {
        t: "Внутренние системы управления",
        d: "Портал под собственные процессы учёта, контроля и согласования компании.",
      },
      {
        t: "Расчёты и калькуляторы",
        d: "Сложный расчёт цены, сметы или тарифа — по вашим собственным формулам.",
      },
      {
        t: "Работа с оборудованием",
        d: "Сбор данных со сканеров, весов, терминалов, производственных станков или IoT-датчиков.",
      },
      {
        t: "Порталы и личные кабинеты",
        d: "Отдельный вход и функционал для клиентов, дилеров, партнёров или сотрудников.",
      },
      {
        t: "Интеграция между системами",
        d: "Обмен данными между несколькими программами и сведение их в один интерфейс.",
      },
      {
        t: "Соответствие требованиям государства",
        d: "Специальные модули под формы отчётности, электронный документооборот и налоговые требования.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость разработки ПО — 3 тарифа",
    sub: "Цены открытые и разовые. Ежемесячной платы за лицензии или пользователей нет.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа и согласования технического задания. Оплата поэтапная (по спринтам). Расходы на сервер или облако оплачиваются отдельно.",
    tiers: [
      {
        name: "Модуль",
        tagline: "Программа под одну задачу",
        price: "30 000 000",
        priceNote: "сум",
        term: "2–4 месяца",
        best: "Решение, полностью закрывающее один процесс или расчёт",
        cta: "Выбрать Модуль",
        features: [
          "Анализ задачи и техническое задание",
          "Полный охват одного основного процесса",
          "База данных и веб-интерфейс",
          "Роли и права доступа",
          "Формирование документов и отчётов",
          "Интеграция с одной внешней системой (1С, сайт или Telegram)",
          "Перенос данных (Excel или старая программа)",
          "Техническая документация и передача кода",
          "Обучение сотрудников",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Платформа",
        tagline: "Система из нескольких модулей",
        price: "60 000 000",
        priceNote: "сум",
        term: "4–8 месяцев",
        best: "Системе, в которой работает несколько отделов и много интеграций",
        cta: "Выбрать Платформу",
        featured: true,
        features: [
          "Все возможности Модуля",
          "3–6 связанных модулей и единая база данных",
          "Личные кабинеты (для клиентов, партнёров или сотрудников)",
          "Цепочки согласования и автоматические правила",
          "Интеграция с несколькими внешними системами",
          "Панель управления и расширенные отчёты",
          "Полная адаптация под мобильные или PWA",
          "Архив файлов и документов",
          "Инфраструктура под нагрузку (мониторинг, бэкапы, CI/CD)",
          "План поэтапного запуска",
          "Обучение по отделам и 6 месяцев поддержки",
        ],
      },
      {
        name: "Индивидуально",
        tagline: "Сложное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Проектам с оборудованием, искусственным интеллектом или высокой нагрузкой",
        cta: "Запросить предложение",
        features: [
          "Работа с оборудованием и IoT-устройствами",
          "Мобильное приложение (iOS / Android) и веб на одном API",
          "Модули искусственного интеллекта (анализ, прогноз, распознавание документов)",
          "Микросервисная архитектура и подготовка к высоким нагрузкам",
          "Установка on-premise и работа в закрытой сети",
          "Аудит безопасности и журнал аудита",
          "Модель выделенной продуктовой команды",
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
      "Бесплатная консультация и анализ задачи",
      "Письменное техническое задание — на нём основаны цена и срок",
      "Проект базы данных и архитектуры",
      "Дизайн интерфейса и прототип в Figma",
      "Перенос существующих данных",
      "Настройка ролей и прав доступа",
      "Установка на сервер или в облако и защита HTTPS",
      "Настройка системы резервного копирования",
      "Техническая документация, обучение и видеоинструкция",
      "Git-репозиторий и полное владение кодом на вашей стороне",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как разрабатывается программа",
    sub: "Работаем спринтами — каждые 2 недели вы видите работающий результат.",
    steps: [
      {
        t: "Анализ задачи",
        time: "1–2 недели",
        d: "Изучаем проблему и то, кто и как решает её сейчас. Чётко определяем, что должна закрывать программа.",
      },
      {
        t: "Техническое задание",
        time: "3–7 дней",
        d: "Функции, роли, интеграции и отчёты фиксируются письменно. Цена и срок привязываются к этому документу.",
      },
      {
        t: "Дизайн и прототип",
        time: "1–3 недели",
        d: "Интерфейс в Figma. Пользователи пробуют — неудобства правятся до написания кода.",
      },
      {
        t: "Разработка спринтами",
        time: "1–6 месяцев",
        d: "Каждые 2 недели — работающая версия. Вы пробуете, даёте обратную связь, следующий спринт планируется по ней.",
      },
      {
        t: "Тестирование и миграция",
        time: "1–3 недели",
        d: "Проверяем нагрузку, безопасность и интеграции, переносим старые данные.",
      },
      {
        t: "Запуск и передача",
        time: "1–2 недели",
        d: "Программа запускается, сотрудники обучаются, код и документация полностью передаются вам.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о разработке ПО.",
    items: [
      {
        q: "Сколько стоит разработка программного обеспечения?",
        a: "У нас цены начинаются от 30 000 000 сум — это программа, полностью закрывающая один процесс: база данных, веб-интерфейс, роли, документы и одна интеграция. Платформа из нескольких модулей (личные кабинеты, цепочки согласования, много интеграций) стоит 60 000 000 сум. Для работы с оборудованием, AI или высокой нагрузки цена определяется по договору.",
      },
      {
        q: "Разве не дешевле купить готовую программу?",
        a: "Часто да — и мы говорим об этом честно. Если продукт с рынка закрывает вашу задачу на 80–90%, купить его правильное решение. Индивидуальное ПО оправдано в трёх случаях: процесс уникален; вы вручную переносите данные между программами; плата за лицензии и ограничения выросли слишком сильно.",
      },
      {
        q: "За сколько времени будет готова программа?",
        a: "Тариф Модуль сдаётся за 2–4 месяца, Платформа — за 4–8 месяцев. Поскольку мы работаем спринтами, первую работающую версию вы увидите через 3–4 недели.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, при сдаче весь код, документация и доступы полностью переходят к вам. Привязки к нам нет — в будущем проект сможет продолжить другая команда.",
      },
      {
        q: "Можно связать с нашими текущими программами?",
        a: "Да. Интеграции с 1С, бухгалтерией, банк-клиентом, сайтом, Telegram, маркетплейсами и госпорталами для нас обычная задача. Наличие API в каждой системе проверяем на этапе анализа.",
      },
      {
        q: "Почему цена может измениться?",
        a: "Цена привязана к письменному техническому заданию. Если в ходе проекта появляется новое требование, мы оцениваем его отдельно, а решение принимаете вы. За работы внутри согласованного объёма доплат нет.",
      },
      {
        q: "Что если требования изменятся в ходе проекта?",
        a: "Это нормально. Мы работаем спринтами, поэтому направление можно корректировать каждые 2 недели — оставшийся список задач переприоритизируется.",
      },
      {
        q: "Есть ли гарантия?",
        a: "Да. После сдачи предоставляется 6 месяцев технической поддержки: ошибки в согласованном объёме исправляются бесплатно. Дальнейшее развитие согласуется отдельно.",
      },
    ],
  },
  cta: {
    h: "Обсудим вашу задачу?",
    p: "На бесплатной консультации разберём задачу и честно скажем: достаточно готового продукта или нужна индивидуальная программа. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Custom software development — from 30M UZS",
    description:
      "Bespoke software development from 30M UZS. For processes that off-the-shelf products cannot fit. Full solution — 60M UZS. The code and all rights are entirely yours.",
  },
  hero: {
    eyebrow: "Custom software",
    h1: "Custom software development — from 30M UZS",
    lead:
      "Can't find software that fits, or do the available products only half-match how you work? We study your process and write software for exactly that job — nothing surplus, no limits, and the code handed over to you.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Code and rights entirely yours",
      "6 months of technical support",
    ],
  },
  intro: {
    h: "What is custom software and when do you need it?",
    p: [
      "Custom software is not a configured off-the-shelf product but a program written from scratch for a specific job. It mirrors how you work: how you calculate, what the approval chain is, which document comes out at the end and who sees what.",
      "Off-the-shelf products are universal and often perfectly sufficient. But in three cases they fail: your process resembles nothing on the market; you copy data by hand between several programs; or licence fees and restrictions have grown too far. In those cases custom software turns out cheaper and more comfortable.",
      "Innosoft Systems builds custom software as a working tool: neat, but without surplus features. At the start we agree in writing which problem it must solve, then develop in stages. Code, documentation and all rights transfer fully to you on delivery.",
    ],
  },
  definition: {
    term: "What is custom software?",
    text:
      "Custom software is a program written from scratch for a company's specific task and way of working, rather than configured from an off-the-shelf product, with the code owned by the client.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of custom software",
    sub: "Why companies move from off-the-shelf products to their own:",
    items: [
      "Built precisely for your task",
      "No surplus features or confusion",
      "No limit on the number of users",
      "No monthly licence fee",
      "Connects to your existing systems",
      "The code and data are yours",
      "Can be changed at any time",
      "Another team can pick it up",
      "Data is not on a foreign server",
      "Goes live in stages",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Software we have written",
    sub: "Every project from scratch: task analysis, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What custom software gives you",
    sub: "Software is not a cost — it is a tool that speeds up how you already work.",
    items: [
      {
        t: "A perfect fit for the process",
        d: "With off-the-shelf software the person adapts to the tool. With custom software it is the other way round.",
      },
      {
        t: "Nothing surplus",
        d: "Each person sees only the screens and buttons they need. Learning is fast and errors are fewer.",
      },
      {
        t: "No licence fees",
        d: "You do not pay monthly per user. The larger the team, the greater the saving.",
      },
      {
        t: "No vendor lock-in",
        d: "The code and documentation are yours. A vendor's price changes or product shutdown do not affect you.",
      },
      {
        t: "Integration without limits",
        d: "Connecting to 1C, banking, government portals, marketplaces and equipment depends on the task, not on a vendor's permission.",
      },
      {
        t: "It keeps evolving",
        d: "When a new requirement appears the software changes. 'That feature doesn't exist' is never the answer.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders it",
    h: "What custom software is written for",
    sub: "Solutions that off-the-shelf products cannot fit, or that simply do not exist on the market.",
    items: [
      {
        t: "Internal management systems",
        d: "A portal for a company's own accounting, control and approval processes.",
      },
      {
        t: "Calculations and calculators",
        d: "Complex pricing, estimating or tariff calculation — using your own formulas.",
      },
      {
        t: "Working with equipment",
        d: "Capturing data from scanners, scales, terminals, production machines or IoT sensors.",
      },
      {
        t: "Portals and private areas",
        d: "Separate access and functionality for clients, dealers, partners or staff.",
      },
      {
        t: "Integration between systems",
        d: "Exchanging data between several programs and bringing them into a single interface.",
      },
      {
        t: "Regulatory compliance",
        d: "Dedicated modules for reporting formats, electronic documents and tax requirements.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Software development price — three plans",
    sub: "Pricing is transparent and one-off. There are no monthly licence or per-user fees.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free analysis and once the technical brief is agreed. Payment is staged by sprint. Server or cloud costs are paid separately.",
    tiers: [
      {
        name: "Module",
        tagline: "Software for one specific task",
        price: "30,000,000",
        priceNote: "UZS and up",
        term: "2–4 months",
        best: "A solution that fully covers one process or calculation",
        cta: "Choose Module",
        features: [
          "Task analysis and a technical brief",
          "Full coverage of one core process",
          "Database and web interface",
          "Roles and access rights",
          "Document and report generation",
          "Integration with one external system (1C, website or Telegram)",
          "Data migration (Excel or legacy software)",
          "Technical documentation and code handover",
          "Staff training",
          "6 months of technical support",
        ],
      },
      {
        name: "Platform",
        tagline: "A multi-module system",
        price: "60,000,000",
        priceNote: "UZS",
        term: "4–8 months",
        best: "Systems used by several departments with many integrations",
        cta: "Choose Platform",
        featured: true,
        features: [
          "Everything in Module",
          "3–6 connected modules on one database",
          "Private areas for clients, partners or staff",
          "Approval chains and automated rules",
          "Integration with several external systems",
          "A control panel and extended reporting",
          "Full mobile adaptation or PWA",
          "File and document archive",
          "Infrastructure for load (monitoring, backups, CI/CD)",
          "A staged rollout plan",
          "Department-level training and 6 months of support",
        ],
      },
      {
        name: "Custom",
        tagline: "Complex solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Projects involving equipment, AI or high load",
        cta: "Request a quote",
        features: [
          "Working with equipment and IoT devices",
          "Mobile app (iOS / Android) and web on one API",
          "AI modules (analysis, forecasting, document recognition)",
          "Microservice architecture and high-load readiness",
          "On-premise installation and closed-network operation",
          "Security audit and audit logging",
          "Dedicated product team model",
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
      "Free consultation and task analysis",
      "A written technical brief — price and timeline are based on it",
      "Database and architecture design",
      "Interface design and a prototype in Figma",
      "Migration of existing data",
      "Roles and access rights configuration",
      "Server or cloud deployment with HTTPS protection",
      "Backup system configuration",
      "Technical documentation, training and a video guide",
      "A Git repository with full code ownership on your side",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How software is developed",
    sub: "We work in sprints — you see a working result every two weeks.",
    steps: [
      {
        t: "Task analysis",
        time: "1–2 weeks",
        d: "We study the problem and how it is solved today, then define precisely what the software must cover.",
      },
      {
        t: "Technical brief",
        time: "3–7 days",
        d: "Features, roles, integrations and reports are confirmed in writing. Price and timeline attach to that document.",
      },
      {
        t: "Design and prototype",
        time: "1–3 weeks",
        d: "The interface in Figma. Users try it, and anything awkward is fixed before code is written.",
      },
      {
        t: "Development in sprints",
        time: "1–6 months",
        d: "A working version every two weeks. You test, give feedback, and the next sprint is planned around it.",
      },
      {
        t: "Testing and migration",
        time: "1–3 weeks",
        d: "Load, security and integrations are tested and legacy data is migrated.",
      },
      {
        t: "Launch and handover",
        time: "1–2 weeks",
        d: "The software goes live, staff are trained, and code and documentation transfer fully to you.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about custom software.",
    items: [
      {
        q: "How much does custom software development cost?",
        a: "Our pricing starts at 30,000,000 UZS — software that fully covers one process: database, web interface, roles, documents and one integration. A multi-module platform (private areas, approval chains, many integrations) costs 60,000,000 UZS. For equipment, AI or high load the price is agreed per project.",
      },
      {
        q: "Isn't buying an off-the-shelf product cheaper?",
        a: "Often yes — and we say so openly. If a market product covers 80–90% of your task, buying it is the right call. Custom software is justified in three cases: your process is unique; you copy data by hand between programs; or licence fees and restrictions have grown too far.",
      },
      {
        q: "How long does it take?",
        a: "The Module plan is delivered in 2–4 months and the Platform plan in 4–8 months. Because we work in sprints, you see the first working version after three to four weeks.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository, and on delivery all code, documentation and access transfer fully to you. There is no lock-in — another team can continue later.",
      },
      {
        q: "Can it connect to our existing software?",
        a: "Yes. Integrations with 1C, accounting systems, bank-client software, websites, Telegram, marketplaces and government portals are routine for us. We check which systems expose an API during the analysis stage.",
      },
      {
        q: "Why might the price change?",
        a: "The price is tied to the written technical brief. If a new requirement appears mid-project we estimate it separately and you decide. Work within the agreed scope carries no surcharge.",
      },
      {
        q: "What if requirements change during the project?",
        a: "That is normal. Because we work in sprints, direction can be adjusted every two weeks and the remaining backlog re-prioritised.",
      },
      {
        q: "Is there a warranty?",
        a: "Yes. After delivery you get 6 months of technical support: defects within the agreed scope are fixed free of charge. Further development is agreed separately.",
      },
    ],
  },
  cta: {
    h: "Shall we discuss your task?",
    p: "In a free consultation we analyse the task and tell you honestly whether an off-the-shelf product is enough or custom software is warranted. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const CUSTOM_SOFTWARE: Record<Locale, ServiceContent> = { uz, ru, en };
