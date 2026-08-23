import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Veb-ilova" xizmat sahifasi.
 * SEO: "veb ilova yaratish", "web application", "shaxsiy kabinet",
 * "onlayn platforma", "SaaS ilova", "brauzerda ishlaydigan dastur",
 * "veb ilova narxi".
 */

const uz: ServiceContent = {
  meta: {
    title: "Veb-ilova yaratish — narxi 25 mln so'mdan",
    description:
      "Brauzerda ishlaydigan veb-ilova yaratish 25 mln so'mdan: shaxsiy kabinet, platforma, onlayn xizmat. To'liq versiya — 50 mln so'm. O'rnatish shart emas, istalgan qurilmadan kirish.",
  },
  hero: {
    eyebrow: "Veb-ilova / Onlayn platforma",
    h1: "Veb-ilova yaratish — 25 mln so'mdan",
    lead:
      "Veb-ilova — brauzerda ishlaydigan to'laqonli dastur. Xodim yoki mijoz hech narsa o'rnatmaydi: havolani ochadi, tizimga kiradi va ishlaydi — telefon, planshet yoki kompyuterdan, qayerda bo'lishidan qat'i nazar.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "O'rnatish talab qilinmaydi",
      "Kod va ma'lumot to'liq sizniki",
    ],
  },
  intro: {
    h: "Veb-ilova nima va u saytdan nimasi bilan farq qiladi?",
    p: [
      "Sayt asosan ma'lumot ko'rsatadi: siz o'qiysiz, rasm ko'rasiz, ariza qoldirasiz. Veb-ilova esa ish bajaradi: foydalanuvchi tizimga kiradi, ma'lumot yaratadi va o'zgartiradi, hisob-kitob qiladi, hujjat chiqaradi, boshqa foydalanuvchilar bilan o'zaro ishlaydi. Ya'ni bu — brauzerda ochiladigan dastur.",
      "Kompyuterga o'rnatiladigan dasturdan farqi katta: veb-ilovani yangilash uchun xodimlarning kompyuteriga bormaysiz, versiyalar chalkashmaydi, ma'lumot bitta joyda saqlanadi va istalgan qurilmadan kirish mumkin. Uzoq filialdagi xodim ham, uydagi mijoz ham bir xil tizimda ishlaydi.",
      "Innosoft Systems veb-ilovani API asosida quradi. Bu shuni anglatadiki, keyinchalik mobil ilova qo'shmoqchi bo'lsangiz, u mavjud tizim ustiga qo'yiladi — ma'lumotlar bazasi bitta bo'lib qoladi va hech narsa qayta yozilmaydi.",
    ],
  },
  definition: {
    term: "Veb-ilova nima?",
    text:
      "Veb-ilova — brauzerda ishlaydigan, foydalanuvchi tizimga kirib ma'lumot yaratadigan va u bilan ishlaydigan to'laqonli dastur; kompyuterga o'rnatish talab qilinmaydi.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Veb-ilovaning afzalliklari",
    sub: "Nima uchun kompaniyalar o'rnatiladigan dasturdan brauzerga o'tadi:",
    items: [
      "Hech narsa o'rnatilmaydi",
      "Istalgan qurilmadan kirish mumkin",
      "Yangilanish hamma uchun bir vaqtda",
      "Ma'lumot bitta joyda saqlanadi",
      "Filiallar bitta tizimda ishlaydi",
      "Windows/Mac farqi yo'q",
      "Kirish huquqlari markazdan boshqariladi",
      "Zaxira nusxa avtomatik",
      "Keyinchalik mobil ilova qo'shiladi",
      "Kod va ma'lumot sizniki",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan platformalar",
    sub: "Har bir loyiha noldan: mahsulot mantiqi, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["imtihan", "myyurist-app", "logistatrans-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Veb-ilova nima beradi?",
    sub: "Bu — sayt emas, ish quroli. Quyida u aniq nimani hal qiladi.",
    items: [
      {
        t: "Qayerdan bo'lsa ham ishlash",
        d: "Ofisda, uyda, filialda yoki safarda — brauzer bo'lsa yetarli. Xodim o'z kompyuteriga bog'lanib qolmaydi.",
      },
      {
        t: "Yangilash og'rig'i yo'q",
        d: "Yangi versiya serverga chiqarilishi bilan hammada paydo bo'ladi. «Menda eski versiya» degan muammo tugaydi.",
      },
      {
        t: "Bitta ma'lumot manbasi",
        d: "Hamma bir bazada ishlaydi. Fayllarni pochta orqali yuborish va versiyalarni solishtirish kerak bo'lmaydi.",
      },
      {
        t: "Nazorat markazda",
        d: "Kim nimani ko'radi va o'zgartira oladi — administrator hal qiladi. Xodim ketganda kirish darhol yopiladi.",
      },
      {
        t: "Mijoz uchun qulaylik",
        d: "Shaxsiy kabinet orqali mijoz o'z ma'lumotini o'zi ko'radi — sizga qo'ng'iroq qilish va so'rash kerak bo'lmaydi.",
      },
      {
        t: "Mobil ilovaga tayyor",
        d: "API asosida qurilgani uchun mobil ilova keyinchalik shu tizim ustiga qo'shiladi — noldan qurilmaydi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa vazifalar uchun veb-ilova quriladi",
    sub: "Foydalanuvchi shunchaki o'qimaydi, balki tizim bilan ishlaydigan holatlar.",
    items: [
      {
        t: "Mijozlar uchun shaxsiy kabinet",
        d: "Buyurtmalar, to'lovlar, hujjatlar va murojaatlar — mijoz o'zi ko'radi va boshqaradi.",
      },
      {
        t: "Dilerlar va hamkorlar portali",
        d: "Individual narx ro'yxati, buyurtma berish, qarzdorlik va hisob-fakturalar.",
      },
      {
        t: "Ta'lim platformalari",
        d: "Kurslar, darslar, testlar, sertifikat va o'qituvchi kabineti.",
      },
      {
        t: "Bron qilish va navbat tizimlari",
        d: "Vaqt tanlash, tasdiqlash, eslatma va band vaqtlar taqvimi.",
      },
      {
        t: "Ichki xizmat portallari",
        d: "Ariza, ta'til, xarid so'rovi, IT yordam — tasdiqlash zanjiri bilan.",
      },
      {
        t: "SaaS va obuna xizmatlari",
        d: "Tariflar, to'lov, foydalanish limitlari va foydalanuvchi analitikasi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Veb-ilova narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Foydalanuvchi soni uchun oylik to'lov olinmaydi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul tahlil va funksiyalar ro'yxati kelishilgandan keyin tasdiqlanadi. To'lov bosqichma-bosqich (sprintlar bo'yicha). Server yoki bulut xarajati alohida to'lanadi.",
    tiers: [
      {
        name: "Start",
        tagline: "Bitta rolli ilova",
        price: "25 000 000",
        priceNote: "so'mdan",
        term: "6–10 hafta",
        best: "Shaxsiy kabinet yoki bitta vazifani yopadigan platforma",
        cta: "Start'ni tanlash",
        features: [
          "Vazifa tahlili va texnik topshiriq",
          "Foydalanuvchi ro'yxatdan o'tishi va autentifikatsiya",
          "Asosiy funksional: ma'lumot yaratish, tahrirlash, qidiruv, filtr",
          "Bitta rol turi (masalan, faqat mijoz kabineti)",
          "Admin panel: foydalanuvchilar va kontent",
          "Hujjat yoki hisobotni yuklab olish",
          "Telegram yoki email orqali bildirishnoma",
          "Barcha qurilmalarga moslashuv",
          "Domen, hosting va SSL sozlash",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Platforma",
        tagline: "Ko'p rolli tizim",
        price: "50 000 000",
        priceNote: "so'm",
        term: "3–5 oy",
        best: "Bir necha turdagi foydalanuvchi va to'lov bilan ishlaydigan platforma",
        cta: "Platforma'ni tanlash",
        featured: true,
        features: [
          "Barcha Start imkoniyatlari",
          "Bir necha rol: mijoz, xodim, menejer, administrator",
          "Onlayn to'lov va obuna (Payme, Click, karta)",
          "Tasdiqlash zanjirlari va avtomatik qoidalar",
          "Fayl va hujjatlar arxivi",
          "Tashqi tizimlar bilan integratsiya (1C, CRM, SMS, xarita)",
          "Kengaytirilgan analitika va hisobotlar",
          "Ko'p tillilik (o'zbek / rus / ingliz)",
          "PWA: telefonga o'rnatiladigan va oflayn ishlaydigan rejim",
          "Yuklama uchun infratuzilma (monitoring, zaxira nusxa, CI/CD)",
          "Texnik hujjatlar va kodni topshirish",
          "O'qitish va 6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Yuqori yuklama, mobil ilova va murakkab integratsiyali loyihalar",
        cta: "Taklif so'rash",
        features: [
          "Mobil ilova (iOS / Android) va veb bitta API'da",
          "Mikroservis arxitekturasi va yuqori yuklamaga tayyorlash",
          "Real vaqtda ishlash (chat, bildirishnoma, jonli yangilanish)",
          "Sun'iy intellekt modullari va tavsiya tizimi",
          "Ko'p mamlakat, ko'p valyuta va ko'p tashkilot",
          "Xavfsizlik auditi, audit jurnali va SSO",
          "On-premise o'rnatish imkoniyati",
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
      "Ma'lumotlar bazasi va API arxitekturasi",
      "Figma'da interfeys dizayni va prototip",
      "Rollar va kirish huquqlari sozlamasi",
      "Xavfsizlik: parol himoyasi, sessiya nazorati, HTTPS",
      "Server yoki bulutga o'rnatish va zaxira nusxa",
      "Tezlikni optimallashtirish va monitoring",
      "Foydalanuvchilar uchun qo'llanma va o'qitish",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Veb-ilova qanday quriladi",
    sub: "Sprintlar bo'yicha ishlaymiz — har 2 haftada ishlaydigan natijani ko'rasiz.",
    steps: [
      {
        t: "Vazifa tahlili",
        time: "1–2 hafta",
        d: "Foydalanuvchilar kim, ular qanday vazifani hal qiladi va tizim nimani yopishi kerakligini aniqlaymiz.",
      },
      {
        t: "Texnik topshiriq",
        time: "3–7 kun",
        d: "Rollar, ekranlar, funksiyalar va integratsiyalar yozma tasdiqlanadi. Narx va muddat shunga bog'lanadi.",
      },
      {
        t: "Dizayn va prototip",
        time: "2–4 hafta",
        d: "Figma'da interaktiv prototip. Foydalanuvchilar sinab ko'radi — noqulaylik kod yozilmasdan tuzatiladi.",
      },
      {
        t: "Sprintlar bo'yicha dasturlash",
        time: "1–4 oy",
        d: "Har 2 haftada ishlaydigan versiya. Integratsiyalar va to'lov tizimlari ulanadi.",
      },
      {
        t: "Sinov",
        time: "1–2 hafta",
        d: "Yuklama, xavfsizlik va barcha rollar bo'yicha stsenariylar tekshiriladi.",
      },
      {
        t: "Ishga tushirish",
        time: "1 hafta",
        d: "Domen ulanadi, monitoring va zaxira nusxa sozlanadi, foydalanuvchilar o'qitiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Veb-ilova bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Veb-ilova yaratish qancha turadi?",
        a: "Bizda narxlar 25 000 000 so'mdan boshlanadi — bu bitta rolli ilova: ro'yxatdan o'tish, asosiy funksional, admin panel va bildirishnomalar. Ko'p rolli platforma (to'lov, tasdiqlash zanjirlari, integratsiyalar, PWA) 50 000 000 so'm turadi. Mobil ilova yoki yuqori yuklama kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Veb-ilova bilan sayt orasida farq nima?",
        a: "Sayt ma'lumot ko'rsatadi, veb-ilova esa ish bajaradi. Saytda siz o'qiysiz va ariza qoldirasiz; ilovada tizimga kirasiz, ma'lumot yaratasiz, hisob-kitob qilasiz va boshqa foydalanuvchilar bilan o'zaro ishlaysiz. Shuning uchun ilova narxi ham, muddati ham kattaroq.",
      },
      {
        q: "Mobil ilova ham kerakmi?",
        a: "Ko'p holatda yo'q. Zamonaviy veb-ilova telefonda mukammal ishlaydi va PWA rejimida telefonga ilova kabi o'rnatiladi. Mobil ilova esa push-bildirishnoma, kamera, GPS yoki oflayn ish zarur bo'lganda mantiqiy. Biz veb-ilovani API asosida quramiz, shuning uchun mobil ilova keyinchalik ustiga qo'shiladi.",
      },
      {
        q: "Ilova necha vaqtda tayyor bo'ladi?",
        a: "Start tarifi 6–10 haftada, Platforma tarifi 3–5 oyda topshiriladi. Sprintlar bo'yicha ishlaganimiz uchun birinchi ishlaydigan versiyani 3–4 hafta ichida ko'ra boshlaysiz.",
      },
      {
        q: "Ma'lumotlar qayerda saqlanadi?",
        a: "Siz tanlaysiz: bizning tavsiya qilgan bulut serverimizda yoki o'z serveringizda. Ikkala holatda ham baza sizga tegishli, zaxira nusxa sozlanadi va kirish huquqlari nazorat qilinadi.",
      },
      {
        q: "Xavfsizlik qanday ta'minlanadi?",
        a: "HTTPS, parollarni shifrlash, sessiya nazorati, rollar bo'yicha kirish cheklovlari va zaxira nusxa standart tarzda kiradi. Enterprise tarifida qo'shimcha xavfsizlik auditi, audit jurnali va SSO mavjud.",
      },
      {
        q: "Foydalanuvchi soni cheklanadimi?",
        a: "Yo'q. Litsenziya modeli bo'lmagani uchun foydalanuvchi soni uchun to'lamaysiz. Faqat server quvvati o'sishi mumkin — bu ham odatda kichik oylik xarajat.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi.",
      },
    ],
  },
  cta: {
    h: "Qanday ilova kerakligini aniqlaymizmi?",
    p: "Bepul konsultatsiyada foydalanuvchilaringizni va vazifani ko'rib chiqamiz, qaysi tarif yetarli ekanini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка веб-приложений — от 25 млн сум",
    description:
      "Разработка веб-приложения от 25 млн сум: личный кабинет, платформа, онлайн-сервис. Полная версия — 50 млн сум. Ничего устанавливать не нужно, доступ с любого устройства.",
  },
  hero: {
    eyebrow: "Веб-приложение / Онлайн-платформа",
    h1: "Разработка веб-приложений — от 25 млн сум",
    lead:
      "Веб-приложение — это полноценная программа, работающая в браузере. Сотруднику или клиенту не нужно ничего устанавливать: открыл ссылку, вошёл в систему и работает — с телефона, планшета или компьютера, откуда угодно.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Установка не требуется",
      "Код и данные полностью ваши",
    ],
  },
  intro: {
    h: "Что такое веб-приложение и чем оно отличается от сайта?",
    p: [
      "Сайт в основном показывает информацию: вы читаете, смотрите изображения, оставляете заявку. Веб-приложение выполняет работу: пользователь входит в систему, создаёт и изменяет данные, делает расчёты, формирует документы, взаимодействует с другими пользователями. То есть это программа, открывающаяся в браузере.",
      "Отличие от программы, устанавливаемой на компьютер, существенное: чтобы обновить веб-приложение, не нужно обходить рабочие места, версии не путаются, данные хранятся в одном месте и вход возможен с любого устройства. Сотрудник в дальнем филиале и клиент из дома работают в одной системе.",
      "Innosoft Systems строит веб-приложения на API. Это значит, что если позже понадобится мобильное приложение, оно надстраивается над существующей системой — база данных остаётся одна и ничего не переписывается.",
    ],
  },
  definition: {
    term: "Что такое веб-приложение?",
    text:
      "Веб-приложение — полноценная программа, работающая в браузере, где пользователь входит в систему и работает с данными; установка на компьютер не требуется.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества веб-приложения",
    sub: "Почему компании уходят от устанавливаемых программ в браузер:",
    items: [
      "Ничего не нужно устанавливать",
      "Доступ с любого устройства",
      "Обновление сразу у всех",
      "Данные хранятся в одном месте",
      "Филиалы работают в одной системе",
      "Нет разницы Windows/Mac",
      "Права доступа управляются централизованно",
      "Резервное копирование автоматическое",
      "Позже добавляется мобильное приложение",
      "Код и данные принадлежат вам",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Платформы, которые мы построили",
    sub: "Каждый проект с нуля: продуктовая логика, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["imtihan", "myyurist-app", "logistatrans-app"],
  },
  benefits: {
    eyebrow: "Зачем нужно",
    h: "Что даёт веб-приложение",
    sub: "Это не сайт, а рабочий инструмент. Ниже — что оно решает конкретно.",
    items: [
      {
        t: "Работа откуда угодно",
        d: "В офисе, дома, в филиале или в поездке — достаточно браузера. Сотрудник не привязан к своему компьютеру.",
      },
      {
        t: "Никакой боли с обновлениями",
        d: "Новая версия появляется у всех сразу после выкладки на сервер. Проблема «у меня старая версия» исчезает.",
      },
      {
        t: "Единый источник данных",
        d: "Все работают в одной базе. Не нужно пересылать файлы по почте и сверять версии.",
      },
      {
        t: "Контроль в центре",
        d: "Кто что видит и может изменить, решает администратор. При уходе сотрудника доступ закрывается мгновенно.",
      },
      {
        t: "Удобство для клиента",
        d: "Через личный кабинет клиент сам видит свои данные — звонить и спрашивать вас не нужно.",
      },
      {
        t: "Готовность к мобильному приложению",
        d: "Так как система построена на API, мобильное приложение позже надстраивается над ней, а не создаётся заново.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Под какие задачи делают веб-приложения",
    sub: "Случаи, когда пользователь не просто читает, а работает с системой.",
    items: [
      {
        t: "Личный кабинет для клиентов",
        d: "Заказы, платежи, документы и обращения — клиент видит и управляет ими сам.",
      },
      {
        t: "Портал дилеров и партнёров",
        d: "Индивидуальные прайс-листы, оформление заказов, задолженность и счета.",
      },
      {
        t: "Образовательные платформы",
        d: "Курсы, уроки, тесты, сертификаты и кабинет преподавателя.",
      },
      {
        t: "Бронирование и запись",
        d: "Выбор времени, подтверждение, напоминания и календарь занятости.",
      },
      {
        t: "Внутренние сервисные порталы",
        d: "Заявки, отпуска, закупки, ИТ-поддержка — с цепочкой согласования.",
      },
      {
        t: "SaaS и подписочные сервисы",
        d: "Тарифы, оплата, лимиты использования и пользовательская аналитика.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость веб-приложения — 3 тарифа",
    sub: "Цены открытые и разовые. Ежемесячная плата за пользователей не берётся.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа и согласования списка функций. Оплата поэтапная (по спринтам). Расходы на сервер или облако оплачиваются отдельно.",
    tiers: [
      {
        name: "Start",
        tagline: "Приложение с одной ролью",
        price: "25 000 000",
        priceNote: "сум",
        term: "6–10 недель",
        best: "Личному кабинету или платформе под одну задачу",
        cta: "Выбрать Start",
        features: [
          "Анализ задачи и техническое задание",
          "Регистрация пользователей и аутентификация",
          "Основной функционал: создание, редактирование, поиск, фильтры",
          "Один тип роли (например, только клиентский кабинет)",
          "Админ-панель: пользователи и контент",
          "Выгрузка документов или отчётов",
          "Уведомления через Telegram или email",
          "Адаптация под все устройства",
          "Настройка домена, хостинга и SSL",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Платформа",
        tagline: "Система с несколькими ролями",
        price: "50 000 000",
        priceNote: "сум",
        term: "3–5 месяцев",
        best: "Платформе с разными типами пользователей и оплатой",
        cta: "Выбрать Платформу",
        featured: true,
        features: [
          "Все возможности Start",
          "Несколько ролей: клиент, сотрудник, менеджер, администратор",
          "Онлайн-оплата и подписки (Payme, Click, карта)",
          "Цепочки согласования и автоматические правила",
          "Архив файлов и документов",
          "Интеграции с внешними системами (1С, CRM, SMS, карты)",
          "Расширенная аналитика и отчёты",
          "Мультиязычность (узбекский / русский / английский)",
          "PWA: установка на телефон и офлайн-режим",
          "Инфраструктура под нагрузку (мониторинг, бэкапы, CI/CD)",
          "Техническая документация и передача кода",
          "Обучение и 6 месяцев технической поддержки",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Проектам с высокой нагрузкой, мобильным приложением и сложными интеграциями",
        cta: "Запросить предложение",
        features: [
          "Мобильное приложение (iOS / Android) и веб на одном API",
          "Микросервисная архитектура и подготовка к нагрузкам",
          "Работа в реальном времени (чат, уведомления, живое обновление)",
          "Модули искусственного интеллекта и рекомендации",
          "Мультистрановость, мультивалютность и мультиорганизация",
          "Аудит безопасности, журнал аудита и SSO",
          "Возможность установки on-premise",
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
      "Проект базы данных и архитектуры API",
      "Дизайн интерфейса и прототип в Figma",
      "Настройка ролей и прав доступа",
      "Безопасность: шифрование паролей, контроль сессий, HTTPS",
      "Установка на сервер или в облако и резервное копирование",
      "Оптимизация скорости и мониторинг",
      "Инструкция для пользователей и обучение",
      "Git-репозиторий и полное владение кодом на вашей стороне",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся веб-приложение",
    sub: "Работаем спринтами — каждые 2 недели вы видите работающий результат.",
    steps: [
      {
        t: "Анализ задачи",
        time: "1–2 недели",
        d: "Определяем, кто пользователи, какие задачи они решают и что должна закрывать система.",
      },
      {
        t: "Техническое задание",
        time: "3–7 дней",
        d: "Роли, экраны, функции и интеграции фиксируются письменно. К этому привязываются цена и срок.",
      },
      {
        t: "Дизайн и прототип",
        time: "2–4 недели",
        d: "Интерактивный прототип в Figma. Пользователи пробуют — неудобства правятся до написания кода.",
      },
      {
        t: "Разработка спринтами",
        time: "1–4 месяца",
        d: "Каждые 2 недели — работающая версия. Подключаются интеграции и платёжные системы.",
      },
      {
        t: "Тестирование",
        time: "1–2 недели",
        d: "Проверяем нагрузку, безопасность и сценарии по всем ролям.",
      },
      {
        t: "Запуск",
        time: "1 неделя",
        d: "Подключаем домен, настраиваем мониторинг и резервное копирование, обучаем пользователей.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о веб-приложениях.",
    items: [
      {
        q: "Сколько стоит разработка веб-приложения?",
        a: "У нас цены начинаются от 25 000 000 сум — это приложение с одной ролью: регистрация, основной функционал, админ-панель и уведомления. Платформа с несколькими ролями (оплата, цепочки согласования, интеграции, PWA) стоит 50 000 000 сум. Для мобильного приложения или высокой нагрузки цена определяется по договору.",
      },
      {
        q: "Чем веб-приложение отличается от сайта?",
        a: "Сайт показывает информацию, веб-приложение выполняет работу. На сайте вы читаете и оставляете заявку; в приложении входите в систему, создаёте данные, считаете и взаимодействуете с другими пользователями. Поэтому и цена, и срок у приложения выше.",
      },
      {
        q: "Нужно ли ещё и мобильное приложение?",
        a: "Чаще всего нет. Современное веб-приложение отлично работает на телефоне и в режиме PWA устанавливается как приложение. Мобильное приложение оправдано, когда нужны push-уведомления, камера, GPS или офлайн-работа. Мы строим веб на API, поэтому мобильное приложение позже надстраивается сверху.",
      },
      {
        q: "За сколько времени будет готово приложение?",
        a: "Тариф Start сдаётся за 6–10 недель, Платформа — за 3–5 месяцев. Поскольку мы работаем спринтами, первую работающую версию вы увидите через 3–4 недели.",
      },
      {
        q: "Где хранятся данные?",
        a: "Выбираете вы: на рекомендованном нами облачном сервере или на собственном. В обоих случаях база принадлежит вам, настраивается резервное копирование и контролируются права доступа.",
      },
      {
        q: "Как обеспечивается безопасность?",
        a: "HTTPS, шифрование паролей, контроль сессий, ограничение доступа по ролям и резервное копирование входят по умолчанию. В тарифе Enterprise доступны дополнительный аудит безопасности, журнал аудита и SSO.",
      },
      {
        q: "Ограничено ли количество пользователей?",
        a: "Нет. Лицензионной модели нет, поэтому за количество пользователей вы не платите. Может вырасти только мощность сервера — обычно это небольшой ежемесячный расход.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, при сдаче весь код, документация и доступы полностью переходят к вам.",
      },
    ],
  },
  cta: {
    h: "Определим, какое приложение вам нужно?",
    p: "На бесплатной консультации разберём ваших пользователей и задачу, скажем, какого тарифа достаточно, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Web application development — from 25M UZS",
    description:
      "Web application development from 25M UZS: client portals, platforms, online services. Full version — 50M UZS. Nothing to install, accessible from any device.",
  },
  hero: {
    eyebrow: "Web application / Online platform",
    h1: "Web application development — from 25M UZS",
    lead:
      "A web application is a full program that runs in the browser. Staff and customers install nothing: they open a link, sign in and work — from a phone, tablet or computer, wherever they are.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "No installation required",
      "Code and data fully yours",
    ],
  },
  intro: {
    h: "What is a web application and how does it differ from a website?",
    p: [
      "A website mostly displays information: you read, look at images and submit an enquiry. A web application does work: users sign in, create and change data, run calculations, generate documents and interact with each other. In other words, it is a program that opens in a browser.",
      "The difference from installed software is significant: updating a web application does not mean visiting every workstation, versions never diverge, data lives in one place and access works from any device. A colleague in a distant branch and a customer at home use the same system.",
      "Innosoft Systems builds web applications on an API. That means if you later need a mobile app, it sits on top of the existing system — the database stays the same and nothing is rewritten.",
    ],
  },
  definition: {
    term: "What is a web application?",
    text:
      "A web application is a full program running in a browser, where users sign in and work with data; no installation on a computer is required.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a web application",
    sub: "Why companies move from installed software to the browser:",
    items: [
      "Nothing to install",
      "Accessible from any device",
      "Updates reach everyone at once",
      "Data lives in one place",
      "Branches work in one system",
      "No Windows/Mac divide",
      "Access rights managed centrally",
      "Backups run automatically",
      "A mobile app can be added later",
      "The code and data are yours",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Platforms we have built",
    sub: "Every project from scratch: product logic, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["imtihan", "myyurist-app", "logistatrans-app"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a web application gives you",
    sub: "This is not a website — it is a working tool. Here is what it solves.",
    items: [
      {
        t: "Work from anywhere",
        d: "Office, home, branch or on the road — a browser is enough. Nobody is tied to one computer.",
      },
      {
        t: "No update pain",
        d: "A new version appears for everyone the moment it is deployed. 'I'm on the old version' stops being a problem.",
      },
      {
        t: "One source of data",
        d: "Everyone works in the same database. No emailing files around or reconciling versions.",
      },
      {
        t: "Central control",
        d: "Who sees and edits what is decided by an administrator. When someone leaves, access closes instantly.",
      },
      {
        t: "Convenience for customers",
        d: "Through a client portal customers see their own data — no need to call and ask you.",
      },
      {
        t: "Ready for a mobile app",
        d: "Because it is built on an API, a mobile app later sits on top rather than being built from scratch.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "What web applications are built for",
    sub: "Cases where users do not just read but actually work with the system.",
    items: [
      {
        t: "Customer portals",
        d: "Orders, payments, documents and requests — customers see and manage them themselves.",
      },
      {
        t: "Dealer and partner portals",
        d: "Individual price lists, ordering, receivables and invoices.",
      },
      {
        t: "Education platforms",
        d: "Courses, lessons, tests, certificates and an instructor portal.",
      },
      {
        t: "Booking and scheduling",
        d: "Time selection, confirmation, reminders and an availability calendar.",
      },
      {
        t: "Internal service portals",
        d: "Requests, leave, purchasing, IT support — with approval chains.",
      },
      {
        t: "SaaS and subscription services",
        d: "Plans, payments, usage limits and product analytics.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Web application price — three plans",
    sub: "Pricing is transparent and one-off. There is no monthly charge per user.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free analysis and once the feature list is agreed. Payment is staged by sprint. Server or cloud costs are paid separately.",
    tiers: [
      {
        name: "Start",
        tagline: "Single-role application",
        price: "25,000,000",
        priceNote: "UZS and up",
        term: "6–10 weeks",
        best: "A client portal or a platform covering one task",
        cta: "Choose Start",
        features: [
          "Task analysis and a technical brief",
          "User registration and authentication",
          "Core functionality: create, edit, search, filter",
          "One role type (for example, a client portal only)",
          "Admin panel: users and content",
          "Document and report export",
          "Telegram or email notifications",
          "Adaptation for every device",
          "Domain, hosting and SSL setup",
          "6 months of technical support",
        ],
      },
      {
        name: "Platform",
        tagline: "Multi-role system",
        price: "50,000,000",
        priceNote: "UZS",
        term: "3–5 months",
        best: "Platforms with several user types and payments",
        cta: "Choose Platform",
        featured: true,
        features: [
          "Everything in Start",
          "Several roles: client, staff, manager, administrator",
          "Online payments and subscriptions (Payme, Click, card)",
          "Approval chains and automated rules",
          "File and document archive",
          "Integrations with external systems (1C, CRM, SMS, maps)",
          "Extended analytics and reporting",
          "Multilingual (Uzbek / Russian / English)",
          "PWA: installable on a phone with offline mode",
          "Infrastructure for load (monitoring, backups, CI/CD)",
          "Technical documentation and code handover",
          "Training and 6 months of technical support",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "High-load projects, mobile apps and complex integrations",
        cta: "Request a quote",
        features: [
          "Mobile app (iOS / Android) and web on one API",
          "Microservice architecture and load readiness",
          "Real-time features (chat, notifications, live updates)",
          "AI modules and recommendations",
          "Multi-country, multi-currency and multi-tenant support",
          "Security audit, audit logging and SSO",
          "Optional on-premise installation",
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
      "Database and API architecture design",
      "Interface design and a prototype in Figma",
      "Roles and access rights configuration",
      "Security: password hashing, session control, HTTPS",
      "Server or cloud deployment with backups",
      "Speed optimisation and monitoring",
      "A user guide and training",
      "A Git repository with full code ownership on your side",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a web application is built",
    sub: "We work in sprints — you see a working result every two weeks.",
    steps: [
      {
        t: "Task analysis",
        time: "1–2 weeks",
        d: "We define who the users are, what jobs they do and what the system must cover.",
      },
      {
        t: "Technical brief",
        time: "3–7 days",
        d: "Roles, screens, features and integrations are confirmed in writing. Price and timeline attach to it.",
      },
      {
        t: "Design and prototype",
        time: "2–4 weeks",
        d: "An interactive prototype in Figma. Users try it, and anything awkward is fixed before code is written.",
      },
      {
        t: "Development in sprints",
        time: "1–4 months",
        d: "A working version every two weeks. Integrations and payment systems are connected.",
      },
      {
        t: "Testing",
        time: "1–2 weeks",
        d: "Load, security and scenarios across every role are verified.",
      },
      {
        t: "Launch",
        time: "1 week",
        d: "We connect the domain, configure monitoring and backups and train your users.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about web applications.",
    items: [
      {
        q: "How much does a web application cost?",
        a: "Our pricing starts at 25,000,000 UZS — a single-role application with registration, core functionality, an admin panel and notifications. A multi-role platform (payments, approval chains, integrations, PWA) costs 50,000,000 UZS. For a mobile app or high load the price is agreed per project.",
      },
      {
        q: "How does a web application differ from a website?",
        a: "A website shows information; a web application does work. On a site you read and submit an enquiry; in an application you sign in, create data, calculate and interact with other users. That is why both price and timeline are higher.",
      },
      {
        q: "Do we also need a mobile app?",
        a: "Usually not. A modern web application works beautifully on a phone and, as a PWA, installs like an app. A mobile app makes sense when you need push notifications, camera, GPS or offline work. Because we build on an API, a mobile app can be added on top later.",
      },
      {
        q: "How long does it take?",
        a: "The Start plan is delivered in 6–10 weeks and the Platform plan in 3–5 months. Because we work in sprints, you see the first working version after three to four weeks.",
      },
      {
        q: "Where is the data stored?",
        a: "You choose: on a cloud server we recommend or on your own. In both cases the database is yours, backups are configured and access rights are controlled.",
      },
      {
        q: "How is security handled?",
        a: "HTTPS, password hashing, session control, role-based access restrictions and backups are included by default. The Enterprise plan adds a security audit, audit logging and SSO.",
      },
      {
        q: "Is the number of users limited?",
        a: "No. There is no licensing model, so you do not pay per user. Only server capacity may need to grow, which is usually a small monthly cost.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository, and on delivery all code, documentation and access transfer fully to you.",
      },
    ],
  },
  cta: {
    h: "Shall we work out which application you need?",
    p: "In a free consultation we review your users and the task, tell you which plan is enough and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const WEB_APPS: Record<Locale, ServiceContent> = { uz, ru, en };
