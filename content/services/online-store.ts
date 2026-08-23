import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Internet-do'kon" xizmat sahifasi.
 *
 * SEO: O'zbekistonda eng ko'p qidiriladigan iboralar —
 * "internet do'kon yaratish", "internet magazin yaratish",
 * "onlayn do'kon", "internet do'kon ochish", "internet do'kon narxi",
 * "onlayn savdo sayti", "Payme Click ulash", "Toshkentda internet do'kon" —
 * sarlavha, matn va FAQ savollariga tabiiy joylashtirilgan.
 */

const uz: ServiceContent = {
  meta: {
    title: "Internet do'kon yaratish — narxi 15 mln so'mdan",
    description:
      "Internet do'kon (onlayn magazin) yaratish 15 mln so'mdan. Admin panel, Payme va Click to'lovlari, yetkazib berish va ombor hisobi. To'liq variant — 30 mln so'm. Toshkent, uch tilda.",
  },
  hero: {
    eyebrow: "Internet do'kon / Onlayn magazin",
    h1: "Internet do'kon yaratish — 15 mln so'mdan",
    lead:
      "Instagram izohlarida buyurtma yig'ishni to'xtating. O'z internet do'koningiz kechayu kunduz sotadi: katalog, savat, Payme va Click orqali to'lov, yetkazib berish va ombor hisobi — hammasi bitta tizimda va sizning nazoratingizda.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Payme · Click · Uzum to'lovlari",
      "6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  intro: {
    h: "Internet do'kon nima va u nega marketpleysdan yaxshiroq?",
    p: [
      "Internet do'kon — bu mahsulotlaringiz katalogi, savat, onlayn to'lov va buyurtmalarni boshqarish tizimi birlashtirilgan sayt. Mijoz mahsulotni topadi, savatga soladi, karta orqali to'laydi va yetkazib berishni tanlaydi — bularning barchasi siz bilan yozishmasdan, kechasi soat ikkida ham bo'lishi mumkin.",
      "Bugun ko'p tadbirkor Instagram yoki marketpleys orqali sotadi. Bu boshlash uchun yaxshi, lekin uch muammosi bor: har bir buyurtma uchun qo'lda yozishish kerak, komissiya har sotuvdan olinadi, eng muhimi — mijoz bazasi sizniki emas. Marketpleys ertaga qoidani o'zgartirsa yoki reklama narxini oshirsa, siz ta'sir qila olmaysiz.",
      "O'z internet do'koningiz esa sizga tegishli aktiv: mijoz ma'lumotlari, sotuv statistikasi, qayta sotuv va Google'dan bepul trafik. Innosoft Systems do'konni O'zbekiston bozori uchun quradi — Payme, Click va Uzum to'lovlari, kuryer va pochta yetkazib berish, Telegram orqali bildirishnoma va uch tilli katalog bilan.",
    ],
  },
  definition: {
    term: "Internet do'kon nima?",
    text:
      "Internet do'kon — mahsulot katalogi, savat, onlayn to'lov, yetkazib berish va buyurtmalarni boshqarish tizimini birlashtirgan, mustaqil ravishda 24/7 sotadigan sayt.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Internet do'konning afzalliklari",
    sub: "Nima uchun jiddiy savdo o'z do'koniga o'tadi:",
    items: [
      "24/7 sotadi — dam olish kuni ham",
      "Har bir sotuvdan komissiya olinmaydi",
      "Mijoz bazasi sizniki bo'lib qoladi",
      "Payme, Click va Uzum orqali to'lov",
      "Buyurtmalar avtomatik qayd etiladi",
      "Ombor qoldig'i real vaqtda ko'rinadi",
      "Google'dan bepul mijoz keladi",
      "Aksiya va chegirmalarni o'zingiz boshqarasiz",
      "Statistika: nima sotilyapti, nima yo'q",
      "Telegram va CRM bilan bog'lanadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan savdo saytlari",
    sub: "Har bir loyiha noldan chizilgan: katalog tuzilmasi, dizayn, matn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["mountain-and-sea", "bobo-market-app", "sts-market"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Internet do'kon biznesga nima beradi?",
    sub: "Sayt xarajat emas — u sotuvchi. Quyida aniq nimaga ta'sir qilishi.",
    items: [
      {
        t: "Sotuv siz uxlaganda ham davom etadi",
        d: "Buyurtma tunda, dam olish kunida yoki bayramda ham qabul qilinadi. Xodim javob berishini kutish shart emas — mijoz to'lab, tasdiqni darhol oladi.",
      },
      {
        t: "Komissiya to'lamaysiz",
        d: "Marketpleys har sotuvdan ulush oladi. O'z do'koningizda esa faqat ekvayring foizi qoladi — aylanma o'sgan sari tejamkorlik sezilarli bo'ladi.",
      },
      {
        t: "Mijoz bazasi sizda qoladi",
        d: "Telefon, buyurtma tarixi va manzil sizning tizimingizda. Bu qayta sotuv, SMS/Telegram tarqatma va sodiqlik dasturi uchun asos.",
      },
      {
        t: "Qo'lda ishlash yo'qoladi",
        d: "Buyurtma o'zi qayd etiladi, qoldiq o'zi kamayadi, kvitansiya o'zi yuboriladi. Xodim yozishish o'rniga yetkazib berish bilan shug'ullanadi.",
      },
      {
        t: "Google'dan bepul trafik",
        d: "Har bir mahsulot va kategoriya alohida sahifa — «qishki kurtka narxi» kabi so'rovlar bo'yicha chiqadi. Reklamaga to'lamasdan mijoz keladi.",
      },
      {
        t: "Raqamlar asosida qaror",
        d: "Qaysi mahsulot ko'p ko'rilgan-u sotilmagan, qaysi kanal ariza keltirgan — statistika ko'rsatadi. Assortiment va reklama shunga qarab sozlanadi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa bizneslar internet do'kon quradi",
    sub: "Mahsulotni takroriy va ko'p miqdorda sotadigan, buyurtmani qo'lda yuritish qiyinlashgan sohalar.",
    items: [
      {
        t: "Kiyim-kechak va poyabzal",
        d: "O'lcham, rang va model bo'yicha filtr, o'lchamlar jadvali, qaytarish shartlari — mijoz o'zi tanlaydi va savolsiz buyurtma beradi.",
      },
      {
        t: "Elektronika va maishiy texnika",
        d: "Batafsil xarakteristika, taqqoslash, kafolat va bo'lib to'lash. Xaridor uchun eng muhim narsa — to'liq ma'lumot.",
      },
      {
        t: "Kosmetika, parfyumeriya va BAD",
        d: "Tarkib, sertifikat va sharhlar. Qayta xarid yuqori bo'lgani uchun sodiqlik dasturi tez o'zini oqlaydi.",
      },
      {
        t: "Oziq-ovqat va yetkazib berish",
        d: "Kategoriya bo'yicha katalog, yetkazib berish vaqti oynasi, minimal buyurtma summasi va tezkor qayta buyurtma.",
      },
      {
        t: "Mebel, qurilish va jihozlar",
        d: "Yirik katalog, hisob-kitob kalkulyatori, o'lchov bo'yicha buyurtma va o'rnatish xizmati.",
      },
      {
        t: "B2B va ulgurji savdo",
        d: "Dilerlar uchun shaxsiy kabinet, individual narx ro'yxati, hisob-faktura va 1C bilan integratsiya.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Internet do'kon narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga admin panel, uch tillilik, to'lov tizimlari va texnik qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul konsultatsiyadan keyin, mahsulotlar soni va integratsiyalarga qarab tasdiqlanadi. To'lov bosqichma-bosqich: 50% oldindan, 50% topshirishda. To'lov tizimlarining o'z komissiyasi (ekvayring) alohida — u to'g'ridan-to'g'ri provayderga to'lanadi.",
    tiers: [
      {
        name: "Start",
        tagline: "Ishlaydigan internet do'kon",
        price: "15 000 000",
        priceNote: "so'mdan",
        term: "20–30 ish kuni",
        best: "Instagram yoki marketpleysdan o'z do'koniga o'tayotgan savdo",
        cta: "Start'ni tanlash",
        features: [
          "Mahsulot katalogi: kategoriya, filtr va qidiruv",
          "Savat, buyurtma rasmiylashtirish va buyurtma tarixi",
          "Admin panel — mahsulot, kategoriya, narx va buyurtmalarni o'zingiz boshqarasiz",
          "Payme va Click orqali onlayn to'lov + naqd/karta variantlari",
          "Yetkazib berish usullari va narxini sozlash",
          "Uch tilli interfeys (o'zbek / rus / ingliz)",
          "Telegram'ga yangi buyurtma bildirishnomasi",
          "Tayyor asosda brendingizga moslashtirilgan dizayn",
          "Texnik SEO + mahsulot Schema.org belgilash",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "Individual dizayn + to'liq boshqaruv",
        price: "30 000 000",
        priceNote: "so'm",
        term: "40–60 ish kuni",
        best: "Katta assortiment, ombor hisobi va marketing bilan ishlaydigan do'konlar",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "Noldan chizilgan individual dizayn (Figma maketi bilan)",
          "Kengaytirilgan admin panel: ombor qoldig'i, ta'minotchilar, hisobotlar",
          "Aksiya, chegirma, promokod va sodiqlik dasturi",
          "Mijozning shaxsiy kabineti: buyurtmalar, manzillar, sevimlilar",
          "Variatsiyali mahsulotlar (o'lcham, rang, komplektatsiya)",
          "Uzum, Payme, Click va bo'lib to'lash tizimlari",
          "Kuryer xizmatlari bilan integratsiya va yetkazib berish kuzatuvi",
          "1C yoki CRM bilan sinxronizatsiya",
          "Sharh va reyting tizimi",
          "Kengaytirilgan SEO: kategoriya matnlari, ichki bog'lanish, tezlik optimizatsiyasi",
          "Sotuv analitikasi va konversiya maqsadlari",
          "Jonli animatsiyalar va scroll effektlari",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Marketpleys, ko'p filialli tarmoq va yuqori yuklamali loyihalar",
        cta: "Taklif so'rash",
        features: [
          "Ko'p sotuvchili marketpleys yoki filial tarmog'i",
          "Dilerlar uchun B2B kabinet va individual narx ro'yxati",
          "ERP, ombor va buxgalteriya tizimlari bilan chuqur integratsiya",
          "Mobil ilova (iOS / Android)",
          "Tavsiya tizimi va shaxsiylashtirilgan katalog",
          "Yuqori yuklama uchun infratuzilma (CDN, kesh, monitoring, zaxira)",
          "A/B testlash va konversiya optimizatsiyasi",
          "Xavfsizlik auditi va kelishilgan SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul konsultatsiya, katalog tuzilmasi va texnik topshiriq",
      "To'lov tizimlarini ulash va sinovdan o'tkazish (Payme, Click)",
      "Domen ro'yxatdan o'tkazishga yordam va DNS sozlash",
      "SSL sertifikati (HTTPS) va xavfsiz to'lov oqimi",
      "Mobil, planshet va kompyuterda tekshirilgan moslashuv",
      "Google Search Console, Analytics va elektron tijorat kuzatuvi",
      "Mahsulot sahifalari uchun Schema.org (narx, mavjudlik, reyting)",
      "Tezlikni optimallashtirish (rasm siqish, kesh, CDN)",
      "Do'konni boshqarish bo'yicha video-qo'llanma va topshirish uchrashuvi",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Internet do'kon qanday quriladi",
    sub: "Oltita bosqich — har birining oxirida natijani ko'rasiz va tasdiqlaysiz.",
    steps: [
      {
        t: "Tahlil va katalog tuzilmasi",
        time: "3–5 kun",
        d: "Assortiment, kategoriyalar, filtrlar va mahsulot xarakteristikalarini tuzamiz. Xarid yo'lini (savatdan to'lovgacha) belgilaymiz.",
      },
      {
        t: "Dizayn",
        time: "7–12 kun",
        d: "Bosh sahifa, katalog, mahsulot kartochkasi va savat Figma'da chiziladi. Xarid yo'li imkon qadar qisqa bo'lishiga urg'u beramiz.",
      },
      {
        t: "Dasturlash",
        time: "15–25 kun",
        d: "Katalog, savat, buyurtma va admin panel quriladi. To'lov tizimlari va yetkazib berish sozlanadi.",
      },
      {
        t: "Mahsulotlarni yuklash",
        time: "3–7 kun",
        d: "Mahsulotlar Excel yoki 1C'dan ko'chiriladi, rasmlar optimallashtiriladi, kategoriya matnlari yoziladi.",
      },
      {
        t: "Sinov to'lovlari",
        time: "2–4 kun",
        d: "To'lov, qaytarish va yetkazib berish oqimi haqiqiy tranzaksiyalarda sinovdan o'tkaziladi. Barcha qurilma va brauzerlar tekshiriladi.",
      },
      {
        t: "Ishga tushirish",
        time: "1–2 kun",
        d: "Domen ulanadi, analitika va elektron tijorat kuzatuvi sozlanadi, do'kon indeksatsiyaga yuboriladi. Jamoangizga boshqaruv o'rgatiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Internet do'kon yaratish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Internet do'kon yaratish qancha turadi?",
        a: "Bizda narxlar 15 000 000 so'mdan boshlanadi — bu to'liq ishlaydigan do'kon: katalog, savat, admin panel, Payme va Click to'lovlari, yetkazib berish sozlamalari va uch tillilik. Individual dizayn, ombor hisobi, sodiqlik dasturi va 1C integratsiyasi bilan to'liq variant 30 000 000 so'm turadi. Marketpleys, B2B kabinet yoki mobil ilova kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Payme va Click'ni ulash narxga kiradimi?",
        a: "Ha, ulash va sinovdan o'tkazish ishlari narxga kiradi. Lekin to'lov tizimining o'z komissiyasi (ekvayring, odatda tranzaksiyaning bir necha foizi) bor — u bevosita Payme yoki Click bilan tuzilgan shartnoma bo'yicha to'lanadi. Shartnoma rasmiylashtirishda yordam beramiz.",
      },
      {
        q: "Mahsulotlarni o'zim qo'sha olamanmi?",
        a: "Ha, admin panel ikkala asosiy tarifda ham bor. Mahsulot, narx, rasm, kategoriya va qoldiqni o'zingiz kiritasiz, buyurtmalarni panelda ko'rasiz. Mahsulot ko'p bo'lsa, Excel yoki 1C'dan ommaviy yuklash imkoniyati qo'shiladi.",
      },
      {
        q: "Uzum yoki Instagram o'rniga o'z do'konim kerakmi?",
        a: "Ular bir-birini almashtirmaydi, to'ldiradi. Marketpleys tez boshlash uchun yaxshi, lekin har sotuvdan komissiya oladi va mijoz bazasi sizniki bo'lmaydi. O'z do'koningiz — sizga tegishli aktiv: qayta sotuv, Google'dan bepul trafik va o'z qoidalaringiz. Ko'p mijozimiz ikkalasini birga olib boradi.",
      },
      {
        q: "Do'kon necha kunda tayyor bo'ladi?",
        a: "Start tarifi 20–30 ish kunida, Business tarifi 40–60 ish kunida topshiriladi. Muddat assortiment hajmiga va mahsulot ma'lumotlari (rasm, tavsif, xarakteristika) qanchalik tayyorligiga bog'liq — bu tayyor bo'lsa, jarayon sezilarli tezlashadi.",
      },
      {
        q: "Do'kon Google'da chiqadimi?",
        a: "Do'kon qidiruvga tayyor holda topshiriladi: har bir mahsulot va kategoriya alohida manzil, to'g'ri meta teglar, mahsulot uchun Schema.org belgilash (narx, mavjudlik, reyting), sitemap va tezlik optimizatsiyasi. Bu Google Shopping va oddiy natijalarda ko'rinish uchun asos. Raqobatli so'rovlar bo'yicha yuqoriga chiqish uchun doimiy SEO ishi kerak — buni alohida xizmat sifatida olib boramiz.",
      },
      {
        q: "Yetkazib berish va kuryer xizmatini ulash mumkinmi?",
        a: "Ha. Bazaviy tarifda yetkazib berish usullari, hududlari va narxlarini sozlaymiz. Business tarifida esa kuryer xizmatlari bilan integratsiya va buyurtma holatini kuzatish qo'shiladi — mijoz o'z buyurtmasi qayerdaligini ko'radi.",
      },
      {
        q: "1C bilan bog'lash mumkinmi?",
        a: "Ha, Business va Enterprise tariflarida 1C bilan sinxronizatsiya bor: mahsulot, narx va qoldiq avtomatik yangilanadi, buyurtmalar esa 1C'ga tushadi. Bu qo'lda kiritishni butunlay olib tashlaydi.",
      },
      {
        q: "Keyinchalik mobil ilova qo'shsam bo'ladimi?",
        a: "Ha. Do'kon API asosida quriladi, shuning uchun mobil ilova (iOS/Android) mavjud tizim ustiga qo'shiladi — mahsulot va buyurtmalar bazasi bitta bo'lib qoladi. Biz mobil ilovalarni ham ishlab chiqamiz.",
      },
    ],
  },
  cta: {
    h: "Internet do'kon ochmoqchimisiz?",
    p: "Bepul konsultatsiyada assortimentingizni ko'rib chiqamiz, qaysi tarif yetarli ekanini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Создание интернет-магазина — цена от 15 млн сум",
    description:
      "Создание интернет-магазина от 15 млн сум. Админ-панель, оплата Payme и Click, доставка и складской учёт. Полный вариант — 30 млн сум. Ташкент, на трёх языках.",
  },
  hero: {
    eyebrow: "Интернет-магазин / Онлайн-магазин",
    h1: "Создание интернет-магазина — от 15 млн сум",
    lead:
      "Перестаньте собирать заказы в комментариях Instagram. Собственный интернет-магазин продаёт круглосуточно: каталог, корзина, оплата через Payme и Click, доставка и складской учёт — всё в одной системе и под вашим контролем.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Оплата Payme · Click · Uzum",
      "6 месяцев техподдержки",
    ],
  },
  intro: {
    h: "Что такое интернет-магазин и чем он лучше маркетплейса?",
    p: [
      "Интернет-магазин — это сайт, объединяющий каталог товаров, корзину, онлайн-оплату и систему управления заказами. Клиент находит товар, кладёт в корзину, оплачивает картой и выбирает доставку — и всё это без переписки с вами, хоть в два часа ночи.",
      "Сегодня многие предприниматели продают через Instagram или маркетплейс. Для старта это неплохо, но есть три проблемы: каждый заказ приходится оформлять вручную, с каждой продажи удерживается комиссия и, самое важное, клиентская база принадлежит не вам. Если маркетплейс завтра изменит правила или поднимет стоимость рекламы, повлиять на это вы не сможете.",
      "Собственный интернет-магазин — это ваш актив: данные клиентов, статистика продаж, повторные покупки и бесплатный трафик из Google. Innosoft Systems строит магазин под рынок Узбекистана — с оплатой Payme, Click и Uzum, курьерской и почтовой доставкой, уведомлениями в Telegram и трёхъязычным каталогом.",
    ],
  },
  definition: {
    term: "Что такое интернет-магазин?",
    text:
      "Интернет-магазин — это сайт, объединяющий каталог товаров, корзину, онлайн-оплату, доставку и управление заказами и продающий самостоятельно 24/7.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества интернет-магазина",
    sub: "Почему серьёзная торговля переходит в собственный магазин:",
    items: [
      "Продаёт 24/7 — даже в выходные",
      "С продаж не удерживается комиссия",
      "Клиентская база остаётся у вас",
      "Оплата через Payme, Click и Uzum",
      "Заказы фиксируются автоматически",
      "Складские остатки видны в реальном времени",
      "Бесплатные клиенты из Google",
      "Акциями и скидками управляете сами",
      "Статистика: что продаётся, а что нет",
      "Интеграция с Telegram и CRM",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Торговые сайты, которые мы сделали",
    sub: "Каждый проект нарисован с нуля: структура каталога, дизайн, тексты и разработка — наши.",
    cta: "Все проекты",
    slugs: ["mountain-and-sea", "bobo-market-app", "sts-market"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что интернет-магазин даёт бизнесу",
    sub: "Сайт — не расход, а продавец. Ниже — на что он влияет конкретно.",
    items: [
      {
        t: "Продажи идут, пока вы спите",
        d: "Заказ принимается ночью, в выходной и в праздник. Не нужно ждать ответа сотрудника — клиент оплачивает и сразу получает подтверждение.",
      },
      {
        t: "Вы не платите комиссию",
        d: "Маркетплейс берёт долю с каждой продажи. В своём магазине остаётся только процент эквайринга — с ростом оборота экономия становится ощутимой.",
      },
      {
        t: "Клиентская база у вас",
        d: "Телефон, история заказов и адрес — в вашей системе. Это основа для повторных продаж, рассылок в Telegram/SMS и программы лояльности.",
      },
      {
        t: "Ручная работа исчезает",
        d: "Заказ фиксируется сам, остаток списывается сам, чек отправляется сам. Сотрудник занимается доставкой, а не перепиской.",
      },
      {
        t: "Бесплатный трафик из Google",
        d: "Каждый товар и категория — отдельная страница, которая выходит по запросам вроде «цена зимней куртки». Клиенты приходят без оплаты за рекламу.",
      },
      {
        t: "Решения по цифрам",
        d: "Какой товар часто смотрят, но не покупают, какой канал приносит заказы — показывает статистика. Ассортимент и реклама настраиваются по ней.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какому бизнесу нужен интернет-магазин",
    sub: "Сферы с регулярными продажами, где вести заказы вручную уже тяжело.",
    items: [
      {
        t: "Одежда и обувь",
        d: "Фильтр по размеру, цвету и модели, таблица размеров, условия возврата — клиент выбирает сам и заказывает без вопросов.",
      },
      {
        t: "Электроника и бытовая техника",
        d: "Подробные характеристики, сравнение, гарантия и рассрочка. Для покупателя главное — полнота информации.",
      },
      {
        t: "Косметика, парфюмерия и БАД",
        d: "Состав, сертификаты и отзывы. Повторные покупки высокие, поэтому программа лояльности окупается быстро.",
      },
      {
        t: "Продукты и доставка еды",
        d: "Каталог по категориям, окно доставки, минимальная сумма заказа и быстрый повторный заказ.",
      },
      {
        t: "Мебель, стройматериалы и оборудование",
        d: "Большой каталог, калькулятор расчёта, заказ по размерам и услуга монтажа.",
      },
      {
        t: "B2B и оптовая торговля",
        d: "Личный кабинет для дилеров, индивидуальные прайс-листы, счета и интеграция с 1С.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость интернет-магазина — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входят админ-панель, три языка, платёжные системы и техподдержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной консультации и зависит от количества товаров и интеграций. Оплата поэтапная: 50% предоплата, 50% при сдаче. Комиссия платёжных систем (эквайринг) оплачивается провайдеру отдельно.",
    tiers: [
      {
        name: "Start",
        tagline: "Рабочий интернет-магазин",
        price: "15 000 000",
        priceNote: "сум",
        term: "20–30 рабочих дней",
        best: "Торговле, которая переходит из Instagram или маркетплейса в свой магазин",
        cta: "Выбрать Start",
        features: [
          "Каталог товаров: категории, фильтры и поиск",
          "Корзина, оформление заказа и история заказов",
          "Админ-панель — товары, категории, цены и заказы под вашим управлением",
          "Онлайн-оплата через Payme и Click + наличные/карта при получении",
          "Настройка способов и стоимости доставки",
          "Трёхъязычный интерфейс (узбекский / русский / английский)",
          "Уведомления о новых заказах в Telegram",
          "Дизайн на готовой основе с адаптацией под бренд",
          "Техническое SEO + разметка Schema.org для товаров",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Business",
        tagline: "Индивидуальный дизайн + полное управление",
        price: "30 000 000",
        priceNote: "сум",
        term: "40–60 рабочих дней",
        best: "Магазинам с большим ассортиментом, складским учётом и маркетингом",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "Индивидуальный дизайн с нуля (с макетом в Figma)",
          "Расширенная админ-панель: остатки, поставщики, отчёты",
          "Акции, скидки, промокоды и программа лояльности",
          "Личный кабинет клиента: заказы, адреса, избранное",
          "Товары с вариациями (размер, цвет, комплектация)",
          "Uzum, Payme, Click и системы рассрочки",
          "Интеграция с курьерскими службами и отслеживание доставки",
          "Синхронизация с 1С или CRM",
          "Система отзывов и рейтингов",
          "Расширенное SEO: тексты категорий, перелинковка, оптимизация скорости",
          "Аналитика продаж и цели конверсии",
          "Живые анимации и scroll-эффекты",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Маркетплейсам, сетям с филиалами и проектам с высокой нагрузкой",
        cta: "Запросить предложение",
        features: [
          "Маркетплейс с несколькими продавцами или сеть филиалов",
          "B2B-кабинет для дилеров с индивидуальными прайс-листами",
          "Глубокая интеграция с ERP, складом и бухгалтерией",
          "Мобильное приложение (iOS / Android)",
          "Система рекомендаций и персонализированный каталог",
          "Инфраструктура под нагрузку (CDN, кеш, мониторинг, резервные копии)",
          "A/B-тестирование и оптимизация конверсии",
          "Аудит безопасности и согласованный SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная консультация, структура каталога и техническое задание",
      "Подключение и тестирование платёжных систем (Payme, Click)",
      "Помощь с регистрацией домена и настройка DNS",
      "SSL-сертификат (HTTPS) и безопасный платёжный поток",
      "Проверенная адаптация под мобильный, планшет и компьютер",
      "Google Search Console, Analytics и отслеживание электронной торговли",
      "Schema.org для страниц товаров (цена, наличие, рейтинг)",
      "Оптимизация скорости (сжатие изображений, кеш, CDN)",
      "Видеоинструкция по управлению магазином и встреча-передача",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся интернет-магазин",
    sub: "Шесть этапов — в конце каждого вы видите результат и подтверждаете его.",
    steps: [
      {
        t: "Анализ и структура каталога",
        time: "3–5 дней",
        d: "Разбираем ассортимент, категории, фильтры и характеристики товаров. Определяем путь покупки — от корзины до оплаты.",
      },
      {
        t: "Дизайн",
        time: "7–12 дней",
        d: "Главная, каталог, карточка товара и корзина рисуются в Figma. Делаем путь покупки максимально коротким.",
      },
      {
        t: "Разработка",
        time: "15–25 дней",
        d: "Собираем каталог, корзину, оформление заказа и админ-панель. Подключаем платёжные системы и доставку.",
      },
      {
        t: "Загрузка товаров",
        time: "3–7 дней",
        d: "Переносим товары из Excel или 1С, оптимизируем изображения, пишем тексты категорий.",
      },
      {
        t: "Тестовые оплаты",
        time: "2–4 дня",
        d: "Проверяем оплату, возврат и доставку на реальных транзакциях. Тестируем на всех устройствах и в браузерах.",
      },
      {
        t: "Запуск",
        time: "1–2 дня",
        d: "Подключаем домен, настраиваем аналитику и отслеживание электронной торговли, отправляем магазин на индексацию. Обучаем вашу команду.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о создании интернет-магазина.",
    items: [
      {
        q: "Сколько стоит создание интернет-магазина?",
        a: "У нас цены начинаются от 15 000 000 сум — это полностью рабочий магазин: каталог, корзина, админ-панель, оплата Payme и Click, настройка доставки и три языка. Полный вариант с индивидуальным дизайном, складским учётом, программой лояльности и интеграцией с 1С стоит 30 000 000 сум. Для маркетплейса, B2B-кабинета или мобильного приложения цена определяется по договору.",
      },
      {
        q: "Подключение Payme и Click входит в стоимость?",
        a: "Да, работы по подключению и тестированию входят. Но у платёжной системы есть своя комиссия (эквайринг, обычно несколько процентов с транзакции) — она оплачивается по договору напрямую с Payme или Click. С оформлением договора мы помогаем.",
      },
      {
        q: "Смогу ли я сам добавлять товары?",
        a: "Да, админ-панель входит в оба основных тарифа. Вы добавляете товары, цены, изображения, категории и остатки, а заказы видите в панели. При большом ассортименте добавляем массовую загрузку из Excel или 1С.",
      },
      {
        q: "Нужен ли свой магазин, если есть Uzum или Instagram?",
        a: "Они не заменяют, а дополняют друг друга. Маркетплейс хорош для быстрого старта, но берёт комиссию с каждой продажи, и клиентская база остаётся не у вас. Свой магазин — ваш актив: повторные продажи, бесплатный трафик из Google и ваши правила. Многие наши клиенты ведут оба канала одновременно.",
      },
      {
        q: "За сколько дней будет готов магазин?",
        a: "Тариф Start сдаём за 20–30 рабочих дней, тариф Business — за 40–60 рабочих дней. Срок зависит от объёма ассортимента и от того, насколько готовы данные о товарах (фото, описания, характеристики).",
      },
      {
        q: "Будет ли магазин виден в Google?",
        a: "Магазин сдаётся подготовленным к поиску: у каждого товара и категории свой адрес, корректные мета-теги, разметка Schema.org для товаров (цена, наличие, рейтинг), sitemap и оптимизация скорости. Это база для показа в Google Shopping и обычной выдаче. Для топа по конкурентным запросам нужна постоянная SEO-работа — ведём её отдельной услугой.",
      },
      {
        q: "Можно подключить доставку и курьерскую службу?",
        a: "Да. В базовом тарифе настраиваем способы, зоны и стоимость доставки. В тарифе Business добавляется интеграция с курьерскими службами и отслеживание статуса — клиент видит, где его заказ.",
      },
      {
        q: "Можно связать с 1С?",
        a: "Да, в тарифах Business и Enterprise есть синхронизация с 1С: товары, цены и остатки обновляются автоматически, а заказы попадают в 1С. Это полностью убирает ручной ввод.",
      },
      {
        q: "Можно ли позже добавить мобильное приложение?",
        a: "Да. Магазин строится на API, поэтому мобильное приложение (iOS/Android) надстраивается над существующей системой — база товаров и заказов остаётся одна. Мобильные приложения мы тоже разрабатываем.",
      },
    ],
  },
  cta: {
    h: "Хотите открыть интернет-магазин?",
    p: "На бесплатной консультации разберём ваш ассортимент, скажем, какого тарифа достаточно, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Online store development — from 15M UZS",
    description:
      "Online store (e-commerce) development from 15M UZS. Admin panel, Payme and Click payments, delivery and stock control. Full version — 30M UZS. Tashkent, in three languages.",
  },
  hero: {
    eyebrow: "Online store / E-commerce",
    h1: "Online store development — from 15M UZS",
    lead:
      "Stop collecting orders in Instagram comments. Your own online store sells around the clock: catalogue, cart, Payme and Click payments, delivery and stock control — all in one system under your control.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Payme · Click · Uzum payments",
      "6 months of technical support",
    ],
  },
  intro: {
    h: "What is an online store and why is it better than a marketplace?",
    p: [
      "An online store is a website that combines a product catalogue, a cart, online payment and order management. A customer finds the product, adds it to the cart, pays by card and picks a delivery option — all without messaging you, even at two in the morning.",
      "Many businesses today sell through Instagram or a marketplace. That is a fine start, but it has three problems: every order is handled by hand, a commission is taken from every sale and — most importantly — the customer base is not yours. If the marketplace changes its rules or raises ad prices tomorrow, you have no say.",
      "Your own store, by contrast, is an asset you own: customer data, sales statistics, repeat purchases and free traffic from Google. Innosoft Systems builds stores for the Uzbek market — Payme, Click and Uzum payments, courier and postal delivery, Telegram notifications and a trilingual catalogue.",
    ],
  },
  definition: {
    term: "What is an online store?",
    text:
      "An online store is a website combining a product catalogue, cart, online payment, delivery and order management that sells on its own, 24/7.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of an online store",
    sub: "Why serious retailers move to a store of their own:",
    items: [
      "Sells 24/7 — weekends included",
      "No commission taken per sale",
      "The customer base stays yours",
      "Payments via Payme, Click and Uzum",
      "Orders are recorded automatically",
      "Stock levels visible in real time",
      "Free customers from Google",
      "You run promotions and discounts yourself",
      "Statistics: what sells and what does not",
      "Connects to Telegram and CRM",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Commerce sites we have built",
    sub: "Every project is drawn from scratch: catalogue structure, design, copy and engineering are all ours.",
    cta: "All projects",
    slugs: ["mountain-and-sea", "bobo-market-app", "sts-market"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What an online store does for your business",
    sub: "A store is not a cost — it is a salesperson. Here is what it actually affects.",
    items: [
      {
        t: "Sales continue while you sleep",
        d: "Orders come in at night, at weekends and on holidays. Nobody waits for a staff reply — the customer pays and gets confirmation immediately.",
      },
      {
        t: "You pay no commission",
        d: "A marketplace takes a cut of every sale. In your own store only the acquiring fee remains — and the saving grows with your turnover.",
      },
      {
        t: "The customer base is yours",
        d: "Phone numbers, order history and addresses live in your system. That is the basis for repeat sales, Telegram/SMS campaigns and loyalty programmes.",
      },
      {
        t: "Manual work disappears",
        d: "Orders record themselves, stock decrements itself, receipts send themselves. Staff handle delivery instead of correspondence.",
      },
      {
        t: "Free traffic from Google",
        d: "Every product and category is its own page, ranking for queries like 'winter jacket price'. Customers arrive without ad spend.",
      },
      {
        t: "Decisions based on numbers",
        d: "Which product is viewed but not bought, which channel brings orders — statistics show it. Range and advertising are tuned accordingly.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which businesses need an online store",
    sub: "Sectors with regular sales where handling orders by hand has become a burden.",
    items: [
      {
        t: "Clothing and footwear",
        d: "Filters by size, colour and model, a size chart and return terms — customers choose for themselves and order without asking.",
      },
      {
        t: "Electronics and appliances",
        d: "Detailed specifications, comparison, warranty and instalments. For buyers, complete information matters most.",
      },
      {
        t: "Cosmetics, perfumery and supplements",
        d: "Ingredients, certificates and reviews. Repeat purchase rates are high, so a loyalty programme pays for itself quickly.",
      },
      {
        t: "Groceries and food delivery",
        d: "Category catalogue, delivery time slots, minimum order value and fast repeat ordering.",
      },
      {
        t: "Furniture, building materials and equipment",
        d: "A large catalogue, a pricing calculator, made-to-measure orders and an installation service.",
      },
      {
        t: "B2B and wholesale",
        d: "A dealer portal with individual price lists, invoices and 1C integration.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Online store price — three plans",
    sub: "Pricing is transparent. Every plan includes an admin panel, three languages, payment systems and technical support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free consultation and depends on the number of products and integrations. Payment in stages: 50% up front, 50% on delivery. Payment-provider fees (acquiring) are paid to the provider separately.",
    tiers: [
      {
        name: "Start",
        tagline: "A working online store",
        price: "15,000,000",
        priceNote: "UZS and up",
        term: "20–30 working days",
        best: "Retailers moving from Instagram or a marketplace to their own store",
        cta: "Choose Start",
        features: [
          "Product catalogue: categories, filters and search",
          "Cart, checkout and order history",
          "Admin panel — products, categories, prices and orders under your control",
          "Online payment via Payme and Click, plus cash/card on delivery",
          "Delivery methods and pricing configuration",
          "Trilingual interface (Uzbek / Russian / English)",
          "New-order notifications in Telegram",
          "Design adapted from a proven base to fit your brand",
          "Technical SEO plus Schema.org product markup",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "Bespoke design + full control",
        price: "30,000,000",
        priceNote: "UZS",
        term: "40–60 working days",
        best: "Stores with a large range, stock control and active marketing",
        cta: "Choose Business",
        featured: true,
        features: [
          "Bespoke design from scratch (with a Figma mockup)",
          "Extended admin panel: stock levels, suppliers, reports",
          "Promotions, discounts, promo codes and a loyalty programme",
          "Customer account: orders, addresses, wishlist",
          "Product variants (size, colour, configuration)",
          "Uzum, Payme, Click and instalment providers",
          "Courier service integration and delivery tracking",
          "Synchronisation with 1C or CRM",
          "Reviews and ratings",
          "Advanced SEO: category copy, internal linking, speed optimisation",
          "Sales analytics and conversion goals",
          "Live animations and scroll effects",
          "6 months of technical support",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Marketplaces, branch networks and high-load projects",
        cta: "Request a quote",
        features: [
          "Multi-vendor marketplace or a branch network",
          "B2B dealer portal with individual price lists",
          "Deep integration with ERP, warehouse and accounting systems",
          "Mobile app (iOS / Android)",
          "Recommendation engine and personalised catalogue",
          "Infrastructure built for load (CDN, caching, monitoring, backups)",
          "A/B testing and conversion optimisation",
          "Security audit and an agreed SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free consultation, catalogue structure and a technical brief",
      "Payment system setup and testing (Payme, Click)",
      "Help with domain registration and DNS setup",
      "SSL certificate (HTTPS) and a secure payment flow",
      "Verified adaptation for mobile, tablet and desktop",
      "Google Search Console, Analytics and e-commerce tracking",
      "Schema.org for product pages (price, availability, rating)",
      "Speed optimisation (image compression, caching, CDN)",
      "A video guide to running the store and a handover session",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How an online store is built",
    sub: "Six stages — you see and approve the result at the end of each.",
    steps: [
      {
        t: "Analysis and catalogue structure",
        time: "3–5 days",
        d: "We map the range, categories, filters and product attributes, and define the purchase path from cart to payment.",
      },
      {
        t: "Design",
        time: "7–12 days",
        d: "Home page, catalogue, product card and cart are drawn in Figma, with the purchase path kept as short as possible.",
      },
      {
        t: "Development",
        time: "15–25 days",
        d: "We build the catalogue, cart, checkout and admin panel, and connect payment systems and delivery.",
      },
      {
        t: "Product upload",
        time: "3–7 days",
        d: "Products are migrated from Excel or 1C, images optimised and category copy written.",
      },
      {
        t: "Test payments",
        time: "2–4 days",
        d: "Payment, refund and delivery flows are tested with real transactions, across every device and browser.",
      },
      {
        t: "Launch",
        time: "1–2 days",
        d: "We connect the domain, configure analytics and e-commerce tracking and submit the store for indexing, then train your team.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about online stores.",
    items: [
      {
        q: "How much does an online store cost?",
        a: "Our pricing starts at 15,000,000 UZS — a fully working store: catalogue, cart, admin panel, Payme and Click payments, delivery configuration and three languages. The full version with bespoke design, stock control, a loyalty programme and 1C integration costs 30,000,000 UZS. For a marketplace, a B2B portal or a mobile app the price is agreed per project.",
      },
      {
        q: "Is connecting Payme and Click included in the price?",
        a: "Yes, the setup and testing work is included. The payment provider charges its own acquiring fee (usually a few percent per transaction), paid directly under your contract with Payme or Click. We help you arrange that contract.",
      },
      {
        q: "Can I add products myself?",
        a: "Yes, an admin panel is included in both main plans. You add products, prices, images, categories and stock, and see orders in the panel. For a large range we add bulk import from Excel or 1C.",
      },
      {
        q: "Do I need my own store if I already sell on Uzum or Instagram?",
        a: "They complement rather than replace each other. A marketplace is good for a fast start, but it takes a commission on every sale and the customer base is not yours. Your own store is an asset you own: repeat sales, free Google traffic and your own rules. Many of our clients run both channels together.",
      },
      {
        q: "How long does it take?",
        a: "The Start plan is delivered in 20–30 working days and the Business plan in 40–60 working days. Timing also depends on the size of your range and how ready your product data is (photos, descriptions, specifications).",
      },
      {
        q: "Will the store show up in Google?",
        a: "The store ships search-ready: every product and category has its own URL, with correct meta tags, Schema.org product markup (price, availability, rating), a sitemap and speed optimisation. That is the basis for Google Shopping and organic results. Ranking for competitive queries takes ongoing SEO work, which we run as a separate service.",
      },
      {
        q: "Can delivery and courier services be connected?",
        a: "Yes. The base plan configures delivery methods, zones and pricing. The Business plan adds courier service integration and status tracking, so customers can see where their order is.",
      },
      {
        q: "Can it be linked to 1C?",
        a: "Yes, the Business and Enterprise plans include 1C synchronisation: products, prices and stock update automatically and orders flow into 1C. That removes manual entry entirely.",
      },
      {
        q: "Can a mobile app be added later?",
        a: "Yes. The store is built on an API, so a mobile app (iOS/Android) sits on top of the existing system with a single product and order database. We build mobile apps too.",
      },
    ],
  },
  cta: {
    h: "Ready to open an online store?",
    p: "In a free consultation we review your range, tell you which plan is enough, and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const ONLINE_STORE: Record<Locale, ServiceContent> = { uz, ru, en };
