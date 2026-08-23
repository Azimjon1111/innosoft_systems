import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "IT konsalting" xizmat sahifasi.
 * SEO: "IT konsalting", "IT maslahat", "texnik topshiriq (TZ) yozish",
 * "raqamlashtirish maslahati", "IT audit", "qaysi tizim kerak".
 *
 * Narx modeli (mijoz qarori): OFFLAYN uchrashuv — Toshkentda $200,
 * viloyatlarda $400. Konsultatsiya natijasi: TZ, raqobatchilar tahlili,
 * texnologiya tanlovi va biznesga foyda hisobi.
 */

const uz: ServiceContent = {
  meta: {
    title: "IT konsalting — Toshkentda $200, viloyatlarda $400",
    description:
      "Offlayn IT konsalting: texnik topshiriq (TZ), raqobatchilar tahlili, qaysi tizim kerakligi va biznesga foydasi. Toshkentda $200, viloyatlarda $400. Yozma hisobot bilan.",
  },
  hero: {
    eyebrow: "IT konsalting / Offlayn uchrashuv",
    h1: "IT konsalting — Toshkentda $200 dan",
    lead:
      "Sayt, CRM, ilova yoki avtomatlashtirish — nimadan boshlash kerakligini bilmayapsizmi? Biz sizning oldingizga kelamiz, biznesingizni o'rganamiz va yozma hujjat bilan chiqamiz: nima kerak, qancha turadi va u qancha foyda keltiradi.",
    ctaPrimary: "Uchrashuvga yozilish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Offlayn — sizning ofisingizda",
      "Natija: yozma TZ va hisobot",
    ],
  },
  intro: {
    h: "IT konsalting nima va u nimadan iborat?",
    p: [
      "Ko'p tadbirkor bir xil savol bilan keladi: «Bizga sayt kerakmi, CRM kerakmi yoki umuman boshqa narsa?» Bu savolga telefonda yoki yozishmada to'g'ri javob berib bo'lmaydi — buning uchun biznesni ichkaridan ko'rish, xodimlar bilan gaplashish va raqamlarga qarash kerak. IT konsalting aynan shuni qiladi.",
      "Biz sizning ofisingizga kelamiz (Toshkent yoki viloyat), bir necha soat davomida jarayonlaringizni o'rganamiz: mijoz qayerdan keladi, kim qanday ish qiladi, qayerda vaqt yo'qoladi, qaysi ma'lumot qo'lda ko'chiriladi. Shu bilan birga raqobatchilaringiz qanday tizimlardan foydalanayotganini tahlil qilamiz.",
      "Natijada siz og'zaki maslahat emas, **yozma hujjat** olasiz: qaysi yechim kerakligi va nima uchun, texnik topshiriq (TZ), taxminiy narx va muddat, hamda bu investitsiya biznesga qancha foyda berishi mumkinligi hisobi. Bu hujjat bilan istalgan ijrochiga borishingiz mumkin — biz bilan ishlash majburiy emas.",
    ],
  },
  definition: {
    term: "IT konsalting nima?",
    text:
      "IT konsalting — biznes jarayonlarini joyida o'rganib, qaysi raqamli yechim kerakligini aniqlash va uni texnik topshiriq (TZ), narx hamda kutilayotgan foyda ko'rinishida yozma taqdim etish xizmati.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Konsultatsiyada nimalarni yoritamiz",
    sub: "Uchrashuvdan keyin quyidagi savollarga aniq javob olasiz:",
    items: [
      "Sizga aynan qaysi yechim kerak",
      "Nimadan boshlash foydaliroq",
      "Texnik topshiriq (TZ) tayyor holda",
      "Raqobatchilar nimadan foydalanmoqda",
      "Qaysi texnologiya to'g'ri keladi",
      "Taxminiy narx va muddat",
      "Investitsiya qancha foyda beradi",
      "Qanday xatolardan qochish kerak",
      "Ijrochini qanday tanlash kerak",
      "Bosqichma-bosqich yo'l xaritasi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz olib borgan loyihalar",
    sub: "Har bir loyiha aynan shunday tahlildan boshlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "global-building-group", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Konsalting nimadan saqlaydi?",
    sub: "Bir necha soatlik uchrashuv o'nlab million so'mlik xatoni oldini oladi.",
    items: [
      {
        t: "Keraksiz narsaga to'lamaysiz",
        d: "Ko'pchilik «hammaga kerak» degani uchun CRM yoki ilova buyurtma qiladi. Tahlil ko'pincha ko'rsatadi: aslida ikkita jarayonni avtomatlashtirish yetarli va bu bir necha barobar arzon.",
      },
      {
        t: "TZ — eng muhim hujjat",
        d: "Loyihalarning katta qismi noaniq talab tufayli cho'ziladi va qimmatlashadi. Yozma TZ narxni qat'iylashtiradi va «men buni boshqacha tasavvur qilgandim» holatini yopadi.",
      },
      {
        t: "Raqobatchilardan o'rganish",
        d: "Bozorda kim nimadan foydalanayotganini tahlil qilamiz: qanday tizim, qanday kanal, qanday yechim. Bu — tayyor tajriba, uni noldan sinash shart emas.",
      },
      {
        t: "To'g'ri texnologiya",
        d: "Bugun to'g'ri tanlangan texnologiya ikki yildan keyin tizimni qayta yozish zaruriyatidan saqlaydi. Noto'g'ri tanlov esa eng qimmat xato.",
      },
      {
        t: "Foydani oldindan hisoblash",
        d: "Tizim qancha vaqt tejaydi, qancha ariza qo'shadi, qachon o'zini oqlaydi — taxminiy raqamlar bilan. Bu qaror qabul qilishni osonlashtiradi.",
      },
      {
        t: "Bog'liqlik yo'q",
        d: "Hujjat sizniki. Uni istalgan ijrochiga berishingiz mumkin — biz bilan ishlash shart emas. Konsalting sotuv uchun emas, qaror uchun.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar murojaat qiladi",
    h: "Konsalting kimlarga kerak",
    sub: "Qaror qabul qilish oldidan aniqlik kerak bo'lgan holatlar.",
    items: [
      {
        t: "Raqamlashtirishni boshlayotganlar",
        d: "Hozircha Excel va daftar bilan ishlaysiz, lekin nimadan boshlashni bilmaysiz.",
      },
      {
        t: "Bir necha taklif olganlar",
        d: "Uch xil kompaniya uch xil narx va yechim taklif qildi. Qaysi biri to'g'ri ekanini mustaqil baholash kerak.",
      },
      {
        t: "Loyihasi to'xtab qolganlar",
        d: "Dasturchi ketdi, tizim yarim qoldi yoki natija kutilganidek chiqmadi. Nima bo'lgani va nima qilish kerakligini aniqlash lozim.",
      },
      {
        t: "O'sib borayotgan kompaniyalar",
        d: "Jamoa kattalashdi, jarayonlar chalkashdi. Endi qaysi tizim kerakligini tushunish vaqti keldi.",
      },
      {
        t: "Investitsiya oldidan",
        d: "Katta byudjet ajratishdan oldin mustaqil texnik baholash va TZ kerak.",
      },
      {
        t: "Viloyatdagi bizneslar",
        d: "Yaqin atrofda malakali IT maslahat yo'q. Biz o'zimiz borib, joyida ishlaymiz.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "IT konsalting narxi",
    sub: "Narx uchrashuv o'tkaziladigan joyga bog'liq. Barcha tariflarda natija bir xil — yozma hujjat va TZ.",
    note:
      "Narx bitta to'liq konsultatsiya (odatda 3–5 soatlik uchrashuv va undan keyingi hujjat tayyorlash) uchun. Viloyat tarifi yo'l va vaqt xarajatlarini o'z ichiga oladi. Agar konsultatsiyadan keyin loyihani biz bajarsak, konsalting summasi loyiha narxidan chegiriladi.",
    tiers: [
      {
        name: "Toshkent",
        tagline: "Ofisingizda offlayn konsultatsiya",
        price: "$200",
        priceNote: "bitta konsultatsiya",
        term: "Uchrashuv + 3–5 kunda hujjat",
        best: "Toshkent va Toshkent viloyatidagi bizneslar",
        cta: "Uchrashuvga yozilish",
        features: [
          "Ofisingizda 3–5 soatlik uchrashuv",
          "Jarayonlarni o'rganish va xodimlar bilan suhbat",
          "Raqobatchilar qanday tizimlardan foydalanayotgani tahlili",
          "Qaysi yechim kerakligi va nima uchun — asoslangan tavsiya",
          "Texnik topshiriq (TZ) yozma ko'rinishda",
          "Texnologiya tanlovi bo'yicha tavsiya",
          "Taxminiy narx va muddat hisobi",
          "Kutilayotgan foyda va o'zini oqlash muddati",
          "Bosqichma-bosqich yo'l xaritasi",
          "Hujjat to'liq sizga tegishli",
        ],
      },
      {
        name: "Viloyatlar",
        tagline: "Sizning shahringizga boramiz",
        price: "$400",
        priceNote: "bitta konsultatsiya",
        term: "Uchrashuv + 3–5 kunda hujjat",
        best: "O'zbekistonning istalgan viloyatidagi bizneslar",
        cta: "Uchrashuvga yozilish",
        featured: true,
        features: [
          "Barcha Toshkent tarifidagi ishlar",
          "Mutaxassisning sizning shahringizga borishi",
          "Yo'l va turar joy xarajatlari narxga kiritilgan",
          "Zarur bo'lsa ishlab chiqarish yoki omborni joyida ko'rish",
          "Bir necha bo'lim boshliqlari bilan suhbat",
          "Mahalliy sharoitni hisobga olgan tavsiyalar",
          "Onlayn kuzatuv uchrashuvi (hujjat topshirilgandan keyin)",
        ],
      },
      {
        name: "Doimiy hamkorlik",
        tagline: "IT direktor xizmati",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "O'z IT rahbari yo'q, lekin doimiy texnik qarorlar kerak bo'lgan kompaniyalar",
        cta: "Taklif so'rash",
        features: [
          "Doimiy texnik maslahat (CTO as a service)",
          "IT byudjetini rejalashtirish va nazorat",
          "Ijrochilarni tanlash va ularning ishini baholash",
          "Mavjud tizimlarning texnik auditi",
          "Xavfsizlik va ma'lumotlar himoyasi bo'yicha tavsiyalar",
          "Jamoani yollashda texnik suhbatlarda ishtirok",
          "Choraklik strategiya va yo'l xaritasini yangilash",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Konsultatsiya natijasida nima olasiz",
    sub: "Og'zaki maslahat emas — foydalanish mumkin bo'lgan hujjatlar to'plami.",
    items: [
      "Biznes jarayonlari xaritasi (hozirgi holat)",
      "Muammolar ro'yxati va ularning ustuvorligi",
      "Raqobatchilar tahlili: qanday tizim va kanallardan foydalanmoqda",
      "Tavsiya etilgan yechim va uning asosi",
      "To'liq texnik topshiriq (TZ)",
      "Texnologiya tanlovi va uning sabablari",
      "Taxminiy smeta va muddat",
      "Foyda hisobi: nima tejaladi, nima qo'shiladi",
      "Bosqichma-bosqich yo'l xaritasi",
      "Ijrochi tanlash bo'yicha mezonlar ro'yxati",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Konsultatsiya qanday o'tadi",
    sub: "Uchrashuvdan yozma hujjatgacha odatda bir hafta.",
    steps: [
      {
        t: "Kelishuv",
        time: "1 kun",
        d: "Telefon yoki Telegram orqali qisqacha gaplashamiz, uchrashuv sanasini va kimlar ishtirok etishini kelishamiz.",
      },
      {
        t: "Tayyorgarlik",
        time: "1–2 kun",
        d: "Oldindan bir necha savol yuboramiz va raqobatchilaringizni o'rganib boramiz — uchrashuv vaqti behuda ketmasligi uchun.",
      },
      {
        t: "Offlayn uchrashuv",
        time: "3–5 soat",
        d: "Ofisingizda: jarayonlarni ko'ramiz, xodimlar bilan gaplashamiz, mavjud tizimlarni tekshiramiz va savollaringizga javob beramiz.",
      },
      {
        t: "Tahlil va TZ",
        time: "3–5 kun",
        d: "Yig'ilgan ma'lumot asosida tavsiya, texnik topshiriq, smeta va foyda hisobini yozma tayyorlaymiz.",
      },
      {
        t: "Hujjatni topshirish",
        time: "1 soat",
        d: "Hujjatni birga ko'rib chiqamiz, savollaringizga javob beramiz. Keyingi qadamni siz qaror qilasiz — majburiyat yo'q.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "IT konsalting bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "IT konsalting qancha turadi?",
        a: "Toshkent va Toshkent viloyatida bitta to'liq konsultatsiya $200, boshqa viloyatlarda $400 turadi. Farq mutaxassisning yo'l va vaqt xarajatlari bilan bog'liq — viloyat tarifiga borish va turar joy kiritilgan. Ikkala holatda ham natija bir xil: yozma TZ, tahlil va smeta.",
      },
      {
        q: "Konsultatsiya davomida aniq nimalarni yoritasiz?",
        a: "To'rtta asosiy blok: (1) sizga aynan qaysi yechim kerak va nima uchun; (2) raqobatchilaringiz qanday tizim va kanallardan foydalanmoqda; (3) qaysi texnologiya to'g'ri keladi va nega; (4) bu biznesga qanday foyda beradi — qancha vaqt tejaladi, qancha ariza qo'shiladi, qachon o'zini oqlaydi. Yakunda buning hammasi yozma hujjat va TZ ko'rinishida topshiriladi.",
      },
      {
        q: "TZ nima va u nega muhim?",
        a: "TZ (texnik topshiriq) — tizim nima qilishi kerakligini aniq yozib qo'yadigan hujjat: qanday funksiyalar, qanday rollar, qanday hisobotlar. U bo'lmasa loyiha davomida talablar o'zgaraveradi, muddat cho'ziladi va narx oshadi. TZ bilan esa siz istalgan ijrochidan aniq narx so'ray olasiz va natijani solishtira olasiz.",
      },
      {
        q: "Konsultatsiyadan keyin sizga buyurtma berish majburiymi?",
        a: "Yo'q. Hujjat to'liq sizga tegishli va uni istalgan kompaniyaga berishingiz mumkin. Bizning maqsadimiz — sizga to'g'ri qaror qabul qilishga yordam berish. Agar loyihani biz bajarsak, konsalting summasi loyiha narxidan chegiriladi.",
      },
      {
        q: "Nega onlayn emas, offlayn?",
        a: "Chunki haqiqiy jarayonni ekran orqali ko'rib bo'lmaydi. Ombor qanday ishlaydi, xodim qaysi daftarga yozadi, qaysi bosqichda hujjat qotib qoladi — bularni faqat joyida ko'rish mumkin. Aynan shu tafsilotlar to'g'ri yechimni belgilaydi.",
      },
      {
        q: "Uchrashuv qancha davom etadi?",
        a: "Odatda 3–5 soat, biznes hajmiga qarab. Katta korxonalarda bir necha bo'lim bilan ishlash kerak bo'lsa, uchrashuv ikki kunga bo'linishi mumkin — buni oldindan kelishamiz.",
      },
      {
        q: "Kim ishtirok etishi kerak?",
        a: "Rahbar yoki qaror qabul qiluvchi shaxs albatta. Bundan tashqari jarayonni bevosita bajaradigan xodimlar — chunki muammolarni eng yaxshi ular biladi. Kim kerakligini tayyorgarlik bosqichida aytamiz.",
      },
      {
        q: "Hujjat qancha vaqtda tayyor bo'ladi?",
        a: "Uchrashuvdan keyin 3–5 ish kunida. Katta va murakkab korxonalarda bir haftagacha cho'zilishi mumkin — bu haqda oldindan ogohlantiramiz.",
      },
    ],
  },
  cta: {
    h: "Nimadan boshlash kerakligini aniqlaymizmi?",
    p: "Uchrashuvga yozilib qo'ying: biz kelamiz, jarayonlaringizni o'rganamiz va yozma tavsiya bilan chiqamiz. Keyingi qadamni siz hal qilasiz.",
    button: "Uchrashuvga yozilish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "IT-консалтинг — $200 в Ташкенте, $400 в регионах",
    description:
      "Офлайн IT-консалтинг: техническое задание (ТЗ), анализ конкурентов, какая система нужна и какую выгоду она даст. $200 в Ташкенте, $400 в регионах. С письменным отчётом.",
  },
  hero: {
    eyebrow: "IT-консалтинг / Офлайн-встреча",
    h1: "IT-консалтинг — от $200 в Ташкенте",
    lead:
      "Сайт, CRM, приложение или автоматизация — не знаете, с чего начать? Мы приезжаем к вам, разбираем ваш бизнес и выдаём письменный документ: что нужно, сколько стоит и какую выгоду это принесёт.",
    ctaPrimary: "Записаться на встречу",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Офлайн — в вашем офисе",
      "Результат: письменное ТЗ и отчёт",
    ],
  },
  intro: {
    h: "Что такое IT-консалтинг и из чего он состоит?",
    p: [
      "Многие предприниматели приходят с одним и тем же вопросом: «Нам нужен сайт, CRM или вообще что-то другое?» По телефону или в переписке верно ответить на него нельзя — нужно увидеть бизнес изнутри, поговорить с сотрудниками и посмотреть на цифры. Именно это и делает IT-консалтинг.",
      "Мы приезжаем к вам в офис (Ташкент или регион) и несколько часов разбираем процессы: откуда приходит клиент, кто что делает, где теряется время, какие данные переносятся вручную. Параллельно анализируем, какими системами пользуются ваши конкуренты.",
      "В результате вы получаете не устный совет, а **письменный документ**: какое решение нужно и почему, техническое задание (ТЗ), ориентировочную цену и срок, а также расчёт того, какую выгоду эта инвестиция принесёт бизнесу. С этим документом можно пойти к любому исполнителю — работать с нами необязательно.",
    ],
  },
  definition: {
    term: "Что такое IT-консалтинг?",
    text:
      "IT-консалтинг — услуга, при которой бизнес-процессы изучаются на месте, определяется нужное цифровое решение и оформляется письменно в виде ТЗ, сметы и расчёта ожидаемой выгоды.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Что мы разбираем на консультации",
    sub: "После встречи вы получаете чёткие ответы на следующие вопросы:",
    items: [
      "Какое решение нужно именно вам",
      "С чего выгоднее начать",
      "Готовое техническое задание (ТЗ)",
      "Чем пользуются конкуренты",
      "Какая технология подойдёт",
      "Ориентировочная цена и срок",
      "Какую выгоду даст инвестиция",
      "Каких ошибок избежать",
      "Как выбирать исполнителя",
      "Поэтапная дорожная карта",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Проекты, которые мы вели",
    sub: "Каждый из них начинался именно с такого анализа.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "global-building-group", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "От чего убережёт консалтинг",
    sub: "Несколько часов встречи предотвращают ошибку на десятки миллионов сум.",
    items: [
      {
        t: "Вы не платите за лишнее",
        d: "Многие заказывают CRM или приложение, «потому что всем нужно». Анализ часто показывает: достаточно автоматизировать два процесса, и это в разы дешевле.",
      },
      {
        t: "ТЗ — главный документ",
        d: "Большая часть проектов затягивается и дорожает из-за нечётких требований. Письменное ТЗ фиксирует цену и закрывает ситуацию «я представлял это иначе».",
      },
      {
        t: "Опыт конкурентов",
        d: "Анализируем, кто чем пользуется на рынке: какие системы, какие каналы, какие решения. Это готовый опыт, который не нужно проверять с нуля.",
      },
      {
        t: "Правильная технология",
        d: "Верно выбранная сегодня технология избавляет от переписывания системы через два года. Неверный выбор — самая дорогая ошибка.",
      },
      {
        t: "Расчёт выгоды заранее",
        d: "Сколько времени сэкономит система, сколько заявок добавит, когда окупится — в ориентировочных цифрах. Это упрощает решение.",
      },
      {
        t: "Никакой привязки",
        d: "Документ ваш. Его можно отдать любому исполнителю — работать с нами необязательно. Консалтинг существует ради решения, а не ради продажи.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто обращается",
    h: "Кому нужен консалтинг",
    sub: "Ситуации, где перед решением требуется ясность.",
    items: [
      {
        t: "Начинающим цифровизацию",
        d: "Пока работаете в Excel и тетрадях, но не знаете, с чего начать.",
      },
      {
        t: "Получившим несколько предложений",
        d: "Три компании предложили три разные цены и решения. Нужна независимая оценка, какое из них верное.",
      },
      {
        t: "У кого проект встал",
        d: "Разработчик ушёл, система осталась недоделанной или результат оказался не таким. Нужно понять, что произошло и что делать.",
      },
      {
        t: "Растущим компаниям",
        d: "Команда выросла, процессы запутались. Пора понять, какая система нужна.",
      },
      {
        t: "Перед инвестициями",
        d: "До выделения крупного бюджета нужна независимая техническая оценка и ТЗ.",
      },
      {
        t: "Бизнесу в регионах",
        d: "Поблизости нет квалифицированного IT-консультанта. Мы приезжаем и работаем на месте.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость IT-консалтинга",
    sub: "Цена зависит от места проведения встречи. Результат во всех тарифах одинаковый — письменный документ и ТЗ.",
    note:
      "Цена указана за одну полноценную консультацию (обычно встреча 3–5 часов и последующая подготовка документа). Тариф для регионов включает дорожные расходы и время. Если проект после консультации выполняем мы, сумма консалтинга вычитается из стоимости проекта.",
    tiers: [
      {
        name: "Ташкент",
        tagline: "Офлайн-консультация в вашем офисе",
        price: "$200",
        priceNote: "за консультацию",
        term: "Встреча + документ за 3–5 дней",
        best: "Бизнесу в Ташкенте и Ташкентской области",
        cta: "Записаться на встречу",
        features: [
          "Встреча 3–5 часов в вашем офисе",
          "Изучение процессов и беседы с сотрудниками",
          "Анализ того, какими системами пользуются конкуренты",
          "Обоснованная рекомендация: какое решение нужно и почему",
          "Техническое задание (ТЗ) в письменном виде",
          "Рекомендация по выбору технологии",
          "Расчёт ориентировочной цены и срока",
          "Ожидаемая выгода и срок окупаемости",
          "Поэтапная дорожная карта",
          "Документ полностью принадлежит вам",
        ],
      },
      {
        name: "Регионы",
        tagline: "Приезжаем в ваш город",
        price: "$400",
        priceNote: "за консультацию",
        term: "Встреча + документ за 3–5 дней",
        best: "Бизнесу в любом регионе Узбекистана",
        cta: "Записаться на встречу",
        featured: true,
        features: [
          "Всё, что входит в тариф «Ташкент»",
          "Выезд специалиста в ваш город",
          "Дорожные расходы и проживание включены в цену",
          "При необходимости осмотр производства или склада на месте",
          "Беседы с руководителями нескольких отделов",
          "Рекомендации с учётом местных условий",
          "Онлайн-встреча сопровождения после передачи документа",
        ],
      },
      {
        name: "Постоянное сотрудничество",
        tagline: "Услуга IT-директора",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Компаниям без своего IT-руководителя, которым нужны постоянные технические решения",
        cta: "Запросить предложение",
        features: [
          "Постоянные технические консультации (CTO as a service)",
          "Планирование и контроль IT-бюджета",
          "Подбор исполнителей и оценка их работы",
          "Технический аудит существующих систем",
          "Рекомендации по безопасности и защите данных",
          "Участие в технических собеседованиях при найме",
          "Ежеквартальное обновление стратегии и дорожной карты",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Что вы получаете по итогам консультации",
    sub: "Не устный совет, а набор документов, которыми можно пользоваться.",
    items: [
      "Карта бизнес-процессов (текущее состояние)",
      "Список проблем и их приоритетность",
      "Анализ конкурентов: какими системами и каналами пользуются",
      "Рекомендуемое решение и его обоснование",
      "Полное техническое задание (ТЗ)",
      "Выбор технологии и причины этого выбора",
      "Ориентировочная смета и срок",
      "Расчёт выгоды: что экономится, что добавляется",
      "Поэтапная дорожная карта",
      "Критерии выбора исполнителя",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как проходит консультация",
    sub: "От встречи до письменного документа обычно проходит неделя.",
    steps: [
      {
        t: "Договорённость",
        time: "1 день",
        d: "Коротко общаемся по телефону или в Telegram, согласуем дату встречи и состав участников.",
      },
      {
        t: "Подготовка",
        time: "1–2 дня",
        d: "Заранее присылаем несколько вопросов и изучаем ваших конкурентов, чтобы время встречи не уходило впустую.",
      },
      {
        t: "Офлайн-встреча",
        time: "3–5 часов",
        d: "В вашем офисе: смотрим процессы, беседуем с сотрудниками, проверяем текущие системы и отвечаем на вопросы.",
      },
      {
        t: "Анализ и ТЗ",
        time: "3–5 дней",
        d: "На основе собранных данных письменно готовим рекомендацию, техническое задание, смету и расчёт выгоды.",
      },
      {
        t: "Передача документа",
        time: "1 час",
        d: "Разбираем документ вместе, отвечаем на вопросы. Следующий шаг решаете вы — без обязательств.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы об IT-консалтинге.",
    items: [
      {
        q: "Сколько стоит IT-консалтинг?",
        a: "Одна полноценная консультация в Ташкенте и Ташкентской области стоит $200, в других регионах — $400. Разница связана с дорожными расходами и временем специалиста: в региональный тариф включены выезд и проживание. Результат в обоих случаях одинаковый: письменное ТЗ, анализ и смета.",
      },
      {
        q: "Что именно вы разбираете на консультации?",
        a: "Четыре основных блока: (1) какое решение нужно именно вам и почему; (2) какими системами и каналами пользуются ваши конкуренты; (3) какая технология подойдёт и по каким причинам; (4) какую выгоду это даст бизнесу — сколько времени сэкономится, сколько заявок добавится, когда окупится. Всё это передаётся в виде письменного документа и ТЗ.",
      },
      {
        q: "Что такое ТЗ и почему оно важно?",
        a: "ТЗ (техническое задание) — документ, который чётко фиксирует, что должна делать система: какие функции, какие роли, какие отчёты. Без него требования меняются по ходу проекта, сроки растягиваются, а цена растёт. С ТЗ вы можете запросить точную цену у любого исполнителя и сравнить предложения.",
      },
      {
        q: "Обязательно ли после консультации заказывать у вас?",
        a: "Нет. Документ полностью ваш, и вы можете отдать его любой компании. Наша цель — помочь принять верное решение. Если проект выполняем мы, сумма консалтинга вычитается из стоимости проекта.",
      },
      {
        q: "Почему офлайн, а не онлайн?",
        a: "Потому что реальный процесс невозможно увидеть через экран. Как работает склад, в какую тетрадь пишет сотрудник, на каком этапе застревает документ — это видно только на месте. Именно такие детали определяют верное решение.",
      },
      {
        q: "Сколько длится встреча?",
        a: "Обычно 3–5 часов, в зависимости от масштаба бизнеса. На крупных предприятиях, где нужно поработать с несколькими отделами, встреча может разделиться на два дня — это согласуется заранее.",
      },
      {
        q: "Кто должен участвовать?",
        a: "Обязательно руководитель или лицо, принимающее решение. Кроме того — сотрудники, непосредственно выполняющие процесс, потому что проблемы лучше всего знают они. Кто именно нужен, скажем на этапе подготовки.",
      },
      {
        q: "За сколько времени будет готов документ?",
        a: "За 3–5 рабочих дней после встречи. На крупных и сложных предприятиях подготовка может занять до недели — об этом предупреждаем заранее.",
      },
    ],
  },
  cta: {
    h: "Определим, с чего начать?",
    p: "Запишитесь на встречу: мы приедем, разберём ваши процессы и выдадим письменную рекомендацию. Следующий шаг решаете вы.",
    button: "Записаться на встречу",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "IT consulting — $200 in Tashkent, $400 in the regions",
    description:
      "On-site IT consulting: technical specification, competitor analysis, which system you need and what it will deliver. $200 in Tashkent, $400 in the regions. With a written report.",
  },
  hero: {
    eyebrow: "IT consulting / On-site meeting",
    h1: "IT consulting — from $200 in Tashkent",
    lead:
      "Website, CRM, app or automation — unsure where to start? We come to you, study your business and leave you with a written document: what you need, what it costs and what it will return.",
    ctaPrimary: "Book a meeting",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "On-site — at your office",
      "Deliverable: a written spec and report",
    ],
  },
  intro: {
    h: "What is IT consulting and what does it involve?",
    p: [
      "Most business owners arrive with the same question: 'Do we need a website, a CRM, or something else entirely?' That cannot be answered properly over the phone or in chat — it requires seeing the business from the inside, talking to staff and looking at the numbers. That is exactly what IT consulting does.",
      "We come to your office (Tashkent or the regions) and spend several hours mapping your processes: where customers come from, who does what, where time is lost, which data is copied by hand. In parallel we analyse what systems your competitors are using.",
      "The result is not verbal advice but a **written document**: which solution you need and why, a technical specification, an indicative price and timeline, and a calculation of what the investment should return. You can take that document to any provider — working with us is entirely optional.",
    ],
  },
  definition: {
    term: "What is IT consulting?",
    text:
      "IT consulting is a service in which business processes are studied on site, the right digital solution is identified, and it is delivered in writing as a technical specification, budget and expected-return calculation.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "What the consultation covers",
    sub: "After the meeting you have clear answers to these questions:",
    items: [
      "Which solution you actually need",
      "Where it is best to start",
      "A ready technical specification",
      "What your competitors are using",
      "Which technology suits you",
      "Indicative price and timeline",
      "What the investment will return",
      "Which mistakes to avoid",
      "How to choose a provider",
      "A staged roadmap",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Projects we have run",
    sub: "Every one of them began with exactly this kind of analysis.",
    cta: "All projects",
    slugs: ["logistatrans-app", "global-building-group", "avantika-medex"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What consulting protects you from",
    sub: "A few hours of meeting prevents a mistake worth tens of millions.",
    items: [
      {
        t: "You do not pay for the unnecessary",
        d: "Many order a CRM or an app because 'everyone has one'. Analysis often shows that automating two processes is enough — and several times cheaper.",
      },
      {
        t: "The spec is the key document",
        d: "Most projects slip and inflate because requirements were vague. A written specification fixes the price and closes off 'I imagined it differently'.",
      },
      {
        t: "Learning from competitors",
        d: "We analyse who uses what in your market: which systems, which channels, which solutions. That is experience you do not have to buy twice.",
      },
      {
        t: "The right technology",
        d: "A technology chosen correctly today saves you rewriting the system in two years. Choosing wrongly is the most expensive mistake there is.",
      },
      {
        t: "Return calculated up front",
        d: "How much time the system saves, how many enquiries it adds, when it pays back — in indicative figures. That makes the decision easier.",
      },
      {
        t: "No lock-in",
        d: "The document is yours. Hand it to any provider — working with us is optional. Consulting exists for the decision, not for the sale.",
      },
    ],
  },
  audience: {
    eyebrow: "Who comes to us",
    h: "Who needs consulting",
    sub: "Situations where clarity is needed before a decision.",
    items: [
      {
        t: "Starting to digitalise",
        d: "You still run on Excel and notebooks and do not know where to begin.",
      },
      {
        t: "Holding several proposals",
        d: "Three companies quoted three different prices and solutions. You need an independent view on which is right.",
      },
      {
        t: "Projects that have stalled",
        d: "The developer left, the system is half-finished or the result missed the mark. You need to know what happened and what to do.",
      },
      {
        t: "Growing companies",
        d: "The team has grown and processes have tangled. It is time to work out which system you need.",
      },
      {
        t: "Before a large investment",
        d: "Before committing a big budget you want an independent technical assessment and a specification.",
      },
      {
        t: "Businesses in the regions",
        d: "There is no qualified IT adviser nearby. We travel to you and work on site.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "IT consulting price",
    sub: "The price depends on where the meeting takes place. The deliverable is identical — a written document and specification.",
    note:
      "The price covers one full consultation (typically a 3–5 hour meeting plus document preparation). The regional rate includes travel and time. If we go on to deliver the project, the consulting fee is deducted from the project price.",
    tiers: [
      {
        name: "Tashkent",
        tagline: "On-site consultation at your office",
        price: "$200",
        priceNote: "per consultation",
        term: "Meeting + document in 3–5 days",
        best: "Businesses in Tashkent and Tashkent region",
        cta: "Book a meeting",
        features: [
          "A 3–5 hour meeting at your office",
          "Process review and conversations with staff",
          "Analysis of the systems your competitors use",
          "A reasoned recommendation: which solution and why",
          "A written technical specification",
          "A technology recommendation",
          "Indicative budget and timeline",
          "Expected return and payback period",
          "A staged roadmap",
          "The document belongs entirely to you",
        ],
      },
      {
        name: "Regions",
        tagline: "We travel to your city",
        price: "$400",
        priceNote: "per consultation",
        term: "Meeting + document in 3–5 days",
        best: "Businesses anywhere in Uzbekistan",
        cta: "Book a meeting",
        featured: true,
        features: [
          "Everything in the Tashkent plan",
          "A specialist travels to your city",
          "Travel and accommodation included in the price",
          "On-site inspection of production or warehouse if needed",
          "Conversations with several department heads",
          "Recommendations that account for local conditions",
          "A follow-up online meeting after the document is delivered",
        ],
      },
      {
        name: "Ongoing partnership",
        tagline: "IT director as a service",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "Companies without an IT leader who need continuous technical decisions",
        cta: "Request a quote",
        features: [
          "Continuous technical advice (CTO as a service)",
          "IT budget planning and control",
          "Selecting providers and assessing their work",
          "Technical audit of existing systems",
          "Security and data protection recommendations",
          "Participation in technical interviews when hiring",
          "Quarterly strategy and roadmap updates",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "What you receive from the consultation",
    sub: "Not verbal advice but a set of documents you can act on.",
    items: [
      "A map of your business processes as they are today",
      "A prioritised list of problems",
      "Competitor analysis: which systems and channels they use",
      "The recommended solution and the reasoning behind it",
      "A complete technical specification",
      "The technology choice and why it was made",
      "An indicative budget and timeline",
      "A return calculation: what is saved, what is gained",
      "A staged roadmap",
      "Criteria for choosing a provider",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How the consultation works",
    sub: "From meeting to written document is usually a week.",
    steps: [
      {
        t: "Agreement",
        time: "1 day",
        d: "A short call or Telegram exchange to agree the date and who should attend.",
      },
      {
        t: "Preparation",
        time: "1–2 days",
        d: "We send a few questions in advance and research your competitors so the meeting time is not wasted.",
      },
      {
        t: "On-site meeting",
        time: "3–5 hours",
        d: "At your office: we observe processes, talk to staff, review existing systems and answer your questions.",
      },
      {
        t: "Analysis and specification",
        time: "3–5 days",
        d: "From what we gathered we write up the recommendation, technical specification, budget and return calculation.",
      },
      {
        t: "Handover",
        time: "1 hour",
        d: "We walk through the document together and answer questions. The next step is yours — no obligation.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about IT consulting.",
    items: [
      {
        q: "How much does IT consulting cost?",
        a: "One full consultation in Tashkent and Tashkent region costs $200; in other regions it is $400. The difference reflects the specialist's travel and time — the regional rate includes the trip and accommodation. The deliverable is the same in both cases: a written specification, analysis and budget.",
      },
      {
        q: "What exactly do you cover in the consultation?",
        a: "Four main blocks: (1) which solution you need and why; (2) what systems and channels your competitors use; (3) which technology suits you and on what grounds; (4) what it will deliver to the business — how much time is saved, how many enquiries are added, when it pays back. All of it is handed over as a written document and specification.",
      },
      {
        q: "What is a technical specification and why does it matter?",
        a: "A technical specification records precisely what the system must do: which features, which roles, which reports. Without it requirements drift mid-project, timelines stretch and prices rise. With it you can ask any provider for a firm price and compare proposals.",
      },
      {
        q: "Do I have to order from you afterwards?",
        a: "No. The document is entirely yours and you can hand it to any company. Our aim is to help you make the right decision. If we do deliver the project, the consulting fee is deducted from the project price.",
      },
      {
        q: "Why on site rather than online?",
        a: "Because a real process cannot be seen through a screen. How the warehouse works, which notebook a clerk writes in, where a document gets stuck — that is only visible in person. Those details determine the right solution.",
      },
      {
        q: "How long is the meeting?",
        a: "Usually 3–5 hours depending on the size of the business. At larger enterprises where several departments are involved it may be split across two days, agreed in advance.",
      },
      {
        q: "Who should attend?",
        a: "The owner or decision maker, certainly. Beyond that, the staff who actually run the process — because they know the problems best. We tell you who is needed during preparation.",
      },
      {
        q: "How long until the document is ready?",
        a: "Three to five working days after the meeting. For large or complex enterprises it can take up to a week, and we tell you in advance.",
      },
    ],
  },
  cta: {
    h: "Shall we work out where to start?",
    p: "Book a meeting: we come to you, study your processes and leave you with a written recommendation. The next step is yours.",
    button: "Book a meeting",
    secondary: "Message us on Telegram",
  },
};

export const IT_CONSULTING: Record<Locale, ServiceContent> = { uz, ru, en };
