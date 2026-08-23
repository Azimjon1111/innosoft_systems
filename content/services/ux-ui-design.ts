import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "UX/UI dizayn" xizmat sahifasi.
 * SEO: "UX UI dizayn", "sayt dizayni", "ilova dizayni", "Figma dizayn",
 * "interfeys dizayni", "dizayn tizimi", "UX audit", "dizayn narxi".
 */

const uz: ServiceContent = {
  meta: {
    title: "UX/UI dizayn xizmati — narxi 15 mln so'mdan",
    description:
      "Sayt va mobil ilova uchun UX/UI dizayn 15 mln so'mdan: tadqiqot, prototip, Figma maketi va dizayn tizimi. To'liq loyiha — 35 mln so'm. Faqat chiroyli emas, sotadigan interfeys.",
  },
  hero: {
    eyebrow: "UX/UI dizayn",
    h1: "UX/UI dizayn — 15 mln so'mdan",
    lead:
      "Chiroyli interfeys hali sotmaydi. Biz avval foydalanuvchi qanday qaror qabul qilishini o'rganamiz, keyin ekranlarni shunga qarab chizamiz — natijada ariza va buyurtma soni oshadi, qo'llab-quvvatlashga savol esa kamayadi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Figma'da interaktiv prototip",
      "Dasturchilarga tayyor maketlar",
    ],
  },
  intro: {
    h: "UX va UI nima va ular nima bilan farq qiladi?",
    p: [
      "UI (User Interface) — bu foydalanuvchi ko'radigan narsa: ranglar, shriftlar, tugmalar, ikonkalar, joylashuv. UX (User Experience) esa foydalanuvchi his qiladigan narsa: maqsadiga necha qadamda yetdi, adashdimi, nima qilish kerakligini tushundimi, ishonch hosil qildimi.",
      "Ko'p loyihada xato aynan shundan boshlanadi: dizayn «chiroyli qilib» chiziladi, lekin foydalanuvchi yo'li o'ylanmaydi. Natijada sayt zamonaviy ko'rinadi, ammo mijoz narxni topa olmaydi, ariza shakli uzun bo'lgani uchun yarmida tashlab ketadi yoki qaysi tugmani bosishni tushunmaydi.",
      "Innosoft Systems dizaynni tadqiqotdan boshlaydi: kim foydalanadi, qanday vazifani hal qiladi, raqobatchilarda qanday va qayerda muammo bor. Keyin ekranlar tuzilmasi (wireframe), interaktiv prototip va vizual dizayn tayyorlanadi. Yakunda dasturchilarga tayyor Figma maketi va dizayn tizimi topshiriladi.",
    ],
  },
  definition: {
    term: "UX/UI dizayn nima?",
    text:
      "UX/UI dizayn — interfeysning ham ko'rinishini (UI), ham foydalanuvchining unda maqsadiga qanday yetishini (UX) loyihalash jarayoni.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Yaxshi dizayn nima beradi",
    sub: "Nima uchun dizaynga sarflangan pul dasturlashda qaytadi:",
    items: [
      "Konversiya oshadi",
      "Ariza shakli tashlab ketilmaydi",
      "Mijoz kerakli narsani tez topadi",
      "Qo'llab-quvvatlashga savol kamayadi",
      "Xodim tizimni tez o'rganadi",
      "Brend jiddiy ko'rinadi",
      "Dasturlash arzonlashadi",
      "Mobil versiya to'g'ri ishlaydi",
      "Kelajakdagi ekranlar bir uslubda",
      "Qayta ishlash kamayadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz chizgan interfeyslar",
    sub: "Har bir loyiha noldan: tadqiqot, prototip va vizual dizayn biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["besh-market-app", "myyurist-app", "mountain-and-sea"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Dizayn biznesga nima beradi?",
    sub: "Dizayn — bezak emas, sotuv va tejamkorlik vositasi.",
    items: [
      {
        t: "Konversiya oshadi",
        d: "Bir xil trafik bilan ko'proq ariza. Tugma joyi, matn tartibi va shakl uzunligi — bularning har biri natijaga ta'sir qiladi.",
      },
      {
        t: "Dasturlash arzonlashadi",
        d: "Ekran Figma'da tuzatilsa — bir soat, kodda tuzatilsa — bir kun. Prototip bosqichi loyihaning umumiy narxini tushiradi.",
      },
      {
        t: "Qayta ishlash kamayadi",
        d: "Mijoz va jamoa dasturlash boshlanishidan oldin natijani ko'radi. «Men buni boshqacha tasavvur qilgan edim» degan holat yo'qoladi.",
      },
      {
        t: "Xodimlar tez o'rganadi",
        d: "Ichki tizimlarda yaxshi UX — bu o'qitish vaqti va xatolar soni. Bir kunlik o'rganish bir haftadan arzon.",
      },
      {
        t: "Brend jiddiy ko'rinadi",
        d: "Mijoz sifatni birinchi navbatda ko'rinish orqali baholaydi. Puxta interfeys kompaniyaga bo'lgan ishonchni oshiradi.",
      },
      {
        t: "Kelajak uchun tizim",
        d: "Dizayn tizimi (komponentlar, ranglar, shriftlar) topshiriladi — yangi ekranlar keyinchalik bir uslubda va tez chiziladi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qachon UX/UI dizayn buyurtma qilinadi",
    sub: "Dizayn alohida xizmat sifatida eng ko'p shu holatlarda kerak bo'ladi.",
    items: [
      {
        t: "Yangi mahsulot boshlanishida",
        d: "Dasturlashdan oldin ekranlar va foydalanuvchi yo'li ishlab chiqiladi — bu butun loyihaning narxini tushiradi.",
      },
      {
        t: "Mavjud sayt sotmayotganda",
        d: "Trafik bor, ariza yo'q. UX audit qayerda mijoz yo'qolayotganini raqam bilan ko'rsatadi.",
      },
      {
        t: "Eskirgan interfeysni yangilash",
        d: "Sayt yoki tizim 3–5 yil oldin qilingan: mobilda noqulay, brend o'zgargan, foydalanish qiyin.",
      },
      {
        t: "Ichki tizimlar uchun",
        d: "CRM, ERP yoki admin panel: xodim kuniga soatlab ishlaydigan interfeys puxta bo'lishi kerak.",
      },
      {
        t: "O'z dasturchisi bor jamoalar",
        d: "Dasturchilar bor, dizayner yo'q. Biz faqat dizayn qismini bajaramiz va tayyor maket topshiramiz.",
      },
      {
        t: "Investorga taqdimot oldidan",
        d: "Ishlaydigan mahsulot hali yo'q, lekin interaktiv prototip g'oyani ko'rsatish uchun yetarli.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "UX/UI dizayn narxi — 3 ta tarif",
    sub: "Narxlar oshkora. Har bir tarifga Figma manba fayllari va dasturchilar uchun tayyor maket kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob ekranlar soni va murakkabligiga qarab tasdiqlanadi. Dizayn alohida ham buyurtma qilinadi, dasturlash bilan birga ham — ikkinchi holatda u loyiha narxiga kiritiladi.",
    tiers: [
      {
        name: "Dizayn",
        tagline: "Sayt yoki kichik ilova uchun",
        price: "15 000 000",
        priceNote: "so'mdan",
        term: "3–5 hafta",
        best: "Landing, korporativ sayt yoki 5–8 ekranli ilova",
        cta: "Dizayn'ni tanlash",
        features: [
          "Biznes va raqobatchilar tahlili",
          "Ekranlar tuzilmasi (wireframe) va foydalanuvchi yo'li",
          "5–10 ta ekranning vizual dizayni",
          "Mobil va desktop versiyalari",
          "Interaktiv prototip (Figma)",
          "Ranglar, shriftlar va asosiy komponentlar",
          "Ikonkalar va rasmlarni tanlash",
          "2 bosqich tuzatish",
          "Dasturchilarga tayyor maket va manba fayllari",
          "Dizaynni topshirish uchrashuvi",
        ],
      },
      {
        name: "Mahsulot",
        tagline: "To'liq mahsulot va dizayn tizimi",
        price: "35 000 000",
        priceNote: "so'm",
        term: "6–10 hafta",
        best: "Ko'p ekranli ilova, platforma yoki ichki tizim",
        cta: "Mahsulot'ni tanlash",
        featured: true,
        features: [
          "Barcha Dizayn imkoniyatlari",
          "Foydalanuvchi tadqiqoti va intervyular",
          "20–40 ta ekran, barcha holatlar (bo'sh, xato, yuklanish)",
          "Bir nechta rol uchun alohida oqimlar",
          "To'liq dizayn tizimi: komponentlar kutubxonasi, holatlar, qoidalar",
          "Mikroanimatsiyalar va o'tishlar tavsifi",
          "Qorong'i va yorug' tema",
          "Prototipni haqiqiy foydalanuvchilarda sinash",
          "Qulaylik (accessibility) talablariga moslash",
          "Cheksiz tuzatish (kelishilgan doirada)",
          "Dasturchilar bilan birga ishlash va nazorat",
        ],
      },
      {
        name: "Individual",
        tagline: "Audit va uzoq muddatli hamkorlik",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Doimiy dizayn qo'llab-quvvatlash yoki yirik tizimni qayta loyihalash",
        cta: "Taklif so'rash",
        features: [
          "Mavjud mahsulotning UX auditi va konversiya tahlili",
          "Analitika asosida qaror (Hotjar, GA4, sessiya yozuvlari)",
          "A/B testlash uchun variantlar tayyorlash",
          "Brend identifikatsiyasi va logotip",
          "Yirik tizimni bosqichma-bosqich qayta loyihalash",
          "Doimiy dizayn qo'llab-quvvatlash (oylik shart)",
          "Sizning jamoangiz uchun dizayn tizimi bo'yicha o'qitish",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul konsultatsiya va vazifani aniqlash",
      "Raqobatchilar interfeyslarini tahlil qilish",
      "Ekranlar tuzilmasi va foydalanuvchi yo'li",
      "Mobil va desktop uchun alohida maketlar",
      "Figma'da interaktiv prototip",
      "Ranglar, shriftlar va komponentlar to'plami",
      "Figma manba fayllari — to'liq sizga",
      "Dasturchilar uchun texnik izohlar (o'lchamlar, holatlar)",
      "Dizaynni topshirish uchrashuvi va tushuntirish",
      "Dasturlash bosqichida dizayn bo'yicha maslahat",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Dizayn qanday ishlab chiqiladi",
    sub: "Beshta bosqich. Chizishdan oldin foydalanuvchi yo'li tushunib olinadi.",
    steps: [
      {
        t: "Tadqiqot",
        time: "3–7 kun",
        d: "Biznes, foydalanuvchi va raqobatchilarni o'rganamiz. Dizayn qanday natijaga erishishi kerakligini yozib olamiz.",
      },
      {
        t: "Tuzilma (wireframe)",
        time: "1–2 hafta",
        d: "Ekranlar ketma-ketligi va bloklar joylashuvi chiziladi — hali ranglarsiz. Mantiq shu bosqichda tasdiqlanadi.",
      },
      {
        t: "Vizual dizayn",
        time: "2–5 hafta",
        d: "Brend uslubi, ranglar, shriftlar va tayyor ekranlar. Avval asosiy ekranlar, keyin qolganlari.",
      },
      {
        t: "Prototip va sinov",
        time: "1–2 hafta",
        d: "Interaktiv prototip yig'iladi va real odamlarga ko'rsatiladi. Tushunmagan joylar tuzatiladi.",
      },
      {
        t: "Topshirish",
        time: "3–5 kun",
        d: "Dasturchilarga maket, komponentlar va texnik izohlar topshiriladi. Dasturlash davomida maslahat beramiz.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "UX/UI dizayn bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "UX/UI dizayn qancha turadi?",
        a: "Bizda narxlar 15 000 000 so'mdan boshlanadi — bu sayt yoki 5–10 ekranli ilova uchun to'liq dizayn: tadqiqot, wireframe, vizual maket va interaktiv prototip. Ko'p ekranli mahsulot va to'liq dizayn tizimi 35 000 000 so'm turadi. UX audit yoki doimiy dizayn hamkorligi uchun narx kelishuv asosida belgilanadi.",
      },
      {
        q: "Dizaynni alohida buyurtma qilsam bo'ladimi?",
        a: "Ha. Ko'p mijozimizda o'z dasturchilari bor, dizayner esa yo'q. Biz faqat dizayn qismini bajaramiz va Figma maketini manba fayllari bilan topshiramiz — dasturlashni sizning jamoangiz bajaradi.",
      },
      {
        q: "Dasturlash bilan birga buyurtma qilsam narx qanday bo'ladi?",
        a: "Agar sayt yoki ilovani biz qursak, dizayn allaqachon loyiha narxiga kiradi — alohida to'lash kerak emas. Bu sahifadagi narxlar dizayn ALOHIDA xizmat sifatida buyurtma qilinganda amal qiladi.",
      },
      {
        q: "Nega darhol chizishni boshlamaysiz?",
        a: "Chunki chiroyli, lekin noto'g'ri chizilgan ekran keyin qimmatga tushadi. Tadqiqot va wireframe bosqichi bir-ikki hafta oladi, lekin dasturlashdagi qayta ishlashni bir necha barobar kamaytiradi.",
      },
      {
        q: "Nechta tuzatish kiritish mumkin?",
        a: "Dizayn tarifida 2 bosqich tuzatish, Mahsulot tarifida esa kelishilgan doira ichida cheksiz tuzatish bor. Doira loyiha boshida yozma belgilanadi, shuning uchun kutilmagan qo'shimcha to'lov bo'lmaydi.",
      },
      {
        q: "Figma fayllari menga tegishli bo'ladimi?",
        a: "Ha, to'liq. Barcha manba fayllar, komponentlar kutubxonasi va prototip sizga topshiriladi. Kelajakda boshqa dizayner ham davom ettira oladi — bizga bog'lanib qolmaysiz.",
      },
      {
        q: "Dizayn haqiqatan konversiyani oshiradimi?",
        a: "Yaxshi dizayn foydalanuvchi yo'lidagi to'siqlarni olib tashlaydi: ortiqcha qadam, tushunarsiz matn, uzun shakl. Aniq foizni oldindan va'da qilmaymiz — bu mahsulot, trafik va taklifga bog'liq. Lekin audit bosqichida qayerda mijoz yo'qolayotganini raqam bilan ko'rsatamiz.",
      },
      {
        q: "Logotip va brend uslubi ham qilasizmi?",
        a: "Ha, lekin bu alohida yo'nalish — u Individual tarifga kiradi. Agar sizda brend kitobi bo'lsa, dizaynni o'sha uslubda davom ettiramiz.",
      },
    ],
  },
  cta: {
    h: "Interfeysingizni ko'rib chiqamizmi?",
    p: "Bepul konsultatsiyada mavjud saytingiz yoki g'oyangizni ko'rib chiqamiz, qayerda muammo borligini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "UX/UI дизайн — цена от 15 млн сум",
    description:
      "UX/UI дизайн сайта и мобильного приложения от 15 млн сум: исследование, прототип, макет в Figma и дизайн-система. Полный проект — 35 млн сум. Не просто красиво, а продающе.",
  },
  hero: {
    eyebrow: "UX/UI дизайн",
    h1: "UX/UI дизайн — от 15 млн сум",
    lead:
      "Красивый интерфейс сам по себе не продаёт. Мы сначала разбираем, как пользователь принимает решение, и только потом рисуем экраны — в результате растёт число заявок и заказов, а вопросов в поддержку становится меньше.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Интерактивный прототип в Figma",
      "Макеты, готовые для разработчиков",
    ],
  },
  intro: {
    h: "Что такое UX и UI и чем они отличаются?",
    p: [
      "UI (User Interface) — это то, что пользователь видит: цвета, шрифты, кнопки, иконки, расположение. UX (User Experience) — то, что он чувствует: за сколько шагов дошёл до цели, не запутался ли, понял ли, что делать дальше, возникло ли доверие.",
      "Во многих проектах ошибка начинается именно здесь: дизайн рисуют «чтобы было красиво», а путь пользователя не продумывают. В итоге сайт выглядит современно, но клиент не находит цену, бросает форму на середине из-за её длины или не понимает, какую кнопку нажать.",
      "Innosoft Systems начинает дизайн с исследования: кто пользуется, какую задачу решает, как это устроено у конкурентов и где возникают проблемы. Затем готовятся структура экранов (wireframe), интерактивный прототип и визуальный дизайн. В финале разработчики получают готовый макет в Figma и дизайн-систему.",
    ],
  },
  definition: {
    term: "Что такое UX/UI дизайн?",
    text:
      "UX/UI дизайн — проектирование как внешнего вида интерфейса (UI), так и того, как пользователь достигает в нём своей цели (UX).",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Что даёт хороший дизайн",
    sub: "Почему деньги, вложенные в дизайн, возвращаются на разработке:",
    items: [
      "Конверсия растёт",
      "Форму заявки не бросают",
      "Клиент быстро находит нужное",
      "Меньше вопросов в поддержку",
      "Сотрудник быстрее осваивает систему",
      "Бренд выглядит солиднее",
      "Разработка дешевеет",
      "Мобильная версия работает корректно",
      "Будущие экраны в одном стиле",
      "Меньше переделок",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Интерфейсы, которые мы нарисовали",
    sub: "Каждый проект с нуля: исследование, прототип и визуальный дизайн — наши.",
    cta: "Все проекты",
    slugs: ["besh-market-app", "myyurist-app", "mountain-and-sea"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что дизайн даёт бизнесу",
    sub: "Дизайн — не украшение, а инструмент продаж и экономии.",
    items: [
      {
        t: "Растёт конверсия",
        d: "Больше заявок при том же трафике. Расположение кнопки, порядок текста и длина формы — каждый из этих факторов влияет на результат.",
      },
      {
        t: "Разработка дешевеет",
        d: "Правка экрана в Figma — час, правка в коде — день. Этап прототипа снижает общую стоимость проекта.",
      },
      {
        t: "Меньше переделок",
        d: "Клиент и команда видят результат до начала разработки. Ситуация «я представлял это иначе» исчезает.",
      },
      {
        t: "Сотрудники быстрее осваиваются",
        d: "Во внутренних системах хороший UX — это время обучения и число ошибок. День освоения дешевле недели.",
      },
      {
        t: "Бренд выглядит солиднее",
        d: "Клиент оценивает качество в первую очередь глазами. Продуманный интерфейс повышает доверие к компании.",
      },
      {
        t: "Система на будущее",
        d: "Вы получаете дизайн-систему (компоненты, цвета, шрифты) — новые экраны потом рисуются быстро и в одном стиле.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Когда заказывают UX/UI дизайн",
    sub: "Ситуации, в которых дизайн чаще всего нужен как отдельная услуга.",
    items: [
      {
        t: "В начале нового продукта",
        d: "До разработки продумываются экраны и путь пользователя — это снижает стоимость всего проекта.",
      },
      {
        t: "Когда сайт не продаёт",
        d: "Трафик есть, заявок нет. UX-аудит показывает в цифрах, где теряется клиент.",
      },
      {
        t: "Обновление устаревшего интерфейса",
        d: "Сайт или система сделаны 3–5 лет назад: неудобно на мобильном, бренд изменился, пользоваться тяжело.",
      },
      {
        t: "Для внутренних систем",
        d: "CRM, ERP или админ-панель: интерфейс, в котором сотрудник проводит часы, должен быть продуманным.",
      },
      {
        t: "Командам со своими разработчиками",
        d: "Разработчики есть, дизайнера нет. Мы делаем только дизайн и передаём готовый макет.",
      },
      {
        t: "Перед презентацией инвестору",
        d: "Работающего продукта ещё нет, но интерактивного прототипа достаточно, чтобы показать идею.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость UX/UI дизайна — 3 тарифа",
    sub: "Цены открытые. В каждый тариф входят исходники Figma и макет, готовый для разработчиков.",
    note:
      "Цены указаны на 2026 год; итоговая смета зависит от количества и сложности экранов. Дизайн можно заказать отдельно или вместе с разработкой — во втором случае он уже входит в стоимость проекта.",
    tiers: [
      {
        name: "Дизайн",
        tagline: "Для сайта или небольшого приложения",
        price: "15 000 000",
        priceNote: "сум",
        term: "3–5 недель",
        best: "Лендингу, корпоративному сайту или приложению на 5–8 экранов",
        cta: "Выбрать Дизайн",
        features: [
          "Анализ бизнеса и конкурентов",
          "Структура экранов (wireframe) и путь пользователя",
          "Визуальный дизайн 5–10 экранов",
          "Мобильная и десктопная версии",
          "Интерактивный прототип (Figma)",
          "Цвета, шрифты и основные компоненты",
          "Подбор иконок и изображений",
          "2 круга правок",
          "Готовый макет и исходники для разработчиков",
          "Встреча по передаче дизайна",
        ],
      },
      {
        name: "Продукт",
        tagline: "Полный продукт и дизайн-система",
        price: "35 000 000",
        priceNote: "сум",
        term: "6–10 недель",
        best: "Многоэкранному приложению, платформе или внутренней системе",
        cta: "Выбрать Продукт",
        featured: true,
        features: [
          "Все возможности тарифа Дизайн",
          "Пользовательское исследование и интервью",
          "20–40 экранов со всеми состояниями (пустое, ошибка, загрузка)",
          "Отдельные сценарии для нескольких ролей",
          "Полная дизайн-система: библиотека компонентов, состояния, правила",
          "Описание микроанимаций и переходов",
          "Тёмная и светлая темы",
          "Тестирование прототипа на реальных пользователях",
          "Соответствие требованиям доступности (accessibility)",
          "Неограниченные правки в согласованном объёме",
          "Совместная работа с разработчиками и контроль реализации",
        ],
      },
      {
        name: "Индивидуально",
        tagline: "Аудит и долгосрочное сотрудничество",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Постоянной дизайн-поддержке или редизайну крупной системы",
        cta: "Запросить предложение",
        features: [
          "UX-аудит существующего продукта и анализ конверсии",
          "Решения на основе аналитики (Hotjar, GA4, записи сессий)",
          "Подготовка вариантов для A/B-тестирования",
          "Фирменный стиль и логотип",
          "Поэтапный редизайн крупной системы",
          "Постоянная дизайн-поддержка (ежемесячные условия)",
          "Обучение вашей команды работе с дизайн-системой",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная консультация и определение задачи",
      "Анализ интерфейсов конкурентов",
      "Структура экранов и путь пользователя",
      "Отдельные макеты для мобильных и десктопа",
      "Интерактивный прототип в Figma",
      "Набор цветов, шрифтов и компонентов",
      "Исходные файлы Figma — полностью ваши",
      "Технические комментарии для разработчиков (размеры, состояния)",
      "Встреча по передаче дизайна с пояснениями",
      "Консультации по дизайну на этапе разработки",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как разрабатывается дизайн",
    sub: "Пять этапов. Перед рисованием разбираем путь пользователя.",
    steps: [
      {
        t: "Исследование",
        time: "3–7 дней",
        d: "Изучаем бизнес, пользователей и конкурентов. Фиксируем, какого результата должен добиться дизайн.",
      },
      {
        t: "Структура (wireframe)",
        time: "1–2 недели",
        d: "Рисуем последовательность экранов и расположение блоков — пока без цвета. Логика утверждается на этом этапе.",
      },
      {
        t: "Визуальный дизайн",
        time: "2–5 недель",
        d: "Фирменный стиль, цвета, шрифты и готовые экраны. Сначала ключевые, затем остальные.",
      },
      {
        t: "Прототип и тестирование",
        time: "1–2 недели",
        d: "Собираем интерактивный прототип и показываем реальным людям. Непонятные места исправляем.",
      },
      {
        t: "Передача",
        time: "3–5 дней",
        d: "Передаём разработчикам макет, компоненты и технические комментарии. Консультируем в ходе разработки.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы об UX/UI дизайне.",
    items: [
      {
        q: "Сколько стоит UX/UI дизайн?",
        a: "У нас цены начинаются от 15 000 000 сум — это полный дизайн сайта или приложения на 5–10 экранов: исследование, wireframe, визуальный макет и интерактивный прототип. Многоэкранный продукт с полной дизайн-системой стоит 35 000 000 сум. Для UX-аудита или постоянного сотрудничества цена определяется по договору.",
      },
      {
        q: "Можно заказать только дизайн?",
        a: "Да. У многих наших клиентов есть свои разработчики, но нет дизайнера. Мы делаем только дизайн и передаём макет Figma с исходниками — разработку ведёт ваша команда.",
      },
      {
        q: "А если заказать вместе с разработкой?",
        a: "Если сайт или приложение делаем мы, дизайн уже входит в стоимость проекта — платить отдельно не нужно. Цены на этой странице действуют, когда дизайн заказывается КАК ОТДЕЛЬНАЯ услуга.",
      },
      {
        q: "Почему нельзя сразу начать рисовать?",
        a: "Потому что красиво, но неверно нарисованный экран потом обходится дорого. Этап исследования и wireframe занимает одну-две недели, но многократно сокращает переделки на разработке.",
      },
      {
        q: "Сколько правок можно внести?",
        a: "В тарифе «Дизайн» — 2 круга правок, в тарифе «Продукт» — неограниченно в согласованном объёме. Объём фиксируется письменно в начале проекта, поэтому неожиданных доплат не возникает.",
      },
      {
        q: "Принадлежат ли мне файлы Figma?",
        a: "Да, полностью. Все исходники, библиотека компонентов и прототип передаются вам. В будущем работу сможет продолжить и другой дизайнер — привязки к нам нет.",
      },
      {
        q: "Дизайн действительно повышает конверсию?",
        a: "Хороший дизайн убирает препятствия на пути пользователя: лишние шаги, непонятные формулировки, длинные формы. Конкретный процент заранее не обещаем — он зависит от продукта, трафика и предложения. Но на этапе аудита мы показываем в цифрах, где теряется клиент.",
      },
      {
        q: "Делаете ли вы логотип и фирменный стиль?",
        a: "Да, но это отдельное направление — оно входит в тариф «Индивидуально». Если у вас есть брендбук, мы продолжаем дизайн в его стиле.",
      },
    ],
  },
  cta: {
    h: "Посмотрим на ваш интерфейс?",
    p: "На бесплатной консультации разберём ваш сайт или идею, скажем, где возникают проблемы, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "UX/UI design services — from 15M UZS",
    description:
      "UX/UI design for websites and mobile apps from 15M UZS: research, prototype, Figma mockups and a design system. Full product — 35M UZS. Not just attractive, but built to convert.",
  },
  hero: {
    eyebrow: "UX/UI design",
    h1: "UX/UI design — from 15M UZS",
    lead:
      "An attractive interface does not sell on its own. We first study how users make decisions and only then draw the screens — the result is more enquiries and orders, and fewer support questions.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Interactive prototype in Figma",
      "Mockups ready for developers",
    ],
  },
  intro: {
    h: "What are UX and UI, and how do they differ?",
    p: [
      "UI (User Interface) is what the user sees: colours, typography, buttons, icons, layout. UX (User Experience) is what they feel: how many steps it took to reach their goal, whether they got lost, whether they understood what to do next, whether they came to trust you.",
      "In many projects the mistake starts right here: the design is drawn 'to look good' while the user's path goes unconsidered. The site ends up looking modern, yet the customer cannot find the price, abandons a form halfway because it is too long, or cannot tell which button to press.",
      "Innosoft Systems starts design with research: who uses it, what job they are doing, how competitors handle it and where the friction is. Then come wireframes, an interactive prototype and the visual design. At the end developers receive a finished Figma file and a design system.",
    ],
  },
  definition: {
    term: "What is UX/UI design?",
    text:
      "UX/UI design is the practice of designing both how an interface looks (UI) and how a user reaches their goal within it (UX).",
  },
  quickWins: {
    eyebrow: "In short",
    h: "What good design delivers",
    sub: "Why money spent on design comes back during development:",
    items: [
      "Conversion improves",
      "Forms stop being abandoned",
      "Customers find what they need fast",
      "Fewer support questions",
      "Staff learn the system quicker",
      "The brand looks credible",
      "Development gets cheaper",
      "The mobile version behaves properly",
      "Future screens stay consistent",
      "Less rework",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Interfaces we have designed",
    sub: "Every project from scratch: research, prototype and visual design are all ours.",
    cta: "All projects",
    slugs: ["besh-market-app", "myyurist-app", "mountain-and-sea"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What design does for your business",
    sub: "Design is not decoration — it is a sales and savings tool.",
    items: [
      {
        t: "Conversion improves",
        d: "More enquiries from the same traffic. Button placement, copy order and form length each move the result.",
      },
      {
        t: "Development gets cheaper",
        d: "Fixing a screen in Figma takes an hour; fixing it in code takes a day. The prototype stage lowers the total project cost.",
      },
      {
        t: "Less rework",
        d: "You and the team see the result before development starts. 'I imagined it differently' stops happening.",
      },
      {
        t: "Staff onboard faster",
        d: "In internal systems, good UX translates into training time and error rates. A day of learning is cheaper than a week.",
      },
      {
        t: "The brand looks credible",
        d: "Customers judge quality first with their eyes. A considered interface raises trust in the company.",
      },
      {
        t: "A system for the future",
        d: "You receive a design system (components, colours, typography) so new screens are drawn quickly and consistently later.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders it",
    h: "When UX/UI design is commissioned",
    sub: "The situations where design is most often needed as a standalone service.",
    items: [
      {
        t: "At the start of a new product",
        d: "Screens and the user journey are worked out before development, which lowers the cost of the whole project.",
      },
      {
        t: "When a site does not convert",
        d: "Traffic is there, enquiries are not. A UX audit shows in numbers where customers drop off.",
      },
      {
        t: "Refreshing a dated interface",
        d: "The site or system was built three to five years ago: awkward on mobile, the brand has moved on, it is hard to use.",
      },
      {
        t: "For internal systems",
        d: "CRM, ERP or admin panels: interfaces where staff spend hours a day deserve careful design.",
      },
      {
        t: "Teams with their own developers",
        d: "You have engineers but no designer. We do the design and hand over finished mockups.",
      },
      {
        t: "Before an investor pitch",
        d: "There is no working product yet, but an interactive prototype is enough to show the idea.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "UX/UI design price — three plans",
    sub: "Pricing is transparent. Every plan includes Figma source files and developer-ready mockups.",
    note:
      "Prices are for 2026; the final quote depends on the number and complexity of screens. Design can be ordered on its own or together with development — in the latter case it is already part of the project price.",
    tiers: [
      {
        name: "Design",
        tagline: "For a website or small app",
        price: "15,000,000",
        priceNote: "UZS and up",
        term: "3–5 weeks",
        best: "Landing pages, corporate sites or apps of five to eight screens",
        cta: "Choose Design",
        features: [
          "Business and competitor analysis",
          "Wireframes and the user journey",
          "Visual design for 5–10 screens",
          "Mobile and desktop versions",
          "Interactive prototype (Figma)",
          "Colours, typography and core components",
          "Icon and imagery selection",
          "Two rounds of revisions",
          "Developer-ready mockups and source files",
          "A design handover session",
        ],
      },
      {
        name: "Product",
        tagline: "Full product and design system",
        price: "35,000,000",
        priceNote: "UZS",
        term: "6–10 weeks",
        best: "Multi-screen apps, platforms or internal systems",
        cta: "Choose Product",
        featured: true,
        features: [
          "Everything in Design",
          "User research and interviews",
          "20–40 screens covering every state (empty, error, loading)",
          "Separate flows for multiple roles",
          "A complete design system: component library, states, rules",
          "Micro-animation and transition specifications",
          "Dark and light themes",
          "Prototype testing with real users",
          "Accessibility compliance",
          "Unlimited revisions within the agreed scope",
          "Working alongside developers and reviewing the build",
        ],
      },
      {
        name: "Custom",
        tagline: "Audit and long-term partnership",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Ongoing design support or redesigning a large system",
        cta: "Request a quote",
        features: [
          "UX audit of an existing product and conversion analysis",
          "Decisions grounded in analytics (Hotjar, GA4, session recordings)",
          "Variants prepared for A/B testing",
          "Brand identity and logo",
          "Staged redesign of a large system",
          "Ongoing design support (monthly terms)",
          "Training your team on the design system",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free consultation and problem definition",
      "Analysis of competitors' interfaces",
      "Screen structure and the user journey",
      "Separate mockups for mobile and desktop",
      "An interactive prototype in Figma",
      "A set of colours, typography and components",
      "Figma source files — entirely yours",
      "Technical notes for developers (sizing, states)",
      "A handover session with explanations",
      "Design guidance during the development phase",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How the design is produced",
    sub: "Five stages. The user journey is understood before anything is drawn.",
    steps: [
      {
        t: "Research",
        time: "3–7 days",
        d: "We study the business, its users and competitors, and record what the design has to achieve.",
      },
      {
        t: "Wireframes",
        time: "1–2 weeks",
        d: "Screen sequence and block layout are drawn without colour. The logic is approved at this stage.",
      },
      {
        t: "Visual design",
        time: "2–5 weeks",
        d: "Brand style, colours, typography and finished screens — key screens first, then the rest.",
      },
      {
        t: "Prototype and testing",
        time: "1–2 weeks",
        d: "An interactive prototype is assembled and shown to real people. Anything unclear is fixed.",
      },
      {
        t: "Handover",
        time: "3–5 days",
        d: "Developers receive the mockups, components and technical notes. We advise throughout development.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about UX/UI design.",
    items: [
      {
        q: "How much does UX/UI design cost?",
        a: "Our pricing starts at 15,000,000 UZS — full design for a website or a five-to-ten-screen app: research, wireframes, visual mockups and an interactive prototype. A multi-screen product with a complete design system costs 35,000,000 UZS. For a UX audit or ongoing partnership the price is agreed per project.",
      },
      {
        q: "Can I order design only?",
        a: "Yes. Many of our clients have their own developers but no designer. We deliver the design and hand over the Figma file with source assets — your team builds it.",
      },
      {
        q: "What if I order it together with development?",
        a: "If we build the website or app, design is already included in the project price — there is nothing extra to pay. The prices on this page apply when design is commissioned as a STANDALONE service.",
      },
      {
        q: "Why not start drawing straight away?",
        a: "Because a beautiful but wrong screen becomes expensive later. Research and wireframing take a week or two but cut rework during development many times over.",
      },
      {
        q: "How many revisions are included?",
        a: "The Design plan includes two rounds of revisions; the Product plan includes unlimited revisions within the agreed scope. That scope is set in writing at the start, so there are no surprise charges.",
      },
      {
        q: "Do I own the Figma files?",
        a: "Yes, entirely. All source files, the component library and the prototype are handed to you. Another designer can continue the work later — there is no lock-in.",
      },
      {
        q: "Does design really improve conversion?",
        a: "Good design removes obstacles from the user's path: unnecessary steps, unclear wording, long forms. We do not promise a specific percentage in advance — that depends on the product, traffic and offer. But during an audit we show in numbers where customers are being lost.",
      },
      {
        q: "Do you also do logos and brand identity?",
        a: "Yes, but it is a separate discipline included in the Custom plan. If you already have a brand book, we continue the design in that style.",
      },
    ],
  },
  cta: {
    h: "Shall we look at your interface?",
    p: "In a free consultation we review your site or idea, point out where the friction is and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const UX_UI_DESIGN: Record<Locale, ServiceContent> = { uz, ru, en };
