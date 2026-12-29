import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Sayt yaratish" — barcha sayt turlarini birlashtiruvchi asosiy (umbrella) xizmat sahifasi.
 *
 * SEO: "sayt yaratish xizmati", "sayt yaratish Toshkent", "sayt yaratish narxi",
 * "создание сайтов ташкент", "web development company Tashkent" — tijoriy qidiruvlar.
 * Narxlar content/pricing.ts bilan bir xil: landing/vizitka 4 mln, korporativ 8 mln
 * (admin panelli 18 mln), internet-do'kon 15 mln (kengaytirilgani 30 mln),
 * startap sayti 25 mln (keng varianti 45 mln). Yangi narx o'ylab topilmaydi.
 * Tegishli sahifalar: lending-saytlar, vizitka-saytlar, korporativ-saytlar,
 * internet-dukonlar, startap-saytlar, crm-tizimlar, sayt-buyurtma, narxlar, aloqa.
 */

const uz: ServiceContent = {
  meta: {
    title: "Sayt yaratish Toshkentda — narxi 4 mln so'mdan",
    description:
      "Toshkentda sayt yaratish: landing va vizitka 4 mln, korporativ 8 mln, internet-do'kon 15 mln so'mdan. 1–5 hafta, narx shartnomada qat'iy. Bepul konsultatsiya.",
  },
  hero: {
    eyebrow: "Sayt yaratish xizmati / Veb-sayt ishlab chiqish",
    h1: "Sayt yaratish Toshkentda — narxi 4 mln so'mdan",
    lead:
      "Landing, vizitka, korporativ sayt, internet-do'kon yoki startap sayti — biznesingizga mos turini tanlaymiz va noldan tayyor holda topshiramiz. Narx texnik topshiriqdan keyin shartnomada qat'iy belgilanadi, sayt esa to'liq sizning mulkingiz bo'ladi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park Uzbekistan rezidenti",
      "10+ kishilik jamoa, Toshkentda 3 ta ofis",
      "Ish vaqtida 30 daqiqada javob",
    ],
  },
  intro: {
    h: "Sayt yaratish qancha turadi va qancha vaqt oladi?",
    p: [
      "Innosoft Systems'da sayt yaratish 4 000 000 so'mdan boshlanadi: landing yoki vizitka sayt 1–2 haftada, korporativ sayt (8 mln so'mdan) 2–3 haftada, internet-do'kon (15 mln so'mdan) 3–4 haftada, startap sayti (25 mln so'mdan) 3–5 haftada tayyor bo'ladi. Aniq summa texnik topshiriqdan keyin shartnomaga yoziladi va keyin o'zgarmaydi.",
      "Narx va muddat saytning turiga bog'liq, shuning uchun avval vazifani aniqlaymiz: sizga so'rovlar kerakmi, kompaniya ishonchini oshirish kerakmi, onlayn sotuvmi yoki investorga ko'rsatish uchun mahsulot tasvirimi. Shundan keyingina tur, tuzilma va byudjet tanlanadi — keraksiz funksiyaga pul sarflamaysiz.",
      "Biz Toshkentda joylashgan, IT Park Uzbekistan rezidenti bo'lgan jamoamiz. Dizayn, matn, dasturlash, SEO va ishga tushirish bir joyda bajariladi: bir nechta pudratchi o'rtasida yuguradigan bo'lmaysiz. Tayyor sayt va uning kodi sizga topshiriladi.",
    ],
  },
  definition: {
    term: "Sayt yaratish xizmati nima?",
    text:
      "Sayt yaratish xizmati — biznes vazifasini aniqlashdan boshlab dizayn, matn, dasturlash, qidiruv tizimlariga tayyorlash va ishga tushirishgacha bo'lgan to'liq jarayon bo'lib, natijada mijoz jalb qiladigan, sizga tegishli ishlaydigan veb-sayt olinadi.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Bizda sayt yaratish — nimalar kiradi",
    sub: "Har bir sayt turida quyidagilar standart tarzda bor:",
    items: [
      "Narx 4 mln so'mdan, shartnomada qat'iy belgilanadi",
      "Muddat 1–5 hafta, sayt turiga qarab",
      "Telefon, planshet va kompyuterga moslashgan dizayn",
      "Qidiruv tizimlariga tayyorlash: meta teglar, sitemap, Schema.org",
      "Tezlik optimizatsiyasi — sayt tez ochiladi",
      "Domen, hosting va HTTPS sozlash",
      "Ariza shakllari va Telegram'ga xabar yuborish",
      "Google Analytics va Search Console ulash",
      "Uch tilda (uz / ru / en) ishlash imkoniyati",
      "Sayt va uning kodi sizning mulkingiz",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz yaratgan saytlar",
    sub: "Landingdan korporativ saytgacha va onlayn do'konlargacha — real mijozlar uchun qurilgan loyihalar.",
    cta: "Barcha loyihalar",
    slugs: ["eleviva", "agzamov-law", "global-building-group", "ung-overseas", "sts-market", "bernhardt"],
  },
  benefits: {
    eyebrow: "Nega biz",
    h: "Nega sayt yaratishni bizga ishonib topshirish kerak",
    sub: "Sayt — reklama xarajati emas, ishlaydigan savdo va ishonch vositasi. Biz shunga qarab quramiz.",
    items: [
      {
        t: "Narx oldindan aniq",
        d: "Boshlang'ich narxlar saytimizda ochiq turadi. Texnik topshiriqdan keyin summa shartnomada qat'iy yoziladi — ish jarayonida «qo'shimcha to'lov» chiqmaydi.",
      },
      {
        t: "Sayt turini biznesga qarab tanlaymiz",
        d: "Hamma narsaga murakkab sayt sotmaymiz. Sizga landing yetarli bo'lsa, shuni aytamiz va 4 mln bilan ishga tushirasiz; keyin kengaytirish mumkin.",
      },
      {
        t: "Qidiruvga tayyor holda topshiramiz",
        d: "Tuzilma, sarlavhalar, meta teglar, sitemap va tezlik ishlab chiqish jarayonida hal qilinadi, keyin «SEO qo'shish» uchun qayta qurish shart emas.",
      },
      {
        t: "Hammasi bir jamoada",
        d: "Dizayner, dasturchi, kontent va SEO mutaxassisi bitta jamoada — 10+ kishi. Kelishmovchilik va vaqt yo'qotish kamayadi.",
      },
      {
        t: "Sayt sizniki",
        d: "Sayt, uning kodi va kontenti sizning mulkingiz. Boshqa pudratchiga o'tish yoki o'zingiz davom ettirish huquqingiz saqlanadi.",
      },
      {
        t: "Tez javob va doimiy aloqa",
        d: "Ish vaqtida (dushanba–shanba, 09:00–21:00) so'rovingizga 30 daqiqa ichida javob beramiz. Jarayon Telegram orqali ochiq boradi.",
      },
    ],
  },
  audience: {
    eyebrow: "Qaysi sayt turini tanlash",
    h: "Qaysi sayt turi sizga mos",
    sub: "Eng keng tarqalgan 5 ta tur va ular qaysi vazifa uchun — shunga qarab narx va muddat farq qiladi.",
    items: [
      {
        t: "Landing — bitta xizmatni sotish uchun (4 mln so'mdan)",
        d: "Reklamadan keladigan trafikni ariza yoki qo'ng'iroqqa aylantirish kerak bo'lsa. Bir sahifa, bitta taklif, 1–2 hafta. Adminka va animatsiyali varianti 12 mln so'm.",
      },
      {
        t: "Vizitka sayt — kichik biznes uchun (4 mln so'mdan)",
        d: "Usta, klinika, o'quv markazi, studiya: «biz kimmiz, nima qilamiz, qanday bog'lanish». Google'da va xaritada ko'rinishga mos ixcham sayt, 1–2 hafta.",
      },
      {
        t: "Korporativ sayt — kompaniya uchun (8 mln so'mdan)",
        d: "Xizmatlar, loyihalar, jamoa va hujjatlari ko'p kompaniya uchun. Tender va hamkorlar oldida ishonch beradi, 2–3 hafta. Admin panel bilan 18 mln so'm.",
      },
      {
        t: "Internet-do'kon — onlayn sotuv uchun (15 mln so'mdan)",
        d: "Katalog, savat, Payme / Click / Uzum orqali to'lov va yetkazib berish. 3–4 hafta. Kengaytirilgan varianti 30 mln so'm.",
      },
      {
        t: "Startap sayti — MVP va investor uchun (25 mln so'mdan)",
        d: "Mahsulot g'oyasini tez sinash: foydalanuvchi hisobi, asosiy stsenariy va investor taqdimot sayti. 3–5 hafta, keng varianti 45 mln so'm.",
      },
      {
        t: "Sayt emas, tizim kerak bo'lsa",
        d: "Mijozlar bazasi, buyurtmalar yoki ichki jarayonlarni yuritish kerak bo'lsa, CRM tizim yoki veb-ilovani alohida xizmat sifatida taklif qilamiz.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Sayt yaratish narxi — sayt turiga qarab",
    sub: "Narxlar ochiq va boshlang'ich («dan»). Har bir turga domen va hosting sozlash, mobil moslashuv va texnik SEO kiradi.",
    note:
      "Narxlar 2026-yil uchun boshlang'ich. Yakuniy summa bepul konsultatsiya va texnik topshiriqdan keyin hisoblanadi hamda shartnomada qat'iy yoziladi. To'lov bosqichma-bosqich, odatda oldindan 50% va topshirishda 50%.",
    tiers: [
      {
        name: "Landing / Vizitka",
        tagline: "Tez va arzon start",
        price: "4 000 000",
        priceNote: "so'mdan",
        term: "1–2 hafta",
        best: "Bitta xizmat yoki kichik biznes uchun, tez ishga tushirish kerak bo'lganda",
        cta: "Landing'ni tanlash",
        features: [
          "Bir sahifali landing yoki ixcham vizitka sayt",
          "Brendingizga moslashtirilgan dizayn",
          "Mobil, planshet va kompyuterga moslashuv",
          "Ariza shakli va Telegram'ga xabar yuborish",
          "Texnik SEO, Google Analytics va Search Console",
          "Domen, hosting va HTTPS sozlash",
          "Admin panel va animatsiyali variantining narxi — 12 mln so'm",
        ],
      },
      {
        name: "Korporativ sayt",
        tagline: "Kompaniya uchun ko'p sahifali sayt",
        price: "8 000 000",
        priceNote: "so'mdan",
        term: "2–3 hafta",
        featured: true,
        best: "Xizmat, loyiha va jamoa haqida to'liq ma'lumot kerak bo'lgan kompaniyalar",
        cta: "Korporativ saytni tanlash",
        features: [
          "Ko'p sahifali tuzilma: xizmatlar, loyihalar, jamoa, aloqa",
          "Uch tilli interfeys (uz / ru / en)",
          "Texnik SEO va tezlik optimizatsiyasi",
          "Ariza shakllari va Telegram integratsiyasi",
          "Admin panelli variant — 18 mln so'm",
          "Kontentni o'zingiz boshqarish imkoniyati (admin panel bilan)",
          "Individual dizayn — kelishuv asosida",
        ],
      },
      {
        name: "Internet-do'kon",
        tagline: "Onlayn sotuv uchun",
        price: "15 000 000",
        priceNote: "so'mdan",
        term: "3–4 hafta",
        best: "Mahsulot sotadigan va to'lovni onlayn qabul qilmoqchi bo'lgan bizneslar",
        cta: "Do'konni tanlash",
        features: [
          "Mahsulot katalogi, qidiruv va filtrlar",
          "Savat va buyurtma rasmiylashtirish",
          "Payme, Click, Uzum orqali to'lov",
          "Admin panel: mahsulot, buyurtma, narx boshqaruvi",
          "Mobil qurilmalarga moslashuv va SEO",
          "Kengaytirilgan variant — 30 mln so'm",
        ],
      },
      {
        name: "Startap sayti",
        tagline: "MVP va investor uchun",
        price: "25 000 000",
        priceNote: "so'mdan",
        term: "3–5 hafta",
        best: "G'oyani tez sinash va investorga ko'rsatish kerak bo'lgan startaplar",
        cta: "Startap'ni tanlash",
        features: [
          "Investorga tayyor taqdimot sayti (muammo, yechim, bozor, jamoa)",
          "Foydalanuvchi hisobi va bitta asosiy mahsulot stsenariysi",
          "Waitlist va analitika (birinchi kundan)",
          "Zamonaviy texnologiyalar (Next.js) va keyingi kengayish uchun asos",
          "Keng variant — 45 mln so'm",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Texnik va SEO tomoni — standart tarzda",
    sub: "Bular alohida to'lanadigan qo'shimcha emas, har bir sayt turida bor.",
    items: [
      "Bepul konsultatsiya va texnik topshiriq",
      "Sayt tuzilmasi va sahifalar mantiqini ishlab chiqish",
      "Dizayn: telefon, planshet va kompyuter uchun",
      "Next.js asosida tez ishlaydigan sayt — rasmlar siqiladi, kesh ishlatiladi",
      "SEO tayyorgarlik: sarlavhalar, meta teglar, sitemap, robots.txt, Schema.org",
      "Domen ro'yxatdan o'tkazishga yordam, DNS va HTTPS sozlash",
      "Hosting'ga joylashtirish va ishga tushirish",
      "Google Analytics va Search Console ulash",
      "Saytni boshqarish bo'yicha yo'riqnoma va topshirish",
      "Kod va kontent sizga topshiriladi",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Sayt qanday yaratiladi",
    sub: "Olti bosqich. Vaqtlar sayt turiga qarab o'zgaradi: landing — 1–2 hafta, murakkab sayt — 5 haftagacha.",
    steps: [
      {
        t: "Konsultatsiya va topshiriq",
        time: "1–2 kun",
        d: "Biznesingiz, auditoriyangiz va vazifani aniqlaymiz, mos sayt turini tanlaymiz. Texnik topshiriq va qat'iy narx shartnomada belgilanadi.",
      },
      {
        t: "Tuzilma va matn",
        time: "2–5 kun",
        d: "Sahifalar xaritasi, bloklar va sotuvga yo'naltirilgan matn tayyorlanadi. Qidiruv kalit so'zlari shu bosqichda joylashtiriladi.",
      },
      {
        t: "Dizayn",
        time: "3–10 kun",
        d: "Asosiy sahifalar maketi chiziladi va sizga ko'rsatiladi. Kelishilgan doirada tuzatishlar kiritiladi.",
      },
      {
        t: "Dasturlash",
        time: "5–15 kun",
        d: "Sayt Next.js'da quriladi, shakllar, to'lov yoki admin panel kabi kerakli modullar ulanadi.",
      },
      {
        t: "Kontent va sinov",
        time: "2–5 kun",
        d: "Matn va rasmlar joylashtiriladi, sayt telefon va kompyuterda, turli brauzerlarda sinovdan o'tkaziladi, tezlik o'lchanadi.",
      },
      {
        t: "Ishga tushirish",
        time: "1–2 kun",
        d: "Domen ulanadi, HTTPS, analitika va Search Console sozlanadi, sayt indeksatsiyaga yuboriladi. Boshqarish bo'yicha yo'riqnoma beriladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Sayt yaratish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Sayt yaratish qancha turadi?",
        a: "Sayt yaratish narxi 4 000 000 so'mdan boshlanadi: landing va vizitka sayt — 4 mln, korporativ sayt — 8 mln (admin panel bilan 18 mln), internet-do'kon — 15 mln (kengaytirilgani 30 mln), startap sayti — 25 mln so'mdan (keng varianti 45 mln). Aniq summa texnik topshiriqdan keyin shartnomada qat'iy belgilanadi.",
      },
      {
        q: "Sayt necha kunda tayyor bo'ladi?",
        a: "Landing va vizitka sayt 1–2 haftada, korporativ sayt 2–3 haftada, internet-do'kon 3–4 haftada, startap sayti 3–5 haftada topshiriladi. Muddat matn, rasm va hujjatlarni qanchalik tez taqdim etishingizga ham bog'liq.",
      },
      {
        q: "Narxga nimalar kiradi?",
        a: "Narxga dizayn, dasturlash, mobil moslashuv, texnik SEO, domen va hosting sozlash, HTTPS, Google Analytics va Search Console ulash hamda topshirishdagi yo'riqnoma kiradi. Alohida to'lanadigan narsalar (masalan, domen yillik to'lovi, hosting tarifi yoki uchinchi tomon xizmatlari) oldindan aytiladi.",
      },
      {
        q: "Domen va hosting'ni kim oladi?",
        a: "Domenni ro'yxatdan o'tkazishga yordam beramiz va hosting'ga joylashtirib, DNS sozlaymiz. Domen sizning nomingizga rasmiylashtiriladi, shuning uchun u doim sizda qoladi.",
      },
      {
        q: "Sayt Google'da topiladimi?",
        a: "Sayt qidiruvga tayyor holda topshiriladi: to'g'ri tuzilma, sarlavhalar, meta teglar, sitemap, Schema.org va tezlik, shuningdek Search Console ulanadi. Raqobatli so'rovlarda yuqoriga chiqish uchun esa doimiy SEO ishi va kontent kerak — buni alohida xizmat sifatida olib boramiz.",
      },
      {
        q: "Sayt telefonda to'g'ri ochiladimi?",
        a: "Ha. Har bir sayt telefon, planshet va kompyuter uchun alohida loyihalanadi va topshirishdan oldin haqiqiy qurilmalarda tekshiriladi. Ko'p mijozlar saytga telefondan kiradi, shuning uchun mobil versiya birinchi o'rinda turadi.",
      },
      {
        q: "Sayt kimning mulki bo'ladi?",
        a: "Sayt, uning kodi va kontenti sizning mulkingiz. Topshirgandan keyin xohlagan jamoa bilan davom ettirishingiz mumkin. Biz qo'llab-quvvatlashda yordam beramiz, lekin sizni o'zimizga bog'lab qo'ymaymiz.",
      },
      {
        q: "To'lov qanday bosqichlarda amalga oshiriladi?",
        a: "To'lov bosqichma-bosqich: odatda ish boshlashdan oldin 50% va saytni topshirishda 50%. Aniq jadval shartnomada yoziladi. Shartnoma texnik topshiriq bilan birga imzolanadi va narx o'zgarmaydi.",
      },
    ],
  },
  cta: {
    h: "Sayt yaratishni boshlaymizmi?",
    p: "Bepul konsultatsiyada vazifangizni eshitamiz, sizga mos sayt turini tanlaymiz va aniq narx bilan muddatni aytamiz. Ish vaqtida 30 daqiqa ichida javob beramiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Создание сайтов в Ташкенте — цена от 4 млн сум",
    description:
      "Создание сайтов в Ташкенте: лендинг и визитка от 4 млн, корпоративный от 8 млн, магазин от 15 млн сум. 1–5 недель, цена в договоре. Бесплатная консультация.",
  },
  hero: {
    eyebrow: "Создание сайтов / Разработка веб-сайтов",
    h1: "Создание сайтов в Ташкенте — цена от 4 млн сум",
    lead:
      "Лендинг, сайт-визитка, корпоративный сайт, интернет-магазин или сайт для стартапа — подберём формат под ваш бизнес и сдадим готовым. Цена фиксируется в договоре после технического задания, а сайт полностью принадлежит вам.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park Uzbekistan",
      "Команда 10+ человек, 3 офиса в Ташкенте",
      "Ответ за 30 минут в рабочее время",
    ],
  },
  intro: {
    h: "Сколько стоит создание сайта и как быстро он будет готов?",
    p: [
      "В Innosoft Systems создание сайта стоит от 4 000 000 сум: лендинг или визитка делаются за 1–2 недели, корпоративный сайт (от 8 млн сум) — за 2–3 недели, интернет-магазин (от 15 млн сум) — за 3–4 недели, сайт для стартапа (от 25 млн сум) — за 3–5 недель. Точная сумма вносится в договор после технического задания и дальше не меняется.",
      "Цена и срок зависят от типа сайта, поэтому сначала мы уточняем задачу: нужны ли вам заявки, доверие к компании, онлайн-продажи или демонстрация продукта инвестору. Только после этого выбираются тип, структура и бюджет — вы не платите за лишние функции.",
      "Мы работаем в Ташкенте и являемся резидентом IT Park Uzbekistan. Дизайн, тексты, разработка, SEO и запуск выполняются в одной команде, вам не придётся координировать нескольких подрядчиков. Готовый сайт и его код передаются вам.",
    ],
  },
  definition: {
    term: "Что такое услуга создания сайта?",
    text:
      "Создание сайта — это полный процесс от определения бизнес-задачи до дизайна, текстов, разработки, подготовки к поиску и запуска, в результате которого вы получаете работающий сайт, который привлекает клиентов и принадлежит вам.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Что входит в создание сайта у нас",
    sub: "В каждый тип сайта входит стандартный набор:",
    items: [
      "Цена от 4 млн сум, фиксируется в договоре",
      "Срок 1–5 недель в зависимости от типа сайта",
      "Дизайн под телефон, планшет и компьютер",
      "Подготовка к поиску: мета-теги, sitemap, Schema.org",
      "Оптимизация скорости — сайт открывается быстро",
      "Настройка домена, хостинга и HTTPS",
      "Формы заявок и уведомления в Telegram",
      "Подключение Google Analytics и Search Console",
      "Возможность трёх языков (uz / ru / en)",
      "Сайт и его код принадлежат вам",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Сайты, которые мы создали",
    sub: "От лендинга до корпоративных сайтов и интернет-магазинов — проекты, сделанные для реальных клиентов.",
    cta: "Все проекты",
    slugs: ["eleviva", "agzamov-law", "global-building-group", "ung-overseas", "sts-market", "bernhardt"],
  },
  benefits: {
    eyebrow: "Почему мы",
    h: "Почему создание сайта стоит доверить нам",
    sub: "Сайт — не рекламный расход, а инструмент продаж и доверия. Мы строим его именно так.",
    items: [
      {
        t: "Цена известна заранее",
        d: "Стартовые цены открыты на сайте. После технического задания сумма фиксируется в договоре — никаких «доплат» по ходу работы.",
      },
      {
        t: "Тип сайта подбираем под бизнес",
        d: "Мы не продаём сложный сайт всем подряд. Если вам хватит лендинга, так и скажем: запуск от 4 млн, а позже его можно расширить.",
      },
      {
        t: "Сдаём готовым к поиску",
        d: "Структура, заголовки, мета-теги, sitemap и скорость решаются на этапе разработки, пересобирать сайт ради «добавления SEO» не придётся.",
      },
      {
        t: "Всё в одной команде",
        d: "Дизайнер, разработчик, контент и SEO-специалист в одной команде из 10+ человек. Меньше потерь времени и недопонимания.",
      },
      {
        t: "Сайт принадлежит вам",
        d: "Сайт, его код и контент — ваша собственность. Вы вправе перейти к другому подрядчику или продолжить самостоятельно.",
      },
      {
        t: "Быстрый ответ и связь",
        d: "В рабочее время (пн–сб, 09:00–21:00) отвечаем на обращение в течение 30 минут. Ход работ прозрачен, общаемся в Telegram.",
      },
    ],
  },
  audience: {
    eyebrow: "Какой сайт выбрать",
    h: "Какой тип сайта подойдёт вам",
    sub: "Пять самых востребованных типов и задачи, для которых они нужны. От этого зависят цена и срок.",
    items: [
      {
        t: "Лендинг — продать одну услугу (от 4 млн сум)",
        d: "Когда рекламный трафик нужно превратить в заявки или звонки. Одна страница, одно предложение, 1–2 недели. Вариант с админкой и анимациями — 12 млн сум.",
      },
      {
        t: "Сайт-визитка — для малого бизнеса (от 4 млн сум)",
        d: "Мастер, клиника, учебный центр, студия: «кто мы, что делаем, как связаться». Компактный сайт для присутствия в Google и на картах, 1–2 недели.",
      },
      {
        t: "Корпоративный сайт — для компании (от 8 млн сум)",
        d: "Для компаний с множеством услуг, проектов, команды и документов. Даёт доверие в тендерах и перед партнёрами, 2–3 недели. С админ-панелью — 18 млн сум.",
      },
      {
        t: "Интернет-магазин — для онлайн-продаж (от 15 млн сум)",
        d: "Каталог, корзина, оплата через Payme / Click / Uzum и доставка. 3–4 недели. Расширенный вариант — 30 млн сум.",
      },
      {
        t: "Сайт для стартапа — MVP и инвестор (от 25 млн сум)",
        d: "Быстро проверить идею продукта: аккаунт пользователя, основной сценарий и сайт-презентация для инвестора. 3–5 недель, расширенный вариант — 45 млн сум.",
      },
      {
        t: "Нужна система, а не сайт",
        d: "Если нужно вести клиентскую базу, заказы или внутренние процессы, предложим CRM-систему или веб-приложение как отдельную услугу.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Цена создания сайта — по типу сайта",
    sub: "Цены открытые и стартовые («от»). В каждый тип входят настройка домена и хостинга, мобильная адаптация и технический SEO.",
    note:
      "Цены стартовые на 2026 год. Итоговая сумма считается после бесплатной консультации и технического задания и фиксируется в договоре. Оплата поэтапная, обычно 50% до начала и 50% при сдаче.",
    tiers: [
      {
        name: "Лендинг / Визитка",
        tagline: "Быстрый и недорогой старт",
        price: "4 000 000",
        priceNote: "сум и выше",
        term: "1–2 недели",
        best: "Для одной услуги или малого бизнеса, когда нужно быстро запуститься",
        cta: "Выбрать лендинг",
        features: [
          "Одностраничный лендинг или компактная визитка",
          "Дизайн под ваш бренд",
          "Адаптация под телефон, планшет и компьютер",
          "Форма заявки и уведомления в Telegram",
          "Технический SEO, Google Analytics и Search Console",
          "Настройка домена, хостинга и HTTPS",
          "Вариант с админ-панелью и анимациями — 12 млн сум",
        ],
      },
      {
        name: "Корпоративный сайт",
        tagline: "Многостраничный сайт для компании",
        price: "8 000 000",
        priceNote: "сум и выше",
        term: "2–3 недели",
        featured: true,
        best: "Компаниям, которым нужно подробно рассказать об услугах, проектах и команде",
        cta: "Выбрать корпоративный",
        features: [
          "Многостраничная структура: услуги, проекты, команда, контакты",
          "Интерфейс на трёх языках (uz / ru / en)",
          "Технический SEO и оптимизация скорости",
          "Формы заявок и интеграция с Telegram",
          "Вариант с админ-панелью — 18 млн сум",
          "Самостоятельное управление контентом (в варианте с админ-панелью)",
          "Индивидуальный дизайн — по договорённости",
        ],
      },
      {
        name: "Интернет-магазин",
        tagline: "Для онлайн-продаж",
        price: "15 000 000",
        priceNote: "сум и выше",
        term: "3–4 недели",
        best: "Бизнесу, который продаёт товары и хочет принимать оплату онлайн",
        cta: "Выбрать магазин",
        features: [
          "Каталог товаров, поиск и фильтры",
          "Корзина и оформление заказа",
          "Оплата через Payme, Click, Uzum",
          "Админ-панель: товары, заказы, цены",
          "Адаптация под мобильные и SEO",
          "Расширенный вариант — 30 млн сум",
        ],
      },
      {
        name: "Сайт для стартапа",
        tagline: "MVP и инвестор",
        price: "25 000 000",
        priceNote: "сум и выше",
        term: "3–5 недель",
        best: "Стартапам, которым нужно быстро проверить идею и показать её инвестору",
        cta: "Выбрать стартап",
        features: [
          "Сайт-презентация, готовый для инвесторов (проблема, решение, рынок, команда)",
          "Аккаунт пользователя и один основной сценарий продукта",
          "Waitlist и аналитика с первого дня",
          "Современные технологии (Next.js) и основа для роста",
          "Расширенный вариант — 45 млн сум",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Технология и SEO — в стандартном наборе",
    sub: "Это не платные дополнения, а часть каждого типа сайта.",
    items: [
      "Бесплатная консультация и техническое задание",
      "Разработка структуры сайта и логики страниц",
      "Дизайн для телефона, планшета и компьютера",
      "Быстрый сайт на Next.js — изображения сжимаются, используется кэш",
      "SEO-подготовка: заголовки, мета-теги, sitemap, robots.txt, Schema.org",
      "Помощь с регистрацией домена, настройка DNS и HTTPS",
      "Размещение на хостинге и запуск",
      "Подключение Google Analytics и Search Console",
      "Инструкция по управлению сайтом и передача проекта",
      "Код и контент передаются вам",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся сайт",
    sub: "Шесть этапов. Сроки зависят от типа сайта: лендинг — 1–2 недели, сложный сайт — до 5 недель.",
    steps: [
      {
        t: "Консультация и задание",
        time: "1–2 дня",
        d: "Разбираемся в вашем бизнесе, аудитории и задаче, выбираем подходящий тип сайта. Техзадание и фиксированная цена закрепляются в договоре.",
      },
      {
        t: "Структура и тексты",
        time: "2–5 дней",
        d: "Готовим карту страниц, блоки и продающие тексты. Поисковые ключевые слова размещаются на этом этапе.",
      },
      {
        t: "Дизайн",
        time: "3–10 дней",
        d: "Рисуем и показываем макет основных страниц. Правки вносятся в оговорённом объёме.",
      },
      {
        t: "Разработка",
        time: "5–15 дней",
        d: "Сайт собирается на Next.js, подключаются нужные модули: формы, оплата или админ-панель.",
      },
      {
        t: "Контент и тестирование",
        time: "2–5 дней",
        d: "Размещаем тексты и изображения, проверяем сайт на телефоне, компьютере и в разных браузерах, замеряем скорость.",
      },
      {
        t: "Запуск",
        time: "1–2 дня",
        d: "Подключаем домен, настраиваем HTTPS, аналитику и Search Console, отправляем сайт на индексацию. Даём инструкцию по управлению.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопрос-ответ",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о создании сайта.",
    items: [
      {
        q: "Сколько стоит создание сайта?",
        a: "Создание сайта стоит от 4 000 000 сум: лендинг и сайт-визитка — 4 млн, корпоративный сайт — 8 млн (с админ-панелью 18 млн), интернет-магазин — 15 млн (расширенный 30 млн), сайт для стартапа — от 25 млн сум (расширенный 45 млн). Точная сумма фиксируется в договоре после технического задания.",
      },
      {
        q: "За сколько дней будет готов сайт?",
        a: "Лендинг и визитка сдаются за 1–2 недели, корпоративный сайт — за 2–3 недели, интернет-магазин — за 3–4 недели, сайт для стартапа — за 3–5 недель. Срок также зависит от того, как быстро вы передадите тексты, фото и документы.",
      },
      {
        q: "Что входит в стоимость?",
        a: "В стоимость входят дизайн, разработка, адаптация под мобильные, технический SEO, настройка домена и хостинга, HTTPS, подключение Google Analytics и Search Console и инструкция при сдаче. Отдельные платные вещи (например, годовая оплата домена, тариф хостинга или сторонние сервисы) озвучиваются заранее.",
      },
      {
        q: "Кто покупает домен и хостинг?",
        a: "Помогаем зарегистрировать домен, размещаем сайт на хостинге и настраиваем DNS. Домен оформляется на вас, поэтому остаётся у вас навсегда.",
      },
      {
        q: "Найдут ли сайт в Google?",
        a: "Сайт сдаётся готовым к поиску: правильная структура, заголовки, мета-теги, sitemap, Schema.org и скорость, плюс подключается Search Console. Чтобы занять высокие позиции по конкурентным запросам, нужны постоянная SEO-работа и контент — это отдельная услуга.",
      },
      {
        q: "Будет ли сайт нормально открываться на телефоне?",
        a: "Да. Каждый сайт проектируется отдельно под телефон, планшет и компьютер и перед сдачей проверяется на реальных устройствах. Большинство клиентов заходят с телефона, поэтому мобильная версия в приоритете.",
      },
      {
        q: "Кому принадлежит сайт?",
        a: "Сайт, его код и контент принадлежат вам. После сдачи вы можете продолжить работу с любой командой. Мы поможем с поддержкой, но не привязываем вас к себе.",
      },
      {
        q: "Как проходит оплата?",
        a: "Оплата поэтапная: обычно 50% до начала работ и 50% при сдаче сайта. Точный график прописывается в договоре. Договор подписывается вместе с техническим заданием, цена не меняется.",
      },
    ],
  },
  cta: {
    h: "Начнём создание сайта?",
    p: "На бесплатной консультации выслушаем вашу задачу, подберём подходящий тип сайта и назовём точную цену и срок. В рабочее время отвечаем в течение 30 минут. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Website development in Tashkent — from 4M UZS",
    description:
      "Website development in Tashkent: landing and business-card sites from 4M UZS, corporate from 8M, online store from 15M. 1–5 weeks, fixed price in the contract. Free consultation.",
  },
  hero: {
    eyebrow: "Website development / Web design and build",
    h1: "Website development in Tashkent — from 4M UZS",
    lead:
      "A landing page, business-card site, corporate website, online store or startup site: we pick the format that fits your business and deliver it ready to run. The price is fixed in the contract after the specification, and the site belongs entirely to you.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ projects delivered",
      "IT Park Uzbekistan resident",
      "Team of 10+, 3 offices in Tashkent",
      "Reply within 30 minutes during working hours",
    ],
  },
  intro: {
    h: "How much does a website cost, and how long does it take?",
    p: [
      "At Innosoft Systems, website development starts from 4,000,000 UZS: a landing or business-card site takes 1–2 weeks, a corporate website (from 8M UZS) 2–3 weeks, an online store (from 15M UZS) 3–4 weeks, and a startup site (from 25M UZS) 3–5 weeks. The exact amount is written into the contract after the specification and does not change afterwards.",
      "Price and timeline depend on the type of site, so we first clarify the goal: do you need leads, more trust in your company, online sales, or a product showcase for investors? Only then do we choose the type, structure and budget, so you do not pay for features you will not use.",
      "We are based in Tashkent and are a resident of IT Park Uzbekistan. Design, copywriting, development, SEO and launch are handled by one team, so you do not have to coordinate several contractors. The finished site and its code are handed over to you.",
    ],
  },
  definition: {
    term: "What is website development as a service?",
    text:
      "Website development is the full process from defining the business goal through design, copy, development, search readiness and launch, ending with a working site that attracts customers and belongs to you.",
  },
  quickWins: {
    eyebrow: "At a glance",
    h: "What is included when we build your website",
    sub: "Every site type comes with this standard set:",
    items: [
      "Price from 4M UZS, fixed in the contract",
      "1–5 weeks depending on the site type",
      "Design for phone, tablet and desktop",
      "Search readiness: meta tags, sitemap, Schema.org",
      "Speed optimization so the site opens fast",
      "Domain, hosting and HTTPS setup",
      "Lead forms with Telegram notifications",
      "Google Analytics and Search Console connected",
      "Option to run in three languages (uz / ru / en)",
      "The site and its code are yours",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Websites we have built",
    sub: "From landing pages to corporate websites and online stores: projects built for real clients.",
    cta: "All projects",
    slugs: ["eleviva", "agzamov-law", "global-building-group", "ung-overseas", "sts-market", "bernhardt"],
  },
  benefits: {
    eyebrow: "Why us",
    h: "Why trust us with your website",
    sub: "A website is not an ad expense; it is a sales and trust tool. We build it that way.",
    items: [
      {
        t: "Price is clear upfront",
        d: "Starting prices are public on our site. After the specification the amount is fixed in the contract, so there are no surprise add-ons mid-project.",
      },
      {
        t: "We match the site type to your business",
        d: "We do not sell a complex site to everyone. If a landing page is enough, we say so: launch from 4M UZS and expand later.",
      },
      {
        t: "Delivered search-ready",
        d: "Structure, headings, meta tags, sitemap and speed are handled during development, so there is no need to rebuild the site later to add SEO.",
      },
      {
        t: "One team for everything",
        d: "Designer, developer, content and SEO specialist work in one team of 10+. That means less lost time and fewer misunderstandings.",
      },
      {
        t: "The site is yours",
        d: "The site, its code and content are your property. You are free to move to another contractor or continue on your own.",
      },
      {
        t: "Fast replies, open communication",
        d: "During working hours (Mon–Sat, 09:00–21:00) we reply within 30 minutes. The process is transparent and runs through Telegram.",
      },
    ],
  },
  audience: {
    eyebrow: "Which site to choose",
    h: "Which type of website fits you",
    sub: "The five most common types and the jobs they do. Price and timeline depend on this choice.",
    items: [
      {
        t: "Landing page: sell one service (from 4M UZS)",
        d: "When you need to turn ad traffic into leads or calls. One page, one offer, 1–2 weeks. A version with an admin panel and animations costs 12M UZS.",
      },
      {
        t: "Business-card site: for small business (from 4M UZS)",
        d: "A craftsperson, clinic, training center or studio: who we are, what we do, how to reach us. A compact site for visibility on Google and maps, 1–2 weeks.",
      },
      {
        t: "Corporate website: for a company (from 8M UZS)",
        d: "For companies with many services, projects, a team and documents. It builds trust in tenders and with partners, 2–3 weeks. With an admin panel: 18M UZS.",
      },
      {
        t: "Online store: for online sales (from 15M UZS)",
        d: "Catalog, cart, payment via Payme / Click / Uzum and delivery. 3–4 weeks. The extended version costs 30M UZS.",
      },
      {
        t: "Startup site: MVP and investors (from 25M UZS)",
        d: "Test a product idea quickly: user accounts, one core scenario and an investor-ready presentation site. 3–5 weeks, extended version 45M UZS.",
      },
      {
        t: "When you need a system, not a site",
        d: "If you need to manage a customer base, orders or internal processes, we offer a CRM system or a web application as a separate service.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Website development cost by site type",
    sub: "Prices are public and starting prices (\"from\"). Every type includes domain and hosting setup, mobile adaptation and technical SEO.",
    note:
      "Prices are starting prices for 2026. The final amount is calculated after a free consultation and a specification, and fixed in the contract. Payment is staged, usually 50% upfront and 50% on delivery.",
    tiers: [
      {
        name: "Landing / Business card",
        tagline: "Fast, affordable start",
        price: "4,000,000",
        priceNote: "UZS and up",
        term: "1–2 weeks",
        best: "For a single service or a small business that needs to launch quickly",
        cta: "Choose landing",
        features: [
          "One-page landing or a compact business-card site",
          "Design tailored to your brand",
          "Adapted for phone, tablet and desktop",
          "Lead form with Telegram notifications",
          "Technical SEO, Google Analytics and Search Console",
          "Domain, hosting and HTTPS setup",
          "Version with admin panel and animations: 12M UZS",
        ],
      },
      {
        name: "Corporate website",
        tagline: "Multi-page site for a company",
        price: "8,000,000",
        priceNote: "UZS and up",
        term: "2–3 weeks",
        featured: true,
        best: "Companies that need to present services, projects and team in detail",
        cta: "Choose corporate",
        features: [
          "Multi-page structure: services, projects, team, contacts",
          "Three-language interface (uz / ru / en)",
          "Technical SEO and speed optimization",
          "Lead forms and Telegram integration",
          "Version with admin panel: 18M UZS",
          "Manage content yourself (in the admin panel version)",
          "Custom design on request",
        ],
      },
      {
        name: "Online store",
        tagline: "For online sales",
        price: "15,000,000",
        priceNote: "UZS and up",
        term: "3–4 weeks",
        best: "Businesses that sell products and want to take payments online",
        cta: "Choose store",
        features: [
          "Product catalog, search and filters",
          "Cart and checkout",
          "Payment via Payme, Click, Uzum",
          "Admin panel: products, orders, prices",
          "Mobile adaptation and SEO",
          "Extended version: 30M UZS",
        ],
      },
      {
        name: "Startup site",
        tagline: "MVP and investors",
        price: "25,000,000",
        priceNote: "UZS and up",
        term: "3–5 weeks",
        best: "Startups that need to test an idea fast and show it to investors",
        cta: "Choose startup",
        features: [
          "Investor-ready presentation site (problem, solution, market, team)",
          "User account and one core product scenario",
          "Waitlist and analytics from day one",
          "Modern stack (Next.js) and a base for growth",
          "Extended version: 45M UZS",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What is included",
    h: "Tech and SEO, as standard",
    sub: "These are not paid extras; they are part of every site type.",
    items: [
      "Free consultation and technical specification",
      "Site structure and page logic",
      "Design for phone, tablet and desktop",
      "A fast Next.js site: images compressed, caching used",
      "SEO setup: headings, meta tags, sitemap, robots.txt, Schema.org",
      "Help registering a domain, DNS and HTTPS setup",
      "Hosting deployment and launch",
      "Google Analytics and Search Console connected",
      "Guide to managing the site and handover",
      "Code and content handed over to you",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a website gets built",
    sub: "Six stages. Timing depends on the site type: a landing takes 1–2 weeks, a complex site up to 5 weeks.",
    steps: [
      {
        t: "Consultation and brief",
        time: "1–2 days",
        d: "We learn your business, audience and goal, and choose the right site type. The specification and a fixed price go into the contract.",
      },
      {
        t: "Structure and copy",
        time: "2–5 days",
        d: "We prepare the page map, blocks and sales-focused copy. Search keywords are placed at this stage.",
      },
      {
        t: "Design",
        time: "3–10 days",
        d: "We draw and show the main page layouts. Revisions are made within the agreed scope.",
      },
      {
        t: "Development",
        time: "5–15 days",
        d: "The site is built on Next.js, with the modules you need connected: forms, payments or an admin panel.",
      },
      {
        t: "Content and testing",
        time: "2–5 days",
        d: "Text and images are added, and the site is tested on phones, desktops and different browsers, with speed measured.",
      },
      {
        t: "Launch",
        time: "1–2 days",
        d: "We connect the domain, set up HTTPS, analytics and Search Console, and submit the site for indexing. You get a guide to managing it.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the most common questions about website development.",
    items: [
      {
        q: "How much does website development cost?",
        a: "Website development starts from 4,000,000 UZS: a landing page or business-card site is 4M, a corporate website 8M (18M with an admin panel), an online store 15M (30M extended), and a startup site from 25M UZS (45M extended). The exact amount is fixed in the contract after the specification.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A landing or business-card site takes 1–2 weeks, a corporate website 2–3 weeks, an online store 3–4 weeks, and a startup site 3–5 weeks. The timeline also depends on how quickly you provide text, photos and documents.",
      },
      {
        q: "What is included in the price?",
        a: "The price includes design, development, mobile adaptation, technical SEO, domain and hosting setup, HTTPS, Google Analytics and Search Console, and a handover guide. Anything billed separately (such as the yearly domain fee, a hosting plan or third-party services) is stated upfront.",
      },
      {
        q: "Who buys the domain and hosting?",
        a: "We help you register a domain, deploy the site to hosting and configure DNS. The domain is registered in your name, so it always stays with you.",
      },
      {
        q: "Will the site be found on Google?",
        a: "The site is delivered search-ready: proper structure, headings, meta tags, sitemap, Schema.org and speed, with Search Console connected. Ranking high for competitive queries takes ongoing SEO and content, which we offer as a separate service.",
      },
      {
        q: "Will the site work well on mobile?",
        a: "Yes. Every site is designed separately for phone, tablet and desktop and checked on real devices before handover. Most visitors come from mobile, so the mobile version comes first.",
      },
      {
        q: "Who owns the website?",
        a: "The site, its code and content are yours. After handover you can continue with any team. We help with support but do not lock you in.",
      },
      {
        q: "How does payment work?",
        a: "Payment is staged: usually 50% before work starts and 50% on delivery. The exact schedule is written into the contract. The contract is signed together with the specification, and the price does not change.",
      },
    ],
  },
  cta: {
    h: "Ready to start your website?",
    p: "In a free consultation we hear your goal, pick the right site type and give you an exact price and timeline. We reply within 30 minutes during working hours. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const WEBSITE_CREATION: Record<Locale, ServiceContent> = { uz, ru, en };
