import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Vizitka sayt" xizmat sahifasi.
 *
 * SEO: "vizitka sayt", "sayt vizitka", "vizitka sayt yaratish",
 * "kichik biznes uchun sayt", "arzon sayt", "shaxsiy sayt",
 * "Toshkentda sayt yaratish" so'rovlariga qaratilgan.
 * Landing sahifasidan farqi matn ichida ochiq tushuntiriladi —
 * ikkala sahifa bir-birini yemasligi uchun.
 */

const uz: ServiceContent = {
  meta: {
    title: "Vizitka sayt yaratish — narxi 4 mln so'mdan",
    description:
      "Vizitka sayt yaratish 4 mln so'mdan. Kompaniya yoki mutaxassis uchun ixcham 3–6 sahifali sayt: xizmatlar, portfolio, aloqa. Adminkali variant — 12 mln. Toshkent, 5–10 kunda.",
  },
  hero: {
    eyebrow: "Vizitka sayt / Sayt-vizitka",
    h1: "Vizitka sayt yaratish — 4 mln so'mdan",
    lead:
      "Internetda rasmiy va ishonchli ko'rinishning eng arzon yo'li. Vizitka sayt — kompaniya yoki mutaxassis haqidagi asosiy ma'lumot ixcham 3–6 sahifada: kim ekanligingiz, nima qilishingiz, qanday natijalaringiz bor va sizga qanday bog'lanish mumkin.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "5–10 kunda ishga tushirish",
      "6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  intro: {
    h: "Vizitka sayt nima va u kimga kerak?",
    p: [
      "Vizitka sayt — bu kompaniya yoki mutaxassisning internetdagi rasmiy tashrif qog'ozi. Odatda u 3–6 sahifadan iborat bo'ladi: bosh sahifa, biz haqimizda, xizmatlar, portfolio yoki narxlar va aloqa. Uning vazifasi sotuv voronkasini qurish emas, balki savolga qisqa va ishonchli javob berish: «Bu kim, nima qiladi va unga ishonsa bo'ladimi?»",
      "Ko'pchilik vizitka saytni landing bilan adashtiradi. Farqi oddiy: landing — bitta sahifa, reklama trafigini arizaga aylantirish uchun; vizitka sayt esa bir necha sahifa va kompaniyaning doimiy rasmiy manzili sifatida ishlaydi. Vizitka saytda menyu bor, har bir bo'lim o'z sahifasiga ega va Google'da alohida chiqishi mumkin.",
      "Bu format kichik biznes, yakka tartibdagi mutaxassis va yangi ochilgan kompaniyalar uchun eng tejamkor boshlanish. Byudjet kichik bo'lsa ham, sayt professional, tez va mobil telefonda mukammal ishlaydi — keyinchalik uni korporativ saytga kengaytirish mumkin.",
    ],
  },
  definition: {
    term: "Vizitka sayt nima?",
    text:
      "Vizitka sayt — kompaniya yoki mutaxassis haqidagi asosiy ma'lumotni 3–6 sahifada ixcham taqdim etadigan, ishonch uyg'otish va bog'lanishni osonlashtirish uchun qurilgan sayt.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Vizitka saytning afzalliklari",
    sub: "Nima uchun eng kichik byudjet ham saytdan boshlanadi:",
    items: [
      "Eng arzon rasmiy sayt varianti",
      "5–10 kunda tayyor bo'ladi",
      "Instagram profilidagi havola uchun ideal",
      "Google va Yandex'da topiladi",
      "Google Maps va biznes profil bilan bog'lanadi",
      "Vizitkangizda QR-kod bilan ishlaydi",
      "Mijoz sizni jiddiy qabul qiladi",
      "Portfolio va sharhlar bir joyda",
      "Telefon, Telegram va yo'nalish bir bosishda",
      "Keyinchalik kengaytirsa bo'ladi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "So'nggi ishlarimizdan",
    sub: "Har bir loyiha noldan chizilgan: dizayn, matn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["scriber-arts", "myyurist-app", "cleanza"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Vizitka sayt nima beradi?",
    sub: "Kichik byudjet — kichik natija degani emas. Quyida u aniq nimaga ta'sir qiladi.",
    items: [
      {
        t: "Birinchi taassurot",
        d: "Mijoz sizni Google'da yoki Instagram profilidan qidiradi. Ijtimoiy tarmoq sahifasi o'rniga rasmiy sayt chiqsa, ishonch darajasi darhol ko'tariladi.",
      },
      {
        t: "Eng past kirish narxi",
        d: "Sahifalar kam va tuzilma sodda bo'lgani uchun narx korporativ saytdan bir necha barobar past. Bu — internetdagi mavjudlikning eng arzon yo'li.",
      },
      {
        t: "Mahalliy qidiruvda chiqish",
        d: "Sayt Google Biznes profili va xaritalar bilan bog'lanadi. «Yaqin atrofdagi stomatolog» kabi so'rovlarda ko'rinish imkoniyati paydo bo'ladi.",
      },
      {
        t: "Ijtimoiy tarmoqqa bog'liq emassiz",
        d: "Instagram akkaunti bloklanishi yoki qoidalar o'zgarishi mumkin. Sayt esa sizniki — uni hech kim o'chira olmaydi.",
      },
      {
        t: "Bog'lanish oson",
        d: "Telefon, Telegram, xarita va ish vaqti bir bosishda. Mijoz izlab yurmaydi, shuning uchun murojaat ko'proq bo'ladi.",
      },
      {
        t: "O'sish uchun poydevor",
        d: "Biznes kengayganda vizitka saytni korporativ saytga yoki internet-do'konga aylantiramiz — dizayn va matn qayta ishlatiladi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Vizitka sayt kimlar uchun eng foydali",
    sub: "Taklifi aniq va ko'p sahifali katta saytga hali ehtiyoji yo'q bizneslar.",
    items: [
      {
        t: "Yakka tartibdagi mutaxassislar",
        d: "Shifokor, yurist, murabbiy, fotograf, dizayner, repetitor — shaxsiy brend uchun rasmiy sahifa va portfolio.",
      },
      {
        t: "Kichik xizmat ko'rsatuvchi bizneslar",
        d: "Salon, ustaxona, ta'mirlash, klining, avtoservis — xizmatlar, narxlar va manzil bilan.",
      },
      {
        t: "Yangi ochilgan kompaniyalar",
        d: "Ro'yxatdan o'tgan, lekin hali portfolio yig'ilmagan biznes: rasmiy sayt bilan bozorga kirish.",
      },
      {
        t: "Kafe, restoran va mehmonxonalar",
        d: "Menyu, galereya, joylashuv va bron qilish uchun aloqa — mijoz izlagan hamma narsa.",
      },
      {
        t: "Filial va vakolatxonalar",
        d: "Bosh kompaniyaning mahalliy vakili uchun alohida, hududga moslashtirilgan sahifa.",
      },
      {
        t: "Tender va litsenziya uchun",
        d: "Ba'zi hujjatlarda rasmiy sayt manzili talab qilinadi. Vizitka sayt bu masalani eng arzon yopadi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Vizitka sayt narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga domen sozlash, hosting'ga joylashtirish va texnik qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul konsultatsiyadan keyin, sahifalar soniga qarab tasdiqlanadi. To'lov ikki bosqichda: 50% oldindan, 50% topshirishda.",
    tiers: [
      {
        name: "Start",
        tagline: "Ixcham vizitka sayt",
        price: "4 000 000",
        priceNote: "so'mdan",
        term: "5–7 ish kuni",
        best: "Yakka mutaxassis va yangi boshlangan kichik biznes",
        cta: "Start'ni tanlash",
        features: [
          "3–5 ta sahifa (bosh sahifa, biz haqimizda, xizmatlar, aloqa)",
          "Tayyor asosda brendingizga moslashtirilgan dizayn",
          "Barcha qurilmalarga moslashuv (mobil, planshet, kompyuter)",
          "Aloqa shakli + Telegram'ga xabar yuborish",
          "Xarita, ish vaqti va bir bosishli qo'ng'iroq",
          "Asosiy texnik SEO: meta teglar, sarlavhalar, sitemap, robots.txt",
          "Google Analytics va Search Console ulash",
          "Domen va hosting sozlash",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "Adminkali va individual dizayn",
        price: "12 000 000",
        priceNote: "so'm",
        term: "10–15 ish kuni",
        best: "Portfolio va yangiliklarni o'zi yuritmoqchi bo'lgan biznes",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "6–10 ta sahifa, kengaytiriladigan tuzilma",
          "Noldan chizilgan individual dizayn (Figma maketi bilan)",
          "Admin panel — matn, rasm, xizmat va portfolioni o'zingiz boshqarasiz",
          "Ko'p tillilik (o'zbek / rus / ingliz)",
          "Portfolio yoki galereya moduli",
          "Sotuvga yo'naltirilgan professional matn (copywriting)",
          "Jonli animatsiyalar va scroll effektlari",
          "Kengaytirilgan SEO: kalit so'zlar tahlili, Schema.org, tezlik optimizatsiyasi",
          "Google Biznes profili va mahalliy SEO sozlamasi",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Premium",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Nostandart dizayn, animatsiya yoki qo'shimcha modul kerak bo'lgan loyihalar",
        cta: "Taklif so'rash",
        features: [
          "3D grafika, video-fon va murakkab interaktiv sahnalar",
          "Onlayn bron qilish yoki navbat moduli",
          "Blog va yangiliklar bo'limi",
          "Ko'p filial va hududiy sahifalar",
          "CRM yoki 1C bilan integratsiya",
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
      "Bepul konsultatsiya va texnik topshiriq tuzish",
      "Domen ro'yxatdan o'tkazishga yordam va DNS sozlash",
      "SSL sertifikati (HTTPS) va himoyalangan aloqa shakllari",
      "Mobil, planshet va kompyuterda tekshirilgan moslashuv",
      "Google Search Console va Analytics'ga ulash",
      "Sayt tezligini optimallashtirish (rasm siqish, kesh, CDN)",
      "Google va Yandex'ga indeksatsiyaga yuborish",
      "Saytni boshqarish bo'yicha video-qo'llanma",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Vizitka sayt qanday yaratiladi",
    sub: "Beshta bosqich — har bosqich oxirida natijani ko'rasiz va tasdiqlaysiz.",
    steps: [
      {
        t: "Bepul konsultatsiya",
        time: "1 kun",
        d: "Biznesingiz va mijozlaringizni muhokama qilamiz. Nechta sahifa yetarli ekanini aytamiz — kerak bo'lmagan narsani sotmaymiz.",
      },
      {
        t: "Tuzilma va matn",
        time: "1–2 kun",
        d: "Sahifalar ro'yxati va har birining matni tayyorlanadi. Siz tasdiqlaganingizdan keyin keyingi bosqichga o'tamiz.",
      },
      {
        t: "Dizayn",
        time: "2–4 kun",
        d: "Figma'da maket chiziladi. Rangi, shrifti va uslubi brendingizga moslashtiriladi.",
      },
      {
        t: "Dasturlash va sinov",
        time: "2–5 kun",
        d: "Sayt Next.js asosida quriladi, tezlik va SEO optimallashtiriladi, barcha qurilmada sinovdan o'tkaziladi.",
      },
      {
        t: "Ishga tushirish",
        time: "1 kun",
        d: "Domen ulanadi, analitika sozlanadi, sayt Google'ga yuboriladi va 6 oylik qo'llab-quvvatlash boshlanadi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Vizitka sayt yaratish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Vizitka sayt yasash qancha turadi?",
        a: "Bizda narxlar 4 000 000 so'mdan boshlanadi — bu 3–5 sahifali, mobilga to'liq mos va SEO'ga tayyor sayt. Individual dizayn, admin panel va ko'p tillilik bilan to'liq variant 12 000 000 so'm turadi. Nostandart dizayn yoki bron qilish moduli kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Vizitka sayt bilan landing orasida farq nima?",
        a: "Landing — bitta sahifa, u reklama trafigini arizaga aylantirish uchun quriladi va aksiya yoki bitta mahsulotni sotishga yo'naltiriladi. Vizitka sayt esa bir necha sahifadan iborat va kompaniyaning doimiy rasmiy manzili bo'lib xizmat qiladi: menyu bor, har bir bo'lim alohida sahifa. Reklama ko'p ishlatsangiz — landing, doimiy rasmiy sahifa kerak bo'lsa — vizitka sayt. Ikkalasini birga qilish ham mumkin.",
      },
      {
        q: "Sayt necha kunda tayyor bo'ladi?",
        a: "Start tarifidagi vizitka sayt odatda 5–7 ish kunida, adminkali Business tarifi 10–15 ish kunida topshiriladi. Matn va rasmlaringiz tayyor bo'lsa, muddat sezilarli qisqaradi.",
      },
      {
        q: "Domen va hosting narxga kiradimi?",
        a: "Domen va hosting sozlash ishlari narxga kiradi. Domenning o'zi (.uz odatda yiliga 150 000 – 400 000 so'm) va hosting to'lovi provayderga to'g'ridan-to'g'ri to'lanadi — qaysi variant tejamkor ekanini aytamiz va ro'yxatdan o'tkazishda yordam beramiz.",
      },
      {
        q: "Sayt Google'da chiqadimi?",
        a: "Sayt qidiruvga tayyor holda topshiriladi: to'g'ri meta teglar, semantik sarlavhalar, sitemap, robots.txt va tezlik optimizatsiyasi o'rnatiladi hamda Search Console'ga ulanadi. Kichik biznes uchun eng samarali yo'l — mahalliy qidiruv: Google Biznes profili bilan bog'lash orqali «yaqin atrofdagi» so'rovlarda ko'rinasiz.",
      },
      {
        q: "Instagram akkauntim bor, sayt ham kerakmi?",
        a: "Ha, chunki ular boshqa vazifani bajaradi. Instagram — kontent va auditoriya, sayt esa — rasmiy manzil: uni Google topadi, unga qo'ng'iroq va yo'nalish tugmalari joylanadi, va u sizga tegishli. Akkaunt bloklansa ham sayt ishlashda davom etadi.",
      },
      {
        q: "Keyinchalik saytni kengaytirsam bo'ladimi?",
        a: "Albatta. Vizitka saytdan korporativ saytga yoki internet-do'konga o'tish biz uchun odatiy jarayon: mavjud dizayn, matn va texnik asos qayta ishlatiladi, shuning uchun kengaytirish noldan qurishdan arzonroq tushadi.",
      },
      {
        q: "Toshkentdan tashqarida bo'lsam ham ishlay olasizmi?",
        a: "Ha. Loyihalarning katta qismini masofadan olib boramiz — muloqot Telegram va onlayn uchrashuvlar orqali, hujjatlar elektron rasmiylashtiriladi. O'zbekistonning istalgan viloyatidan buyurtma qabul qilamiz.",
      },
    ],
  },
  cta: {
    h: "Vizitka sayt buyurtma qilasizmi?",
    p: "Bepul konsultatsiyada nechta sahifa yetarli ekanini aniqlaymiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Создание сайта-визитки — цена от 4 млн сум",
    description:
      "Создание сайта-визитки от 4 млн сум. Компактный сайт на 3–6 страниц для компании или специалиста: услуги, портфолио, контакты. С админкой — 12 млн. Ташкент, 5–10 дней.",
  },
  hero: {
    eyebrow: "Сайт-визитка",
    h1: "Создание сайта-визитки — от 4 млн сум",
    lead:
      "Самый доступный способ выглядеть в интернете официально и надёжно. Сайт-визитка — это основная информация о компании или специалисте на 3–6 страницах: кто вы, чем занимаетесь, какие у вас результаты и как с вами связаться.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Запуск за 5–10 дней",
      "6 месяцев техподдержки",
    ],
  },
  intro: {
    h: "Что такое сайт-визитка и кому он нужен?",
    p: [
      "Сайт-визитка — это официальная визитная карточка компании или специалиста в интернете. Обычно он состоит из 3–6 страниц: главная, о нас, услуги, портфолио или цены и контакты. Его задача — не построить воронку продаж, а коротко и убедительно ответить на вопрос: «Кто это, чем занимается и можно ли доверять?»",
      "Сайт-визитку часто путают с лендингом. Разница простая: лендинг — одна страница, созданная превращать рекламный трафик в заявки; сайт-визитка — несколько страниц, работающих как постоянный официальный адрес компании. Здесь есть меню, у каждого раздела своя страница, и каждая может выходить в Google отдельно.",
      "Такой формат — самый экономный старт для малого бизнеса, частных специалистов и недавно открывшихся компаний. Даже при небольшом бюджете сайт получается профессиональным, быстрым и безупречным на телефоне, а позже его можно расширить до корпоративного.",
    ],
  },
  definition: {
    term: "Что такое сайт-визитка?",
    text:
      "Сайт-визитка — это сайт на 3–6 страниц, который компактно представляет основную информацию о компании или специалисте и создан для доверия и простого контакта.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества сайта-визитки",
    sub: "Почему даже самый маленький бюджет начинается с сайта:",
    items: [
      "Самый доступный вариант официального сайта",
      "Готов за 5–10 дней",
      "Идеален для ссылки в профиле Instagram",
      "Находится в Google и Яндексе",
      "Связывается с Google Картами и бизнес-профилем",
      "Работает с QR-кодом на визитке",
      "Клиент воспринимает вас всерьёз",
      "Портфолио и отзывы в одном месте",
      "Телефон, Telegram и маршрут в один клик",
      "Можно расширить позже",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Из наших недавних работ",
    sub: "Каждый проект нарисован с нуля: дизайн, тексты и разработка — наши.",
    cta: "Все проекты",
    slugs: ["scriber-arts", "myyurist-app", "cleanza"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что даёт сайт-визитка",
    sub: "Небольшой бюджет не значит небольшой результат. Ниже — на что он влияет конкретно.",
    items: [
      {
        t: "Первое впечатление",
        d: "Клиент ищет вас в Google или через профиль в Instagram. Если вместо страницы в соцсети появляется официальный сайт, уровень доверия сразу растёт.",
      },
      {
        t: "Минимальная цена входа",
        d: "Страниц немного и структура простая, поэтому цена в разы ниже корпоративного сайта. Это самый доступный способ присутствия в интернете.",
      },
      {
        t: "Видимость в локальном поиске",
        d: "Сайт связывается с бизнес-профилем Google и картами. Появляется шанс попадать в запросы вроде «стоматолог рядом со мной».",
      },
      {
        t: "Вы не зависите от соцсетей",
        d: "Аккаунт в Instagram могут заблокировать, правила могут поменяться. Сайт же принадлежит вам — его никто не удалит.",
      },
      {
        t: "Связаться просто",
        d: "Телефон, Telegram, карта и часы работы в один клик. Клиенту не нужно ничего искать, поэтому обращений становится больше.",
      },
      {
        t: "Фундамент для роста",
        d: "Когда бизнес вырастет, превратим визитку в корпоративный сайт или интернет-магазин — дизайн и тексты переиспользуются.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Кому сайт-визитка полезнее всего",
    sub: "Бизнесу с понятным предложением, которому большой многостраничный сайт пока не нужен.",
    items: [
      {
        t: "Частные специалисты",
        d: "Врач, юрист, тренер, фотограф, дизайнер, репетитор — официальная страница и портфолио для личного бренда.",
      },
      {
        t: "Небольшой сервисный бизнес",
        d: "Салон, мастерская, ремонт, клининг, автосервис — с услугами, ценами и адресом.",
      },
      {
        t: "Недавно открывшиеся компании",
        d: "Бизнес зарегистрирован, но портфолио ещё не собрано: выход на рынок с официальным сайтом.",
      },
      {
        t: "Кафе, рестораны и гостиницы",
        d: "Меню, галерея, расположение и контакты для брони — всё, что ищет клиент.",
      },
      {
        t: "Филиалы и представительства",
        d: "Отдельная страница локального представителя головной компании, адаптированная под регион.",
      },
      {
        t: "Для тендеров и лицензий",
        d: "В части документов требуется адрес официального сайта. Визитка закрывает этот вопрос дешевле всего.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость сайта-визитки — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входит настройка домена, размещение на хостинге и техподдержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной консультации и зависит от числа страниц. Оплата в два этапа: 50% предоплата, 50% при сдаче.",
    tiers: [
      {
        name: "Start",
        tagline: "Компактный сайт-визитка",
        price: "4 000 000",
        priceNote: "сум",
        term: "5–7 рабочих дней",
        best: "Частным специалистам и начинающему малому бизнесу",
        cta: "Выбрать Start",
        features: [
          "3–5 страниц (главная, о нас, услуги, контакты)",
          "Дизайн на готовой основе с адаптацией под бренд",
          "Адаптация под все устройства (мобильный, планшет, компьютер)",
          "Форма связи + уведомления в Telegram",
          "Карта, часы работы и звонок в один клик",
          "Базовое техническое SEO: мета-теги, заголовки, sitemap, robots.txt",
          "Подключение Google Analytics и Search Console",
          "Настройка домена и хостинга",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Business",
        tagline: "Админка и индивидуальный дизайн",
        price: "12 000 000",
        priceNote: "сум",
        term: "10–15 рабочих дней",
        best: "Бизнесу, который сам ведёт портфолио и новости",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "6–10 страниц, расширяемая структура",
          "Индивидуальный дизайн с нуля (с макетом в Figma)",
          "Админ-панель — тексты, изображения, услуги и портфолио под вашим управлением",
          "Мультиязычность (узбекский / русский / английский)",
          "Модуль портфолио или галереи",
          "Продающие тексты (копирайтинг)",
          "Живые анимации и scroll-эффекты",
          "Расширенное SEO: анализ ключевых слов, Schema.org, оптимизация скорости",
          "Настройка бизнес-профиля Google и локального SEO",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Premium",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Проектам с нестандартным дизайном, анимацией или дополнительными модулями",
        cta: "Запросить предложение",
        features: [
          "3D-графика, видеофон и сложные интерактивные сцены",
          "Модуль онлайн-брони или записи",
          "Раздел блога и новостей",
          "Несколько филиалов и региональные страницы",
          "Интеграция с CRM или 1С",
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
      "Бесплатная консультация и составление технического задания",
      "Помощь с регистрацией домена и настройка DNS",
      "SSL-сертификат (HTTPS) и защищённые формы",
      "Проверенная адаптация под мобильный, планшет и компьютер",
      "Подключение Google Search Console и Analytics",
      "Оптимизация скорости сайта (сжатие изображений, кеш, CDN)",
      "Отправка на индексацию в Google и Яндекс",
      "Видеоинструкция по управлению сайтом",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся сайт-визитка",
    sub: "Пять этапов — в конце каждого вы видите результат и подтверждаете его.",
    steps: [
      {
        t: "Бесплатная консультация",
        time: "1 день",
        d: "Обсуждаем бизнес и клиентов. Скажем, скольких страниц достаточно — не продаём лишнего.",
      },
      {
        t: "Структура и тексты",
        time: "1–2 дня",
        d: "Готовим список страниц и текст для каждой. После вашего утверждения переходим дальше.",
      },
      {
        t: "Дизайн",
        time: "2–4 дня",
        d: "Рисуем макет в Figma. Цвета, шрифты и стиль подстраиваем под бренд.",
      },
      {
        t: "Разработка и тестирование",
        time: "2–5 дней",
        d: "Собираем сайт на Next.js, оптимизируем скорость и SEO, тестируем на всех устройствах.",
      },
      {
        t: "Запуск",
        time: "1 день",
        d: "Подключаем домен, настраиваем аналитику, отправляем сайт в Google и начинаем 6 месяцев поддержки.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о создании сайта-визитки.",
    items: [
      {
        q: "Сколько стоит сделать сайт-визитку?",
        a: "У нас цены начинаются от 4 000 000 сум — это сайт на 3–5 страниц, полностью адаптивный и готовый к SEO. Полный вариант с индивидуальным дизайном, админ-панелью и мультиязычностью стоит 12 000 000 сум. Если нужен нестандартный дизайн или модуль брони, цена определяется по договору.",
      },
      {
        q: "Чем сайт-визитка отличается от лендинга?",
        a: "Лендинг — одна страница, созданная превращать рекламный трафик в заявки, обычно под акцию или один продукт. Сайт-визитка состоит из нескольких страниц и работает как постоянный официальный адрес компании: есть меню, у каждого раздела своя страница. Много рекламы — лендинг; нужна постоянная официальная страница — визитка. Можно сделать и то, и другое.",
      },
      {
        q: "За сколько дней будет готов сайт?",
        a: "Сайт-визитка на тарифе Start обычно сдаётся за 5–7 рабочих дней, тариф Business с админкой — за 10–15. Если тексты и фотографии готовы, срок заметно сокращается.",
      },
      {
        q: "Домен и хостинг входят в стоимость?",
        a: "Работы по настройке домена и хостинга входят. Сам домен (.uz обычно 150 000 – 400 000 сум в год) и хостинг оплачиваются провайдеру напрямую — подскажем экономичный вариант и поможем с регистрацией.",
      },
      {
        q: "Будет ли сайт виден в Google?",
        a: "Сайт сдаётся подготовленным к поиску: корректные мета-теги, семантические заголовки, sitemap, robots.txt, оптимизация скорости и подключение к Search Console. Для малого бизнеса самый эффективный путь — локальный поиск: связка с бизнес-профилем Google даёт показы по запросам «рядом со мной».",
      },
      {
        q: "У меня есть Instagram, сайт тоже нужен?",
        a: "Да, потому что задачи разные. Instagram — это контент и аудитория, сайт — официальный адрес: его находит Google, на нём есть кнопки звонка и маршрута, и он принадлежит вам. Даже если аккаунт заблокируют, сайт продолжит работать.",
      },
      {
        q: "Можно ли расширить сайт позже?",
        a: "Конечно. Переход с визитки на корпоративный сайт или интернет-магазин — обычная для нас процедура: существующий дизайн, тексты и техническая база переиспользуются, поэтому расширение дешевле разработки с нуля.",
      },
      {
        q: "Работаете ли вы, если я не в Ташкенте?",
        a: "Да. Большинство проектов ведём удалённо — общение в Telegram и на онлайн-встречах, документы оформляем электронно. Принимаем заказы из любого региона Узбекистана.",
      },
    ],
  },
  cta: {
    h: "Закажем сайт-визитку?",
    p: "На бесплатной консультации определим, скольких страниц достаточно, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Business-card website development — from 4M UZS",
    description:
      "Business-card website development from 4M UZS. A compact 3–6 page site for a company or professional: services, portfolio, contact. With an admin panel — 12M UZS. Tashkent, 5–10 days.",
  },
  hero: {
    eyebrow: "Business-card website",
    h1: "Business-card website development — from 4M UZS",
    lead:
      "The most affordable way to look official and credible online. A business-card website presents the essentials about a company or professional across 3–6 pages: who you are, what you do, what results you have and how to reach you.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Launch in 5–10 days",
      "6 months of technical support",
    ],
  },
  intro: {
    h: "What is a business-card website and who is it for?",
    p: [
      "A business-card website is a company's or professional's official calling card online. It usually spans 3–6 pages: home, about, services, portfolio or pricing, and contact. Its job is not to build a sales funnel but to answer one question briefly and convincingly: who is this, what do they do and can they be trusted?",
      "It is often confused with a landing page. The difference is simple: a landing page is a single page built to turn ad traffic into enquiries; a business-card site is several pages acting as a company's permanent official address. It has a menu, each section has its own page, and each can rank in Google separately.",
      "This format is the most economical start for small businesses, independent professionals and newly formed companies. Even on a modest budget the site is professional, fast and flawless on mobile — and it can be expanded into a corporate website later.",
    ],
  },
  definition: {
    term: "What is a business-card website?",
    text:
      "A business-card website is a 3–6 page site that compactly presents the essentials about a company or professional, built to earn trust and make contact easy.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a business-card website",
    sub: "Why even the smallest budget starts with a website:",
    items: [
      "The most affordable official website",
      "Ready in 5–10 days",
      "Ideal for the link in your Instagram bio",
      "Found in Google and Yandex",
      "Connects to Google Maps and Business Profile",
      "Works with a QR code on your printed card",
      "Clients take you seriously",
      "Portfolio and reviews in one place",
      "Phone, Telegram and directions in one tap",
      "Can be extended later",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "From our recent work",
    sub: "Every project is drawn from scratch: the design, the copy and the engineering are all ours.",
    cta: "All projects",
    slugs: ["scriber-arts", "myyurist-app", "cleanza"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a business-card website does for you",
    sub: "A small budget does not mean a small result. Here is what it actually affects.",
    items: [
      {
        t: "First impressions",
        d: "Clients look you up in Google or from your Instagram bio. When an official website appears instead of a social profile, trust rises immediately.",
      },
      {
        t: "The lowest entry price",
        d: "Few pages and a simple structure mean a price several times below a corporate site. It is the cheapest way to exist online.",
      },
      {
        t: "Visibility in local search",
        d: "The site links to your Google Business Profile and Maps, opening up 'near me' queries such as 'dentist near me'.",
      },
      {
        t: "You do not depend on social media",
        d: "An Instagram account can be blocked and the rules can change. Your website is yours — nobody can take it down.",
      },
      {
        t: "Contact is easy",
        d: "Phone, Telegram, map and opening hours in one tap. Clients do not have to hunt for anything, so more of them get in touch.",
      },
      {
        t: "A foundation for growth",
        d: "As the business grows we turn the card site into a corporate website or online store — design and copy are reused.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Who benefits most from a business-card website",
    sub: "Businesses with a clear offer that do not yet need a large multi-page site.",
    items: [
      {
        t: "Independent professionals",
        d: "Doctors, lawyers, coaches, photographers, designers, tutors — an official page and portfolio for a personal brand.",
      },
      {
        t: "Small service businesses",
        d: "Salons, workshops, repairs, cleaning, car services — with services, prices and location.",
      },
      {
        t: "Newly founded companies",
        d: "Registered but without a portfolio yet: enter the market with an official website.",
      },
      {
        t: "Cafés, restaurants and hotels",
        d: "Menu, gallery, location and booking contacts — everything a customer looks for.",
      },
      {
        t: "Branches and representative offices",
        d: "A separate, region-adapted page for a local representative of a parent company.",
      },
      {
        t: "For tenders and licences",
        d: "Some paperwork requires an official website address. A card site closes that gap most cheaply.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Business-card website price — three plans",
    sub: "Pricing is transparent. Every plan includes domain setup, hosting deployment and technical support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free consultation and depends on the number of pages. Payment in two stages: 50% up front, 50% on delivery.",
    tiers: [
      {
        name: "Start",
        tagline: "Compact business-card website",
        price: "4,000,000",
        priceNote: "UZS and up",
        term: "5–7 working days",
        best: "Independent professionals and early-stage small businesses",
        cta: "Choose Start",
        features: [
          "3–5 pages (home, about, services, contact)",
          "Design adapted from a proven base to fit your brand",
          "Adaptation for every device (mobile, tablet, desktop)",
          "Contact form with Telegram notifications",
          "Map, opening hours and one-tap calling",
          "Core technical SEO: meta tags, headings, sitemap, robots.txt",
          "Google Analytics and Search Console setup",
          "Domain and hosting configuration",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "Admin panel and bespoke design",
        price: "12,000,000",
        priceNote: "UZS",
        term: "10–15 working days",
        best: "Businesses that manage their own portfolio and news",
        cta: "Choose Business",
        featured: true,
        features: [
          "6–10 pages with an extendable structure",
          "Bespoke design from scratch (with a Figma mockup)",
          "Admin panel — text, images, services and portfolio under your control",
          "Multilingual (Uzbek / Russian / English)",
          "Portfolio or gallery module",
          "Conversion-focused copywriting",
          "Live animations and scroll effects",
          "Advanced SEO: keyword research, Schema.org, speed optimisation",
          "Google Business Profile and local SEO setup",
          "6 months of technical support",
        ],
      },
      {
        name: "Premium",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Projects needing non-standard design, animation or extra modules",
        cta: "Request a quote",
        features: [
          "3D graphics, video backgrounds and complex interactive scenes",
          "Online booking or appointment module",
          "Blog and news section",
          "Multiple branches and regional pages",
          "Integration with CRM or 1C",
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
      "Free consultation and technical brief",
      "Help with domain registration and DNS setup",
      "SSL certificate (HTTPS) and secure forms",
      "Verified adaptation for mobile, tablet and desktop",
      "Google Search Console and Analytics connection",
      "Site speed optimisation (image compression, caching, CDN)",
      "Submission for indexing to Google and Yandex",
      "A video guide to managing the site",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a business-card website is built",
    sub: "Five stages — you see and approve the result at the end of each.",
    steps: [
      {
        t: "Free consultation",
        time: "1 day",
        d: "We discuss your business and your clients, then tell you how many pages are enough — we do not upsell.",
      },
      {
        t: "Structure and copy",
        time: "1–2 days",
        d: "We prepare the page list and the copy for each. Once you approve it, we move on.",
      },
      {
        t: "Design",
        time: "2–4 days",
        d: "The mockup is drawn in Figma, with colours, typography and style matched to your brand.",
      },
      {
        t: "Development and testing",
        time: "2–5 days",
        d: "The site is built on Next.js, optimised for speed and SEO, and tested across devices.",
      },
      {
        t: "Launch",
        time: "1 day",
        d: "We connect the domain, configure analytics, submit the site to Google and start 6 months of support.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about business-card websites.",
    items: [
      {
        q: "How much does a business-card website cost?",
        a: "Our pricing starts at 4,000,000 UZS — a 3–5 page, fully responsive, SEO-ready site. The full version with bespoke design, an admin panel and multilingual support costs 12,000,000 UZS. For non-standard design or a booking module the price is agreed per project.",
      },
      {
        q: "How does it differ from a landing page?",
        a: "A landing page is a single page built to turn ad traffic into enquiries, usually for one promotion or product. A business-card site has several pages and works as a company's permanent official address: it has a menu and each section is its own page. Heavy on advertising — landing page; need a permanent official presence — business-card site. You can have both.",
      },
      {
        q: "How long does it take?",
        a: "A business-card site on the Start plan is usually delivered in 5–7 working days; the Business plan with an admin panel takes 10–15. With your copy and photos ready, the timeline shortens noticeably.",
      },
      {
        q: "Are the domain and hosting included?",
        a: "Domain and hosting configuration work is included. The domain itself (.uz typically 150,000–400,000 UZS per year) and hosting are paid directly to the provider — we advise on the most economical option and help with registration.",
      },
      {
        q: "Will the site show up in Google?",
        a: "The site ships search-ready: correct meta tags, semantic headings, sitemap, robots.txt, speed optimisation and a Search Console connection. For small businesses the most effective route is local search: linking to your Google Business Profile earns impressions for 'near me' queries.",
      },
      {
        q: "I already have Instagram — do I still need a website?",
        a: "Yes, because they do different jobs. Instagram is content and audience; a website is your official address — Google finds it, it carries call and directions buttons, and it belongs to you. If the account is ever blocked, the site keeps working.",
      },
      {
        q: "Can the site be expanded later?",
        a: "Of course. Moving from a card site to a corporate website or online store is routine for us: the existing design, copy and technical base are reused, so expanding costs less than building from scratch.",
      },
      {
        q: "Do you work with clients outside Tashkent?",
        a: "Yes. We run most projects remotely — communication over Telegram and online meetings, with documents handled electronically. We accept orders from any region of Uzbekistan.",
      },
    ],
  },
  cta: {
    h: "Ready to order a business-card website?",
    p: "In a free consultation we work out how many pages are enough and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const BUSINESS_CARD_SITE: Record<Locale, ServiceContent> = { uz, ru, en };
