import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Individual CRM tizim" xizmat sahifasi.
 *
 * SEO: "CRM tizim", "CRM yaratish", "CRM ishlab chiqish",
 * "individual CRM", "mijozlarni boshqarish tizimi",
 * "savdo avtomatlashtirish", "amoCRM Bitrix24 alternativa" —
 * sarlavha, matn va FAQ savollariga tabiiy joylashtirilgan.
 *
 * Asosiy xabar (mijoz talabi): biz SHABLON SOTMAYMIZ, har bir CRM
 * mijozning jarayoni ostida noldan quriladi. Matn shu farq atrofida.
 */

const uz: ServiceContent = {
  meta: {
    title: "Individual CRM tizim yaratish — narxi 25 mln so'mdan",
    description:
      "Biznesingiz jarayoni ostida individual CRM tizim yaratish 25 mln so'mdan. Shablon emas — noldan. Oylik abonent to'lovi yo'q, kod sizniki. To'liq versiya — 45 mln so'm. Toshkent.",
  },
  hero: {
    eyebrow: "Individual CRM tizim",
    h1: "Individual CRM yaratish — 25 mln so'mdan",
    lead:
      "Biz tayyor CRM shablonini sotmaymiz. Biz sizning savdo jarayoningizni o'rganamiz va tizimni aynan shu jarayon ostida noldan quramiz. Natijada: oylik abonent to'lovi yo'q, ortiqcha tugmalar yo'q, kod esa to'liq sizniki.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Oylik abonent to'lovi yo'q",
      "Kod va ma'lumot to'liq sizniki",
    ],
  },
  intro: {
    h: "Individual CRM nima va u tayyor tizimdan nimasi bilan farq qiladi?",
    p: [
      "CRM (Customer Relationship Management) — mijozlar bazasi, savdo voronkasi, vazifalar va hisobotlarni bitta joyda boshqaradigan tizim. U qo'ng'iroq, xabar va bitimlarni yo'qotmaydi: har bir mijoz qaysi bosqichda ekani, kim javobgar ekani va keyingi qadam nima ekani doim ko'rinib turadi.",
      "Tayyor CRM (amoCRM, Bitrix24 va shu kabilar) universal qilib yaratilgan — ya'ni hech bir kompaniyaga aynan mos emas. Natijada ikki muammo chiqadi: biznes o'z jarayonini tizimga moslashtirishga majbur bo'ladi, va har oy har bir foydalanuvchi uchun abonent to'lovi ketaveradi. Bir necha yildan keyin bu summa individual tizim narxidan oshib ketadi.",
      "Innosoft Systems individual CRM quradi: avval sizning jarayoningizni chizamiz (mijoz qayerdan keladi, kim bilan ishlaydi, qanday bosqichlardan o'tadi, qanday hujjat kerak), keyin tizimni aynan shunga moslab yozamiz. Ortiqcha modul yo'q, ishlatilmaydigan maydonlar yo'q — xodim o'rganishga bir hafta emas, bir kun sarflaydi.",
    ],
  },
  definition: {
    term: "Individual CRM nima?",
    text:
      "Individual CRM — tayyor shablon asosida emas, kompaniyaning o'z savdo va ish jarayoni ostida noldan ishlab chiqilgan, oylik abonent to'lovisiz va kodi mijozga tegishli bo'lgan boshqaruv tizimi.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Individual CRM'ning afzalliklari",
    sub: "Nima uchun kompaniyalar tayyor tizimdan o'zinikiga o'tadi:",
    items: [
      "Shablon emas — sizning jarayoningiz ostida",
      "Oylik abonent to'lovi yo'q",
      "Foydalanuvchi soni uchun qo'shimcha to'lov yo'q",
      "Kod va ma'lumotlar bazasi sizniki",
      "Ortiqcha tugma yo'q — xodim tez o'rganadi",
      "1C, Telegram va telefoniya bilan bog'lanadi",
      "Hisobotlar sizning ko'rsatkichlaringiz bo'yicha",
      "Ma'lumot chet el serverida emas",
      "Istalgan vaqtda kengaytirish mumkin",
      "Boshqa jamoa ham davom ettira oladi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan boshqaruv tizimlari",
    sub: "Har bir tizim noldan: jarayon tahlili, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "myyurist", "imtihan"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "CRM biznesga nima beradi?",
    sub: "CRM — xarajat emas, yo'qotilayotgan bitimlarni qaytaradigan vosita. Quyida u aniq nimani hal qiladi.",
    items: [
      {
        t: "Bitimlar yo'qolmaydi",
        d: "Instagram'dagi xabar, telefon qo'ng'irog'i va Telegram'dagi ariza — hammasi bitta voronkaga tushadi. «Unutib qo'yildi» degan sabab yo'qoladi.",
      },
      {
        t: "Har oy to'lamaysiz",
        d: "Tayyor CRM har bir xodim uchun oylik obuna oladi. Individual tizimda esa to'lov bir marta — jamoa o'sgani sari tejamkorlik ortadi.",
      },
      {
        t: "Jarayon sizniki bo'lib qoladi",
        d: "Bosqichlar, maydonlar va hujjatlar sizning ishlash uslubingizga moslashtiriladi. Biznesni tizimga emas, tizimni biznesga moslaymiz.",
      },
      {
        t: "Menejer ishi ko'rinadi",
        d: "Kim nechta ariza oldi, qanchasi bitimga aylandi, qaysi bosqichda to'xtab qoldi — raqamlar bilan. Bahs o'rniga hisobot.",
      },
      {
        t: "Ma'lumot sizda qoladi",
        d: "Baza o'z serveringizda yoki siz tanlagan hostingda. Xodim ishdan ketsa ham mijozlar bazasi kompaniyada qoladi.",
      },
      {
        t: "Cheksiz kengayadi",
        d: "Ombor, buxgalteriya, ishlab chiqarish yoki HR moduli keyinchalik qo'shiladi. Boshqa provayderning ruxsatini kutmaysiz.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa bizneslar individual CRM quradi",
    sub: "Jarayoni standart bo'lmagan yoki tayyor tizimga sig'magan kompaniyalar.",
    items: [
      {
        t: "Ulgurji savdo va distribyutsiya",
        d: "Dilerlar, individual narx ro'yxati, qarzdorlik nazorati va omborga bog'langan buyurtmalar.",
      },
      {
        t: "Ishlab chiqarish",
        d: "Buyurtmadan tayyor mahsulotgacha: kalkulyatsiya, ishlab chiqarish bosqichlari, xom ashyo va muddat nazorati.",
      },
      {
        t: "Logistika va yuk tashish",
        d: "Ariza, marshrut, hujjat aylanmasi, haydovchi va mijoz bilan aloqa — bitta tizimda.",
      },
      {
        t: "Qurilish va loyihalash",
        d: "Obyektlar, smeta, bosqichlar, pudratchilar va akt-hujjatlar bo'yicha nazorat.",
      },
      {
        t: "Tibbiyot va xizmat markazlari",
        d: "Bemor kartasi, navbat, xizmatlar tarixi va takroriy tashrif eslatmalari — maxfiylik talablariga rioya qilgan holda.",
      },
      {
        t: "Ta'lim markazlari",
        d: "Lid, sinov darsi, guruh, to'lov jadvali va davomat — o'quv jarayoniga moslashtirilgan holda.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Individual CRM narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Oylik abonent to'lovi yo'q, foydalanuvchi soni uchun qo'shimcha haq olinmaydi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul jarayon tahlilidan keyin, modullar ro'yxatiga qarab tasdiqlanadi. To'lov bosqichma-bosqich. Server yoki bulut xarajati (odatda oyiga kichik summa) alohida bo'lib, u to'g'ridan-to'g'ri provayderga to'lanadi.",
    tiers: [
      {
        name: "Core",
        tagline: "Savdo uchun individual CRM",
        price: "25 000 000",
        priceNote: "so'mdan",
        term: "6–10 hafta",
        best: "Savdo bo'limini tartibga solish va bitimlarni yo'qotmaslik",
        cta: "Core'ni tanlash",
        features: [
          "Jarayon tahlili va voronkani sizning bosqichlaringiz bo'yicha qurish",
          "Mijozlar va kompaniyalar bazasi, aloqa tarixi",
          "Bitimlar (lidlar) va kanban ko'rinishi",
          "Vazifalar, eslatmalar va kalendar",
          "Rollar va kirish huquqlari (menejer, boshliq, admin)",
          "Telegram bot orqali bildirishnoma va tezkor javob",
          "Sayt shakllaridan lidlarni avtomatik qabul qilish",
          "Asosiy hisobotlar: voronka, menejerlar, konversiya",
          "Ma'lumotlarni Excel'dan ko'chirish va eksport",
          "Xodimlarni o'qitish va 6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "CRM + kompaniya jarayonlari",
        price: "45 000 000",
        priceNote: "so'm",
        term: "12–20 hafta",
        best: "Savdodan tashqari ombor, hujjat va moliyani ham bir tizimga yig'ish",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "Barcha Core imkoniyatlari",
          "Ombor va qoldiq hisobi, ta'minotchilar",
          "Hujjatlar: shartnoma, hisob-faktura, akt — avtomatik shakllantirish",
          "Moliya: to'lovlar, qarzdorlik, kassa va daromad hisoboti",
          "1C yoki buxgalteriya tizimi bilan integratsiya",
          "IP-telefoniya: qo'ng'iroqlarni yozib olish va kartaga bog'lash",
          "Avtomatlashtirish: bosqich o'zgarganda vazifa, xabar va hujjat o'zi yaratiladi",
          "Boshqaruv paneli: real vaqtdagi ko'rsatkichlar (KPI)",
          "Mobil qurilmaga to'liq moslashuv yoki PWA",
          "Ko'p filial va bo'linmalar bo'yicha bo'lish",
          "Texnik hujjatlar va kodni topshirish",
          "Xodimlarni o'qitish va 6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Holding, ishlab chiqarish va murakkab integratsiyali korxonalar",
        cta: "Taklif so'rash",
        features: [
          "ERP darajasidagi modullar: ishlab chiqarish, HR, byudjet",
          "Dilerlar va hamkorlar uchun B2B portal",
          "Mobil ilova (iOS / Android) — dala xodimlari uchun",
          "Sun'iy intellekt: lidlarni baholash va bashorat",
          "Bir nechta yuridik shaxs va valyuta",
          "Xavfsizlik auditi, audit jurnali va zaxira nusxa siyosati",
          "Ma'lumotlarni o'z serveringizda joylashtirish (on-premise)",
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
      "Jarayon xaritasi: mijoz qayerdan kelib, qanday bosqichlardan o'tishi",
      "Figma'da interfeys dizayni va prototip",
      "Mavjud ma'lumotlarni (Excel, eski CRM) ko'chirish",
      "Rollar va kirish huquqlari sozlamasi",
      "Server yoki bulutga o'rnatish va HTTPS himoyasi",
      "Zaxira nusxa (backup) tizimini sozlash",
      "Xodimlar uchun o'qitish sessiyasi va video-qo'llanma",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Individual CRM qanday quriladi",
    sub: "Oltita bosqich. Eng muhimi — birinchisi: kod yozilishidan oldin jarayon tushunib olinadi.",
    steps: [
      {
        t: "Jarayon tahlili",
        time: "1–2 hafta",
        d: "Savdo va ish jarayoningizni xodimlar bilan birga chizamiz: mijoz qayerdan keladi, kim ishlaydi, qanday bosqichlar va hujjatlar bor.",
      },
      {
        t: "Texnik topshiriq",
        time: "3–5 kun",
        d: "Modullar, rollar, maydonlar va hisobotlar yozma tasdiqlanadi. Shu hujjat asosida narx va muddat qat'iylashadi.",
      },
      {
        t: "Interfeys dizayni",
        time: "1–2 hafta",
        d: "Figma'da prototip. Xodimlar uni sinab ko'radi — noqulaylik kod yozilmasdan oldin tuzatiladi.",
      },
      {
        t: "Dasturlash",
        time: "4–12 hafta",
        d: "Modullar navbat bilan quriladi va har bosqichda sizga ko'rsatiladi. Integratsiyalar (1C, telefoniya, Telegram) ulanadi.",
      },
      {
        t: "Ma'lumot ko'chirish va o'qitish",
        time: "1–2 hafta",
        d: "Eski baza ko'chiriladi, xodimlar o'qitiladi, sinov rejimida bir necha kun parallel ishlanadi.",
      },
      {
        t: "Ishga tushirish va kuzatuv",
        time: "davomiy",
        d: "Tizim to'liq ishga tushiriladi. Birinchi haftalarda foydalanish kuzatiladi va real ish asosida tuzatishlar kiritiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Individual CRM bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Individual CRM yaratish qancha turadi?",
        a: "Bizda narxlar 25 000 000 so'mdan boshlanadi — bu savdo bo'limi uchun to'liq ishlaydigan CRM: mijozlar bazasi, voronka, vazifalar, rollar, Telegram bildirishnomalari va hisobotlar. Ombor, hujjat aylanmasi, moliya va 1C integratsiyasi bilan to'liq versiya 45 000 000 so'm turadi. ERP darajasidagi modullar yoki mobil ilova kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Nega tayyor CRM emas, individual?",
        a: "Chunki tayyor CRM universal qilib yaratilgan — u hech bir kompaniyaga aynan mos kelmaydi. Natijada siz o'z jarayoningizni tizimga moslashtirasiz va har oy har bir foydalanuvchi uchun to'laysiz. Individual tizimda esa aksincha: tizim sizning jarayoningizga moslashadi, to'lov bir martalik va kod sizniki bo'lib qoladi. Biz shablon sotmaymiz — har bir CRM noldan quriladi.",
      },
      {
        q: "Individual CRM tayyor tizimdan qimmatroq emasmi?",
        a: "Birinchi to'lov kattaroq, lekin tayyor CRM har oy, har bir foydalanuvchi uchun to'lanadi. Jamoa 10–20 kishi bo'lsa, bir necha yil ichida obuna summasi individual tizim narxidan oshib ketadi — ustiga siz baribir «o'z jarayoningizga moslashtirish» uchun alohida to'laysiz. Uzoq muddatda individual tizim arzonroq va sizga tegishli bo'lib qoladi.",
      },
      {
        q: "CRM necha vaqtda tayyor bo'ladi?",
        a: "Core tarifi 6–10 haftada, to'liq Business tarifi 12–20 haftada topshiriladi. Birinchi bosqich — jarayon tahlili — eng muhimi: aynan shu bosqich tizimning ishlatilishi yoki ishlatilmasligini hal qiladi.",
      },
      {
        q: "Mavjud CRM'dagi ma'lumotlarni ko'chira olasizmi?",
        a: "Ha. Excel, amoCRM, Bitrix24 yoki boshqa tizimdan mijozlar, bitimlar va aloqa tarixini ko'chiramiz. Ko'chirish barcha tariflarga kiradi.",
      },
      {
        q: "1C va telefoniya bilan bog'lash mumkinmi?",
        a: "Ha. Business va Enterprise tariflarida 1C (yoki boshqa buxgalteriya tizimi) bilan sinxronizatsiya hamda IP-telefoniya integratsiyasi bor: qo'ng'iroqlar yozib olinadi va mijoz kartasiga bog'lanadi.",
      },
      {
        q: "Ma'lumotlar qayerda saqlanadi?",
        a: "Siz tanlaysiz: bizning tavsiya qilgan bulut serverimizda yoki kompaniyangizning o'z serverida (on-premise). Ikkala holatda ham baza sizga tegishli, zaxira nusxa tizimi sozlanadi va kirish huquqlari nazorat qilinadi.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi. Kelajakda boshqa jamoa ham loyihani davom ettira oladi — bizga bog'lanib qolmaysiz.",
      },
      {
        q: "Xodimlar yangi tizimga o'rganadimi?",
        a: "Aynan shuning uchun ortiqcha funksiyalarni qurmaymiz: xodim faqat o'ziga kerakli maydon va tugmani ko'radi. Bundan tashqari, o'qitish sessiyasi, video-qo'llanma va birinchi haftalarda kuzatuv barcha tariflarga kiradi.",
      },
    ],
  },
  cta: {
    h: "Jarayoningizni tizimga aylantiramizmi?",
    p: "Bepul konsultatsiyada savdo jarayoningizni ko'rib chiqamiz, qaysi modullar zarurligini aniqlaymiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка индивидуальной CRM — цена от 25 млн сум",
    description:
      "Разработка индивидуальной CRM под процессы вашего бизнеса от 25 млн сум. Не шаблон — с нуля. Без ежемесячной абонплаты, код принадлежит вам. Полная версия — 45 млн сум. Ташкент.",
  },
  hero: {
    eyebrow: "Индивидуальная CRM-система",
    h1: "Разработка индивидуальной CRM — от 25 млн сум",
    lead:
      "Мы не продаём готовые шаблоны CRM. Мы разбираем ваш процесс продаж и строим систему с нуля именно под него. Результат: без ежемесячной абонплаты, без лишних кнопок, а код полностью принадлежит вам.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Без ежемесячной абонплаты",
      "Код и данные полностью ваши",
    ],
  },
  intro: {
    h: "Что такое индивидуальная CRM и чем она отличается от готовой?",
    p: [
      "CRM (Customer Relationship Management) — система, которая держит в одном месте базу клиентов, воронку продаж, задачи и отчёты. Она не теряет звонки, сообщения и сделки: всегда видно, на каком этапе клиент, кто за него отвечает и какой следующий шаг.",
      "Готовые CRM (amoCRM, Bitrix24 и подобные) сделаны универсальными — то есть ни одной компании не подходят точно. Отсюда две проблемы: бизнес вынужден подстраивать свой процесс под систему, и каждый месяц платит абонплату за каждого пользователя. Через несколько лет эта сумма превышает стоимость индивидуальной системы.",
      "Innosoft Systems строит индивидуальную CRM: сначала мы описываем ваш процесс (откуда приходит клиент, кто с ним работает, какие этапы проходит, какие документы нужны), а затем пишем систему точно под него. Без лишних модулей и неиспользуемых полей — сотруднику на освоение нужен день, а не неделя.",
    ],
  },
  definition: {
    term: "Что такое индивидуальная CRM?",
    text:
      "Индивидуальная CRM — система управления, разработанная не на базе шаблона, а с нуля под процессы конкретной компании, без ежемесячной абонплаты и с кодом, принадлежащим заказчику.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества индивидуальной CRM",
    sub: "Почему компании уходят с готовых систем на собственную:",
    items: [
      "Не шаблон — под ваш процесс",
      "Без ежемесячной абонплаты",
      "Без доплаты за количество пользователей",
      "Код и база данных принадлежат вам",
      "Нет лишних кнопок — сотрудник осваивает быстро",
      "Связывается с 1С, Telegram и телефонией",
      "Отчёты по вашим показателям",
      "Данные не на зарубежном сервере",
      "Расширяется в любой момент",
      "Проект может продолжить другая команда",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Системы управления, которые мы построили",
    sub: "Каждая система с нуля: анализ процессов, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "myyurist", "imtihan"],
  },
  benefits: {
    eyebrow: "Зачем нужна",
    h: "Что CRM даёт бизнесу",
    sub: "CRM — не расход, а инструмент, который возвращает теряемые сделки. Ниже — что она решает конкретно.",
    items: [
      {
        t: "Сделки не теряются",
        d: "Сообщение в Instagram, звонок и заявка в Telegram попадают в одну воронку. Причина «забыли» исчезает.",
      },
      {
        t: "Вы не платите каждый месяц",
        d: "Готовая CRM берёт подписку за каждого сотрудника. В индивидуальной системе оплата разовая — и чем больше команда, тем заметнее экономия.",
      },
      {
        t: "Процесс остаётся вашим",
        d: "Этапы, поля и документы подстраиваются под то, как вы работаете. Мы подстраиваем систему под бизнес, а не бизнес под систему.",
      },
      {
        t: "Работа менеджеров видна",
        d: "Кто сколько заявок взял, сколько дошло до сделки, где застряло — в цифрах. Вместо спора — отчёт.",
      },
      {
        t: "Данные остаются у вас",
        d: "База на вашем сервере или выбранном вами хостинге. Даже если сотрудник уходит, клиентская база остаётся в компании.",
      },
      {
        t: "Расширяется без ограничений",
        d: "Склад, бухгалтерия, производство или HR-модуль добавляются позже. Не нужно ждать разрешения стороннего вендора.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какому бизнесу нужна индивидуальная CRM",
    sub: "Компаниям с нестандартными процессами, которые не помещаются в готовую систему.",
    items: [
      {
        t: "Оптовая торговля и дистрибуция",
        d: "Дилеры, индивидуальные прайс-листы, контроль задолженности и заказы, связанные со складом.",
      },
      {
        t: "Производство",
        d: "От заказа до готовой продукции: калькуляция, производственные этапы, сырьё и контроль сроков.",
      },
      {
        t: "Логистика и грузоперевозки",
        d: "Заявка, маршрут, документооборот, связь с водителем и клиентом — в одной системе.",
      },
      {
        t: "Строительство и проектирование",
        d: "Контроль по объектам, сметам, этапам, подрядчикам и актам.",
      },
      {
        t: "Медицина и сервисные центры",
        d: "Карта клиента, запись, история услуг и напоминания о повторном визите — с соблюдением требований к конфиденциальности.",
      },
      {
        t: "Учебные центры",
        d: "Лиды, пробное занятие, группы, график платежей и посещаемость — под учебный процесс.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость индивидуальной CRM — 3 тарифа",
    sub: "Цены открытые и разовые. Ежемесячной абонплаты нет, за количество пользователей доплата не берётся.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа процессов и зависит от списка модулей. Оплата поэтапная. Расходы на сервер или облако (обычно небольшая сумма в месяц) оплачиваются провайдеру отдельно.",
    tiers: [
      {
        name: "Core",
        tagline: "Индивидуальная CRM для продаж",
        price: "25 000 000",
        priceNote: "сум",
        term: "6–10 недель",
        best: "Навести порядок в отделе продаж и перестать терять сделки",
        cta: "Выбрать Core",
        features: [
          "Анализ процессов и построение воронки по вашим этапам",
          "База клиентов и компаний, история коммуникаций",
          "Сделки (лиды) и канбан-представление",
          "Задачи, напоминания и календарь",
          "Роли и права доступа (менеджер, руководитель, админ)",
          "Уведомления и быстрые ответы через Telegram-бота",
          "Автоматический приём лидов с форм сайта",
          "Базовые отчёты: воронка, менеджеры, конверсия",
          "Перенос данных из Excel и экспорт",
          "Обучение сотрудников и 6 месяцев техподдержки",
        ],
      },
      {
        name: "Business",
        tagline: "CRM + процессы компании",
        price: "45 000 000",
        priceNote: "сум",
        term: "12–20 недель",
        best: "Собрать в одну систему не только продажи, но склад, документы и финансы",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "Все возможности Core",
          "Складской учёт и остатки, поставщики",
          "Документы: договор, счёт, акт — автоматическое формирование",
          "Финансы: платежи, задолженность, касса и отчёт о доходах",
          "Интеграция с 1С или бухгалтерской системой",
          "IP-телефония: запись звонков и привязка к карточке",
          "Автоматизация: при смене этапа сами создаются задачи, сообщения и документы",
          "Панель руководителя: показатели (KPI) в реальном времени",
          "Полная адаптация под мобильные или PWA",
          "Разделение по филиалам и подразделениям",
          "Техническая документация и передача кода",
          "Обучение сотрудников и 6 месяцев техподдержки",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Холдингам, производствам и предприятиям со сложными интеграциями",
        cta: "Запросить предложение",
        features: [
          "Модули уровня ERP: производство, HR, бюджетирование",
          "B2B-портал для дилеров и партнёров",
          "Мобильное приложение (iOS / Android) для выездных сотрудников",
          "Искусственный интеллект: скоринг лидов и прогнозы",
          "Несколько юридических лиц и валют",
          "Аудит безопасности, журнал аудита и политика резервных копий",
          "Размещение данных на вашем сервере (on-premise)",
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
      "Карта процесса: откуда приходит клиент и какие этапы проходит",
      "Дизайн интерфейса и прототип в Figma",
      "Перенос существующих данных (Excel, старая CRM)",
      "Настройка ролей и прав доступа",
      "Установка на сервер или в облако и защита HTTPS",
      "Настройка системы резервного копирования",
      "Обучающая сессия для сотрудников и видеоинструкция",
      "Git-репозиторий и полное владение кодом на вашей стороне",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как строится индивидуальная CRM",
    sub: "Шесть этапов. Главный — первый: процесс разбирается до того, как написан код.",
    steps: [
      {
        t: "Анализ процессов",
        time: "1–2 недели",
        d: "Вместе с сотрудниками описываем процесс продаж и работы: откуда приходит клиент, кто ведёт, какие этапы и документы.",
      },
      {
        t: "Техническое задание",
        time: "3–5 дней",
        d: "Модули, роли, поля и отчёты фиксируются письменно. На основе этого документа закрепляются цена и срок.",
      },
      {
        t: "Дизайн интерфейса",
        time: "1–2 недели",
        d: "Прототип в Figma. Сотрудники его пробуют — неудобства правятся до написания кода.",
      },
      {
        t: "Разработка",
        time: "4–12 недель",
        d: "Модули строятся по очереди и показываются вам на каждом этапе. Подключаются интеграции (1С, телефония, Telegram).",
      },
      {
        t: "Перенос данных и обучение",
        time: "1–2 недели",
        d: "Переносим старую базу, обучаем сотрудников, несколько дней работаем в тестовом режиме параллельно.",
      },
      {
        t: "Запуск и сопровождение",
        time: "постоянно",
        d: "Система запускается полностью. В первые недели наблюдаем за использованием и вносим правки по реальной работе.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы об индивидуальной CRM.",
    items: [
      {
        q: "Сколько стоит разработка индивидуальной CRM?",
        a: "У нас цены начинаются от 25 000 000 сум — это полноценная CRM для отдела продаж: база клиентов, воронка, задачи, роли, уведомления в Telegram и отчёты. Полная версия со складом, документооборотом, финансами и интеграцией с 1С стоит 45 000 000 сум. Для модулей уровня ERP или мобильного приложения цена определяется по договору.",
      },
      {
        q: "Почему индивидуальная, а не готовая CRM?",
        a: "Потому что готовые CRM сделаны универсальными и ни одной компании не подходят точно. В итоге вы подстраиваете процесс под систему и каждый месяц платите за каждого пользователя. В индивидуальной системе наоборот: система подстраивается под ваш процесс, оплата разовая, а код остаётся вашим. Мы не продаём шаблоны — каждая CRM строится с нуля.",
      },
      {
        q: "Разве индивидуальная CRM не дороже готовой?",
        a: "Первый платёж больше, но за готовую CRM вы платите каждый месяц и за каждого пользователя. При команде в 10–20 человек за несколько лет сумма подписки превышает стоимость индивидуальной системы — и это без учёта отдельной оплаты за «настройку под ваш процесс». В долгую индивидуальная система выходит дешевле и остаётся вашей.",
      },
      {
        q: "За сколько времени будет готова CRM?",
        a: "Тариф Core сдаётся за 6–10 недель, полный Business — за 12–20 недель. Первый этап, анализ процессов, самый важный: именно он определяет, будут ли системой реально пользоваться.",
      },
      {
        q: "Можно перенести данные из текущей CRM?",
        a: "Да. Переносим клиентов, сделки и историю коммуникаций из Excel, amoCRM, Bitrix24 или другой системы. Перенос входит во все тарифы.",
      },
      {
        q: "Можно связать с 1С и телефонией?",
        a: "Да. В тарифах Business и Enterprise есть синхронизация с 1С (или другой бухгалтерской системой) и интеграция с IP-телефонией: звонки записываются и привязываются к карточке клиента.",
      },
      {
        q: "Где хранятся данные?",
        a: "Выбираете вы: на рекомендованном нами облачном сервере или на собственном сервере компании (on-premise). В обоих случаях база принадлежит вам, настраивается резервное копирование и контролируются права доступа.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, при сдаче весь код, документация и доступы полностью переходят к вам. В будущем проект сможет продолжить и другая команда — привязки к нам нет.",
      },
      {
        q: "Освоят ли сотрудники новую систему?",
        a: "Именно поэтому мы не строим лишний функционал: сотрудник видит только нужные ему поля и кнопки. Кроме того, во все тарифы входят обучающая сессия, видеоинструкция и сопровождение в первые недели.",
      },
    ],
  },
  cta: {
    h: "Превратим ваш процесс в систему?",
    p: "На бесплатной консультации разберём ваш процесс продаж, определим необходимые модули и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Custom CRM development — from 25M UZS",
    description:
      "Custom CRM development built around your business processes from 25M UZS. Not a template — from scratch. No monthly subscription, the code is yours. Full version — 45M UZS. Tashkent.",
  },
  hero: {
    eyebrow: "Custom CRM system",
    h1: "Custom CRM development — from 25M UZS",
    lead:
      "We do not sell CRM templates. We study your sales process and build the system from scratch around it. The result: no monthly subscription, no buttons you never use, and code that belongs entirely to you.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "No monthly subscription",
      "Code and data fully yours",
    ],
  },
  intro: {
    h: "What is a custom CRM and how does it differ from an off-the-shelf one?",
    p: [
      "A CRM (Customer Relationship Management) system keeps your client base, sales pipeline, tasks and reports in one place. Calls, messages and deals stop falling through the cracks: you always see which stage a client is at, who owns it and what happens next.",
      "Off-the-shelf CRMs (amoCRM, Bitrix24 and similar) are built to be universal — which means they fit no company exactly. That creates two problems: the business has to bend its process to the software, and it pays a monthly fee per user forever. Over a few years that sum exceeds the cost of a custom system.",
      "Innosoft Systems builds custom CRMs: first we map your process (where clients come from, who works with them, which stages they pass, what documents are needed), then we write the system to match. No extra modules and no unused fields — staff need a day to learn it, not a week.",
    ],
  },
  definition: {
    term: "What is a custom CRM?",
    text:
      "A custom CRM is a management system built from scratch around a specific company's processes rather than from a template, with no monthly subscription and with the code owned by the client.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a custom CRM",
    sub: "Why companies move from off-the-shelf systems to their own:",
    items: [
      "Not a template — built around your process",
      "No monthly subscription",
      "No per-user surcharge",
      "The code and database are yours",
      "No clutter — staff learn it quickly",
      "Connects to 1C, Telegram and telephony",
      "Reports on your own metrics",
      "Data is not on a foreign server",
      "Extendable at any time",
      "Another team can pick the project up",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Management systems we have built",
    sub: "Every system from scratch: process analysis, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["logistatrans-app", "myyurist", "imtihan"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a CRM does for your business",
    sub: "A CRM is not a cost — it recovers the deals you are currently losing. Here is what it actually solves.",
    items: [
      {
        t: "Deals stop getting lost",
        d: "An Instagram message, a phone call and a Telegram enquiry all land in one pipeline. 'We forgot' stops being an explanation.",
      },
      {
        t: "You do not pay every month",
        d: "Off-the-shelf CRMs charge a subscription per employee. A custom system is paid once — and the larger the team, the greater the saving.",
      },
      {
        t: "The process stays yours",
        d: "Stages, fields and documents follow the way you work. We fit the system to the business, not the business to the system.",
      },
      {
        t: "Sales performance is visible",
        d: "Who took how many enquiries, how many converted, where things stalled — in numbers. A report instead of an argument.",
      },
      {
        t: "The data stays with you",
        d: "The database sits on your server or hosting of your choice. Even when an employee leaves, the client base stays with the company.",
      },
      {
        t: "It extends without limits",
        d: "Warehouse, accounting, production or HR modules can be added later. You do not wait for a vendor's permission.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which businesses need a custom CRM",
    sub: "Companies with non-standard processes that do not fit an off-the-shelf system.",
    items: [
      {
        t: "Wholesale and distribution",
        d: "Dealers, individual price lists, receivables control and orders tied to stock.",
      },
      {
        t: "Manufacturing",
        d: "From order to finished goods: costing, production stages, materials and deadline control.",
      },
      {
        t: "Logistics and freight",
        d: "Requests, routes, document flow and communication with drivers and clients — in one system.",
      },
      {
        t: "Construction and engineering",
        d: "Control by site, budget, stage, subcontractor and completion certificate.",
      },
      {
        t: "Healthcare and service centres",
        d: "Client records, appointments, service history and follow-up reminders — built to privacy requirements.",
      },
      {
        t: "Training centres",
        d: "Leads, trial lessons, groups, payment schedules and attendance — shaped around the teaching process.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Custom CRM price — three plans",
    sub: "Pricing is transparent and one-off. There is no monthly subscription and no charge per user.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free process analysis and depends on the module list. Payment is staged. Server or cloud costs (usually a small monthly amount) are paid to the provider separately.",
    tiers: [
      {
        name: "Core",
        tagline: "Custom CRM for sales",
        price: "25,000,000",
        priceNote: "UZS and up",
        term: "6–10 weeks",
        best: "Bringing order to the sales team and stopping lost deals",
        cta: "Choose Core",
        features: [
          "Process analysis and a pipeline built around your stages",
          "Client and company database with communication history",
          "Deals (leads) and a kanban view",
          "Tasks, reminders and a calendar",
          "Roles and access rights (manager, head, admin)",
          "Telegram bot notifications and quick replies",
          "Automatic lead capture from website forms",
          "Core reports: pipeline, managers, conversion",
          "Data migration from Excel and export",
          "Staff training and 6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "CRM + company processes",
        price: "45,000,000",
        priceNote: "UZS",
        term: "12–20 weeks",
        best: "Bringing sales, stock, documents and finance into one system",
        cta: "Choose Business",
        featured: true,
        features: [
          "Everything in Core",
          "Stock control and inventory, suppliers",
          "Documents: contracts, invoices, certificates — generated automatically",
          "Finance: payments, receivables, cash and income reports",
          "Integration with 1C or your accounting system",
          "IP telephony: call recording linked to client records",
          "Automation: stage changes create tasks, messages and documents themselves",
          "Management dashboard with real-time KPIs",
          "Full mobile adaptation or PWA",
          "Separation by branch and division",
          "Technical documentation and code handover",
          "Staff training and 6 months of technical support",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Holdings, manufacturers and enterprises with complex integrations",
        cta: "Request a quote",
        features: [
          "ERP-level modules: production, HR, budgeting",
          "B2B portal for dealers and partners",
          "Mobile app (iOS / Android) for field staff",
          "AI: lead scoring and forecasting",
          "Multiple legal entities and currencies",
          "Security audit, audit log and backup policy",
          "On-premise data hosting on your own servers",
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
      "A process map: where clients come from and which stages they pass",
      "Interface design and a prototype in Figma",
      "Migration of existing data (Excel, previous CRM)",
      "Roles and access rights configuration",
      "Server or cloud deployment with HTTPS protection",
      "Backup system configuration",
      "A training session for staff and a video guide",
      "A Git repository with full code ownership on your side",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a custom CRM is built",
    sub: "Six stages. The first matters most: the process is understood before any code is written.",
    steps: [
      {
        t: "Process analysis",
        time: "1–2 weeks",
        d: "Together with your staff we map the sales and operational process: where clients come from, who handles them, which stages and documents exist.",
      },
      {
        t: "Technical brief",
        time: "3–5 days",
        d: "Modules, roles, fields and reports are confirmed in writing. Price and timeline are fixed against that document.",
      },
      {
        t: "Interface design",
        time: "1–2 weeks",
        d: "A prototype in Figma. Staff try it, and anything awkward is fixed before code is written.",
      },
      {
        t: "Development",
        time: "4–12 weeks",
        d: "Modules are built in turn and shown to you at every stage. Integrations (1C, telephony, Telegram) are connected.",
      },
      {
        t: "Migration and training",
        time: "1–2 weeks",
        d: "The old database is migrated, staff are trained, and we run in parallel test mode for a few days.",
      },
      {
        t: "Launch and follow-up",
        time: "ongoing",
        d: "The system goes fully live. In the first weeks we watch how it is used and adjust based on real work.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about custom CRM systems.",
    items: [
      {
        q: "How much does custom CRM development cost?",
        a: "Our pricing starts at 25,000,000 UZS — a complete CRM for a sales team: client database, pipeline, tasks, roles, Telegram notifications and reports. The full version with stock control, document flow, finance and 1C integration costs 45,000,000 UZS. For ERP-level modules or a mobile app the price is agreed per project.",
      },
      {
        q: "Why custom rather than off-the-shelf?",
        a: "Because off-the-shelf CRMs are built to be universal and fit no company exactly. You end up bending your process to the software and paying every month for every user. A custom system works the other way round: it fits your process, is paid for once, and the code stays yours. We do not sell templates — every CRM is built from scratch.",
      },
      {
        q: "Isn't a custom CRM more expensive than a ready-made one?",
        a: "The first payment is larger, but an off-the-shelf CRM is billed monthly and per user. With a team of 10–20 people, the subscription exceeds the cost of a custom system within a few years — and that is before the separate cost of configuring it to your process. Over time a custom system is cheaper and it stays yours.",
      },
      {
        q: "How long does a CRM take to build?",
        a: "The Core plan is delivered in 6–10 weeks and the full Business plan in 12–20 weeks. The first stage — process analysis — matters most: it decides whether the system will actually be used.",
      },
      {
        q: "Can you migrate data from our current CRM?",
        a: "Yes. We migrate clients, deals and communication history from Excel, amoCRM, Bitrix24 or another system. Migration is included in every plan.",
      },
      {
        q: "Can it connect to 1C and telephony?",
        a: "Yes. The Business and Enterprise plans include synchronisation with 1C (or another accounting system) and IP telephony integration, so calls are recorded and linked to client records.",
      },
      {
        q: "Where is the data stored?",
        a: "You choose: on a cloud server we recommend or on your own company server (on-premise). In both cases the database is yours, backups are configured and access rights are controlled.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository, and on delivery all code, documentation and access transfer fully to you. Another team can continue the project later — there is no lock-in.",
      },
      {
        q: "Will staff actually adopt the new system?",
        a: "That is precisely why we do not build surplus functionality: each person sees only the fields and buttons they need. On top of that, every plan includes a training session, a video guide and close support in the first weeks.",
      },
    ],
  },
  cta: {
    h: "Shall we turn your process into a system?",
    p: "In a free consultation we review your sales process, identify the modules you need and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const CRM_SYSTEM: Record<Locale, ServiceContent> = { uz, ru, en };
