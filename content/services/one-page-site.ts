import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Bir sahifali sayt / landing page" xizmat sahifasining kontenti.
 *
 * SEO strategiyasi: matn O'zbekiston bozorida eng ko'p qidiriladigan
 * so'rovlar atrofida qurilgan — "bir sahifali sayt", "landing page",
 * "sayt yaratish narxi", "sayt yasash", "arzon sayt", "Toshkentda sayt
 * yaratish". Har bir ibora sarlavha va matn ichida tabiiy joylashtirilgan;
 * FAQ bloklari esa aynan qidiruvda savol shaklida yoziladigan so'rovlarni
 * ("sayt yasash qancha turadi", "landing page nima") qamrab oladi.
 */

const uz: ServiceContent = {
  meta: {
    title: "Bir sahifali sayt yaratish — landing page narxi",
    description:
      "Bir sahifali sayt (landing page) yaratish 4 mln so'mdan. Adminka va animatsiyali variant — 12 mln so'm. Mobilga moslashgan, tez yuklanadigan, SEO'ga tayyor sayt. Toshkent, 5–10 kunda topshiramiz.",
  },
  hero: {
    eyebrow: "Bir sahifali sayt / Landing page",
    h1: "Bir sahifali sayt yaratish — 4 mln so'mdan",
    lead:
      "Byudjetni cho'zmasdan internetda ishonchli ko'rinish va reklamadan ariza olish uchun eng tez yo'l. Bir sahifali sayt (landing page) 5–10 kunda tayyor bo'ladi, mobil telefonda mukammal ishlaydi va Google'da chiqishga tayyor holda topshiriladi.",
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
    h: "Bir sahifali sayt nima va u kimga kerak?",
    p: [
      "Bir sahifali sayt — bu barcha muhim ma'lumot bitta sahifada, mantiqiy ketma-ketlikda joylashtirilgan veb-sayt. Uni ko'pincha landing page yoki lending sayt deb ham atashadi. Foydalanuvchi menyu bo'ylab sarson bo'lmaydi: u sahifani yuqoridan pastga aylantirib, siz kim ekanligingizni, nima taklif qilayotganingizni va nega aynan sizga ishonish kerakligini bilib oladi — va shu yerning o'zida ariza qoldiradi.",
      "Aynan shu soddaligi tufayli bir sahifali sayt yaratish narxi ko'p sahifali korporativ saytga qaraganda ancha arzon, muddati esa qisqa. Shuning uchun u yangi biznes, bitta mahsulot yoki xizmatni sotayotgan kompaniya, kurs va tadbir tashkilotchilari hamda Instagram va Telegram reklamasidan mijoz yig'moqchi bo'lganlar uchun eng mos yechim hisoblanadi.",
      "Innosoft Systems bir sahifali saytni shunchaki «chiroyli rasm» sifatida emas, balki sotuv vositasi sifatida quradi. Har bir blok — sarlavha, afzalliklar, narx, mijoz fikrlari va harakatga undash tugmasi — foydalanuvchini bitta maqsad sari olib boradigan tartibda joylashtiriladi. Natijada bir xil reklama byudjeti bilan ko'proq qo'ng'iroq va ariza olasiz.",
    ],
  },
  definition: {
    term: "Landing Page nima?",
    text:
      "Landing Page — bitta mahsulot yoki xizmatni maksimal darajada sotishga mo'ljallangan zamonaviy web sahifa.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Landing page'ning afzalliklari",
    sub: "Nima uchun bitta sahifa ko'pincha katta saytdan ko'ra ko'proq mijoz keltiradi:",
    items: [
      "Arzon",
      "Juda tez tayyor bo'ladi",
      "Reklama uchun ideal",
      "Google SEO qilish mumkin",
      "Telegram reklama uchun mos",
      "Google Ads uchun ideal",
      "Mijozni bitta maqsadga olib boradi",
      "Kontaktlar sonini oshiradi",
      "Telefon orqali murojaatlar ko'payadi",
      "Konversiya oddiy saytga nisbatan yuqori",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "So'nggi ishlarimizdan",
    sub: "Har bir loyiha noldan chizilgan: dizayn, matn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["mountain-and-sea", "avantika-medex", "global-building-group"],
  },
  benefits: {
    eyebrow: "Afzalliklari",
    h: "Nega aynan bir sahifali sayt?",
    sub: "Byudjetli sayt degani sifatsiz sayt degani emas. Bir sahifali format kuchini aynan fokusdan oladi.",
    items: [
      {
        t: "Arzon va tushunarli byudjet",
        d: "Sahifa bitta bo'lgani uchun dizayn va dasturlash hajmi kichik. Shuning uchun sayt yasash narxi korporativ saytnikidan 2–3 barobar past bo'ladi, to'lov esa oldindan aniq — yashirin xarajat yo'q.",
      },
      {
        t: "Tez ishga tushadi",
        d: "Oddiy bir sahifali sayt 5–7 kunda, animatsiya va adminka bilan esa 10–15 kunda topshiriladi. Reklama kampaniyasini kutib qolmaysiz.",
      },
      {
        t: "Yuqori konversiya",
        d: "Foydalanuvchi chalg'imaydi: sahifada faqat bitta maqsad bor — bog'lanish yoki buyurtma berish. Ko'p sahifali saytga nisbatan ariza ulushi sezilarli yuqori bo'ladi.",
      },
      {
        t: "Mobilga to'liq moslashgan",
        d: "O'zbekistonda tashriflarning 80%dan ortig'i telefondan. Sayt avvalo telefon ekrani uchun chiziladi, keyin kompyuterga kengaytiriladi — teskarisiga emas.",
      },
      {
        t: "Reklama uchun tayyor",
        d: "Google Analytics, Meta Pixel va Yandex Metrika ulanadi, tezlik (PageSpeed) optimallashtiriladi. Bu bosish narxini tushiradi va reklama byudjetini tejaydi.",
      },
      {
        t: "Keyinchalik kengaytirsa bo'ladi",
        d: "Biznes o'sganda bir sahifali saytni to'liq korporativ saytga yoki internet-do'konga aylantiramiz — dizayn va kontent qayta ishlatiladi, noldan boshlanmaydi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlarga mos keladi",
    h: "Bir sahifali sayt kimlar uchun eng foydali",
    sub: "Quyidagi holatlarda landing page eng yaxshi va eng tejamkor yechim hisoblanadi.",
    items: [
      {
        t: "Bitta mahsulot yoki xizmat sotuvchilar",
        d: "Klinika, stomatologiya, kurs, yuridik xizmat, ta'mirlash, jihoz sotuvi — taklif aniq bo'lsa, bitta sahifa yetarli.",
      },
      {
        t: "Instagram va Telegram'dan sotuvchilar",
        d: "Blogdagi havolani professional saytga olib boring. Rasmiy sayt ishonchni oshiradi va arizani yo'qotmaydi.",
      },
      {
        t: "Yangi boshlangan biznes",
        d: "Byudjet cheklangan bo'lsa, avval bir sahifali sayt bilan chiqing, g'oyani bozorda sinang — keyin kengaytiring.",
      },
      {
        t: "Kurs, tadbir va webinarlar",
        d: "Ro'yxatdan o'tkazish shakli, dastur, spikerlar va sanoq taymeri bilan — ariza to'g'ridan-to'g'ri Telegram'ga tushadi.",
      },
      {
        t: "Aksiya va yangi mahsulot chiqarish",
        d: "Alohida sahifa har bir reklama kampaniyasi uchun ochiladi va natijasi alohida o'lchanadi.",
      },
      {
        t: "Tender va hamkorlik uchun",
        d: "Kompaniyaning rasmiy sayti yo'qligi jiddiy shartnomalarda to'siq bo'ladi. Vizitka-landing bu masalani tez yopadi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Bir sahifali sayt narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga domen sozlash, hosting'ga joylashtirish va texnik qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan va yakuniy hisob-kitob bepul konsultatsiyadan keyin, loyiha hajmiga qarab tasdiqlanadi. To'lov ikki bosqichda: 50% oldindan, 50% topshirishda.",
    tiers: [
      {
        name: "Start",
        tagline: "Byudjetli bir sahifali sayt",
        price: "4 000 000",
        priceNote: "so'mdan",
        term: "5–7 ish kuni",
        best: "Yangi biznes, vizitka-sayt, bitta xizmatni sotish",
        cta: "Start'ni tanlash",
        features: [
          "Tayyor asosda moslashtirilgan dizayn",
          "6–8 ta kontent bloki (muqova, xizmatlar, afzalliklar, narx, aloqa)",
          "Barcha qurilmalarga moslashuv (mobil, planshet, kompyuter)",
          "Ariza shakli + Telegram'ga xabar yuborish",
          "Asosiy texnik SEO: meta teglar, sarlavhalar, sitemap, robots.txt",
          "Google Analytics ulash",
          "Domen va hosting sozlash",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "Adminkali va animatsiyali sayt",
        price: "12 000 000",
        priceNote: "so'm",
        term: "10–15 ish kuni",
        best: "Faol reklama qilayotgan va kontentni o'zi boshqarmoqchi bo'lgan biznes",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "Noldan chizilgan individual dizayn (Figma maketi bilan)",
          "Jonli animatsiyalar va scroll effektlari",
          "Admin panel — matn, rasm, narx va bloklarni o'zingiz tahrirlaysiz",
          "Ko'p tillilik (o'zbek / rus / ingliz)",
          "Sotuvga yo'naltirilgan professional matn (copywriting)",
          "Kengaytirilgan SEO: kalit so'zlar tahlili, Schema.org belgilash, tezlik optimizatsiyasi",
          "CRM yoki Google Sheets bilan integratsiya",
          "Meta Pixel, Yandex Metrika va konversiya maqsadlarini sozlash",
          "Payme / Click to'lov tizimlarini ulash imkoniyati",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Premium",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Murakkab funksional, integratsiya va nostandart dizayn talab qilinadigan loyihalar",
        cta: "Taklif so'rash",
        features: [
          "3D grafika, video-fon va murakkab interaktiv sahnalar",
          "Kalkulyator, konfigurator, bron qilish yoki hisob-kitob moduli",
          "Shaxsiy kabinet va foydalanuvchi ro'yxatdan o'tishi",
          "1C, amoCRM, Bitrix24 va boshqa tizimlar bilan integratsiya",
          "A/B testlash va konversiya optimizatsiyasi",
          "Yuklama ostida ishlash uchun infratuzilma (CDN, monitoring)",
          "Shaxsiy loyiha menejeri",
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
      "SSL sertifikati (HTTPS) va xavfsiz aloqa shakllari",
      "Mobil, planshet va kompyuterda tekshirilgan moslashuv",
      "Google Search Console va Analytics'ga ulash",
      "Sayt tezligini optimallashtirish (rasm siqish, kesh, CDN)",
      "Google va Yandex'ga indeksatsiyaga yuborish",
      "Saytni boshqarish bo'yicha video-qo'llanma",
      "Ishga tushirgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Bir sahifali sayt qanday yaratiladi",
    sub: "Shaffof besh bosqich — har bosqich oxirida natijani ko'rasiz va tasdiqlaysiz.",
    steps: [
      {
        t: "Bepul konsultatsiya",
        time: "1 kun",
        d: "Biznesingiz, maqsadli auditoriya va raqobatchilarni muhokama qilamiz. Qaysi tarif yetarli ekanini aytamiz — kerak bo'lmagan narsani sotmaymiz.",
      },
      {
        t: "Tuzilma va matn",
        time: "1–2 kun",
        d: "Sahifa bloklari ketma-ketligini tuzamiz va sotuvga yo'naltirilgan matn tayyorlaymiz. Siz tasdiqlaganingizdan keyin keyingi bosqichga o'tamiz.",
      },
      {
        t: "Dizayn",
        time: "2–4 kun",
        d: "Figma'da maket chiziladi. Rangi, shrifti va uslubi brendingizga moslashtiriladi; tuzatishlar kelishilgan doirada bepul.",
      },
      {
        t: "Dasturlash va sinov",
        time: "3–7 kun",
        d: "Sayt Next.js asosida quriladi, tezlik va SEO optimallashtiriladi, barcha brauzer va qurilmalarda sinovdan o'tkaziladi.",
      },
      {
        t: "Ishga tushirish",
        time: "1 kun",
        d: "Domen ulanadi, analitika sozlanadi, sayt Google'ga yuboriladi. Sizga boshqaruv bo'yicha qo'llanma topshiriladi va 6 oylik qo'llab-quvvatlash boshlanadi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Bir sahifali sayt yaratish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Bir sahifali sayt yasash qancha turadi?",
        a: "Bizda narxlar 4 000 000 so'mdan boshlanadi — bu tayyor asosda moslashtirilgan, mobilga to'liq mos va SEO'ga tayyor sayt. Individual dizayn, animatsiya va admin panel bilan to'liq variant 12 000 000 so'm turadi. Murakkab funksional (kalkulyator, shaxsiy kabinet, integratsiyalar) talab qilinsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Sayt necha kunda tayyor bo'ladi?",
        a: "Start tarifidagi bir sahifali sayt odatda 5–7 ish kunida topshiriladi. Adminka va animatsiyali Business tarifi 10–15 ish kunini oladi. Muddat sizdan matn va rasm qanchalik tez kelishiga ham bog'liq — kontent tayyor bo'lsa, jarayon sezilarli tezlashadi.",
      },
      {
        q: "Landing page bilan bir sahifali sayt orasida farq bormi?",
        a: "Amalda bu bir xil narsa. «Landing page» (qo'nish sahifasi) atamasi ko'proq reklama trafigi tushadigan sahifaga nisbatan ishlatiladi, «bir sahifali sayt» esa kompaniyaning asosiy sayti vazifasini bajaradigan formatga nisbatan. Ikkalasi ham bitta sahifadan iborat bo'ladi va biz ikkala vazifani ham bajaradigan qilib quramiz.",
      },
      {
        q: "Saytni o'zim tahrirlay olamanmi?",
        a: "Business va Premium tariflarda admin panel beriladi — matn, rasm, narx va bloklarni dasturchisiz o'zingiz o'zgartirasiz. Start tarifida adminka yo'q, lekin qo'llab-quvvatlash muddati davomida o'zgartirishlarni biz bepul kiritamiz.",
      },
      {
        q: "Sayt Google'da chiqadimi?",
        a: "Sayt dastlabdan qidiruvga tayyor holda topshiriladi: to'g'ri meta teglar, semantik sarlavhalar, sitemap.xml, robots.txt, tezlik optimizatsiyasi va Schema.org belgilash o'rnatiladi hamda Google Search Console'ga ulanadi. Bu indekslanish uchun asos. Raqobatli so'rovlar bo'yicha yuqoriga chiqish uchun esa doimiy SEO ishi kerak — buni alohida xizmat sifatida taklif qilamiz.",
      },
      {
        q: "Domen va hosting narxga kiradimi?",
        a: "Domen va hosting sozlash ishlari narxga kiradi. Domen (odatda yiliga 150 000 – 400 000 so'm) va hosting to'lovi esa provayderga to'g'ridan-to'g'ri to'lanadi — biz qaysi variant sizga tejamkor ekanini aytamiz va ro'yxatdan o'tkazishda yordam beramiz.",
      },
      {
        q: "Arzon sayt sifatsiz bo'lmaydimi?",
        a: "Byudjetli tarifda biz sifatdan emas, hajmdan yon bosamiz: dizayn tayyor asosda moslashtiriladi, sahifa bloklari soni cheklanadi. Texnik asos — kod sifati, tezlik, mobil moslashuv, xavfsizlik va SEO — hamma tarifda bir xil. Aynan shuning uchun 4 mln so'mlik sayt ham Google'da normal ishlaydi.",
      },
      {
        q: "Keyinchalik saytni kengaytirsam bo'ladimi?",
        a: "Ha. Bir sahifali saytdan korporativ saytga yoki internet-do'konga o'tish biz uchun odatiy jarayon: mavjud dizayn, matn va texnik asos qayta ishlatiladi, shuning uchun kengaytirish noldan qurishdan arzonroq tushadi.",
      },
      {
        q: "Toshkentdan tashqarida bo'lsam ham ishlay olasizmi?",
        a: "Ha. Loyihalarning katta qismini masofadan olib boramiz — muloqot Telegram va onlayn uchrashuvlar orqali, hujjatlar elektron shaklda rasmiylashtiriladi. O'zbekistonning istalgan viloyatidan hamda chet eldan buyurtma qabul qilamiz.",
      },
    ],
  },
  cta: {
    h: "Bir sahifali sayt buyurtma qilasizmi?",
    p: "Bepul konsultatsiyada g'oyangizni muhokama qilamiz, qaysi tarif yetarli ekanini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Создание одностраничного сайта — цена лендинга",
    description:
      "Создание одностраничного сайта (landing page) от 4 млн сум. Вариант с админкой и анимацией — 12 млн сум. Адаптив под мобильные, быстрая загрузка, готовность к SEO. Ташкент, срок 5–10 дней.",
  },
  hero: {
    eyebrow: "Одностраничный сайт / Landing page",
    h1: "Создание одностраничного сайта — от 4 млн сум",
    lead:
      "Самый быстрый способ получить убедительное присутствие в интернете и заявки с рекламы без большого бюджета. Одностраничный сайт (лендинг) готов за 5–10 дней, безупречно работает на телефоне и сдаётся готовым к продвижению в Google.",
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
    h: "Что такое одностраничный сайт и кому он нужен?",
    p: [
      "Одностраничный сайт — это сайт, где вся важная информация размещена на одной странице в продуманной последовательности. Его также называют лендингом или landing page. Пользователь не блуждает по меню: он прокручивает страницу сверху вниз, узнаёт, кто вы, что предлагаете и почему вам можно доверять, — и оставляет заявку прямо здесь.",
      "Именно из-за этой простоты цена создания одностраничного сайта заметно ниже, чем у многостраничного корпоративного, а срок — короче. Поэтому такой формат оптимален для нового бизнеса, компаний с одним продуктом или услугой, организаторов курсов и мероприятий, а также для тех, кто собирает клиентов с рекламы в Instagram и Telegram.",
      "Innosoft Systems делает одностраничный сайт не «красивой картинкой», а инструментом продаж. Каждый блок — заголовок, преимущества, цены, отзывы и кнопка действия — выстроен так, чтобы вести пользователя к одной цели. В результате при том же рекламном бюджете вы получаете больше звонков и заявок.",
    ],
  },
  definition: {
    term: "Что такое Landing Page?",
    text:
      "Landing Page — это современная веб-страница, созданная для того, чтобы продать один продукт или одну услугу максимально эффективно.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества лендинга",
    sub: "Почему одна страница нередко приносит больше клиентов, чем большой сайт:",
    items: [
      "Доступная цена",
      "Готов очень быстро",
      "Идеален для рекламы",
      "Можно продвигать в Google (SEO)",
      "Подходит для рекламы в Telegram",
      "Идеален для Google Ads",
      "Ведёт клиента к одной цели",
      "Увеличивает число обращений",
      "Больше звонков по телефону",
      "Конверсия выше, чем у обычного сайта",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Из наших недавних работ",
    sub: "Каждый проект нарисован с нуля: дизайн, тексты и техническая часть — наши.",
    cta: "Все проекты",
    slugs: ["mountain-and-sea", "avantika-medex", "global-building-group"],
  },
  benefits: {
    eyebrow: "Преимущества",
    h: "Почему именно одностраничный сайт",
    sub: "Бюджетный сайт не значит некачественный. Сила одностраничного формата — в фокусе.",
    items: [
      {
        t: "Доступный и понятный бюджет",
        d: "Страница одна, поэтому объём дизайна и разработки небольшой. Цена в 2–3 раза ниже корпоративного сайта, а смета известна заранее — без скрытых доплат.",
      },
      {
        t: "Быстрый запуск",
        d: "Простой лендинг сдаём за 5–7 дней, с анимацией и админкой — за 10–15. Рекламная кампания не ждёт месяцами.",
      },
      {
        t: "Высокая конверсия",
        d: "Пользователь не отвлекается: на странице одна цель — связаться или заказать. Доля заявок заметно выше, чем у многостраничного сайта.",
      },
      {
        t: "Полная адаптация под мобильные",
        d: "В Узбекистане более 80% визитов — с телефона. Мы сначала проектируем мобильную версию, а затем расширяем её до десктопа, а не наоборот.",
      },
      {
        t: "Готовность к рекламе",
        d: "Подключаем Google Analytics, Meta Pixel и Яндекс.Метрику, оптимизируем скорость (PageSpeed). Это снижает стоимость клика и экономит бюджет.",
      },
      {
        t: "Можно расширить позже",
        d: "Когда бизнес вырастет, превратим лендинг в полноценный корпоративный сайт или интернет-магазин — дизайн и контент переиспользуются, не начинаем с нуля.",
      },
    ],
  },
  audience: {
    eyebrow: "Кому подходит",
    h: "Кому одностраничный сайт принесёт больше всего пользы",
    sub: "В этих случаях лендинг — самое эффективное и экономное решение.",
    items: [
      {
        t: "Один продукт или услуга",
        d: "Клиника, стоматология, курсы, юридические услуги, ремонт, продажа оборудования — если предложение конкретное, одной страницы достаточно.",
      },
      {
        t: "Продажи через Instagram и Telegram",
        d: "Замените ссылку в профиле на профессиональный сайт. Официальная страница повышает доверие и не теряет заявки.",
      },
      {
        t: "Начинающий бизнес",
        d: "Если бюджет ограничен — стартуйте с лендинга, проверьте идею на рынке, а потом расширяйтесь.",
      },
      {
        t: "Курсы, мероприятия и вебинары",
        d: "Форма регистрации, программа, спикеры и таймер обратного отсчёта — заявки приходят прямо в Telegram.",
      },
      {
        t: "Акции и запуск новинок",
        d: "Отдельная страница под каждую рекламную кампанию, результат которой измеряется отдельно.",
      },
      {
        t: "Тендеры и партнёрство",
        d: "Отсутствие официального сайта мешает серьёзным контрактам. Сайт-визитка закрывает этот вопрос быстро.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость одностраничного сайта — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входит настройка домена, размещение на хостинге и техподдержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной консультации и зависит от объёма проекта. Оплата в два этапа: 50% предоплата, 50% при сдаче.",
    tiers: [
      {
        name: "Start",
        tagline: "Бюджетный одностраничный сайт",
        price: "4 000 000",
        priceNote: "сум",
        term: "5–7 рабочих дней",
        best: "Новый бизнес, сайт-визитка, продажа одной услуги",
        cta: "Выбрать Start",
        features: [
          "Дизайн на готовой основе с адаптацией под бренд",
          "6–8 контентных блоков (обложка, услуги, преимущества, цены, контакты)",
          "Адаптация под все устройства (мобильный, планшет, компьютер)",
          "Форма заявки + отправка уведомлений в Telegram",
          "Базовое техническое SEO: мета-теги, заголовки, sitemap, robots.txt",
          "Подключение Google Analytics",
          "Настройка домена и хостинга",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Business",
        tagline: "Сайт с админкой и анимацией",
        price: "12 000 000",
        priceNote: "сум",
        term: "10–15 рабочих дней",
        best: "Бизнес, который активно рекламируется и хочет сам управлять контентом",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "Индивидуальный дизайн с нуля (с макетом в Figma)",
          "Живые анимации и scroll-эффекты",
          "Админ-панель — тексты, изображения, цены и блоки правите сами",
          "Мультиязычность (узбекский / русский / английский)",
          "Продающие тексты (копирайтинг)",
          "Расширенное SEO: анализ ключевых слов, разметка Schema.org, оптимизация скорости",
          "Интеграция с CRM или Google Sheets",
          "Настройка Meta Pixel, Яндекс.Метрики и целей конверсии",
          "Возможность подключить Payme / Click",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Premium",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Проекты со сложной функциональностью, интеграциями и нестандартным дизайном",
        cta: "Запросить предложение",
        features: [
          "3D-графика, видеофон и сложные интерактивные сцены",
          "Калькулятор, конфигуратор, бронирование или модуль расчёта",
          "Личный кабинет и регистрация пользователей",
          "Интеграция с 1С, amoCRM, Bitrix24 и другими системами",
          "A/B-тестирование и оптимизация конверсии",
          "Инфраструктура под нагрузку (CDN, мониторинг)",
          "Персональный проектный менеджер",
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
    h: "Как создаётся одностраничный сайт",
    sub: "Пять прозрачных этапов — в конце каждого вы видите результат и подтверждаете его.",
    steps: [
      {
        t: "Бесплатная консультация",
        time: "1 день",
        d: "Обсуждаем бизнес, целевую аудиторию и конкурентов. Скажем, какого тарифа достаточно — не продаём лишнего.",
      },
      {
        t: "Структура и тексты",
        time: "1–2 дня",
        d: "Составляем последовательность блоков и готовим продающий текст. После вашего утверждения переходим дальше.",
      },
      {
        t: "Дизайн",
        time: "2–4 дня",
        d: "Рисуем макет в Figma. Цвета, шрифты и стиль подстраиваем под бренд; правки в согласованном объёме бесплатны.",
      },
      {
        t: "Разработка и тестирование",
        time: "3–7 дней",
        d: "Собираем сайт на Next.js, оптимизируем скорость и SEO, тестируем во всех браузерах и на всех устройствах.",
      },
      {
        t: "Запуск",
        time: "1 день",
        d: "Подключаем домен, настраиваем аналитику, отправляем сайт в Google. Передаём инструкцию и начинаем 6 месяцев поддержки.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о создании одностраничного сайта.",
    items: [
      {
        q: "Сколько стоит сделать одностраничный сайт?",
        a: "У нас цены начинаются от 4 000 000 сум — это сайт на готовой основе, полностью адаптивный и готовый к SEO. Полный вариант с индивидуальным дизайном, анимацией и админ-панелью стоит 12 000 000 сум. Если нужна сложная функциональность (калькулятор, личный кабинет, интеграции), цена определяется по договору исходя из проекта.",
      },
      {
        q: "За сколько дней будет готов сайт?",
        a: "Одностраничный сайт на тарифе Start обычно сдаём за 5–7 рабочих дней. Тариф Business с админкой и анимацией занимает 10–15 рабочих дней. Срок также зависит от того, как быстро вы предоставите тексты и фотографии — с готовым контентом процесс заметно ускоряется.",
      },
      {
        q: "Есть ли разница между лендингом и одностраничным сайтом?",
        a: "На практике это одно и то же. Термин «landing page» чаще применяют к странице, куда ведут рекламу, а «одностраничный сайт» — к формату, который выполняет роль основного сайта компании. Оба состоят из одной страницы, и мы делаем так, чтобы страница справлялась с обеими задачами.",
      },
      {
        q: "Смогу ли я редактировать сайт сам?",
        a: "В тарифах Business и Premium вы получаете админ-панель — тексты, изображения, цены и блоки меняете сами без разработчика. В тарифе Start админки нет, но в течение срока поддержки правки вносим мы и бесплатно.",
      },
      {
        q: "Будет ли сайт виден в Google?",
        a: "Сайт сдаётся подготовленным к поиску: корректные мета-теги, семантические заголовки, sitemap.xml, robots.txt, оптимизация скорости и разметка Schema.org, плюс подключение к Google Search Console. Это база для индексации. Для выхода в топ по конкурентным запросам нужна постоянная SEO-работа — предлагаем её отдельной услугой.",
      },
      {
        q: "Домен и хостинг входят в стоимость?",
        a: "Работы по настройке домена и хостинга входят в стоимость. Сам домен (обычно 150 000 – 400 000 сум в год) и хостинг оплачиваются провайдеру напрямую — мы подскажем экономичный вариант и поможем с регистрацией.",
      },
      {
        q: "Дешёвый сайт — значит некачественный?",
        a: "В бюджетном тарифе мы экономим на объёме, а не на качестве: дизайн адаптируется на готовой основе, число блоков ограничено. Техническая база — качество кода, скорость, адаптивность, безопасность и SEO — одинакова во всех тарифах. Именно поэтому сайт за 4 млн сум нормально работает в Google.",
      },
      {
        q: "Можно ли расширить сайт позже?",
        a: "Да. Переход с одностраничного сайта на корпоративный или интернет-магазин — обычная для нас процедура: существующий дизайн, тексты и техническая база переиспользуются, поэтому расширение обходится дешевле, чем разработка с нуля.",
      },
      {
        q: "Работаете ли вы, если я не в Ташкенте?",
        a: "Да. Большинство проектов ведём удалённо — общение в Telegram и на онлайн-встречах, документы оформляем электронно. Принимаем заказы из любого региона Узбекистана и из-за рубежа.",
      },
    ],
  },
  cta: {
    h: "Закажем одностраничный сайт?",
    p: "На бесплатной консультации обсудим вашу идею, скажем, какого тарифа достаточно, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "One-page website development — landing page price",
    description:
      "One-page website (landing page) development from 4M UZS. Version with an admin panel and animation — 12M UZS. Mobile-first, fast-loading and SEO-ready. Tashkent, delivered in 5–10 days.",
  },
  hero: {
    eyebrow: "One-page website / Landing page",
    h1: "One-page website development — from 4M UZS",
    lead:
      "The fastest way to get a credible online presence and turn ad traffic into enquiries without a large budget. A one-page website is ready in 5–10 days, works flawlessly on mobile and ships search-ready for Google.",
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
    h: "What is a one-page website and who is it for?",
    p: [
      "A one-page website places all the essential information on a single page in a deliberate order. It is also called a landing page. Visitors never get lost in a menu: they scroll from top to bottom, learn who you are, what you offer and why you can be trusted — and submit an enquiry right there.",
      "That simplicity is exactly why a one-page website costs considerably less than a multi-page corporate site and takes less time to build. It is the best fit for new businesses, companies selling a single product or service, course and event organisers, and anyone collecting leads from Instagram and Telegram ads.",
      "Innosoft Systems builds a one-page website as a sales tool rather than a pretty picture. Every block — headline, benefits, pricing, testimonials and the call to action — is sequenced to move the visitor towards one goal. The result: more calls and enquiries from the same ad budget.",
    ],
  },
  definition: {
    term: "What is a Landing Page?",
    text:
      "A landing page is a modern web page built to sell one product or one service as effectively as possible.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a landing page",
    sub: "Why a single page often brings in more customers than a large website:",
    items: [
      "Affordable",
      "Ready very quickly",
      "Ideal for advertising",
      "Can be optimised for Google (SEO)",
      "Works well for Telegram ads",
      "Ideal for Google Ads",
      "Guides the customer to one goal",
      "Increases the number of enquiries",
      "More calls by phone",
      "Higher conversion than a regular website",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "From our recent work",
    sub: "Every project is drawn from scratch: the design, the copy and the engineering are all ours.",
    cta: "All projects",
    slugs: ["mountain-and-sea", "avantika-medex", "global-building-group"],
  },
  benefits: {
    eyebrow: "Benefits",
    h: "Why choose a one-page website",
    sub: "A budget site does not mean a poor site. The strength of the one-page format is focus.",
    items: [
      {
        t: "Affordable, predictable budget",
        d: "With a single page, the design and development scope stays small. The price is two to three times lower than a corporate site, and the estimate is fixed up front — no hidden extras.",
      },
      {
        t: "Fast launch",
        d: "A simple landing page ships in 5–7 days; with animation and an admin panel, 10–15. Your ad campaign does not wait for months.",
      },
      {
        t: "High conversion",
        d: "Nothing distracts the visitor: the page has one goal — get in touch or order. The enquiry rate is noticeably higher than on a multi-page site.",
      },
      {
        t: "Truly mobile-first",
        d: "Over 80% of visits in Uzbekistan come from phones. We design the mobile view first and expand it to desktop, not the other way around.",
      },
      {
        t: "Ad-ready",
        d: "Google Analytics, Meta Pixel and Yandex Metrica are connected and PageSpeed is optimised. That lowers your cost per click and saves budget.",
      },
      {
        t: "Extendable later",
        d: "As the business grows we turn the landing page into a full corporate site or online store — the design and content are reused, so nothing starts from scratch.",
      },
    ],
  },
  audience: {
    eyebrow: "Who it suits",
    h: "Who benefits most from a one-page website",
    sub: "In these situations a landing page is the most effective and most economical option.",
    items: [
      {
        t: "A single product or service",
        d: "Clinics, dental practices, courses, legal services, renovation, equipment sales — when the offer is specific, one page is enough.",
      },
      {
        t: "Selling via Instagram and Telegram",
        d: "Replace the link in your bio with a professional website. An official page builds trust and stops losing enquiries.",
      },
      {
        t: "Early-stage businesses",
        d: "When the budget is tight, start with a one-page site, validate the idea on the market, then expand.",
      },
      {
        t: "Courses, events and webinars",
        d: "A registration form, agenda, speakers and a countdown timer — enquiries land straight in Telegram.",
      },
      {
        t: "Promotions and product launches",
        d: "A dedicated page for each campaign, with results measured separately.",
      },
      {
        t: "Tenders and partnerships",
        d: "Having no official website blocks serious contracts. A business-card landing page closes that gap quickly.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "One-page website price — three plans",
    sub: "Pricing is transparent. Every plan includes domain setup, hosting deployment and technical support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free consultation and depends on project scope. Payment in two stages: 50% up front, 50% on delivery.",
    tiers: [
      {
        name: "Start",
        tagline: "Budget one-page website",
        price: "4,000,000",
        priceNote: "UZS and up",
        term: "5–7 working days",
        best: "New businesses, business-card sites, selling one service",
        cta: "Choose Start",
        features: [
          "Design adapted from a proven base to fit your brand",
          "6–8 content blocks (hero, services, benefits, pricing, contact)",
          "Adaptation for every device (mobile, tablet, desktop)",
          "Enquiry form with Telegram notifications",
          "Core technical SEO: meta tags, headings, sitemap, robots.txt",
          "Google Analytics setup",
          "Domain and hosting configuration",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "Website with admin panel and animation",
        price: "12,000,000",
        priceNote: "UZS",
        term: "10–15 working days",
        best: "Businesses running ads that want to manage content themselves",
        cta: "Choose Business",
        featured: true,
        features: [
          "Bespoke design from scratch (with a Figma mockup)",
          "Live animations and scroll effects",
          "Admin panel — edit text, images, prices and blocks yourself",
          "Multilingual (Uzbek / Russian / English)",
          "Conversion-focused copywriting",
          "Advanced SEO: keyword research, Schema.org markup, speed optimisation",
          "CRM or Google Sheets integration",
          "Meta Pixel, Yandex Metrica and conversion goal setup",
          "Optional Payme / Click payment integration",
          "6 months of technical support",
        ],
      },
      {
        name: "Premium",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Projects with complex functionality, integrations and non-standard design",
        cta: "Request a quote",
        features: [
          "3D graphics, video backgrounds and complex interactive scenes",
          "Calculator, configurator, booking or quoting module",
          "User accounts and registration",
          "Integration with 1C, amoCRM, Bitrix24 and other systems",
          "A/B testing and conversion optimisation",
          "Infrastructure built for load (CDN, monitoring)",
          "A dedicated project manager",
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
    h: "How a one-page website is built",
    sub: "Five transparent stages — you see and approve the result at the end of each.",
    steps: [
      {
        t: "Free consultation",
        time: "1 day",
        d: "We discuss your business, target audience and competitors, then tell you which plan is enough — we do not upsell.",
      },
      {
        t: "Structure and copy",
        time: "1–2 days",
        d: "We map the block sequence and write conversion-focused copy. Once you approve it, we move on.",
      },
      {
        t: "Design",
        time: "2–4 days",
        d: "The mockup is drawn in Figma. Colours, typography and style follow your brand; revisions within the agreed scope are free.",
      },
      {
        t: "Development and testing",
        time: "3–7 days",
        d: "The site is built on Next.js, optimised for speed and SEO, and tested across browsers and devices.",
      },
      {
        t: "Launch",
        time: "1 day",
        d: "We connect the domain, configure analytics and submit the site to Google. You get a management guide and 6 months of support.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about one-page websites.",
    items: [
      {
        q: "How much does a one-page website cost?",
        a: "Our pricing starts at 4,000,000 UZS — a fully responsive, SEO-ready site adapted from a proven base. The full version with bespoke design, animation and an admin panel costs 12,000,000 UZS. If complex functionality is needed (a calculator, user accounts, integrations), the price is agreed per project.",
      },
      {
        q: "How long does it take?",
        a: "A one-page website on the Start plan is usually delivered in 5–7 working days. The Business plan with an admin panel and animation takes 10–15 working days. Timing also depends on how quickly you supply text and photos — with content ready, the process is noticeably faster.",
      },
      {
        q: "Is there a difference between a landing page and a one-page website?",
        a: "In practice they are the same thing. 'Landing page' usually refers to a page that ad traffic points to, while 'one-page website' describes the format acting as a company's main site. Both consist of a single page, and we build one that handles both jobs.",
      },
      {
        q: "Can I edit the site myself?",
        a: "The Business and Premium plans include an admin panel, so you can change text, images, prices and blocks without a developer. The Start plan has no admin panel, but we make changes for you free of charge during the support period.",
      },
      {
        q: "Will the site show up in Google?",
        a: "The site ships search-ready: correct meta tags, semantic headings, sitemap.xml, robots.txt, speed optimisation and Schema.org markup, plus a Google Search Console connection. That is the foundation for indexing. Ranking for competitive queries needs ongoing SEO work, which we offer as a separate service.",
      },
      {
        q: "Are the domain and hosting included?",
        a: "Domain and hosting configuration work is included. The domain itself (typically 150,000–400,000 UZS per year) and hosting fees are paid directly to the provider — we advise on the most economical option and help with registration.",
      },
      {
        q: "Does a cheap site mean a poor site?",
        a: "On the budget plan we cut scope, not quality: the design is adapted from a proven base and the number of blocks is limited. The technical foundation — code quality, speed, responsiveness, security and SEO — is identical across plans. That is why a 4M UZS site performs properly in Google.",
      },
      {
        q: "Can the site be expanded later?",
        a: "Yes. Moving from a one-page site to a corporate site or online store is routine for us: the existing design, copy and technical base are reused, so expanding costs less than building from scratch.",
      },
      {
        q: "Do you work with clients outside Tashkent?",
        a: "Yes. We run most projects remotely — communication over Telegram and online meetings, with documents handled electronically. We accept orders from any region of Uzbekistan and from abroad.",
      },
    ],
  },
  cta: {
    h: "Ready to order a one-page website?",
    p: "In a free consultation we discuss your idea, tell you which plan is enough, and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const ONE_PAGE_SITE: Record<Locale, ServiceContent> = { uz, ru, en };
