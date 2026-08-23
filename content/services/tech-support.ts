import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Sayt va tizimlarni texnik qo'llab-quvvatlash" xizmat sahifasi.
 * SEO: "sayt texnik xizmat", "saytni qo'llab-quvvatlash", "sayt
 * administratori", "sayt yangilash", "hosting va domen xizmati".
 *
 * Narx modeli (mijoz qarori): INDIVIDUAL — kelishuv asosida.
 * Shuning uchun sahifada nimalar kirishi mumkinligi va narxga qanday
 * omillar ta'sir qilishi batafsil yoritilgan.
 */

const uz: ServiceContent = {
  meta: {
    title: "Sayt va tizimlarni texnik qo'llab-quvvatlash",
    description:
      "Sayt, ilova va ichki tizimlarni oylik texnik qo'llab-quvvatlash: monitoring, zaxira nusxa, yangilanish, xavfsizlik va kontent o'zgarishlari. Narx individual — omillar sahifada.",
  },
  hero: {
    eyebrow: "Texnik qo'llab-quvvatlash",
    h1: "Sayt va tizimlarni texnik qo'llab-quvvatlash",
    lead:
      "Sayt ishlab turgani — u qarovsiz qolishi mumkin degani emas. Yangilanmagan tizim buziladi, zaxira nusxasi yo'q ma'lumot yo'qoladi, sekin sayt esa mijozni yo'qotadi. Biz buni kuzatib, oldini olib turamiz.",
    ctaPrimary: "Hisob-kitob so'rash",
    ctaSecondary: "Darajalarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Boshqa jamoa qurgan tizimlarni ham olamiz",
      "Oylik shart, istalgan vaqtda to'xtatiladi",
    ],
  },
  intro: {
    h: "Texnik qo'llab-quvvatlash nima va u nima uchun kerak?",
    p: [
      "Sayt yoki tizim topshirilgandan keyin ish tugamaydi. Brauzerlar yangilanadi, xavfsizlik teshiklari topiladi, hosting sozlamalari o'zgaradi, kontent eskiradi. Qarovsiz qolgan sayt bir yil ichida sekinlashadi, mobil qurilmalarda buziladi yoki buzg'unchilik hujumiga uchraydi — va bu odatda eng noqulay paytda ma'lum bo'ladi.",
      "Texnik qo'llab-quvvatlash — bu «biror narsa buzilganda qo'ng'iroq qilish» emas. Bu doimiy kuzatuv: sayt ishlayaptimi, tezligi qanday, zaxira nusxa olinyaptimi, xavfsizlik yangilanishlari o'rnatildimi, xatolar bormi. Muammoning katta qismi mijoz sezmasidan oldin yopiladi.",
      "Innosoft Systems o'zi qurgan loyihalarni ham, boshqa jamoa yaratgan tizimlarni ham qo'llab-quvvatlashga oladi. Ikkinchi holatda avval texnik audit o'tkazamiz: kod holati, xavfsizlik, tezlik va hujjatlar tekshiriladi — shundan keyin aniq shartlar va narx kelishiladi.",
    ],
  },
  definition: {
    term: "Texnik qo'llab-quvvatlash nima?",
    text:
      "Texnik qo'llab-quvvatlash — sayt yoki tizimning uzluksiz, xavfsiz va tez ishlashini ta'minlash uchun doimiy kuzatuv, yangilash, zaxiralash va tuzatish ishlari.",
  },
  quickWins: {
    eyebrow: "Nimalar kirishi mumkin",
    h: "Xizmatga nimalar kiritilishi mumkin",
    sub: "Ro'yxatdan sizga keraklilarini tanlaymiz — shart individual tuziladi:",
    items: [
      "Ishlash holatini 24/7 kuzatish (uptime)",
      "Har kunlik zaxira nusxa va tiklash",
      "Xavfsizlik yangilanishlari va himoya",
      "Tezlikni kuzatish va optimallashtirish",
      "Kontent o'zgarishlari (matn, rasm, narx)",
      "Yangi sahifa yoki bo'lim qo'shish",
      "Xatolarni tuzatish va nosozliklarni bartaraf etish",
      "Domen va hosting boshqaruvi, SSL yangilash",
      "Ma'lumotlar bazasini tozalash va optimallashtirish",
      "Oylik hisobot: nima qilindi, nima kuzatildi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qo'llab-quvvatlaydigan loyihalar",
    sub: "Ishga tushirilgandan keyin ham biz bilan qolgan mijozlarimiz loyihalari.",
    cta: "Barcha loyihalar",
    slugs: ["mountain-and-sea", "logistatrans-app", "global-building-group"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Qo'llab-quvvatlash nimadan saqlaydi?",
    sub: "Xarajatning katta qismi oldini olish mumkin bo'lgan muammolarga ketadi.",
    items: [
      {
        t: "Sayt to'xtab qolmaydi",
        d: "Uptime monitoring sayt ishlamay qolganini bir necha daqiqada aniqlaydi. Siz emas, biz birinchi bo'lib bilamiz va darhol tuzatamiz.",
      },
      {
        t: "Ma'lumot yo'qolmaydi",
        d: "Muntazam zaxira nusxa — eng arzon sug'urta. Server buzilsa yoki xato o'chirish bo'lsa, tizim bir necha soatda tiklanadi.",
      },
      {
        t: "Xavfsizlik nazoratda",
        d: "Yangilanmagan kutubxonalarda topilgan teshiklar buzg'unchilar uchun ochiq eshik. Yangilanishlar muntazam o'rnatiladi.",
      },
      {
        t: "Tezlik pasaymaydi",
        d: "Vaqt o'tishi bilan rasmlar to'planadi, baza kattalashadi, sayt sekinlashadi. Bu ham konversiyaga, ham Google reytingiga ta'sir qiladi.",
      },
      {
        t: "Kontent yangilanib turadi",
        d: "Narx, aksiya yoki xodim o'zgarganda kutish shart emas — o'zgarishlarni biz kelishilgan muddatda kiritamiz.",
      },
      {
        t: "Bir kishiga bog'liq emassiz",
        d: "Loyihani qurgan dasturchi ketsa ham tizim qarovsiz qolmaydi: hujjatlar bizda, jamoa esa o'rnini to'ldiradi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlarga kerak",
    h: "Qo'llab-quvvatlash kimlar uchun zarur",
    sub: "Sayt yoki tizim biznes uchun muhim bo'lgan barcha holatlar.",
    items: [
      {
        t: "Sotuv sayt orqali ketadiganlar",
        d: "Internet-do'kon yoki ariza yig'adigan sayt bir kun ishlamasa — bu to'g'ridan-to'g'ri yo'qotilgan pul.",
      },
      {
        t: "IT bo'limi yo'q kompaniyalar",
        d: "Sayt bor, lekin unga qaraydigan odam yo'q. Har safar yangi dasturchi qidirishga to'g'ri keladi.",
      },
      {
        t: "Ichki tizim ishlatuvchilar",
        d: "CRM, ERP yoki admin panel to'xtasa, butun bo'lim ishlay olmaydi.",
      },
      {
        t: "Dasturchisi ketganlar",
        d: "Tizimni kim qurgani noma'lum, hujjat yo'q. Biz audit o'tkazib, qo'llab-quvvatlashni o'z zimmamizga olamiz.",
      },
      {
        t: "Mobil ilova egalari",
        d: "iOS va Android har yili yangilanadi — ilova muntazam yangilanmasa, store'dan olib tashlanishi mumkin.",
      },
      {
        t: "Doimiy kontent chiqaruvchilar",
        d: "Yangilik, loyiha yoki mahsulot muntazam qo'shiladi, lekin o'z jamoangizda buni qiladigan odam yo'q.",
      },
    ],
  },
  pricing: {
    eyebrow: "Xizmat darajalari",
    h: "Qo'llab-quvvatlashning uch darajasi",
    sub: "Narx har bir tizim uchun alohida hisoblanadi — quyida darajalar bir-biridan nimasi bilan farq qilishi ko'rsatilgan.",
    note:
      "Aniq narx bepul texnik auditdan keyin beriladi. Audit davomida tizimingizning hozirgi holati, kod sifati, xavfsizlik darajasi va yuklamasi tekshiriladi — shundan keyin oylik shart yoziladi. Shartnoma odatda oylik bo'ladi va bir oylik ogohlantirish bilan to'xtatiladi. Hosting va domen to'lovlari alohida bo'lib, provayderga to'g'ridan-to'g'ri to'lanadi.",
    tiers: [
      {
        name: "Bazaviy",
        tagline: "Kuzatuv va barqarorlik",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "Kontenti kam o'zgaradigan sayt yoki tizimlar",
        cta: "Hisob-kitob so'rash",
        features: [
          "Ishlash holatini 24/7 kuzatish (uptime monitoring)",
          "Muntazam zaxira nusxa va uni tiklash imkoniyati",
          "Xavfsizlik yangilanishlari va SSL sertifikatini yangilash",
          "Hosting va domen bo'yicha texnik masalalar",
          "Kichik xatolarni tuzatish",
          "Oyiga belgilangan hajmdagi kontent o'zgarishlari",
          "Oylik hisobot",
          "Ish vaqtida murojaatga javob",
        ],
      },
      {
        name: "Kengaytirilgan",
        tagline: "Qo'llab-quvvatlash + rivojlantirish",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "Faol ishlaydigan sayt, do'kon yoki ichki tizimlar",
        cta: "Hisob-kitob so'rash",
        featured: true,
        features: [
          "Barcha Bazaviy imkoniyatlari",
          "Oyiga kelishilgan miqdordagi ishlab chiqish soatlari",
          "Yangi sahifa, bo'lim yoki funksiya qo'shish",
          "Tezlikni muntazam o'lchash va optimallashtirish",
          "Ma'lumotlar bazasini tozalash va optimallashtirish",
          "Analitika va konversiya kuzatuvini sozlash",
          "Ustuvor navbat: murojaatlar birinchi ko'riladi",
          "Choraklik texnik audit va tavsiyalar",
        ],
      },
      {
        name: "SLA",
        tagline: "Kafolatlangan javob muddati",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Yillik shartnoma",
        best: "To'xtashi qimmatga tushadigan tizimlar (do'kon, ERP, ilova)",
        cta: "Taklif so'rash",
        features: [
          "Barcha Kengaytirilgan imkoniyatlari",
          "Yozma SLA: javob berish va tuzatish muddatlari kafolatlanadi",
          "Ish vaqtidan tashqari va dam olish kunlarida ham qo'llab-quvvatlash",
          "Zaxira infratuzilma va tez tiklash rejasi",
          "Xavfsizlik auditi va kirish huquqlari nazorati",
          "Shaxsiy texnik menejer",
          "Yuklama ostidagi ishlashni doimiy monitoring qilish",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Narx omillari",
    h: "Narxga qanday omillar ta'sir qiladi",
    sub: "Hisob-kitob quyidagi omillar asosida tuziladi — audit davomida ularning har biri baholanadi.",
    items: [
      "Tizim turi va hajmi: oddiy sayt, internet-do'kon, ERP yoki mobil ilova",
      "Kod holati: kim qurgan, hujjatlari bormi, texnologiyasi qanchalik zamonaviy",
      "Tashrif va yuklama hajmi: kuniga necha foydalanuvchi, qanday pik vaqtlar",
      "Integratsiyalar soni: to'lov, 1C, CRM, SMS, xarita va boshqalar",
      "Kontent o'zgarishlari chastotasi: oyiga necha marta va qancha hajmda",
      "Ishlab chiqish soatlari: yangi funksiya qo'shish kerakmi yoki faqat qo'llab-quvvatlash",
      "Javob berish muddati: ish vaqtida yetarlimi yoki 24/7 SLA kerakmi",
      "Xavfsizlik talablari: shaxsiy ma'lumot, to'lov yoki tibbiy ma'lumot bormi",
      "Infratuzilma: bulut, o'z serveringiz yoki bir nechta muhit (test/prod)",
      "Zaxira va tiklash talablari: qanchalik tez tiklanishi kerak",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Hamkorlik qanday boshlanadi",
    sub: "Auditdan shartnomagacha odatda bir hafta.",
    steps: [
      {
        t: "Bepul texnik audit",
        time: "2–5 kun",
        d: "Tizimingizni tekshiramiz: kod holati, xavfsizlik, tezlik, zaxira nusxa va hujjatlar. Topilgan muammolar ro'yxati beriladi.",
      },
      {
        t: "Shartni belgilash",
        time: "1–2 kun",
        d: "Yuqoridagi omillar asosida nima kirishini va javob berish muddatlarini yozma kelishamiz. Aniq oylik summa shu bosqichda beriladi.",
      },
      {
        t: "Tizimni qabul qilish",
        time: "3–7 kun",
        d: "Kirish huquqlari, kod va hujjatlar topshiriladi. Monitoring va zaxira nusxa tizimi sozlanadi.",
      },
      {
        t: "Birinchi tuzatishlar",
        time: "1–2 hafta",
        d: "Auditda topilgan kritik muammolar (xavfsizlik, zaxira nusxa yo'qligi, tezlik) birinchi navbatda yopiladi.",
      },
      {
        t: "Doimiy xizmat",
        time: "davomiy",
        d: "Kuzatuv, yangilanishlar va so'rovlar bo'yicha ish. Har oy oxirida nima qilinganligi haqida hisobot olasiz.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Texnik qo'llab-quvvatlash bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Nega narx sahifada ko'rsatilmagan?",
        a: "Chunki qo'llab-quvvatlash universal paket emas. Oddiy vizitka sayt va kuniga minglab buyurtma qabul qiladigan do'kon uchun mehnat hajmi o'nlab barobar farq qiladi. Biz taxminiy raqam aytib, keyin uni oshirishni istamaymiz — shuning uchun avval bepul audit o'tkazamiz va aniq summa beramiz.",
      },
      {
        q: "Narxga qanday omillar ta'sir qiladi?",
        a: "Asosiylari: tizim turi va hajmi; kod holati va hujjatlari; tashrif va yuklama; integratsiyalar soni; kontent o'zgarishlari chastotasi; oyiga qancha ishlab chiqish soati kerakligi; javob berish muddati (ish vaqtida yoki 24/7 SLA); xavfsizlik talablari; infratuzilma turi; zaxira va tiklash talablari. Audit davomida bularning har biri baholanadi va shundan hisob-kitob chiqadi.",
      },
      {
        q: "Xizmatga aniq nimalar kiradi?",
        a: "Shart individual tuziladi, lekin odatiy tarkib: 24/7 uptime monitoring, muntazam zaxira nusxa, xavfsizlik yangilanishlari, SSL va domen boshqaruvi, tezlikni kuzatish, kontent o'zgarishlari, xatolarni tuzatish va oylik hisobot. Kengaytirilgan shartga yangi funksiyalar qo'shish uchun ishlab chiqish soatlari ham kiritiladi.",
      },
      {
        q: "Saytimni boshqa kompaniya qurgan — olasizmi?",
        a: "Ha, bu bizda odatiy holat. Avval texnik audit o'tkazamiz: kod holati, xavfsizlik va hujjatlar tekshiriladi. Agar tizim juda eskirgan bo'lsa, buni ochiq aytamiz va qo'llab-quvvatlash o'rniga yangilash foydaliroq ekanini asoslab beramiz.",
      },
      {
        q: "Shartnomani istalgan vaqtda to'xtatsam bo'ladimi?",
        a: "Ha. Oylik shartnoma bir oylik ogohlantirish bilan to'xtatiladi. SLA shartnomasi odatda yillik bo'ladi — uning shartlari alohida kelishiladi. To'xtatilganda barcha kirish huquqlari va hujjatlar sizda qoladi.",
      },
      {
        q: "Hosting va domen to'lovi kiradimi?",
        a: "Yo'q, ular provayderga to'g'ridan-to'g'ri to'lanadi. Biz faqat texnik boshqaruvni o'z zimmamizga olamiz: sozlash, yangilash, muammolarni hal qilish. Qaysi hosting tejamkorroq ekanini ham maslahat beramiz.",
      },
      {
        q: "Shoshilinch muammoda qancha vaqtda javob berasiz?",
        a: "Bazaviy va Kengaytirilgan shartlarda ish vaqtida javob beramiz, kritik nosozliklarga esa imkon qadar tez. Aniq kafolatlangan muddat faqat SLA shartnomasida yoziladi — masalan, «kritik nosozlikka 1 soat ichida javob, 4 soat ichida tuzatish».",
      },
      {
        q: "Yangi funksiya qo'shish ham kiradimi?",
        a: "Bazaviy shartda faqat kichik o'zgarishlar. Kengaytirilgan shartda esa oyiga kelishilgan miqdordagi ishlab chiqish soatlari bo'ladi — ulardan yangi sahifa, bo'lim yoki funksiya uchun foydalanasiz. Ishlatilmagan soatlar shartga qarab keyingi oyga o'tishi mumkin.",
      },
      {
        q: "Bepul audit haqiqatan bepulmi?",
        a: "Ha. Audit natijasi — topilgan muammolar ro'yxati va tavsiyalar — sizga hech qanday majburiyatsiz beriladi. Biz bilan ishlash yoki ishlamaslikni shundan keyin hal qilasiz.",
      },
    ],
  },
  cta: {
    h: "Tizimingizni tekshirib ko'ramizmi?",
    p: "Bepul texnik auditda saytingiz yoki tizimingizning holatini tekshiramiz, xavfli joylarni ko'rsatamiz va aniq oylik hisob-kitob beramiz. Majburiyat yo'q.",
    button: "Bepul audit so'rash",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Техническая поддержка сайтов и систем",
    description:
      "Ежемесячная техническая поддержка сайтов, приложений и внутренних систем: мониторинг, резервные копии, обновления, безопасность и правки контента. Цена индивидуальная.",
  },
  hero: {
    eyebrow: "Техническая поддержка",
    h1: "Техническая поддержка сайтов и систем",
    lead:
      "Работающий сайт — не значит, что за ним можно не следить. Необновляемая система ломается, данные без резервных копий теряются, а медленный сайт теряет клиентов. Мы за этим следим и предотвращаем проблемы.",
    ctaPrimary: "Запросить расчёт",
    ctaSecondary: "Посмотреть уровни",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Берём и системы, созданные другими",
      "Ежемесячные условия, прекращение в любой момент",
    ],
  },
  intro: {
    h: "Что такое техническая поддержка и зачем она нужна?",
    p: [
      "После сдачи сайта или системы работа не заканчивается. Браузеры обновляются, находятся уязвимости, меняются настройки хостинга, устаревает контент. Оставленный без присмотра сайт за год замедляется, ломается на мобильных или подвергается атаке — и обычно выясняется это в самый неудобный момент.",
      "Техническая поддержка — это не «позвонить, когда что-то сломалось». Это постоянное наблюдение: работает ли сайт, какая у него скорость, делаются ли резервные копии, установлены ли обновления безопасности, есть ли ошибки. Большая часть проблем закрывается до того, как их заметит клиент.",
      "Innosoft Systems берёт на поддержку как свои проекты, так и системы, созданные другими командами. Во втором случае сначала проводим технический аудит: проверяем состояние кода, безопасность, скорость и документацию — и только после этого согласуем условия и цену.",
    ],
  },
  definition: {
    term: "Что такое техническая поддержка?",
    text:
      "Техническая поддержка — постоянное наблюдение, обновление, резервное копирование и устранение неполадок, обеспечивающие бесперебойную, безопасную и быструю работу сайта или системы.",
  },
  quickWins: {
    eyebrow: "Что может входить",
    h: "Что может входить в услугу",
    sub: "Из этого списка выбираем нужное именно вам — условия составляются индивидуально:",
    items: [
      "Мониторинг доступности 24/7 (uptime)",
      "Ежедневные резервные копии и восстановление",
      "Обновления безопасности и защита",
      "Мониторинг и оптимизация скорости",
      "Правки контента (тексты, изображения, цены)",
      "Добавление новых страниц и разделов",
      "Исправление ошибок и устранение сбоев",
      "Управление доменом и хостингом, продление SSL",
      "Очистка и оптимизация базы данных",
      "Ежемесячный отчёт: что сделано и что отслеживалось",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Проекты, которые мы поддерживаем",
    sub: "Проекты клиентов, оставшихся с нами после запуска.",
    cta: "Все проекты",
    slugs: ["mountain-and-sea", "logistatrans-app", "global-building-group"],
  },
  benefits: {
    eyebrow: "Зачем нужна",
    h: "От чего убережёт поддержка",
    sub: "Большая часть расходов уходит на проблемы, которые можно было предотвратить.",
    items: [
      {
        t: "Сайт не падает",
        d: "Мониторинг доступности фиксирует падение за считаные минуты. О проблеме первыми узнаём мы, а не вы, и сразу устраняем её.",
      },
      {
        t: "Данные не теряются",
        d: "Регулярные резервные копии — самая дешёвая страховка. При сбое сервера или ошибочном удалении система восстанавливается за несколько часов.",
      },
      {
        t: "Безопасность под контролем",
        d: "Уязвимости в необновлённых библиотеках — открытая дверь для взлома. Обновления устанавливаются регулярно.",
      },
      {
        t: "Скорость не падает",
        d: "Со временем накапливаются изображения, растёт база, сайт замедляется. Это бьёт и по конверсии, и по позициям в Google.",
      },
      {
        t: "Контент остаётся актуальным",
        d: "При изменении цены, акции или сотрудника ждать не нужно — правки вносим в согласованный срок.",
      },
      {
        t: "Вы не зависите от одного человека",
        d: "Даже если разработчик, создавший проект, ушёл, система не остаётся без присмотра: документация у нас, а команда подстрахует.",
      },
    ],
  },
  audience: {
    eyebrow: "Кому нужна",
    h: "Кому необходима поддержка",
    sub: "Все случаи, где сайт или система важны для бизнеса.",
    items: [
      {
        t: "Тем, у кого продажи идут через сайт",
        d: "День простоя интернет-магазина или сайта заявок — это напрямую потерянные деньги.",
      },
      {
        t: "Компаниям без IT-отдела",
        d: "Сайт есть, а следить за ним некому. Каждый раз приходится искать нового разработчика.",
      },
      {
        t: "Пользователям внутренних систем",
        d: "Если CRM, ERP или админ-панель встанут, целый отдел не сможет работать.",
      },
      {
        t: "Тем, от кого ушёл разработчик",
        d: "Неизвестно, кто создавал систему, документации нет. Мы проводим аудит и берём поддержку на себя.",
      },
      {
        t: "Владельцам мобильных приложений",
        d: "iOS и Android обновляются ежегодно — без регулярных обновлений приложение могут удалить из стора.",
      },
      {
        t: "Тем, кто регулярно публикует контент",
        d: "Новости, проекты и товары добавляются постоянно, но своего человека для этого нет.",
      },
    ],
  },
  pricing: {
    eyebrow: "Уровни обслуживания",
    h: "Три уровня поддержки",
    sub: "Цена считается для каждой системы отдельно — ниже показано, чем уровни отличаются друг от друга.",
    note:
      "Точная цена называется после бесплатного технического аудита. В ходе аудита проверяются текущее состояние системы, качество кода, уровень безопасности и нагрузка — после этого составляются ежемесячные условия. Договор обычно ежемесячный и прекращается с уведомлением за месяц. Оплата хостинга и домена идёт провайдеру напрямую.",
    tiers: [
      {
        name: "Базовый",
        tagline: "Мониторинг и стабильность",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Сайтам и системам с редко меняющимся контентом",
        cta: "Запросить расчёт",
        features: [
          "Мониторинг доступности 24/7 (uptime)",
          "Регулярные резервные копии и возможность восстановления",
          "Обновления безопасности и продление SSL",
          "Технические вопросы по хостингу и домену",
          "Исправление небольших ошибок",
          "Согласованный ежемесячный объём правок контента",
          "Ежемесячный отчёт",
          "Ответ на обращения в рабочее время",
        ],
      },
      {
        name: "Расширенный",
        tagline: "Поддержка и развитие",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Активно работающим сайтам, магазинам и внутренним системам",
        cta: "Запросить расчёт",
        featured: true,
        features: [
          "Все возможности Базового",
          "Согласованное количество часов разработки в месяц",
          "Добавление новых страниц, разделов и функций",
          "Регулярный замер и оптимизация скорости",
          "Очистка и оптимизация базы данных",
          "Настройка аналитики и отслеживания конверсий",
          "Приоритетная очередь обращений",
          "Ежеквартальный технический аудит и рекомендации",
        ],
      },
      {
        name: "SLA",
        tagline: "Гарантированное время реакции",
        price: "По договору",
        priceNote: "",
        term: "Годовой договор",
        best: "Системам, простой которых обходится дорого (магазин, ERP, приложение)",
        cta: "Запросить предложение",
        features: [
          "Все возможности Расширенного",
          "Письменный SLA: гарантированные сроки реакции и устранения",
          "Поддержка вне рабочего времени и в выходные",
          "Резервная инфраструктура и план быстрого восстановления",
          "Аудит безопасности и контроль прав доступа",
          "Персональный технический менеджер",
          "Постоянный мониторинг работы под нагрузкой",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Факторы цены",
    h: "Какие факторы влияют на цену",
    sub: "Расчёт строится на этих факторах — каждый из них оценивается в ходе аудита.",
    items: [
      "Тип и объём системы: простой сайт, интернет-магазин, ERP или мобильное приложение",
      "Состояние кода: кто создавал, есть ли документация, насколько современны технологии",
      "Посещаемость и нагрузка: сколько пользователей в день, какие пиковые периоды",
      "Количество интеграций: оплата, 1С, CRM, SMS, карты и другие",
      "Частота изменений контента: сколько раз в месяц и в каком объёме",
      "Часы разработки: нужны ли новые функции или только поддержка",
      "Время реакции: достаточно рабочего времени или нужен SLA 24/7",
      "Требования к безопасности: есть ли персональные, платёжные или медицинские данные",
      "Инфраструктура: облако, ваш сервер или несколько сред (тест/прод)",
      "Требования к резервированию и восстановлению: как быстро нужно восстановиться",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как начинается сотрудничество",
    sub: "От аудита до договора обычно проходит неделя.",
    steps: [
      {
        t: "Бесплатный технический аудит",
        time: "2–5 дней",
        d: "Проверяем систему: состояние кода, безопасность, скорость, резервные копии и документацию. Выдаём список найденных проблем.",
      },
      {
        t: "Определение условий",
        time: "1–2 дня",
        d: "На основе перечисленных факторов письменно согласуем состав работ и сроки реакции. Точная ежемесячная сумма называется здесь.",
      },
      {
        t: "Приём системы",
        time: "3–7 дней",
        d: "Передаются доступы, код и документация. Настраиваются мониторинг и система резервного копирования.",
      },
      {
        t: "Первые исправления",
        time: "1–2 недели",
        d: "Критичные проблемы из аудита (безопасность, отсутствие резервных копий, скорость) закрываются в первую очередь.",
      },
      {
        t: "Постоянное обслуживание",
        time: "постоянно",
        d: "Наблюдение, обновления и работа по обращениям. В конце каждого месяца вы получаете отчёт о проделанном.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о технической поддержке.",
    items: [
      {
        q: "Почему цена не указана на странице?",
        a: "Потому что поддержка — не универсальный пакет. Объём работ для простого сайта-визитки и для магазина с тысячами заказов в день отличается в десятки раз. Мы не хотим назвать примерную цифру, а потом её поднять, — поэтому сначала проводим бесплатный аудит и называем точную сумму.",
      },
      {
        q: "Какие факторы влияют на цену?",
        a: "Основные: тип и объём системы; состояние кода и документации; посещаемость и нагрузка; количество интеграций; частота изменений контента; сколько часов разработки нужно в месяц; время реакции (рабочее время или SLA 24/7); требования к безопасности; тип инфраструктуры; требования к резервированию и восстановлению. Каждый из них оценивается в ходе аудита, и из этого складывается расчёт.",
      },
      {
        q: "Что конкретно входит в услугу?",
        a: "Состав индивидуальный, но типовой набор такой: мониторинг доступности 24/7, регулярные резервные копии, обновления безопасности, управление SSL и доменом, контроль скорости, правки контента, исправление ошибок и ежемесячный отчёт. В расширенные условия добавляются часы разработки для новых функций.",
      },
      {
        q: "Мой сайт делала другая компания — возьмёте?",
        a: "Да, это для нас обычная ситуация. Сначала проводим технический аудит: проверяем состояние кода, безопасность и документацию. Если система сильно устарела, честно скажем об этом и обоснуем, что выгоднее обновление, а не поддержка.",
      },
      {
        q: "Можно прекратить договор в любой момент?",
        a: "Да. Ежемесячный договор прекращается с уведомлением за месяц. Договор SLA обычно годовой — его условия согласуются отдельно. При прекращении все доступы и документация остаются у вас.",
      },
      {
        q: "Входит ли оплата хостинга и домена?",
        a: "Нет, они оплачиваются провайдеру напрямую. Мы берём на себя только техническое управление: настройку, обновление, решение проблем. Также подскажем, какой хостинг экономичнее.",
      },
      {
        q: "Как быстро вы реагируете на срочную проблему?",
        a: "В Базовых и Расширенных условиях отвечаем в рабочее время, на критичные сбои — максимально быстро. Конкретные гарантированные сроки фиксируются только в договоре SLA — например, «реакция на критичный сбой в течение 1 часа, устранение в течение 4 часов».",
      },
      {
        q: "Входит ли добавление новых функций?",
        a: "В Базовых условиях — только небольшие правки. В Расширенных предусмотрено согласованное количество часов разработки в месяц, которые вы используете на новые страницы, разделы или функции. Неизрасходованные часы, в зависимости от условий, могут переноситься на следующий месяц.",
      },
      {
        q: "Аудит действительно бесплатный?",
        a: "Да. Результат аудита — список найденных проблем и рекомендации — передаётся вам без каких-либо обязательств. Работать с нами или нет, решаете вы уже после этого.",
      },
    ],
  },
  cta: {
    h: "Проверим вашу систему?",
    p: "На бесплатном техническом аудите проверим состояние сайта или системы, покажем уязвимые места и дадим точный ежемесячный расчёт. Без обязательств.",
    button: "Запросить бесплатный аудит",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Technical support for websites and systems",
    description:
      "Monthly technical support for websites, apps and internal systems: monitoring, backups, updates, security and content changes. Pricing is individual — the factors are on this page.",
  },
  hero: {
    eyebrow: "Technical support",
    h1: "Technical support for websites and systems",
    lead:
      "A website that works today is not one that can be left alone. Un-updated systems break, data without backups is lost and a slow site loses customers. We watch for that and head it off.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "See the levels",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "We also take on systems built by others",
      "Monthly terms, cancellable any time",
    ],
  },
  intro: {
    h: "What is technical support and why do you need it?",
    p: [
      "Work does not end when a website or system is delivered. Browsers update, vulnerabilities surface, hosting settings change and content goes stale. Left unattended, a site slows down within a year, breaks on mobile or gets attacked — and it usually becomes apparent at the worst possible moment.",
      "Technical support is not 'call someone when it breaks'. It is continuous observation: is the site up, how fast is it, are backups running, are security updates installed, are there errors. Most problems are closed before a customer ever notices.",
      "Innosoft Systems supports both our own projects and systems built by other teams. In the latter case we start with a technical audit: code condition, security, speed and documentation are reviewed — only then are terms and pricing agreed.",
    ],
  },
  definition: {
    term: "What is technical support?",
    text:
      "Technical support is the ongoing monitoring, updating, backup and troubleshooting that keeps a website or system running reliably, securely and quickly.",
  },
  quickWins: {
    eyebrow: "What it can include",
    h: "What the service can include",
    sub: "We select what you actually need from this list — terms are built individually:",
    items: [
      "24/7 uptime monitoring",
      "Daily backups and restore capability",
      "Security updates and hardening",
      "Speed monitoring and optimisation",
      "Content changes (text, images, prices)",
      "Adding new pages or sections",
      "Bug fixes and incident resolution",
      "Domain and hosting management, SSL renewal",
      "Database cleanup and optimisation",
      "A monthly report of what was done and watched",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Projects we support",
    sub: "Projects from clients who stayed with us after launch.",
    cta: "All projects",
    slugs: ["mountain-and-sea", "logistatrans-app", "global-building-group"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What support protects you from",
    sub: "Most emergency spending goes on problems that could have been prevented.",
    items: [
      {
        t: "The site stays up",
        d: "Uptime monitoring catches an outage within minutes. We find out first, not you, and fix it immediately.",
      },
      {
        t: "Data is not lost",
        d: "Regular backups are the cheapest insurance there is. After a server failure or accidental deletion the system is restored within hours.",
      },
      {
        t: "Security stays controlled",
        d: "Vulnerabilities in un-updated libraries are an open door. Updates are applied on a regular schedule.",
      },
      {
        t: "Speed does not degrade",
        d: "Over time images pile up and the database grows, and the site slows. That hits both conversion and Google rankings.",
      },
      {
        t: "Content stays current",
        d: "When a price, promotion or team member changes there is no waiting — we make the change within the agreed window.",
      },
      {
        t: "You do not depend on one person",
        d: "Even if the original developer leaves, the system is not orphaned: we hold the documentation and the team covers.",
      },
    ],
  },
  audience: {
    eyebrow: "Who needs it",
    h: "Who technical support is essential for",
    sub: "Any case where the website or system matters to the business.",
    items: [
      {
        t: "Businesses selling through the site",
        d: "A day of downtime on an online store or enquiry site is money lost directly.",
      },
      {
        t: "Companies without an IT department",
        d: "The website exists but nobody looks after it. Every issue means finding a new developer.",
      },
      {
        t: "Users of internal systems",
        d: "If a CRM, ERP or admin panel goes down, an entire department stops working.",
      },
      {
        t: "Those whose developer left",
        d: "Nobody knows who built the system and there is no documentation. We audit it and take over support.",
      },
      {
        t: "Mobile app owners",
        d: "iOS and Android update annually — without regular maintenance an app can be removed from the store.",
      },
      {
        t: "Teams publishing regularly",
        d: "News, projects and products are added constantly but nobody in-house does it.",
      },
    ],
  },
  pricing: {
    eyebrow: "Service levels",
    h: "Three levels of support",
    sub: "Pricing is calculated per system — below is how the levels differ from one another.",
    note:
      "An exact price is given after a free technical audit. The audit reviews your system's current condition, code quality, security posture and load — and the monthly terms follow from that. Agreements are usually monthly and end with a month's notice. Hosting and domain fees are paid to the provider directly.",
    tiers: [
      {
        name: "Basic",
        tagline: "Monitoring and stability",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "Sites and systems whose content changes rarely",
        cta: "Request a quote",
        features: [
          "24/7 uptime monitoring",
          "Regular backups with restore capability",
          "Security updates and SSL renewal",
          "Hosting and domain technical matters",
          "Fixing minor errors",
          "An agreed monthly volume of content changes",
          "A monthly report",
          "Responses to requests during business hours",
        ],
      },
      {
        name: "Extended",
        tagline: "Support plus development",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "Actively used sites, stores and internal systems",
        cta: "Request a quote",
        featured: true,
        features: [
          "Everything in Basic",
          "An agreed number of development hours per month",
          "Adding new pages, sections and features",
          "Regular speed measurement and optimisation",
          "Database cleanup and optimisation",
          "Analytics and conversion tracking setup",
          "Priority queue for your requests",
          "Quarterly technical audit and recommendations",
        ],
      },
      {
        name: "SLA",
        tagline: "Guaranteed response times",
        price: "On request",
        priceNote: "",
        term: "Annual agreement",
        best: "Systems where downtime is expensive (stores, ERP, apps)",
        cta: "Request a quote",
        features: [
          "Everything in Extended",
          "A written SLA with guaranteed response and resolution times",
          "Support outside business hours and at weekends",
          "Standby infrastructure and a rapid recovery plan",
          "Security audit and access rights control",
          "A dedicated technical manager",
          "Continuous monitoring of performance under load",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Pricing factors",
    h: "What affects the price",
    sub: "The quote is built from these factors — each is assessed during the audit.",
    items: [
      "System type and size: a simple site, online store, ERP or mobile app",
      "Code condition: who built it, whether it is documented, how current the stack is",
      "Traffic and load: daily users and peak periods",
      "Number of integrations: payments, 1C, CRM, SMS, maps and others",
      "Frequency of content changes: how often and in what volume",
      "Development hours: whether new features are needed or support alone",
      "Response times: business hours or a 24/7 SLA",
      "Security requirements: personal, payment or medical data involved",
      "Infrastructure: cloud, your own server, or multiple environments (test/prod)",
      "Backup and recovery requirements: how quickly you must be restored",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How the engagement starts",
    sub: "From audit to agreement is usually a week.",
    steps: [
      {
        t: "Free technical audit",
        time: "2–5 days",
        d: "We review the system: code condition, security, speed, backups and documentation, and give you a list of what we found.",
      },
      {
        t: "Agreeing terms",
        time: "1–2 days",
        d: "Based on the factors above we agree in writing what is covered and what response times apply. The exact monthly figure is given here.",
      },
      {
        t: "Taking over the system",
        time: "3–7 days",
        d: "Access, code and documentation are handed over. Monitoring and backups are configured.",
      },
      {
        t: "First fixes",
        time: "1–2 weeks",
        d: "The critical findings from the audit (security, missing backups, speed) are closed first.",
      },
      {
        t: "Ongoing service",
        time: "ongoing",
        d: "Monitoring, updates and work on requests. At the end of each month you receive a report of what was done.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about technical support.",
    items: [
      {
        q: "Why is no price listed on the page?",
        a: "Because support is not a universal package. The workload for a simple business-card site and for a store taking thousands of orders a day differs by an order of magnitude. We would rather not quote a rough number and then raise it — so we run a free audit first and give an exact figure.",
      },
      {
        q: "What affects the price?",
        a: "The main factors: system type and size; code condition and documentation; traffic and load; number of integrations; how often content changes; how many development hours are needed each month; response times (business hours or a 24/7 SLA); security requirements; infrastructure type; and backup and recovery requirements. Each is assessed during the audit and the quote follows from that.",
      },
      {
        q: "What exactly is included?",
        a: "Terms are individual, but the typical set is: 24/7 uptime monitoring, regular backups, security updates, SSL and domain management, speed monitoring, content changes, bug fixes and a monthly report. Extended terms add development hours for new functionality.",
      },
      {
        q: "Another company built my site — will you take it on?",
        a: "Yes, that is routine for us. We start with a technical audit of code condition, security and documentation. If the system is badly outdated we say so plainly and explain why replacing it is better value than supporting it.",
      },
      {
        q: "Can I cancel at any time?",
        a: "Yes. Monthly agreements end with a month's notice. SLA agreements are usually annual with terms agreed separately. On termination all access and documentation remain with you.",
      },
      {
        q: "Are hosting and domain fees included?",
        a: "No, those are paid to the provider directly. We take on the technical management only: configuration, updates and problem solving. We will also advise which hosting is more economical.",
      },
      {
        q: "How quickly do you respond to an urgent problem?",
        a: "On Basic and Extended terms we respond during business hours and treat critical incidents as fast as possible. Specific guaranteed times are written only into an SLA agreement — for example, 'response to a critical incident within 1 hour, resolution within 4 hours'.",
      },
      {
        q: "Does it include adding new features?",
        a: "Basic terms cover minor changes only. Extended terms include an agreed number of development hours per month, which you spend on new pages, sections or features. Depending on the terms, unused hours may carry into the following month.",
      },
      {
        q: "Is the audit genuinely free?",
        a: "Yes. The audit output — a list of findings and recommendations — is given to you with no obligation. Whether to work with us is your decision afterwards.",
      },
    ],
  },
  cta: {
    h: "Shall we review your system?",
    p: "In a free technical audit we assess your site or system, show you the weak points and give an exact monthly quote. No obligation.",
    button: "Request a free audit",
    secondary: "Message us on Telegram",
  },
};

export const TECH_SUPPORT: Record<Locale, ServiceContent> = { uz, ru, en };
