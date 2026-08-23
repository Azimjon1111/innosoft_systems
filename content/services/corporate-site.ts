import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Korporativ sayt" xizmat sahifasi.
 *
 * SEO: O'zbekiston bozorida eng ko'p qidiriladigan iboralar —
 * "korporativ sayt", "korporativ sayt yaratish / yasash / narxi",
 * "kompaniya uchun sayt", "biznes uchun sayt", "ko'p sahifali sayt",
 * "sayt-vizitka yoki korporativ sayt", "tender uchun sayt",
 * "Toshkentda sayt yaratish" — sarlavha, matn va FAQ savollariga
 * tabiiy joylashtirilgan.
 */

const uz: ServiceContent = {
  meta: {
    title: "Korporativ sayt yaratish — narxi 8 mln so'mdan",
    description:
      "Kompaniyangiz uchun korporativ sayt yaratish 8 mln so'mdan. Admin panel va individual dizayn bilan — 18 mln so'm. Uch tilli, tez yuklanadigan, SEO'ga tayyor ko'p sahifali sayt. Toshkent.",
  },
  hero: {
    eyebrow: "Korporativ sayt / Kompaniya sayti",
    h1: "Korporativ sayt yaratish — 8 mln so'mdan",
    lead:
      "Mijoz, hamkor va investor sizni birinchi marta internetdan qidiradi. Korporativ sayt — kompaniyangizning rasmiy yuzi: xizmatlar, loyihalar, jamoa va sertifikatlar bir joyda, uch tilda va Google'da topiladigan holatda.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "3 tilda (uz / ru / en)",
      "6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  intro: {
    h: "Korporativ sayt nima va u kompaniyangizga nima beradi?",
    p: [
      "Korporativ sayt — bu kompaniya haqidagi to'liq ma'lumot tizimli tarzda joylashtirilgan ko'p sahifali veb-sayt. Bir sahifali landingdan farqli o'laroq, unda alohida bo'limlar bo'ladi: kompaniya haqida, xizmatlar yoki mahsulotlar katalogi, amalga oshirilgan loyihalar, jamoa, sertifikat va litsenziyalar, yangiliklar hamda aloqa. Har bir bo'lim o'z manziliga ega — bu esa Google'da har biri alohida so'rov bo'yicha chiqishi imkonini beradi.",
      "Kompaniya uchun sayt bugun shunchaki «bo'lsa yaxshi» narsa emas. Tender va davlat buyurtmalarida, chet ellik hamkor bilan muzokarada, bank yoki investor bilan ishlashda birinchi so'raladigan narsa — rasmiy sayt. Sayti yo'q yoki eskirgan kompaniya jiddiy qabul qilinmaydi, hujjatlari to'g'ri bo'lsa ham.",
      "Innosoft Systems korporativ saytni brend ovozi sifatida quradi: tuzilma biznes jarayoningizga, matn esa auditoriyangizga moslashtiriladi. Sayt uch tilda (o'zbek, rus, ingliz) ishlaydi, admin panel orqali o'zingiz boshqarasiz va dastlabdan qidiruv tizimlariga tayyor holda topshiriladi.",
    ],
  },
  definition: {
    term: "Korporativ sayt nima?",
    text:
      "Korporativ sayt — kompaniyaning xizmatlari, loyihalari, jamoasi va aloqa ma'lumotlarini bir tizimda taqdim etadigan, ishonch uyg'otish va mijoz jalb qilish uchun qurilgan ko'p sahifali veb-sayt.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Korporativ saytning afzalliklari",
    sub: "Nima uchun jiddiy biznes landing bilan cheklanmaydi:",
    items: [
      "Kompaniya ishonchli va yirik ko'rinadi",
      "Tender va shartnomalarda talab qilinadi",
      "Har bir xizmat alohida sahifa — Google'da ko'proq chiqadi",
      "Uch tilda: mahalliy va xorijiy mijoz uchun",
      "Portfolio va sertifikatlar bir joyda",
      "Admin panel orqali o'zingiz boshqarasiz",
      "Vakansiya va jamoa bo'limi — kadr jalb qiladi",
      "Blog orqali doimiy SEO trafik keladi",
      "CRM va Telegram bilan integratsiya",
      "Yillar davomida kengaytirib borish mumkin",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan korporativ saytlar",
    sub: "Har bir loyiha noldan chizilgan: tuzilma, dizayn, matn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["global-building-group", "ung-overseas", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Korporativ sayt biznesga nima beradi?",
    sub: "Sayt xarajat emas — u sotuv, ishga qabul va obro' vositasi. Quyida aniq nimaga ta'sir qilishi.",
    items: [
      {
        t: "Ishonch va obro'",
        d: "Mijoz shartnoma imzolashdan oldin sizni qidiradi. Professional sayt, real loyihalar va sertifikatlar — bu «biz jiddiy kompaniyamiz» degan eng arzon isbot.",
      },
      {
        t: "Google'dan doimiy mijoz",
        d: "Har bir xizmat uchun alohida sahifa — alohida so'rov bo'yicha chiqish imkoni. Reklamaga to'lamasdan, qidiruvdan har oy mijoz kelib turadi.",
      },
      {
        t: "Tender va yirik shartnomalar",
        d: "Davlat buyurtmasi, xalqaro hamkorlik va bank bilan ishlashda rasmiy sayt ko'pincha majburiy talab. Sayt yo'qligi arizani boshidayoq to'xtatadi.",
      },
      {
        t: "Ko'p tilli auditoriya",
        d: "O'zbek, rus va ingliz tillari bitta tizimda. Xorijiy hamkor sizni o'z tilida o'qiydi — muzokara ancha oson boshlanadi.",
      },
      {
        t: "Kadr jalb qilish",
        d: "Vakansiya va jamoa bo'limi bilan sayt HR vositasiga aylanadi. Nomzod kompaniya madaniyatini ko'radi va o'zi murojaat qiladi.",
      },
      {
        t: "Boshqaruv sizning qo'lingizda",
        d: "Admin panel orqali yangilik, loyiha, xizmat va narxlarni dasturchisiz o'zgartirasiz. Har kichik tuzatish uchun agentlikka murojaat qilmaysiz.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa bizneslar korporativ sayt quradi",
    sub: "Bir sahifali sayt yetarli bo'lmaydigan, faoliyati keng va ishonch talab qiladigan sohalar.",
    items: [
      {
        t: "Ishlab chiqarish va zavodlar",
        d: "Mahsulot katalogi, sifat sertifikatlari, ishlab chiqarish quvvati va dilerlik bo'limi — xaridor va hamkor uchun to'liq ma'lumot.",
      },
      {
        t: "Qurilish va loyihalash",
        d: "Amalga oshirilgan obyektlar galereyasi, litsenziyalar va xizmatlar ro'yxati — tenderda birinchi tekshiriladigan narsalar.",
      },
      {
        t: "Tibbiyot: klinika va laboratoriya",
        d: "Yo'nalishlar, shifokorlar, narxlar va onlayn navbat. Bemor uchun ishonch — birinchi o'rinda.",
      },
      {
        t: "Ta'lim: universitet, markaz, akademiya",
        d: "Dasturlar, o'qituvchilar, qabul shartlari va yangiliklar. Ariza to'g'ridan-to'g'ri saytdan qabul qilinadi.",
      },
      {
        t: "Logistika, savdo va distribyutsiya",
        d: "Xizmat geografiyasi, tarif hisoblagichi, hamkorlar va yuk kuzatuvi — barchasi bitta tizimda.",
      },
      {
        t: "Moliya, huquq va konsalting",
        d: "Ekspertiza, jamoa, keys va maqolalar. Bu sohalarda saytdagi kontent bevosita mijoz ishonchiga aylanadi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Korporativ sayt narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga uch tillilik, domen sozlash, hosting'ga joylashtirish va texnik qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul konsultatsiyadan keyin, sahifalar soni va integratsiyalarga qarab tasdiqlanadi. To'lov bosqichma-bosqich: 50% oldindan, 50% topshirishda.",
    tiers: [
      {
        name: "Standart",
        tagline: "Admin panelsiz korporativ sayt",
        price: "8 000 000",
        priceNote: "so'mdan",
        term: "12–18 ish kuni",
        best: "Sayti umuman yo'q yoki eskirgan, tez va ishonchli chiqishi kerak bo'lgan kompaniyalar",
        cta: "Standart'ni tanlash",
        features: [
          "6–10 ta sahifa (bosh sahifa, biz haqimizda, xizmatlar, loyihalar, aloqa va b.)",
          "Tayyor asosda brendingizga moslashtirilgan dizayn",
          "Uch tilli interfeys (o'zbek / rus / ingliz)",
          "Barcha qurilmalarga moslashuv",
          "Ariza shakli + Telegram'ga xabar yuborish",
          "Texnik SEO: meta teglar, sarlavhalar, sitemap, robots.txt, Schema.org",
          "Google Analytics va Search Console ulash",
          "Domen va hosting sozlash",
          "Kontent o'zgarishlari qo'llab-quvvatlash muddatida biz tomonimizdan",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Biznes",
        tagline: "Admin panel + individual dizayn",
        price: "18 000 000",
        priceNote: "so'm",
        term: "25–35 ish kuni",
        best: "Doimiy yangilik chiqaradigan, portfolio va vakansiyani o'zi boshqaradigan kompaniyalar",
        cta: "Biznes'ni tanlash",
        featured: true,
        features: [
          "12–25 ta sahifa, kengaytiriladigan tuzilma",
          "Noldan chizilgan individual dizayn (Figma maketi bilan)",
          "To'liq admin panel — sahifa, xizmat, loyiha, yangilik va vakansiyalarni o'zingiz boshqarasiz",
          "Uch tilning har biri alohida tahrirlanadi",
          "Xizmatlar katalogi va portfolio moduli (filtr, kategoriya)",
          "Blog / yangiliklar bo'limi — doimiy SEO trafik uchun",
          "Vakansiya va jamoa bo'limi",
          "Sotuvga yo'naltirilgan professional matn (copywriting)",
          "Kengaytirilgan SEO: kalit so'zlar tahlili, ichki bog'lanish, tezlik optimizatsiyasi",
          "CRM (amoCRM, Bitrix24) yoki Google Sheets bilan integratsiya",
          "Jonli animatsiyalar va scroll effektlari",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Korporativ+",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Ko'p filialli holdinglar, murakkab integratsiya va yuqori yuklama talab qiladigan loyihalar",
        cta: "Taklif so'rash",
        features: [
          "Filial va bo'linmalar uchun alohida bo'limlar hamda hududiy sahifalar",
          "Shaxsiy kabinet: dilerlar, hamkorlar yoki mijozlar uchun",
          "1C, ERP va ombor tizimlari bilan integratsiya",
          "Kalkulyator, konfigurator, bron qilish yoki tender moduli",
          "Hujjat aylanmasi va ichki arizalar tizimi",
          "Yuklama ostida ishlash uchun infratuzilma (CDN, monitoring, zaxira nusxa)",
          "Xavfsizlik auditi va kirish huquqlari boshqaruvi",
          "Shaxsiy loyiha menejeri va kelishilgan SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul konsultatsiya, biznes-tahlil va texnik topshiriq",
      "Sayt tuzilmasi (sitemap) va sahifalar mantiqini ishlab chiqish",
      "Domen ro'yxatdan o'tkazishga yordam va DNS sozlash",
      "SSL sertifikati (HTTPS) va himoyalangan aloqa shakllari",
      "Uch tilli kontent tizimi (uz / ru / en)",
      "Mobil, planshet va kompyuterda tekshirilgan moslashuv",
      "Google Search Console, Analytics va Yandex Metrika ulash",
      "Tezlikni optimallashtirish (rasm siqish, kesh, CDN)",
      "Saytni boshqarish bo'yicha video-qo'llanma va topshirish uchrashuvi",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Korporativ sayt qanday quriladi",
    sub: "Oltita bosqich — har birining oxirida natijani ko'rasiz va tasdiqlaysiz.",
    steps: [
      {
        t: "Tahlil va topshiriq",
        time: "2–3 kun",
        d: "Biznesingiz, mijoz yo'li va raqobatchilarni o'rganamiz. Sayt qanday vazifani bajarishi kerakligini yozma kelishib olamiz.",
      },
      {
        t: "Tuzilma va matn",
        time: "3–5 kun",
        d: "Sahifalar xaritasi (sitemap), har bir sahifaning bloklari va matni tayyorlanadi. SEO kalit so'zlar shu bosqichda joylashtiriladi.",
      },
      {
        t: "Dizayn",
        time: "5–10 kun",
        d: "Figma'da asosiy sahifalar chiziladi, keyin qolganlari shu uslubda davom ettiriladi. Tuzatishlar kelishilgan doirada bepul.",
      },
      {
        t: "Dasturlash",
        time: "10–15 kun",
        d: "Sayt Next.js asosida quriladi, admin panel sozlanadi, uch tilli kontent tizimi va integratsiyalar ulanadi.",
      },
      {
        t: "Kontent va sinov",
        time: "3–5 kun",
        d: "Matn, rasm va hujjatlar joylashtiriladi. Barcha brauzer, qurilma va tillarda sinovdan o'tkaziladi, tezlik o'lchanadi.",
      },
      {
        t: "Ishga tushirish",
        time: "1–2 kun",
        d: "Domen ulanadi, analitika va Search Console sozlanadi, sayt indeksatsiyaga yuboriladi. Jamoangizga boshqaruv o'rgatiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Korporativ sayt yaratish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Korporativ sayt yaratish qancha turadi?",
        a: "Bizda narxlar 8 000 000 so'mdan boshlanadi — bu 6–10 sahifali, uch tilli, SEO'ga tayyor sayt (admin panelsiz). Admin panel va noldan chizilgan individual dizayn bilan to'liq variant 18 000 000 so'm turadi. Filial tizimi, 1C/ERP integratsiyasi yoki shaxsiy kabinet kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi. O'zbekiston bozorida korporativ sayt odatda 8–20 mln so'm oralig'ida turadi, ya'ni tariflarimiz bozor darajasida.",
      },
      {
        q: "Korporativ sayt bilan sayt-vizitka yoki landing orasida farq nima?",
        a: "Sayt-vizitka va landing — bitta yoki bir necha sahifadan iborat, asosan bitta taklifni ko'rsatish uchun. Korporativ sayt esa ko'p sahifali: har bir xizmat, loyiha va bo'lim o'z sahifasiga ega. Bu Google'da ancha ko'proq so'rov bo'yicha chiqish imkonini beradi va faoliyati keng kompaniyalar uchun zarur. Byudjet cheklangan bo'lsa, landingdan boshlab keyin korporativ saytga kengaytirish ham mumkin.",
      },
      {
        q: "Sayt necha kunda tayyor bo'ladi?",
        a: "Standart tarif 12–18 ish kunida, admin panelli Biznes tarifi 25–35 ish kunida topshiriladi. Muddat sizdan matn, rasm va hujjatlar qanchalik tez kelishiga bog'liq — kontent tayyor bo'lsa, jarayon sezilarli tezlashadi.",
      },
      {
        q: "Admin panel nima uchun kerak va u qaysi tarifda bor?",
        a: "Admin panel orqali yangilik chiqarish, loyiha qo'shish, xizmat matnini yoki narxni o'zgartirish dasturchisiz bajariladi. U Biznes va Korporativ+ tariflarida bor. Standart tarifda admin panel yo'q, lekin qo'llab-quvvatlash muddati davomida o'zgartirishlarni biz bepul kiritamiz — kontenti kam o'zgaradigan kompaniyalar uchun bu tejamkorroq.",
      },
      {
        q: "Sayt uch tilda bo'ladimi?",
        a: "Ha, uch tillilik (o'zbek, rus, ingliz) barcha tariflarga kiradi. Har bir til alohida manzilga ega bo'ladi va hreflang belgilanadi — bu Google uchun to'g'ri tilni ko'rsatish demak. Biznes tarifida har bir tilni admin panel orqali alohida tahrirlaysiz.",
      },
      {
        q: "Sayt Google'da yuqoriga chiqadimi?",
        a: "Sayt qidiruvga tayyor holda topshiriladi: to'g'ri tuzilma, meta teglar, semantik sarlavhalar, sitemap, Schema.org belgilash, tezlik optimizatsiyasi va Search Console ulanishi. Bu — asos. Raqobatli so'rovlar bo'yicha yuqoriga chiqish uchun esa doimiy SEO ishi va kontent (blog) kerak; buni alohida xizmat sifatida olib boramiz.",
      },
      {
        q: "Eski saytimni ko'chirib bo'ladimi?",
        a: "Ha. Mavjud kontent, rasm va hujjatlarni yangi saytga ko'chiramiz. Eng muhimi — eski manzillarni saqlaymiz yoki 301-yo'naltirish qo'yamiz, shunda Google'dagi mavjud o'rningiz va tashqi havolalaringiz yo'qolmaydi.",
      },
      {
        q: "Keyinchalik internet-do'kon yoki yangi bo'lim qo'shsam bo'ladimi?",
        a: "Ha, sayt kengaytirish hisobga olingan holda quriladi. Katalog, onlayn to'lov, shaxsiy kabinet yoki yangi bo'limlarni keyinchalik qo'shish mumkin — noldan qurishga hojat qolmaydi.",
      },
      {
        q: "Toshkentdan tashqarida bo'lsam ham ishlay olasizmi?",
        a: "Ha. Loyihalarning katta qismini masofadan olib boramiz — muloqot Telegram va onlayn uchrashuvlar orqali, hujjatlar elektron rasmiylashtiriladi. O'zbekistonning istalgan viloyatidan hamda chet eldan buyurtma qabul qilamiz.",
      },
    ],
  },
  cta: {
    h: "Kompaniyangiz uchun sayt kerakmi?",
    p: "Bepul konsultatsiyada sayt qanday vazifani bajarishi kerakligini aniqlaymiz, qaysi tarif yetarli ekanini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Создание корпоративного сайта — цена от 8 млн сум",
    description:
      "Создание корпоративного сайта для компании от 8 млн сум. С админ-панелью и индивидуальным дизайном — 18 млн сум. Трёхъязычный, быстрый, готовый к SEO многостраничный сайт. Ташкент.",
  },
  hero: {
    eyebrow: "Корпоративный сайт / Сайт компании",
    h1: "Создание корпоративного сайта — от 8 млн сум",
    lead:
      "Клиент, партнёр и инвестор впервые ищут вас в интернете. Корпоративный сайт — официальное лицо компании: услуги, проекты, команда и сертификаты в одном месте, на трёх языках и в виде, который находит Google.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "На 3 языках (uz / ru / en)",
      "6 месяцев техподдержки",
    ],
  },
  intro: {
    h: "Что такое корпоративный сайт и что он даёт компании?",
    p: [
      "Корпоративный сайт — это многостраничный сайт, где вся информация о компании изложена системно. В отличие от одностраничного лендинга, здесь есть отдельные разделы: о компании, каталог услуг или продукции, реализованные проекты, команда, сертификаты и лицензии, новости и контакты. У каждого раздела свой адрес — а значит, каждый может выходить в Google по своему запросу.",
      "Сегодня сайт компании — не опция «было бы неплохо». В тендерах и госзакупках, на переговорах с зарубежным партнёром, при работе с банком или инвестором первым делом спрашивают официальный сайт. Компанию без сайта или с устаревшим сайтом не воспринимают всерьёз, даже если документы в порядке.",
      "Innosoft Systems строит корпоративный сайт как голос бренда: структура подстраивается под ваши бизнес-процессы, а тексты — под вашу аудиторию. Сайт работает на трёх языках (узбекский, русский, английский), управляется через админ-панель и сдаётся готовым к поисковым системам.",
    ],
  },
  definition: {
    term: "Что такое корпоративный сайт?",
    text:
      "Корпоративный сайт — это многостраничный сайт, который системно представляет услуги, проекты, команду и контакты компании и работает на доверие и привлечение клиентов.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества корпоративного сайта",
    sub: "Почему серьёзный бизнес не ограничивается лендингом:",
    items: [
      "Компания выглядит солиднее и надёжнее",
      "Требуется в тендерах и контрактах",
      "Каждая услуга — отдельная страница в Google",
      "Три языка: местные и зарубежные клиенты",
      "Портфолио и сертификаты в одном месте",
      "Управление контентом через админ-панель",
      "Раздел вакансий и команды привлекает кадры",
      "Блог даёт постоянный SEO-трафик",
      "Интеграция с CRM и Telegram",
      "Можно расширять годами",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Корпоративные сайты, которые мы сделали",
    sub: "Каждый проект нарисован с нуля: структура, дизайн, тексты и разработка — наши.",
    cta: "Все проекты",
    slugs: ["global-building-group", "ung-overseas", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что корпоративный сайт даёт бизнесу",
    sub: "Сайт — не расход, а инструмент продаж, найма и репутации. Ниже — на что он влияет конкретно.",
    items: [
      {
        t: "Доверие и репутация",
        d: "Перед подписанием договора клиент ищет вас. Профессиональный сайт, реальные проекты и сертификаты — самое дешёвое доказательство того, что вы серьёзная компания.",
      },
      {
        t: "Постоянные клиенты из Google",
        d: "Отдельная страница под каждую услугу — отдельный шанс выйти по своему запросу. Клиенты приходят из поиска ежемесячно, без оплаты за рекламу.",
      },
      {
        t: "Тендеры и крупные контракты",
        d: "В госзакупках, международном партнёрстве и работе с банками официальный сайт часто обязателен. Его отсутствие останавливает заявку на старте.",
      },
      {
        t: "Многоязычная аудитория",
        d: "Узбекский, русский и английский в одной системе. Зарубежный партнёр читает вас на своём языке — переговоры начинаются гораздо легче.",
      },
      {
        t: "Привлечение кадров",
        d: "С разделом вакансий и команды сайт становится HR-инструментом. Кандидат видит культуру компании и обращается сам.",
      },
      {
        t: "Управление в ваших руках",
        d: "Через админ-панель вы меняете новости, проекты, услуги и цены без разработчика. Не нужно обращаться в агентство из-за каждой правки.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какому бизнесу нужен корпоративный сайт",
    sub: "Сферы, где одной страницы недостаточно и где требуется доверие.",
    items: [
      {
        t: "Производство и заводы",
        d: "Каталог продукции, сертификаты качества, производственные мощности и дилерский раздел — полная информация для покупателя и партнёра.",
      },
      {
        t: "Строительство и проектирование",
        d: "Галерея реализованных объектов, лицензии и перечень услуг — то, что проверяют в тендере в первую очередь.",
      },
      {
        t: "Медицина: клиники и лаборатории",
        d: "Направления, врачи, цены и онлайн-запись. Для пациента доверие — на первом месте.",
      },
      {
        t: "Образование: вузы, центры, академии",
        d: "Программы, преподаватели, условия приёма и новости. Заявки принимаются прямо на сайте.",
      },
      {
        t: "Логистика, торговля и дистрибуция",
        d: "География услуг, калькулятор тарифов, партнёры и отслеживание груза — всё в одной системе.",
      },
      {
        t: "Финансы, право и консалтинг",
        d: "Экспертиза, команда, кейсы и статьи. В этих сферах контент на сайте напрямую превращается в доверие клиента.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость корпоративного сайта — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входят три языка, настройка домена, размещение на хостинге и техподдержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной консультации и зависит от числа страниц и интеграций. Оплата поэтапная: 50% предоплата, 50% при сдаче.",
    tiers: [
      {
        name: "Стандарт",
        tagline: "Корпоративный сайт без админ-панели",
        price: "8 000 000",
        priceNote: "сум",
        term: "12–18 рабочих дней",
        best: "Компаниям без сайта или с устаревшим сайтом, которым нужно выйти быстро и достойно",
        cta: "Выбрать Стандарт",
        features: [
          "6–10 страниц (главная, о компании, услуги, проекты, контакты и др.)",
          "Дизайн на готовой основе с адаптацией под бренд",
          "Трёхъязычный интерфейс (узбекский / русский / английский)",
          "Адаптация под все устройства",
          "Форма заявки + уведомления в Telegram",
          "Техническое SEO: мета-теги, заголовки, sitemap, robots.txt, Schema.org",
          "Подключение Google Analytics и Search Console",
          "Настройка домена и хостинга",
          "Правки контента в период поддержки — на нашей стороне",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Бизнес",
        tagline: "Админ-панель + индивидуальный дизайн",
        price: "18 000 000",
        priceNote: "сум",
        term: "25–35 рабочих дней",
        best: "Компаниям, которые регулярно публикуют новости и сами ведут портфолио и вакансии",
        cta: "Выбрать Бизнес",
        featured: true,
        features: [
          "12–25 страниц, расширяемая структура",
          "Индивидуальный дизайн с нуля (с макетом в Figma)",
          "Полная админ-панель — страницы, услуги, проекты, новости и вакансии",
          "Каждый из трёх языков редактируется отдельно",
          "Модуль каталога услуг и портфолио (фильтры, категории)",
          "Раздел блога / новостей — для постоянного SEO-трафика",
          "Раздел вакансий и команды",
          "Продающие тексты (копирайтинг)",
          "Расширенное SEO: анализ ключевых слов, внутренняя перелинковка, оптимизация скорости",
          "Интеграция с CRM (amoCRM, Bitrix24) или Google Sheets",
          "Живые анимации и scroll-эффекты",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Корпоративный+",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Холдингам с филиалами, проектам со сложными интеграциями и высокой нагрузкой",
        cta: "Запросить предложение",
        features: [
          "Разделы под филиалы и подразделения, региональные страницы",
          "Личный кабинет для дилеров, партнёров или клиентов",
          "Интеграция с 1С, ERP и складскими системами",
          "Калькулятор, конфигуратор, бронирование или тендерный модуль",
          "Документооборот и система внутренних заявок",
          "Инфраструктура под нагрузку (CDN, мониторинг, резервные копии)",
          "Аудит безопасности и управление правами доступа",
          "Персональный менеджер проекта и согласованный SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная консультация, бизнес-анализ и техническое задание",
      "Разработка структуры сайта (sitemap) и логики страниц",
      "Помощь с регистрацией домена и настройка DNS",
      "SSL-сертификат (HTTPS) и защищённые формы",
      "Трёхъязычная система контента (uz / ru / en)",
      "Проверенная адаптация под мобильный, планшет и компьютер",
      "Подключение Google Search Console, Analytics и Яндекс.Метрики",
      "Оптимизация скорости (сжатие изображений, кеш, CDN)",
      "Видеоинструкция по управлению сайтом и встреча-передача",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся корпоративный сайт",
    sub: "Шесть этапов — в конце каждого вы видите результат и подтверждаете его.",
    steps: [
      {
        t: "Анализ и ТЗ",
        time: "2–3 дня",
        d: "Изучаем бизнес, путь клиента и конкурентов. Письменно фиксируем, какую задачу должен решать сайт.",
      },
      {
        t: "Структура и тексты",
        time: "3–5 дней",
        d: "Готовим карту страниц (sitemap), блоки и тексты для каждой страницы. Ключевые слова закладываются на этом этапе.",
      },
      {
        t: "Дизайн",
        time: "5–10 дней",
        d: "Рисуем ключевые страницы в Figma, затем распространяем стиль на остальные. Правки в согласованном объёме бесплатны.",
      },
      {
        t: "Разработка",
        time: "10–15 дней",
        d: "Собираем сайт на Next.js, настраиваем админ-панель, трёхъязычную систему контента и интеграции.",
      },
      {
        t: "Контент и тестирование",
        time: "3–5 дней",
        d: "Наполняем текстами, изображениями и документами. Тестируем во всех браузерах, на всех устройствах и языках, замеряем скорость.",
      },
      {
        t: "Запуск",
        time: "1–2 дня",
        d: "Подключаем домен, настраиваем аналитику и Search Console, отправляем сайт на индексацию. Обучаем вашу команду.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о создании корпоративного сайта.",
    items: [
      {
        q: "Сколько стоит создание корпоративного сайта?",
        a: "У нас цены начинаются от 8 000 000 сум — это сайт на 6–10 страниц, трёхъязычный и готовый к SEO (без админ-панели). Полный вариант с админ-панелью и индивидуальным дизайном с нуля стоит 18 000 000 сум. Если нужна система филиалов, интеграция с 1С/ERP или личный кабинет, цена определяется по договору. На рынке Узбекистана корпоративный сайт обычно стоит 8–20 млн сум, то есть наши тарифы находятся в рыночном диапазоне.",
      },
      {
        q: "Чем корпоративный сайт отличается от сайта-визитки или лендинга?",
        a: "Сайт-визитка и лендинг состоят из одной или нескольких страниц и показывают в основном одно предложение. Корпоративный сайт многостраничный: у каждой услуги, проекта и раздела своя страница. Это даёт заметно больше запросов в Google и необходимо компаниям с широкой деятельностью. При ограниченном бюджете можно начать с лендинга и позже расшириться до корпоративного сайта.",
      },
      {
        q: "За сколько дней будет готов сайт?",
        a: "Тариф Стандарт сдаём за 12–18 рабочих дней, тариф Бизнес с админ-панелью — за 25–35 рабочих дней. Срок зависит и от того, как быстро вы предоставите тексты, фотографии и документы: с готовым контентом процесс заметно ускоряется.",
      },
      {
        q: "Зачем нужна админ-панель и в каком тарифе она есть?",
        a: "Через админ-панель вы публикуете новости, добавляете проекты, меняете тексты услуг и цены без разработчика. Она входит в тарифы Бизнес и Корпоративный+. В тарифе Стандарт админ-панели нет, но в период поддержки правки вносим мы бесплатно — для компаний с редко меняющимся контентом это экономнее.",
      },
      {
        q: "Сайт будет на трёх языках?",
        a: "Да, трёхъязычность (узбекский, русский, английский) входит во все тарифы. У каждого языка свой адрес и проставляется hreflang — так Google показывает нужную версию. В тарифе Бизнес каждый язык редактируется отдельно через админ-панель.",
      },
      {
        q: "Выйдет ли сайт в топ Google?",
        a: "Сайт сдаётся подготовленным к поиску: правильная структура, мета-теги, семантические заголовки, sitemap, разметка Schema.org, оптимизация скорости и подключение Search Console. Это база. Для выхода в топ по конкурентным запросам нужна постоянная SEO-работа и контент (блог) — ведём это отдельной услугой.",
      },
      {
        q: "Можно ли перенести мой старый сайт?",
        a: "Да. Переносим существующий контент, изображения и документы. Главное — сохраняем старые адреса или ставим 301-редиректы, чтобы ваши позиции в Google и внешние ссылки не потерялись.",
      },
      {
        q: "Можно ли позже добавить интернет-магазин или новый раздел?",
        a: "Да, сайт строится с расчётом на расширение. Каталог, онлайн-оплату, личный кабинет или новые разделы можно добавить позже — переделывать с нуля не придётся.",
      },
      {
        q: "Работаете ли вы, если я не в Ташкенте?",
        a: "Да. Большинство проектов ведём удалённо — общение в Telegram и на онлайн-встречах, документы оформляем электронно. Принимаем заказы из любого региона Узбекистана и из-за рубежа.",
      },
    ],
  },
  cta: {
    h: "Нужен сайт для вашей компании?",
    p: "На бесплатной консультации определим, какую задачу должен решать сайт, скажем, какого тарифа достаточно, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Corporate website development — from 8M UZS",
    description:
      "Corporate website development for your company from 8M UZS. With an admin panel and bespoke design — 18M UZS. Trilingual, fast and SEO-ready multi-page site. Tashkent.",
  },
  hero: {
    eyebrow: "Corporate website / Company site",
    h1: "Corporate website development — from 8M UZS",
    lead:
      "Clients, partners and investors look you up online first. A corporate website is your company's official face: services, projects, team and certificates in one place, in three languages, in a form Google can find.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "In 3 languages (uz / ru / en)",
      "6 months of technical support",
    ],
  },
  intro: {
    h: "What is a corporate website and what does it give your company?",
    p: [
      "A corporate website is a multi-page site that presents everything about a company in a structured way. Unlike a one-page landing, it has distinct sections: about the company, a catalogue of services or products, completed projects, the team, certificates and licences, news and contacts. Each section has its own address — which means each can rank in Google for its own query.",
      "A company website is no longer a nice-to-have. In tenders and public procurement, in talks with a foreign partner, when dealing with a bank or an investor, the official website is the first thing asked for. A company with no site — or an outdated one — is not taken seriously, however sound its paperwork.",
      "Innosoft Systems builds a corporate website as the voice of your brand: the structure follows your business processes and the copy follows your audience. The site runs in three languages (Uzbek, Russian, English), is managed through an admin panel and ships search-ready.",
    ],
  },
  definition: {
    term: "What is a corporate website?",
    text:
      "A corporate website is a multi-page site that presents a company's services, projects, team and contacts in one system, built to earn trust and attract clients.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a corporate website",
    sub: "Why serious businesses do not stop at a landing page:",
    items: [
      "The company looks larger and more credible",
      "Required in tenders and contracts",
      "Every service is its own page in Google",
      "Three languages: local and international clients",
      "Portfolio and certificates in one place",
      "You manage content through an admin panel",
      "A careers and team section attracts talent",
      "A blog brings steady SEO traffic",
      "Integrates with CRM and Telegram",
      "Can be extended for years",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Corporate websites we have built",
    sub: "Every project is drawn from scratch: the structure, design, copy and engineering are all ours.",
    cta: "All projects",
    slugs: ["global-building-group", "ung-overseas", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a corporate website does for your business",
    sub: "A website is not a cost — it is a sales, hiring and reputation tool. Here is what it actually affects.",
    items: [
      {
        t: "Trust and reputation",
        d: "Before signing, a client looks you up. A professional site, real projects and certificates are the cheapest possible proof that you are a serious company.",
      },
      {
        t: "Steady clients from Google",
        d: "A separate page per service is a separate chance to rank for its own query. Enquiries arrive from search every month without paying for ads.",
      },
      {
        t: "Tenders and major contracts",
        d: "In public procurement, international partnerships and banking relationships an official website is often mandatory. Not having one stops the application at the door.",
      },
      {
        t: "Multilingual audience",
        d: "Uzbek, Russian and English in one system. A foreign partner reads you in their own language, and the conversation starts far more easily.",
      },
      {
        t: "Attracting talent",
        d: "With careers and team sections the site becomes an HR tool. Candidates see the company culture and approach you themselves.",
      },
      {
        t: "You stay in control",
        d: "Through the admin panel you change news, projects, services and prices without a developer — no agency ticket for every small edit.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which businesses need a corporate website",
    sub: "Sectors where a single page is not enough and where trust has to be earned.",
    items: [
      {
        t: "Manufacturing and factories",
        d: "Product catalogue, quality certificates, production capacity and a dealer section — full information for buyers and partners.",
      },
      {
        t: "Construction and engineering",
        d: "A gallery of completed sites, licences and a list of services — the first things checked in a tender.",
      },
      {
        t: "Healthcare: clinics and laboratories",
        d: "Specialisms, doctors, prices and online booking. For a patient, trust comes first.",
      },
      {
        t: "Education: universities, centres, academies",
        d: "Programmes, teachers, admission requirements and news. Applications are accepted directly on the site.",
      },
      {
        t: "Logistics, trade and distribution",
        d: "Service geography, a tariff calculator, partners and shipment tracking — all in one system.",
      },
      {
        t: "Finance, law and consulting",
        d: "Expertise, team, case studies and articles. In these fields, site content converts directly into client trust.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Corporate website price — three plans",
    sub: "Pricing is transparent. Every plan includes three languages, domain setup, hosting deployment and technical support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free consultation and depends on the number of pages and integrations. Payment in stages: 50% up front, 50% on delivery.",
    tiers: [
      {
        name: "Standard",
        tagline: "Corporate website without an admin panel",
        price: "8,000,000",
        priceNote: "UZS and up",
        term: "12–18 working days",
        best: "Companies with no site or an outdated one that need to launch quickly and credibly",
        cta: "Choose Standard",
        features: [
          "6–10 pages (home, about, services, projects, contact and more)",
          "Design adapted from a proven base to fit your brand",
          "Trilingual interface (Uzbek / Russian / English)",
          "Adaptation for every device",
          "Enquiry form with Telegram notifications",
          "Technical SEO: meta tags, headings, sitemap, robots.txt, Schema.org",
          "Google Analytics and Search Console setup",
          "Domain and hosting configuration",
          "Content edits handled by us during the support period",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "Admin panel + bespoke design",
        price: "18,000,000",
        priceNote: "UZS",
        term: "25–35 working days",
        best: "Companies publishing regularly and managing their own portfolio and vacancies",
        cta: "Choose Business",
        featured: true,
        features: [
          "12–25 pages with an extendable structure",
          "Bespoke design from scratch (with a Figma mockup)",
          "Full admin panel — pages, services, projects, news and vacancies",
          "Each of the three languages edited separately",
          "Service catalogue and portfolio module (filters, categories)",
          "Blog / news section for steady SEO traffic",
          "Careers and team sections",
          "Conversion-focused copywriting",
          "Advanced SEO: keyword research, internal linking, speed optimisation",
          "Integration with CRM (amoCRM, Bitrix24) or Google Sheets",
          "Live animations and scroll effects",
          "6 months of technical support",
        ],
      },
      {
        name: "Corporate+",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Holdings with branches, projects with complex integrations and high load",
        cta: "Request a quote",
        features: [
          "Sections for branches and divisions, plus regional pages",
          "A private area for dealers, partners or clients",
          "Integration with 1C, ERP and warehouse systems",
          "Calculator, configurator, booking or tender module",
          "Document workflow and an internal request system",
          "Infrastructure built for load (CDN, monitoring, backups)",
          "Security audit and access-rights management",
          "A dedicated project manager and an agreed SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free consultation, business analysis and a technical brief",
      "Site structure (sitemap) and page logic design",
      "Help with domain registration and DNS setup",
      "SSL certificate (HTTPS) and secure forms",
      "Trilingual content system (uz / ru / en)",
      "Verified adaptation for mobile, tablet and desktop",
      "Google Search Console, Analytics and Yandex Metrica setup",
      "Speed optimisation (image compression, caching, CDN)",
      "A video guide to managing the site and a handover session",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a corporate website is built",
    sub: "Six stages — you see and approve the result at the end of each.",
    steps: [
      {
        t: "Analysis and brief",
        time: "2–3 days",
        d: "We study your business, the customer journey and competitors, then agree in writing what the site must achieve.",
      },
      {
        t: "Structure and copy",
        time: "3–5 days",
        d: "We produce the sitemap, the blocks and the copy for every page. Keywords are placed at this stage.",
      },
      {
        t: "Design",
        time: "5–10 days",
        d: "Key pages are drawn in Figma, then the style is carried across the rest. Revisions within the agreed scope are free.",
      },
      {
        t: "Development",
        time: "10–15 days",
        d: "The site is built on Next.js, with the admin panel, the trilingual content system and integrations configured.",
      },
      {
        t: "Content and testing",
        time: "3–5 days",
        d: "We load copy, images and documents, then test across browsers, devices and languages and measure speed.",
      },
      {
        t: "Launch",
        time: "1–2 days",
        d: "We connect the domain, configure analytics and Search Console and submit the site for indexing, then train your team.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about corporate websites.",
    items: [
      {
        q: "How much does a corporate website cost?",
        a: "Our pricing starts at 8,000,000 UZS — a 6–10 page, trilingual, SEO-ready site without an admin panel. The full version with an admin panel and bespoke design from scratch costs 18,000,000 UZS. If you need a branch system, 1C/ERP integration or a private area, the price is agreed per project. In the Uzbek market a corporate site typically costs 8–20M UZS, so our plans sit within the market range.",
      },
      {
        q: "How does a corporate website differ from a business-card site or landing page?",
        a: "Business-card sites and landing pages consist of one or a few pages and mainly present a single offer. A corporate website is multi-page: every service, project and section has its own page. That opens up far more Google queries and is necessary for companies with a broad remit. On a tight budget you can start with a landing page and expand into a corporate site later.",
      },
      {
        q: "How long does it take?",
        a: "The Standard plan is delivered in 12–18 working days; the Business plan with an admin panel takes 25–35 working days. Timing also depends on how quickly you supply text, photos and documents — with content ready, the process is noticeably faster.",
      },
      {
        q: "Why do I need an admin panel and which plan includes it?",
        a: "The admin panel lets you publish news, add projects and change service copy or prices without a developer. It is included in the Business and Corporate+ plans. The Standard plan has none, but we make edits free of charge during the support period — for companies whose content rarely changes that is more economical.",
      },
      {
        q: "Will the site be in three languages?",
        a: "Yes, trilingual support (Uzbek, Russian, English) is included in every plan. Each language gets its own address with hreflang set, so Google serves the right version. On the Business plan you edit each language separately through the admin panel.",
      },
      {
        q: "Will the site rank in Google?",
        a: "The site ships search-ready: a sound structure, meta tags, semantic headings, sitemap, Schema.org markup, speed optimisation and a Search Console connection. That is the foundation. Ranking for competitive queries takes ongoing SEO work and content (a blog), which we run as a separate service.",
      },
      {
        q: "Can you migrate my old website?",
        a: "Yes. We move existing content, images and documents across. Crucially, we keep the old URLs or set 301 redirects so your Google positions and external links are not lost.",
      },
      {
        q: "Can I add an online store or a new section later?",
        a: "Yes, the site is built with expansion in mind. A catalogue, online payments, a private area or new sections can be added later — no rebuild from scratch.",
      },
      {
        q: "Do you work with clients outside Tashkent?",
        a: "Yes. We run most projects remotely — communication over Telegram and online meetings, with documents handled electronically. We accept orders from any region of Uzbekistan and from abroad.",
      },
    ],
  },
  cta: {
    h: "Need a website for your company?",
    p: "In a free consultation we define what the site must achieve, tell you which plan is enough, and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const CORPORATE_SITE: Record<Locale, ServiceContent> = { uz, ru, en };
