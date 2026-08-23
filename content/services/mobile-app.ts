import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Mobil ilova" xizmat sahifasi.
 * SEO: "mobil ilova yaratish", "ilova yasash", "android ios ilova",
 * "mobil ilova narxi", "React Native", "Play Market'ga chiqarish".
 *
 * Muhim sotuv nuqtasi (user tanlovi): bitta narx — iOS + Android.
 */

const uz: ServiceContent = {
  meta: {
    title: "Mobil ilova yaratish — iOS va Android 45 mln so'mdan",
    description:
      "Mobil ilova yaratish 45 mln so'mdan — iOS va Android bitta narxda. Bitta koddan ikkala platforma, App Store va Play Market'ga chiqarish. To'liq versiya — 90 mln so'm.",
  },
  hero: {
    eyebrow: "Mobil ilova / iOS va Android",
    h1: "Mobil ilova yaratish — 45 mln so'mdan",
    lead:
      "Ikkita alohida ilova narxiga emas — bittasiga. Biz React Native'da quramiz: bitta koddan iOS va Android chiqadi, ikkalasi ham bir xil ishlaydi, yangilanish esa ikkala platformaga bir vaqtda yetadi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "iOS + Android bitta narxda",
      "Store'larga chiqarish biz zimmamizda",
    ],
  },
  intro: {
    h: "Mobil ilova nima uchun kerak va u qanday quriladi?",
    p: [
      "Mobil ilova saytdan ikki narsa bilan farq qiladi: u telefon ekranida doim ko'rinib turadi va push-bildirishnoma yubora oladi. Ya'ni mijoz sizni qidirmaydi — siz uni o'zingiz eslatasiz. Bundan tashqari, ilova kamera, GPS, skaner, oflayn rejim va barmoq izi kabi telefon imkoniyatlaridan foydalanadi.",
      "Lekin ilova hamma vazifa uchun kerak emas. Agar mijoz sizga oyiga bir marta kirsa, mobilga moslashgan sayt yoki PWA yetarli. Ilova takroriy foydalanish bo'lganda oqlanadi: yetkazib berish, bank, ta'lim, sog'liq, sodiqlik dasturi yoki xodimlar uchun ish quroli.",
      "Innosoft Systems React Native'da ishlaydi. Bu shuni anglatadiki, iOS va Android uchun alohida ikkita jamoa va ikkita byudjet kerak emas — bitta kod ikkala platformaga chiqadi. Portfoliomizdagi ilovalar (Logistatrans, Besh Market, Bobo Market, Anibla) aynan shu yondashuvda qurilgan.",
    ],
  },
  definition: {
    term: "Mobil ilova nima?",
    text:
      "Mobil ilova — telefonga o'rnatiladigan, push-bildirishnoma yuboradigan va qurilma imkoniyatlaridan (kamera, GPS, oflayn rejim) foydalanadigan dastur.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Mobil ilovaning afzalliklari",
    sub: "Nima uchun takroriy mijozli biznes ilovaga o'tadi:",
    items: [
      "Ikona telefonda doim ko'rinadi",
      "Push-bildirishnoma bepul va tez",
      "Qayta xarid sezilarli oshadi",
      "Oflayn rejimda ham ishlaydi",
      "Kamera, GPS va skaner ishlatiladi",
      "Tezroq va silliqroq ishlaydi",
      "Barmoq izi bilan kirish",
      "iOS va Android bitta koddan",
      "Store'da topiladi",
      "Sodiqlik dasturi uchun ideal",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan mobil ilovalar",
    sub: "Barchasi React Native'da: bitta koddan iOS va Android, Play Market'da mavjud.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "besh-market-app", "bobo-market-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Mobil ilova biznesga nima beradi?",
    sub: "Ilova — yangi kanal emas, mijozni ushlab qolish vositasi.",
    items: [
      {
        t: "Push — eng arzon marketing",
        d: "SMS pul turadi va e'tiborsiz qoladi, push esa bepul va darhol ko'rinadi. Aksiya, buyurtma holati va eslatma bir bosishda yetadi.",
      },
      {
        t: "Qayta xarid oshadi",
        d: "Ilova o'rnatgan mijoz sizni qidirmaydi — ikonani bosadi. Takroriy buyurtmalar ulushi saytga nisbatan sezilarli yuqori bo'ladi.",
      },
      {
        t: "Telefon imkoniyatlari",
        d: "Kamera bilan skaner, GPS bilan yetkazib berish kuzatuvi, oflayn rejim va barmoq izi — brauzerda bularning hammasi mumkin emas.",
      },
      {
        t: "Bitta kod, ikki platforma",
        d: "React Native bitta koddan iOS va Android chiqaradi. Byudjet ikki barobar emas, yangilanish esa ikkala platformada bir vaqtda.",
      },
      {
        t: "Tez va silliq",
        d: "Ilova interfeysi telefonda tabiiy ishlaydi: animatsiyalar silliq, ma'lumot keshlanadi, internet sekin bo'lsa ham foydalanish qulay.",
      },
      {
        t: "Ishonch va obro'",
        d: "App Store va Play Market'da bo'lish jiddiylik belgisi. Mijoz uchun bu — kompaniya uzoq muddatga ishlayotganining isboti.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa bizneslarga mobil ilova kerak",
    sub: "Mijoz yoki xodim tizimga tez-tez, takroran kiradigan holatlar.",
    items: [
      {
        t: "Yetkazib berish va savdo",
        d: "Katalog, savat, to'lov, buyurtma kuzatuvi va push orqali aksiyalar.",
      },
      {
        t: "Logistika va kuryerlar",
        d: "Haydovchi va kuryer uchun ilova: marshrut, GPS, hujjat skaneri va holat yangilash.",
      },
      {
        t: "Ta'lim va kurslar",
        d: "Darslar, video, testlar, davomat va uy vazifasi eslatmalari.",
      },
      {
        t: "Tibbiyot va sog'liq",
        d: "Navbat, tahlil natijalari, dori eslatmasi va shifokor bilan aloqa.",
      },
      {
        t: "Sodiqlik va xizmat ko'rsatish",
        d: "Bonus ballar, raqamli karta, shaxsiy takliflar va navbatga yozilish.",
      },
      {
        t: "Ichki xodimlar ilovasi",
        d: "Smena, davomat, vazifalar, ombor skaneri va dala xodimlari uchun hisobot.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Mobil ilova narxi — 3 ta tarif",
    sub: "Har bir tarifda narx iOS va Android uchun BIRGALIKDA — ikkita alohida ilova narxiga emas, bittasiga.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul tahlil va funksiyalar ro'yxati kelishilgandan keyin tasdiqlanadi. To'lov sprintlar bo'yicha. Developer akkaunt to'lovlari (Apple — yiliga $99, Google — bir martalik $25) va bulut xarajati alohida bo'lib, provayderga to'g'ridan-to'g'ri to'lanadi.",
    tiers: [
      {
        name: "Start",
        tagline: "Asosiy funksional bilan ilova",
        price: "45 000 000",
        priceNote: "so'mdan",
        term: "3–4 oy",
        best: "Birinchi ilovani chiqarish va bozorda sinash",
        cta: "Start'ni tanlash",
        features: [
          "iOS va Android — bitta koddan (React Native)",
          "Individual dizayn (Figma maketi bilan)",
          "Ro'yxatdan o'tish, kirish va profil",
          "3–5 ta asosiy ekran va mahsulot stsenariysi",
          "Push-bildirishnomalar",
          "Backend va API (mavjud bo'lsa, sizniki bilan bog'lash)",
          "Admin panel: foydalanuvchilar va kontent",
          "App Store va Play Market'ga chiqarish",
          "Analitika va nosozliklarni kuzatish (crash reporting)",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "To'liq mahsulot",
        price: "90 000 000",
        priceNote: "so'm",
        term: "5–8 oy",
        best: "To'lov, integratsiya va ko'p rolli murakkab ilova",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "Barcha Start imkoniyatlari",
          "8–15 ta ekran va kengaytirilgan funksional",
          "Onlayn to'lov (Payme, Click, karta) va obuna",
          "Bir nechta rol: mijoz, kuryer, menejer, administrator",
          "Xarita, GPS kuzatuv va geolokatsiya",
          "Kamera: skaner, hujjat va rasm yuklash",
          "Oflayn rejim va ma'lumotlarni sinxronizatsiya qilish",
          "Chat yoki qo'llab-quvvatlash moduli",
          "CRM, 1C yoki ERP bilan integratsiya",
          "Sodiqlik dasturi va shaxsiylashtirilgan pushlar",
          "Ko'p tillilik va barmoq izi bilan kirish",
          "Texnik hujjatlar, kodni topshirish va 6 oylik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Individual yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Yuqori yuklama, native modullar va murakkab integratsiya",
        cta: "Taklif so'rash",
        features: [
          "Native modullar (Swift / Kotlin) — maxsus talablar uchun",
          "Sun'iy intellekt: tavsiya, tanib olish, ovozli boshqaruv",
          "Uskuna bilan ishlash: Bluetooth, NFC, printer, terminal",
          "Bir nechta mamlakat, valyuta va tashkilot",
          "Yuqori yuklamaga tayyor infratuzilma va monitoring",
          "Xavfsizlik auditi va shaxsiy ma'lumotlar himoyasi",
          "Doimiy mahsulot jamoasi (dedicated team) modeli",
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
      "Bepul konsultatsiya va g'oyani baholash",
      "Funksiyalarni prioritetlash: birinchi versiyaga nima kiradi",
      "Figma'da dizayn va interaktiv prototip",
      "iOS va Android uchun bitta kod bazasi",
      "Backend, API va ma'lumotlar bazasi",
      "App Store va Play Market'da akkaunt sozlash va joylashtirish",
      "Store uchun tavsif, skrinshotlar va ikona tayyorlash",
      "Push-bildirishnoma tizimini sozlash",
      "Analitika va crash reporting ulash",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Mobil ilova qanday quriladi",
    sub: "Sprintlar bo'yicha ishlaymiz — har 2 haftada telefoningizga o'rnatib sinab ko'rasiz.",
    steps: [
      {
        t: "Tahlil va doira",
        time: "1–2 hafta",
        d: "Foydalanuvchi kim, ilova qaysi vazifani yopadi va birinchi versiyaga nima kirishini aniqlaymiz.",
      },
      {
        t: "Dizayn va prototip",
        time: "3–5 hafta",
        d: "Figma'da barcha ekranlar. Interaktiv prototipni telefonda sinab ko'rasiz — tuzatishlar kod yozilmasdan kiritiladi.",
      },
      {
        t: "Backend va API",
        time: "3–6 hafta",
        d: "Ma'lumotlar bazasi, API va admin panel quriladi. Mavjud tizimingiz bo'lsa, unga ulanamiz.",
      },
      {
        t: "Ilovani dasturlash",
        time: "6–16 hafta",
        d: "Ekranlar navbat bilan quriladi. Har 2 haftada test versiyasini telefoningizga o'rnatib beramiz.",
      },
      {
        t: "Sinov",
        time: "2–3 hafta",
        d: "Turli telefon modellari, internet tezligi va stsenariylar bo'yicha tekshiriladi; xatolar tuzatiladi.",
      },
      {
        t: "Store'ga chiqarish",
        time: "1–3 hafta",
        d: "App Store va Play Market'ga joylashtiramiz, moderatsiyadan o'tkazamiz va yangilanishlarni sozlaymiz.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Mobil ilova bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Mobil ilova yaratish qancha turadi?",
        a: "Bizda narxlar 45 000 000 so'mdan boshlanadi va bu narx iOS va Android uchun BIRGALIKDA. Bu asosiy funksional bilan ilova: ro'yxatdan o'tish, 3–5 ta asosiy ekran, pushlar, backend va store'ga chiqarish. To'lov, xarita, oflayn rejim va ko'p rolli to'liq versiya 90 000 000 so'm turadi. Native modullar yoki AI kerak bo'lsa, narx kelishuv asosida belgilanadi.",
      },
      {
        q: "iOS va Android uchun alohida to'lanadimi?",
        a: "Yo'q. Biz React Native'da ishlaymiz — bitta koddan ikkala platforma chiqadi, shuning uchun narx bitta. Bu ham byudjetni ikki barobar kamaytiradi, ham yangilanishlar ikkala platformada bir vaqtda chiqishini ta'minlaydi.",
      },
      {
        q: "Native emas, React Native — bu sifatga ta'sir qiladimi?",
        a: "Aksariyat biznes ilovalar uchun yo'q: interfeys silliq, tezlik yetarli, barcha asosiy imkoniyatlar (push, kamera, GPS, oflayn, to'lov) mavjud. Native faqat maxsus holatlarda kerak — og'ir 3D grafika, murakkab video ishlov berish yoki juda spetsifik uskuna bilan ishlashda. Bunday talab bo'lsa, alohida native modul yozamiz.",
      },
      {
        q: "Ilova necha vaqtda tayyor bo'ladi?",
        a: "Start tarifi 3–4 oyda, Business tarifi 5–8 oyda topshiriladi. Sprintlar bo'yicha ishlaganimiz uchun test versiyasini 5–6 haftadan keyin telefoningizga o'rnatib sinab ko'rasiz.",
      },
      {
        q: "App Store va Play Market'ga chiqarishni kim qiladi?",
        a: "Biz. Akkaunt sozlash, tavsif va skrinshotlar tayyorlash, joylashtirish va moderatsiyadan o'tkazish narxga kiradi. Faqat developer akkaunt to'lovlari (Apple — yiliga $99, Google — bir martalik $25) sizning zimmangizda va to'g'ridan-to'g'ri to'lanadi.",
      },
      {
        q: "Menga ilova kerakmi yoki sayt yetarlimi?",
        a: "Agar mijoz sizga kamdan-kam kirsa, mobilga moslashgan sayt yoki PWA yetarli va ancha arzon. Ilova takroriy foydalanish, push orqali qaytarish, oflayn rejim yoki kamera/GPS kerak bo'lganda oqlanadi. Konsultatsiyada buni ochiq aytamiz.",
      },
      {
        q: "Menda sayt yoki tizim bor — ilova unga ulanadimi?",
        a: "Ha. Agar mavjud tizimingizda API bo'lsa, ilova o'sha bazaga ulanadi va ma'lumot bitta joyda qoladi. API bo'lmasa, uni biz yozamiz — bu keyinchalik sayt uchun ham foydali bo'ladi.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, store akkauntlari ham sizning nomingizga rasmiylashtiriladi. Topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi.",
      },
      {
        q: "Ilova chiqqandan keyin qo'llab-quvvatlash kerakmi?",
        a: "Ha. iOS va Android har yili yangilanadi, shuning uchun ilovani vaqti-vaqti bilan yangilab turish kerak. 6 oy bepul qo'llab-quvvatlashdan keyin oylik texnik xizmat shartnomasini taklif qilamiz.",
      },
    ],
  },
  cta: {
    h: "Ilova g'oyangizni muhokama qilamizmi?",
    p: "Bepul konsultatsiyada ilova sizga kerakmi yoki sayt yetarlimi — ochiq aytamiz, keyin aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка мобильного приложения — iOS и Android от 45 млн сум",
    description:
      "Разработка мобильного приложения от 45 млн сум — iOS и Android по одной цене. Один код на обе платформы, публикация в App Store и Play Market. Полная версия — 90 млн сум.",
  },
  hero: {
    eyebrow: "Мобильное приложение / iOS и Android",
    h1: "Разработка мобильного приложения — от 45 млн сум",
    lead:
      "Не по цене двух отдельных приложений, а по цене одного. Мы делаем на React Native: из одного кода выходят iOS и Android, обе версии работают одинаково, а обновления приходят на обе платформы сразу.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "iOS + Android по одной цене",
      "Публикация в сторах — на нас",
    ],
  },
  intro: {
    h: "Зачем нужно мобильное приложение и как оно создаётся?",
    p: [
      "Мобильное приложение отличается от сайта двумя вещами: оно постоянно на экране телефона и может отправлять push-уведомления. То есть клиент не ищет вас — вы сами напоминаете о себе. Кроме того, приложение использует возможности телефона: камеру, GPS, сканер, офлайн-режим и вход по отпечатку.",
      "Но приложение нужно не для любой задачи. Если клиент заходит к вам раз в месяц, достаточно адаптивного сайта или PWA. Приложение оправдано при регулярном использовании: доставка, банк, образование, здоровье, программа лояльности или рабочий инструмент для сотрудников.",
      "Innosoft Systems работает на React Native. Это значит, что не нужны две отдельные команды и два бюджета для iOS и Android — один код выходит на обе платформы. Приложения в нашем портфолио (Logistatrans, Besh Market, Bobo Market, Anibla) сделаны именно так.",
    ],
  },
  definition: {
    term: "Что такое мобильное приложение?",
    text:
      "Мобильное приложение — программа, устанавливаемая на телефон, которая отправляет push-уведомления и использует возможности устройства (камеру, GPS, офлайн-режим).",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества мобильного приложения",
    sub: "Почему бизнес с повторными клиентами переходит в приложение:",
    items: [
      "Иконка всегда на экране телефона",
      "Push-уведомления бесплатны и мгновенны",
      "Повторные покупки заметно растут",
      "Работает и в офлайне",
      "Использует камеру, GPS и сканер",
      "Работает быстрее и плавнее",
      "Вход по отпечатку пальца",
      "iOS и Android из одного кода",
      "Находится в сторах",
      "Идеально для программы лояльности",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Мобильные приложения, которые мы сделали",
    sub: "Все на React Native: один код на iOS и Android, доступны в Play Market.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "besh-market-app", "bobo-market-app"],
  },
  benefits: {
    eyebrow: "Зачем нужно",
    h: "Что мобильное приложение даёт бизнесу",
    sub: "Приложение — не новый канал, а инструмент удержания клиента.",
    items: [
      {
        t: "Push — самый дешёвый маркетинг",
        d: "SMS стоит денег и часто остаётся незамеченной, push бесплатен и виден сразу. Акция, статус заказа и напоминание доходят в одно касание.",
      },
      {
        t: "Растут повторные покупки",
        d: "Клиент с установленным приложением не ищет вас — он нажимает иконку. Доля повторных заказов заметно выше, чем на сайте.",
      },
      {
        t: "Возможности телефона",
        d: "Сканер через камеру, отслеживание доставки по GPS, офлайн-режим и вход по отпечатку — в браузере всё это недоступно.",
      },
      {
        t: "Один код, две платформы",
        d: "React Native выпускает iOS и Android из одного кода. Бюджет не удваивается, а обновления выходят на обеих платформах одновременно.",
      },
      {
        t: "Быстро и плавно",
        d: "Интерфейс приложения работает на телефоне естественно: плавные анимации, кеширование данных, удобство даже при медленном интернете.",
      },
      {
        t: "Доверие и репутация",
        d: "Присутствие в App Store и Play Market — признак серьёзности. Для клиента это доказательство, что компания работает вдолгую.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какому бизнесу нужно мобильное приложение",
    sub: "Случаи, когда клиент или сотрудник заходит в систему часто и повторно.",
    items: [
      {
        t: "Доставка и торговля",
        d: "Каталог, корзина, оплата, отслеживание заказа и акции через push.",
      },
      {
        t: "Логистика и курьеры",
        d: "Приложение для водителя и курьера: маршрут, GPS, сканер документов и обновление статуса.",
      },
      {
        t: "Образование и курсы",
        d: "Уроки, видео, тесты, посещаемость и напоминания о домашних заданиях.",
      },
      {
        t: "Медицина и здоровье",
        d: "Запись, результаты анализов, напоминания о приёме лекарств и связь с врачом.",
      },
      {
        t: "Лояльность и сервис",
        d: "Бонусные баллы, цифровая карта, персональные предложения и запись.",
      },
      {
        t: "Внутреннее приложение для сотрудников",
        d: "Смены, посещаемость, задачи, складской сканер и отчёты выездных сотрудников.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость мобильного приложения — 3 тарифа",
    sub: "В каждом тарифе цена указана за iOS и Android ВМЕСТЕ — не за два отдельных приложения, а за одно.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа и согласования списка функций. Оплата по спринтам. Платежи за аккаунты разработчика (Apple — $99 в год, Google — $25 разово) и облачные расходы оплачиваются провайдеру отдельно.",
    tiers: [
      {
        name: "Start",
        tagline: "Приложение с основным функционалом",
        price: "45 000 000",
        priceNote: "сум",
        term: "3–4 месяца",
        best: "Выпустить первое приложение и проверить его на рынке",
        cta: "Выбрать Start",
        features: [
          "iOS и Android — из одного кода (React Native)",
          "Индивидуальный дизайн (с макетом в Figma)",
          "Регистрация, вход и профиль",
          "3–5 основных экранов и продуктовый сценарий",
          "Push-уведомления",
          "Backend и API (или подключение к вашему)",
          "Админ-панель: пользователи и контент",
          "Публикация в App Store и Play Market",
          "Аналитика и отслеживание сбоев (crash reporting)",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Business",
        tagline: "Полноценный продукт",
        price: "90 000 000",
        priceNote: "сум",
        term: "5–8 месяцев",
        best: "Сложному приложению с оплатой, интеграциями и несколькими ролями",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "Все возможности Start",
          "8–15 экранов и расширенный функционал",
          "Онлайн-оплата (Payme, Click, карта) и подписки",
          "Несколько ролей: клиент, курьер, менеджер, администратор",
          "Карты, GPS-отслеживание и геолокация",
          "Камера: сканирование, загрузка документов и фото",
          "Офлайн-режим и синхронизация данных",
          "Чат или модуль поддержки",
          "Интеграция с CRM, 1С или ERP",
          "Программа лояльности и персональные push-уведомления",
          "Мультиязычность и вход по отпечатку",
          "Техническая документация, передача кода и 6 месяцев поддержки",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Индивидуальное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Высоким нагрузкам, нативным модулям и сложным интеграциям",
        cta: "Запросить предложение",
        features: [
          "Нативные модули (Swift / Kotlin) под особые требования",
          "Искусственный интеллект: рекомендации, распознавание, голосовое управление",
          "Работа с оборудованием: Bluetooth, NFC, принтеры, терминалы",
          "Несколько стран, валют и организаций",
          "Инфраструктура под нагрузку и мониторинг",
          "Аудит безопасности и защита персональных данных",
          "Модель выделенной продуктовой команды",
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
      "Бесплатная консультация и оценка идеи",
      "Приоритизация функций: что войдёт в первую версию",
      "Дизайн и интерактивный прототип в Figma",
      "Единая кодовая база для iOS и Android",
      "Backend, API и база данных",
      "Настройка аккаунтов и публикация в App Store и Play Market",
      "Подготовка описания, скриншотов и иконки для сторов",
      "Настройка системы push-уведомлений",
      "Подключение аналитики и crash reporting",
      "Git-репозиторий и полное владение кодом на вашей стороне",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся мобильное приложение",
    sub: "Работаем спринтами — каждые 2 недели вы ставите сборку на свой телефон.",
    steps: [
      {
        t: "Анализ и объём",
        time: "1–2 недели",
        d: "Определяем, кто пользователь, какую задачу закрывает приложение и что войдёт в первую версию.",
      },
      {
        t: "Дизайн и прототип",
        time: "3–5 недель",
        d: "Все экраны в Figma. Интерактивный прототип вы пробуете на телефоне — правки вносятся до написания кода.",
      },
      {
        t: "Backend и API",
        time: "3–6 недель",
        d: "Собираем базу данных, API и админ-панель. При наличии вашей системы подключаемся к ней.",
      },
      {
        t: "Разработка приложения",
        time: "6–16 недель",
        d: "Экраны собираются по очереди. Каждые 2 недели выдаём тестовую сборку на ваш телефон.",
      },
      {
        t: "Тестирование",
        time: "2–3 недели",
        d: "Проверяем на разных моделях телефонов, скоростях интернета и сценариях; исправляем ошибки.",
      },
      {
        t: "Публикация",
        time: "1–3 недели",
        d: "Размещаем в App Store и Play Market, проходим модерацию и настраиваем обновления.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о мобильных приложениях.",
    items: [
      {
        q: "Сколько стоит разработка мобильного приложения?",
        a: "У нас цены начинаются от 45 000 000 сум, и это цена за iOS и Android ВМЕСТЕ. Это приложение с основным функционалом: регистрация, 3–5 основных экранов, push-уведомления, backend и публикация в сторах. Полная версия с оплатой, картами, офлайн-режимом и несколькими ролями стоит 90 000 000 сум. Для нативных модулей или ИИ цена определяется по договору.",
      },
      {
        q: "За iOS и Android платят отдельно?",
        a: "Нет. Мы работаем на React Native — из одного кода выходят обе платформы, поэтому цена одна. Это и снижает бюджет вдвое, и обеспечивает одновременный выход обновлений на обеих платформах.",
      },
      {
        q: "React Native, а не нативная разработка — это влияет на качество?",
        a: "Для большинства бизнес-приложений нет: интерфейс плавный, скорости достаточно, все основные возможности (push, камера, GPS, офлайн, оплата) доступны. Нативная разработка нужна лишь в особых случаях — тяжёлая 3D-графика, сложная обработка видео или очень специфичное оборудование. При такой потребности мы пишем отдельный нативный модуль.",
      },
      {
        q: "За сколько времени будет готово приложение?",
        a: "Тариф Start сдаётся за 3–4 месяца, Business — за 5–8 месяцев. Поскольку мы работаем спринтами, тестовую сборку вы поставите на телефон уже через 5–6 недель.",
      },
      {
        q: "Кто занимается публикацией в App Store и Play Market?",
        a: "Мы. Настройка аккаунтов, подготовка описания и скриншотов, размещение и прохождение модерации входят в стоимость. Отдельно оплачиваются только аккаунты разработчика (Apple — $99 в год, Google — $25 разово), напрямую провайдеру.",
      },
      {
        q: "Мне нужно приложение или достаточно сайта?",
        a: "Если клиент заходит к вам редко, адаптивного сайта или PWA достаточно и это заметно дешевле. Приложение оправдано при регулярном использовании, возврате через push, офлайн-режиме или необходимости камеры и GPS. На консультации скажем честно.",
      },
      {
        q: "У меня есть сайт или система — приложение подключится к ним?",
        a: "Да. Если у вашей системы есть API, приложение подключается к той же базе и данные остаются в одном месте. Если API нет, мы его напишем — позже это пригодится и сайту.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, аккаунты в сторах оформляются на вашу компанию. При сдаче весь код, документация и доступы полностью переходят к вам.",
      },
      {
        q: "Нужна ли поддержка после выпуска?",
        a: "Да. iOS и Android обновляются ежегодно, поэтому приложение нужно периодически актуализировать. После 6 месяцев бесплатной поддержки предлагаем договор на ежемесячное техническое обслуживание.",
      },
    ],
  },
  cta: {
    h: "Обсудим идею приложения?",
    p: "На бесплатной консультации честно скажем, нужно ли вам приложение или достаточно сайта, а затем зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Mobile app development — iOS and Android from 45M UZS",
    description:
      "Mobile app development from 45M UZS — iOS and Android for one price. One codebase for both platforms, published to the App Store and Play Market. Full version — 90M UZS.",
  },
  hero: {
    eyebrow: "Mobile app / iOS and Android",
    h1: "Mobile app development — from 45M UZS",
    lead:
      "Not the price of two separate apps — the price of one. We build in React Native: a single codebase ships to iOS and Android, both behave identically, and updates reach both platforms at once.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "iOS + Android for one price",
      "Store publishing handled by us",
    ],
  },
  intro: {
    h: "Why do you need a mobile app and how is one built?",
    p: [
      "A mobile app differs from a website in two ways: it sits permanently on the phone screen and it can send push notifications. The customer does not have to look for you — you remind them. It also taps into the device itself: camera, GPS, scanning, offline mode and fingerprint login.",
      "But not every job needs an app. If customers visit once a month, a responsive website or a PWA is enough. An app earns its keep with repeat usage: delivery, banking, education, health, loyalty programmes or a working tool for staff.",
      "Innosoft Systems works in React Native. That means no two separate teams and two budgets for iOS and Android — one codebase ships to both. The apps in our portfolio (Logistatrans, Besh Market, Bobo Market, Anibla) were built exactly this way.",
    ],
  },
  definition: {
    term: "What is a mobile app?",
    text:
      "A mobile app is a program installed on a phone that can send push notifications and use the device's capabilities — camera, GPS, offline mode and more.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a mobile app",
    sub: "Why businesses with repeat customers move to an app:",
    items: [
      "The icon is always on the phone screen",
      "Push notifications are free and instant",
      "Repeat purchases rise noticeably",
      "Works offline too",
      "Uses camera, GPS and scanning",
      "Faster and smoother",
      "Fingerprint login",
      "iOS and Android from one codebase",
      "Discoverable in the stores",
      "Ideal for loyalty programmes",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Mobile apps we have built",
    sub: "All in React Native: one codebase for iOS and Android, live on Play Market.",
    cta: "All projects",
    slugs: ["logistatrans-app", "besh-market-app", "bobo-market-app"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a mobile app does for your business",
    sub: "An app is not another channel — it is a retention tool.",
    items: [
      {
        t: "Push is the cheapest marketing",
        d: "SMS costs money and often goes unread; push is free and immediately visible. Promotions, order status and reminders land in one tap.",
      },
      {
        t: "Repeat purchases grow",
        d: "A customer with your app installed does not search for you — they tap the icon. The share of repeat orders is markedly higher than on a website.",
      },
      {
        t: "Device capabilities",
        d: "Camera scanning, GPS delivery tracking, offline mode and fingerprint login — none of it possible in a browser.",
      },
      {
        t: "One codebase, two platforms",
        d: "React Native ships iOS and Android from one codebase. The budget does not double and updates land on both platforms at once.",
      },
      {
        t: "Fast and smooth",
        d: "The interface feels native on a phone: smooth animations, cached data and comfortable use even on slow connections.",
      },
      {
        t: "Trust and reputation",
        d: "Being on the App Store and Play Market signals seriousness — proof to customers that the company is here for the long run.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which businesses need a mobile app",
    sub: "Cases where customers or staff use the system frequently and repeatedly.",
    items: [
      {
        t: "Delivery and retail",
        d: "Catalogue, cart, payment, order tracking and promotions via push.",
      },
      {
        t: "Logistics and couriers",
        d: "An app for drivers and couriers: routes, GPS, document scanning and status updates.",
      },
      {
        t: "Education and courses",
        d: "Lessons, video, tests, attendance and homework reminders.",
      },
      {
        t: "Health and medicine",
        d: "Appointments, test results, medication reminders and contact with doctors.",
      },
      {
        t: "Loyalty and services",
        d: "Bonus points, digital cards, personalised offers and bookings.",
      },
      {
        t: "Internal staff apps",
        d: "Shifts, attendance, tasks, warehouse scanning and field-staff reporting.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Mobile app price — three plans",
    sub: "In every plan the price covers iOS and Android TOGETHER — the price of one app, not two.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free analysis and once the feature list is agreed. Payment is staged by sprint. Developer account fees (Apple $99/year, Google $25 one-off) and cloud costs are paid to the providers separately.",
    tiers: [
      {
        name: "Start",
        tagline: "App with core functionality",
        price: "45,000,000",
        priceNote: "UZS and up",
        term: "3–4 months",
        best: "Shipping a first app and testing it on the market",
        cta: "Choose Start",
        features: [
          "iOS and Android from one codebase (React Native)",
          "Bespoke design (with a Figma mockup)",
          "Registration, login and profile",
          "3–5 core screens and the main product scenario",
          "Push notifications",
          "Backend and API (or connection to your existing one)",
          "Admin panel: users and content",
          "Publishing to the App Store and Play Market",
          "Analytics and crash reporting",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "A full product",
        price: "90,000,000",
        priceNote: "UZS",
        term: "5–8 months",
        best: "Complex apps with payments, integrations and multiple roles",
        cta: "Choose Business",
        featured: true,
        features: [
          "Everything in Start",
          "8–15 screens and extended functionality",
          "Online payments (Payme, Click, card) and subscriptions",
          "Multiple roles: customer, courier, manager, administrator",
          "Maps, GPS tracking and geolocation",
          "Camera: scanning, document and photo upload",
          "Offline mode and data synchronisation",
          "Chat or support module",
          "Integration with CRM, 1C or ERP",
          "Loyalty programme and personalised push notifications",
          "Multilingual support and fingerprint login",
          "Technical documentation, code handover and 6 months of support",
        ],
      },
      {
        name: "Enterprise",
        tagline: "Custom solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "High load, native modules and complex integrations",
        cta: "Request a quote",
        features: [
          "Native modules (Swift / Kotlin) for special requirements",
          "AI: recommendations, recognition, voice control",
          "Hardware integration: Bluetooth, NFC, printers, terminals",
          "Multiple countries, currencies and organisations",
          "Load-ready infrastructure and monitoring",
          "Security audit and personal data protection",
          "Dedicated product team model",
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
      "Free consultation and idea assessment",
      "Feature prioritisation: what goes into the first release",
      "Design and an interactive prototype in Figma",
      "A single codebase for iOS and Android",
      "Backend, API and database",
      "Store account setup and publishing to App Store and Play Market",
      "Store listing copy, screenshots and icon",
      "Push notification setup",
      "Analytics and crash reporting integration",
      "A Git repository with full code ownership on your side",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a mobile app is built",
    sub: "We work in sprints — every two weeks you install a build on your own phone.",
    steps: [
      {
        t: "Analysis and scope",
        time: "1–2 weeks",
        d: "We define who the user is, what the app must solve and what goes into the first release.",
      },
      {
        t: "Design and prototype",
        time: "3–5 weeks",
        d: "Every screen in Figma. You try the interactive prototype on a phone and changes are made before code is written.",
      },
      {
        t: "Backend and API",
        time: "3–6 weeks",
        d: "Database, API and admin panel are built. If you already have a system, we connect to it.",
      },
      {
        t: "App development",
        time: "6–16 weeks",
        d: "Screens are built in sequence. Every two weeks we give you a test build for your phone.",
      },
      {
        t: "Testing",
        time: "2–3 weeks",
        d: "Verified across phone models, connection speeds and scenarios, with defects fixed.",
      },
      {
        t: "Store release",
        time: "1–3 weeks",
        d: "We publish to the App Store and Play Market, pass moderation and configure updates.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about mobile apps.",
    items: [
      {
        q: "How much does mobile app development cost?",
        a: "Our pricing starts at 45,000,000 UZS, and that price covers iOS and Android TOGETHER. It includes registration, 3–5 core screens, push notifications, backend and store publishing. The full version with payments, maps, offline mode and multiple roles costs 90,000,000 UZS. For native modules or AI the price is agreed per project.",
      },
      {
        q: "Do iOS and Android cost separately?",
        a: "No. We work in React Native — one codebase ships both platforms, so there is one price. That halves the budget and means updates go live on both platforms simultaneously.",
      },
      {
        q: "React Native rather than native — does that affect quality?",
        a: "For most business apps, no: the interface is smooth, performance is ample and all the key capabilities (push, camera, GPS, offline, payments) are available. Native is needed only in special cases — heavy 3D graphics, complex video processing or very specific hardware. Where that applies we write a dedicated native module.",
      },
      {
        q: "How long does it take?",
        a: "The Start plan is delivered in 3–4 months and Business in 5–8 months. Because we work in sprints, you will install a test build on your phone after five to six weeks.",
      },
      {
        q: "Who handles publishing to the App Store and Play Market?",
        a: "We do. Account setup, listing copy and screenshots, submission and moderation are included. Only the developer account fees (Apple $99/year, Google $25 one-off) are yours and are paid directly to the providers.",
      },
      {
        q: "Do I need an app or is a website enough?",
        a: "If customers visit rarely, a responsive website or PWA is enough and considerably cheaper. An app is justified by repeat usage, push-driven return visits, offline mode or a need for camera and GPS. We say so honestly in the consultation.",
      },
      {
        q: "I already have a website or system — will the app connect to it?",
        a: "Yes. If your system exposes an API, the app connects to the same database and data stays in one place. If there is no API, we build one — which later benefits the website too.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository and store accounts are registered to your company. On delivery all code, documentation and access transfer fully to you.",
      },
      {
        q: "Is support needed after release?",
        a: "Yes. iOS and Android update annually, so apps need periodic maintenance. After the 6 months of included support we offer a monthly maintenance agreement.",
      },
    ],
  },
  cta: {
    h: "Shall we discuss your app idea?",
    p: "In a free consultation we tell you honestly whether you need an app or a website will do, then fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const MOBILE_APP: Record<Locale, ServiceContent> = { uz, ru, en };
