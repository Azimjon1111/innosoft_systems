import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Telegram bot" xizmat sahifasi.
 * SEO: "telegram bot yaratish", "bot yasash", "telegram bot narxi",
 * "buyurtma qabul qiluvchi bot", "telegram do'kon", "bot dasturlash".
 */

const uz: ServiceContent = {
  meta: {
    title: "Telegram bot yaratish — narxi 10 mln so'mdan",
    description:
      "Biznes uchun Telegram bot yaratish 10 mln so'mdan: buyurtma qabul qilish, katalog, to'lov va bildirishnomalar. To'liq versiya — 25 mln so'm. O'zbekistonda eng arzon avtomatlashtirish yo'li.",
  },
  hero: {
    eyebrow: "Telegram bot",
    h1: "Telegram bot yaratish — 10 mln so'mdan",
    lead:
      "O'zbekistonda mijozlaringiz allaqachon Telegram'da. Bot ularni sayt yoki ilovaga ko'chirmasdan, o'sha yerning o'zida buyurtma berish, to'lash va javob olish imkonini beradi — sizga esa har bir murojaatni qayd etadi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "2–4 haftada ishga tushadi",
      "Payme va Click to'lovlari",
    ],
  },
  intro: {
    h: "Telegram bot nima va u nega O'zbekistonda shu qadar samarali?",
    p: [
      "Telegram bot — messenjer ichida ishlaydigan dastur. Foydalanuvchi hech narsa o'rnatmaydi va ro'yxatdan o'tmaydi: botni ochadi, tugmalarni bosadi va vazifasini bajaradi — mahsulot buyuradi, navbatga yoziladi, hujjat oladi yoki holatni tekshiradi.",
      "O'zbekistonda bu format alohida kuchli, chunki Telegram deyarli har bir telefonda bor va odamlar unda kuniga bir necha soat o'tkazadi. Yangi ilova o'rnatishga ko'ndirish qiyin, botga esa mijoz bir bosishda kiradi. Shuning uchun bot ko'pincha eng arzon va eng tez ishga tushadigan raqamli kanal bo'ladi.",
      "Innosoft Systems botni «o'yinchoq» sifatida emas, ish quroli sifatida quradi: buyurtmalar admin panelga tushadi, to'lovlar Payme va Click orqali o'tadi, xabarlar avtomatik yuboriladi, statistika esa nima ishlayotganini ko'rsatadi. Kerak bo'lsa, botni CRM yoki 1C bilan bog'laymiz.",
    ],
  },
  definition: {
    term: "Telegram bot nima?",
    text:
      "Telegram bot — messenjer ichida ishlaydigan, foydalanuvchi hech narsa o'rnatmasdan buyurtma berishi, to'lashi va ma'lumot olishi mumkin bo'lgan avtomatik dastur.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Telegram botning afzalliklari",
    sub: "Nima uchun raqamlashtirish ko'pincha botdan boshlanadi:",
    items: [
      "Eng arzon raqamli kanal",
      "2–4 haftada ishga tushadi",
      "Mijoz hech narsa o'rnatmaydi",
      "Telegram allaqachon hammada bor",
      "Payme va Click orqali to'lov",
      "Buyurtmalar avtomatik qayd etiladi",
      "Xabar yuborish bepul",
      "24/7 ishlaydi",
      "Sayt yoki CRM bilan bog'lanadi",
      "Keyinchalik ilovaga o'sadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz qurgan botlar va tizimlar",
    sub: "Har bir loyiha noldan: stsenariy, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["besh-market-app", "bobo-market-app", "myyurist-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Telegram bot biznesga nima beradi?",
    sub: "Bot — kichik byudjet bilan katta ishni yopadigan kanal.",
    items: [
      {
        t: "Mijozga qulay",
        d: "Ilova o'rnatish, ro'yxatdan o'tish va parol esdan chiqarish yo'q. Bir bosish — va mijoz allaqachon buyurtma berayapti.",
      },
      {
        t: "Eng past kirish narxi",
        d: "Sayt yoki mobil ilovaga nisbatan bir necha barobar arzon. Kichik biznes uchun avtomatlashtirishning eng qulay boshlanishi.",
      },
      {
        t: "Bepul xabar kanali",
        d: "SMS'dan farqli o'laroq, botdan mijozlarga xabar yuborish tekin: aksiya, buyurtma holati, eslatma.",
      },
      {
        t: "Qo'lda yozishish tugaydi",
        d: "Buyurtma tugmalar orqali rasmiylashtiriladi va tayyor holda admin panelga tushadi — menejer har bir mijoz bilan yozishmaydi.",
      },
      {
        t: "To'lov shu yerda",
        d: "Payme va Click orqali to'lov bot ichida amalga oshiriladi — mijozni boshqa saytga yuborish shart emas.",
      },
      {
        t: "Tez sinov maydoni",
        d: "Yangi xizmat yoki mahsulotni bozorda sinash uchun bot eng tez yo'l: bir necha haftada ishga tushadi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa bizneslar Telegram bot quradi",
    sub: "Mijoz bilan tez va ko'p muloqot qiladigan, buyurtmani qo'lda yuritish qiyinlashgan sohalar.",
    items: [
      {
        t: "Kafe, restoran va yetkazib berish",
        d: "Menyu, savat, manzil, to'lov va buyurtma holati — hammasi bot ichida.",
      },
      {
        t: "Kichik do'konlar",
        d: "Katalog, narxlar, aksiyalar va buyurtma — sayt qurmasdan sotishni boshlash.",
      },
      {
        t: "Xizmat ko'rsatuvchilar",
        d: "Salon, klinika, avtoservis: navbatga yozilish, eslatma va takroriy tashrif.",
      },
      {
        t: "Ta'lim markazlari",
        d: "Kursga ro'yxat, jadval, uy vazifasi, davomat va to'lov eslatmasi.",
      },
      {
        t: "Ichki xodimlar boti",
        d: "Ta'til arizasi, davomat, vazifa taqsimoti va tezkor hisobotlar.",
      },
      {
        t: "Ma'lumot va yordam botlari",
        d: "Ko'p beriladigan savollar, hujjat namunalari va murojaat qabul qilish.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Telegram bot narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Har bir tarifga admin panel va texnik qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul konsultatsiyadan keyin, funksiyalar ro'yxatiga qarab tasdiqlanadi. Server (bulut) xarajati odatda oyiga kichik summa bo'lib, alohida to'lanadi.",
    tiers: [
      {
        name: "Start",
        tagline: "Ariza va ma'lumot boti",
        price: "10 000 000",
        priceNote: "so'mdan",
        term: "2–3 hafta",
        best: "Murojaatlarni tartibga solish va tez ishga tushish",
        cta: "Start'ni tanlash",
        features: [
          "Tugmali menyu va suhbat stsenariysi",
          "Xizmatlar, narxlar va ma'lumot bo'limlari",
          "Ariza qabul qilish: ism, telefon, so'rov",
          "Menejerga darhol bildirishnoma",
          "O'zbek va rus tilida interfeys",
          "Admin panel: arizalar ro'yxati va matnlarni tahrirlash",
          "Foydalanuvchilarga ommaviy xabar yuborish",
          "Oddiy statistika: foydalanuvchilar va arizalar",
          "Serverga o'rnatish va ishga tushirish",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Business",
        tagline: "Katalog, to'lov va integratsiya",
        price: "25 000 000",
        priceNote: "so'm",
        term: "4–7 hafta",
        best: "Bot orqali to'liq sotuvni yo'lga qo'yish",
        cta: "Business'ni tanlash",
        featured: true,
        features: [
          "Barcha Start imkoniyatlari",
          "Mahsulot katalogi: kategoriya, rasm, narx, qidiruv",
          "Savat va buyurtma rasmiylashtirish",
          "Payme va Click orqali onlayn to'lov",
          "Yetkazib berish manzili va joylashuvni yuborish",
          "Buyurtma holatini kuzatish va avtomatik xabarlar",
          "Sodiqlik: promokod, chegirma, ballar",
          "CRM, 1C yoki Google Sheets bilan integratsiya",
          "Kengaytirilgan admin panel: buyurtmalar, mahsulotlar, hisobotlar",
          "Segmentlar bo'yicha xabar yuborish",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Individual",
        tagline: "Murakkab yechim",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Ko'p rolli, AI yoki ichki tizimga ulangan botlar",
        cta: "Taklif so'rash",
        features: [
          "Ko'p rolli bot (mijoz, kuryer, menejer, filial)",
          "AI yordamchi: erkin savollarga javob berish",
          "Telegram Mini App (bot ichidagi to'liq interfeys)",
          "ERP, ombor yoki ichki tizimlar bilan integratsiya",
          "Ovozli xabar va hujjatlarni qayta ishlash",
          "Yuqori yuklamaga tayyorlash va monitoring",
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
      "Bepul konsultatsiya va bot stsenariysini tuzish",
      "BotFather'da ro'yxatdan o'tkazish va sozlash",
      "Tugmalar tuzilmasi va matnlarni tayyorlash",
      "O'zbek va rus tilidagi interfeys",
      "Admin panel va kirish huquqlari",
      "Serverga o'rnatish, HTTPS va zaxira nusxa",
      "Sinovdan o'tkazish va haqiqiy foydalanuvchilarda tekshirish",
      "Botni boshqarish bo'yicha video-qo'llanma",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Telegram bot qanday quriladi",
    sub: "To'rtta bosqich — bu eng tez ishga tushadigan xizmatimiz.",
    steps: [
      {
        t: "Stsenariy tuzish",
        time: "2–4 kun",
        d: "Bot qanday vazifani bajarishini va foydalanuvchi qanday yo'ldan o'tishini chizamiz: qaysi tugma nima qiladi.",
      },
      {
        t: "Matn va tuzilma",
        time: "2–4 kun",
        d: "Menyu, bo'limlar va xabarlar matni tayyorlanadi — ikki tilda. Siz tasdiqlaganingizdan keyin davom etamiz.",
      },
      {
        t: "Dasturlash",
        time: "1–4 hafta",
        d: "Bot va admin panel quriladi, to'lov hamda integratsiyalar ulanadi. Har bosqichda sinab ko'rasiz.",
      },
      {
        t: "Ishga tushirish",
        time: "2–4 kun",
        d: "Bot serverga joylashtiriladi, sinovdan o'tkaziladi va mijozlarga ochiladi. Sizga boshqaruv o'rgatiladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Telegram bot bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Telegram bot yaratish qancha turadi?",
        a: "Bizda narxlar 10 000 000 so'mdan boshlanadi — bu tugmali menyu, ma'lumot bo'limlari, ariza qabul qilish va admin panel bilan ishlaydigan bot. Katalog, savat, Payme/Click to'lovi va CRM integratsiyasi bilan to'liq versiya 25 000 000 so'm turadi. Ko'p rolli yoki AI bilan ishlaydigan bot uchun narx kelishuv asosida belgilanadi.",
      },
      {
        q: "Bot necha kunda tayyor bo'ladi?",
        a: "Start tarifi 2–3 haftada, Business tarifi 4–7 haftada ishga tushadi. Bu bizning eng tez xizmatimiz — shuning uchun uni ko'pincha g'oyani sinash uchun ishlatishadi.",
      },
      {
        q: "Sayt o'rniga bot qilsam bo'ladimi?",
        a: "Boshlanish uchun ha. Agar mijozlaringiz Telegram va Instagram'da bo'lsa, bot bilan sotishni tez boshlash mumkin. Lekin sayt Google'dan bepul trafik keltiradi va rasmiy ko'rinish beradi — bot buni almashtira olmaydi. Ko'p mijozimiz ikkalasini birga qiladi.",
      },
      {
        q: "Bot ichida to'lov qabul qilsa bo'ladimi?",
        a: "Ha, Business tarifida Payme va Click orqali to'lov bot ichida amalga oshiriladi. Ulash ishlari narxga kiradi, to'lov tizimining komissiyasi esa provayderga to'g'ridan-to'g'ri to'lanadi.",
      },
      {
        q: "Botni o'zim boshqara olamanmi?",
        a: "Ha, admin panel barcha tariflarga kiradi: matn, narx, mahsulot va bo'limlarni o'zingiz o'zgartirasiz, arizalar va buyurtmalarni ko'rasiz, foydalanuvchilarga xabar yuborasiz.",
      },
      {
        q: "Bot uchun oylik to'lov bormi?",
        a: "Telegram botdan foydalanish bepul. Faqat bot joylashgan server (bulut) uchun oylik xarajat bo'ladi — odatda kichik summa. Business tarifidagi to'lov tizimi komissiyasi ham alohida.",
      },
      {
        q: "Keyinchalik mobil ilovaga o'tsak bo'ladimi?",
        a: "Ha. Bot ma'lumotlar bazasi va API asosida quriladi, shuning uchun keyinchalik sayt yoki mobil ilova shu tizim ustiga qo'shiladi — mijozlar va buyurtmalar bazasi bitta bo'lib qoladi.",
      },
      {
        q: "AI bilan bog'lash mumkinmi?",
        a: "Ha. Tugmali bot tez harakatlar uchun, AI esa erkin yozilgan savollarga javob berish uchun ishlatiladi. Ikkalasini bitta botda birlashtiramiz — bu Individual tarifga kiradi.",
      },
    ],
  },
  cta: {
    h: "Bot bilan boshlaymizmi?",
    p: "Bepul konsultatsiyada bot qanday vazifani yopishini aniqlaymiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Разработка Telegram-бота — цена от 10 млн сум",
    description:
      "Разработка Telegram-бота для бизнеса от 10 млн сум: приём заказов, каталог, оплата и уведомления. Полная версия — 25 млн сум. Самый доступный способ автоматизации в Узбекистане.",
  },
  hero: {
    eyebrow: "Telegram-бот",
    h1: "Разработка Telegram-бота — от 10 млн сум",
    lead:
      "В Узбекистане ваши клиенты уже в Telegram. Бот позволяет им заказать, оплатить и получить ответ прямо там, не переходя на сайт или в приложение, — а вам фиксирует каждое обращение.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Запуск за 2–4 недели",
      "Оплата через Payme и Click",
    ],
  },
  intro: {
    h: "Что такое Telegram-бот и почему он так эффективен в Узбекистане?",
    p: [
      "Telegram-бот — программа, работающая внутри мессенджера. Пользователю не нужно ничего устанавливать и регистрироваться: он открывает бота, нажимает кнопки и решает задачу — заказывает товар, записывается, получает документ или проверяет статус.",
      "В Узбекистане этот формат особенно силён: Telegram есть практически в каждом телефоне, и люди проводят в нём по несколько часов в день. Убедить установить новое приложение сложно, а в бот клиент заходит в одно касание. Поэтому бот часто оказывается самым дешёвым и самым быстрым цифровым каналом.",
      "Innosoft Systems делает бота не «игрушкой», а рабочим инструментом: заказы попадают в админ-панель, оплата проходит через Payme и Click, сообщения отправляются автоматически, а статистика показывает, что работает. При необходимости связываем бота с CRM или 1С.",
    ],
  },
  definition: {
    term: "Что такое Telegram-бот?",
    text:
      "Telegram-бот — автоматическая программа внутри мессенджера, где пользователь без установки и регистрации может оформить заказ, оплатить и получить информацию.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества Telegram-бота",
    sub: "Почему цифровизация часто начинается с бота:",
    items: [
      "Самый доступный цифровой канал",
      "Запуск за 2–4 недели",
      "Клиенту не нужно ничего устанавливать",
      "Telegram уже есть у всех",
      "Оплата через Payme и Click",
      "Заказы фиксируются автоматически",
      "Рассылка сообщений бесплатна",
      "Работает 24/7",
      "Связывается с сайтом или CRM",
      "Позже вырастает в приложение",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Боты и системы, которые мы построили",
    sub: "Каждый проект с нуля: сценарии, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["besh-market-app", "bobo-market-app", "myyurist-app"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что Telegram-бот даёт бизнесу",
    sub: "Бот — канал, который закрывает большую задачу небольшим бюджетом.",
    items: [
      {
        t: "Удобно клиенту",
        d: "Никакой установки приложения, регистрации и забытых паролей. Одно касание — и клиент уже оформляет заказ.",
      },
      {
        t: "Минимальная цена входа",
        d: "В разы дешевле сайта или мобильного приложения. Для малого бизнеса это самый доступный старт автоматизации.",
      },
      {
        t: "Бесплатный канал рассылок",
        d: "В отличие от SMS, отправка сообщений клиентам через бота бесплатна: акции, статус заказа, напоминания.",
      },
      {
        t: "Конец ручной переписке",
        d: "Заказ оформляется кнопками и попадает в админ-панель готовым — менеджеру не нужно переписываться с каждым.",
      },
      {
        t: "Оплата прямо здесь",
        d: "Оплата через Payme и Click проходит внутри бота — уводить клиента на другой сайт не нужно.",
      },
      {
        t: "Быстрая площадка для проверки",
        d: "Чтобы протестировать новую услугу или товар, бот — самый быстрый путь: запуск за пару недель.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Какому бизнесу нужен Telegram-бот",
    sub: "Сферам с частым общением с клиентами, где вести заказы вручную уже тяжело.",
    items: [
      {
        t: "Кафе, рестораны и доставка",
        d: "Меню, корзина, адрес, оплата и статус заказа — всё внутри бота.",
      },
      {
        t: "Небольшие магазины",
        d: "Каталог, цены, акции и заказы — начать продавать, не создавая сайт.",
      },
      {
        t: "Сервисные компании",
        d: "Салон, клиника, автосервис: запись, напоминания и повторные визиты.",
      },
      {
        t: "Учебные центры",
        d: "Запись на курс, расписание, домашние задания, посещаемость и напоминания об оплате.",
      },
      {
        t: "Внутренний бот для сотрудников",
        d: "Заявления на отпуск, посещаемость, распределение задач и оперативные отчёты.",
      },
      {
        t: "Информационные боты и поддержка",
        d: "Частые вопросы, шаблоны документов и приём обращений.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость Telegram-бота — 3 тарифа",
    sub: "Цены открытые и разовые. В каждый тариф входят админ-панель и техподдержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатной консультации и зависит от списка функций. Расходы на сервер (облако) обычно составляют небольшую сумму в месяц и оплачиваются отдельно.",
    tiers: [
      {
        name: "Start",
        tagline: "Бот заявок и информации",
        price: "10 000 000",
        priceNote: "сум",
        term: "2–3 недели",
        best: "Навести порядок в обращениях и быстро запуститься",
        cta: "Выбрать Start",
        features: [
          "Кнопочное меню и сценарий диалога",
          "Разделы услуг, цен и информации",
          "Приём заявок: имя, телефон, запрос",
          "Мгновенное уведомление менеджеру",
          "Интерфейс на узбекском и русском",
          "Админ-панель: список заявок и редактирование текстов",
          "Массовая рассылка пользователям",
          "Базовая статистика: пользователи и заявки",
          "Установка на сервер и запуск",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Business",
        tagline: "Каталог, оплата и интеграции",
        price: "25 000 000",
        priceNote: "сум",
        term: "4–7 недель",
        best: "Наладить полноценные продажи через бота",
        cta: "Выбрать Business",
        featured: true,
        features: [
          "Все возможности Start",
          "Каталог товаров: категории, фото, цена, поиск",
          "Корзина и оформление заказа",
          "Онлайн-оплата через Payme и Click",
          "Адрес доставки и отправка геолокации",
          "Отслеживание статуса заказа и автоматические сообщения",
          "Лояльность: промокоды, скидки, баллы",
          "Интеграция с CRM, 1С или Google Sheets",
          "Расширенная админ-панель: заказы, товары, отчёты",
          "Рассылки по сегментам",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Индивидуально",
        tagline: "Сложное решение",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Ботам с несколькими ролями, ИИ или подключением к внутренним системам",
        cta: "Запросить предложение",
        features: [
          "Бот с несколькими ролями (клиент, курьер, менеджер, филиал)",
          "ИИ-ассистент: ответы на свободные вопросы",
          "Telegram Mini App (полноценный интерфейс внутри бота)",
          "Интеграция с ERP, складом или внутренними системами",
          "Обработка голосовых сообщений и документов",
          "Подготовка к высоким нагрузкам и мониторинг",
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
      "Бесплатная консультация и составление сценария бота",
      "Регистрация в BotFather и настройка",
      "Подготовка структуры кнопок и текстов",
      "Интерфейс на узбекском и русском",
      "Админ-панель и права доступа",
      "Установка на сервер, HTTPS и резервное копирование",
      "Тестирование и проверка на реальных пользователях",
      "Видеоинструкция по управлению ботом",
      "Git-репозиторий и полное владение кодом на вашей стороне",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как создаётся Telegram-бот",
    sub: "Четыре этапа — это наша самая быстрая услуга.",
    steps: [
      {
        t: "Составление сценария",
        time: "2–4 дня",
        d: "Определяем, какую задачу решает бот и какой путь проходит пользователь: какая кнопка что делает.",
      },
      {
        t: "Тексты и структура",
        time: "2–4 дня",
        d: "Готовим меню, разделы и тексты сообщений на двух языках. После вашего утверждения идём дальше.",
      },
      {
        t: "Разработка",
        time: "1–4 недели",
        d: "Собираем бота и админ-панель, подключаем оплату и интеграции. Вы пробуете на каждом этапе.",
      },
      {
        t: "Запуск",
        time: "2–4 дня",
        d: "Бот размещается на сервере, тестируется и открывается клиентам. Вас обучаем управлению.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы о Telegram-ботах.",
    items: [
      {
        q: "Сколько стоит разработка Telegram-бота?",
        a: "У нас цены начинаются от 10 000 000 сум — это бот с кнопочным меню, информационными разделами, приёмом заявок и админ-панелью. Полная версия с каталогом, корзиной, оплатой Payme/Click и интеграцией с CRM стоит 25 000 000 сум. Для бота с несколькими ролями или ИИ цена определяется по договору.",
      },
      {
        q: "За сколько дней будет готов бот?",
        a: "Тариф Start запускается за 2–3 недели, Business — за 4–7 недель. Это наша самая быстрая услуга, поэтому её часто используют для проверки идеи.",
      },
      {
        q: "Можно ли сделать бота вместо сайта?",
        a: "Для старта — да. Если ваши клиенты в Telegram и Instagram, с ботом можно быстро начать продавать. Но сайт приносит бесплатный трафик из Google и даёт официальный вид — бот этого не заменит. Многие клиенты делают и то, и другое.",
      },
      {
        q: "Можно принимать оплату внутри бота?",
        a: "Да, в тарифе Business оплата через Payme и Click проходит внутри бота. Работы по подключению входят в стоимость, а комиссия платёжной системы оплачивается провайдеру напрямую.",
      },
      {
        q: "Смогу ли я управлять ботом сам?",
        a: "Да, админ-панель входит во все тарифы: тексты, цены, товары и разделы вы меняете сами, видите заявки и заказы, отправляете рассылки.",
      },
      {
        q: "Есть ли ежемесячная плата за бота?",
        a: "Использование Telegram-ботов бесплатно. Расход есть только на сервер (облако), где размещён бот, — обычно небольшая сумма. В тарифе Business отдельно идёт комиссия платёжной системы.",
      },
      {
        q: "Можно ли позже перейти на мобильное приложение?",
        a: "Да. Бот строится на базе данных и API, поэтому позже сайт или мобильное приложение надстраиваются над этой же системой — база клиентов и заказов остаётся одна.",
      },
      {
        q: "Можно ли подключить ИИ?",
        a: "Да. Кнопочный бот отвечает за быстрые действия, а ИИ — за свободно сформулированные вопросы. Мы объединяем их в одном боте; это входит в тариф «Индивидуально».",
      },
    ],
  },
  cta: {
    h: "Начнём с бота?",
    p: "На бесплатной консультации определим, какую задачу закроет бот, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Telegram bot development — from 10M UZS",
    description:
      "Telegram bot development for business from 10M UZS: order taking, catalogue, payments and notifications. Full version — 25M UZS. The most affordable route to automation in Uzbekistan.",
  },
  hero: {
    eyebrow: "Telegram bot",
    h1: "Telegram bot development — from 10M UZS",
    lead:
      "In Uzbekistan your customers are already on Telegram. A bot lets them order, pay and get answers right there — without moving to a website or app — while recording every enquiry for you.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Live in 2–4 weeks",
      "Payme and Click payments",
    ],
  },
  intro: {
    h: "What is a Telegram bot and why does it work so well in Uzbekistan?",
    p: [
      "A Telegram bot is a program that runs inside the messenger. Users install nothing and register for nothing: they open the bot, tap buttons and get the job done — order a product, book a slot, receive a document or check a status.",
      "The format is especially strong in Uzbekistan because Telegram is on virtually every phone and people spend hours in it daily. Persuading someone to install a new app is hard; entering a bot takes one tap. That is why a bot is often the cheapest and fastest digital channel to launch.",
      "Innosoft Systems builds bots as working tools, not toys: orders land in an admin panel, payments run through Payme and Click, messages send automatically and statistics show what works. Where needed we connect the bot to your CRM or 1C.",
    ],
  },
  definition: {
    term: "What is a Telegram bot?",
    text:
      "A Telegram bot is an automated program inside the messenger where users can place orders, pay and get information without installing or registering for anything.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of a Telegram bot",
    sub: "Why digitalisation often starts with a bot:",
    items: [
      "The most affordable digital channel",
      "Live in 2–4 weeks",
      "Customers install nothing",
      "Telegram is already on every phone",
      "Payments via Payme and Click",
      "Orders are recorded automatically",
      "Broadcasting messages is free",
      "Runs 24/7",
      "Connects to your website or CRM",
      "Grows into an app later",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Bots and systems we have built",
    sub: "Every project from scratch: scenarios, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["besh-market-app", "bobo-market-app", "myyurist-app"],
  },
  benefits: {
    eyebrow: "Why you need one",
    h: "What a Telegram bot does for your business",
    sub: "A bot closes a big job on a small budget.",
    items: [
      {
        t: "Convenient for customers",
        d: "No app install, no registration, no forgotten passwords. One tap and the customer is already ordering.",
      },
      {
        t: "The lowest entry price",
        d: "Several times cheaper than a website or mobile app. For small businesses it is the most accessible start to automation.",
      },
      {
        t: "A free messaging channel",
        d: "Unlike SMS, broadcasting to customers through a bot is free: promotions, order status, reminders.",
      },
      {
        t: "The end of manual chat",
        d: "Orders are placed through buttons and arrive complete in the admin panel — no messaging back and forth with every customer.",
      },
      {
        t: "Payment right there",
        d: "Payme and Click payments happen inside the bot — no need to send customers to another site.",
      },
      {
        t: "A fast testing ground",
        d: "To try a new service or product, a bot is the quickest route: live within a couple of weeks.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders one",
    h: "Which businesses need a Telegram bot",
    sub: "Sectors with frequent customer contact where handling orders by hand has become a burden.",
    items: [
      {
        t: "Cafés, restaurants and delivery",
        d: "Menu, cart, address, payment and order status — all inside the bot.",
      },
      {
        t: "Small shops",
        d: "Catalogue, prices, promotions and orders — start selling without building a website.",
      },
      {
        t: "Service businesses",
        d: "Salons, clinics, car services: bookings, reminders and repeat visits.",
      },
      {
        t: "Training centres",
        d: "Course enrolment, schedules, homework, attendance and payment reminders.",
      },
      {
        t: "Internal staff bots",
        d: "Leave requests, attendance, task assignment and quick reports.",
      },
      {
        t: "Information and support bots",
        d: "FAQs, document templates and enquiry handling.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Telegram bot price — three plans",
    sub: "Pricing is transparent and one-off. Every plan includes an admin panel and technical support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free consultation and depends on the feature list. Server (cloud) costs are usually a small monthly amount and are billed separately.",
    tiers: [
      {
        name: "Start",
        tagline: "Enquiry and information bot",
        price: "10,000,000",
        priceNote: "UZS and up",
        term: "2–3 weeks",
        best: "Bringing order to enquiries and launching quickly",
        cta: "Choose Start",
        features: [
          "Button menu and conversation scenario",
          "Service, pricing and information sections",
          "Enquiry capture: name, phone, request",
          "Instant notifications to your team",
          "Interface in Uzbek and Russian",
          "Admin panel: enquiry list and text editing",
          "Broadcast messages to users",
          "Basic statistics: users and enquiries",
          "Server deployment and launch",
          "6 months of technical support",
        ],
      },
      {
        name: "Business",
        tagline: "Catalogue, payments and integrations",
        price: "25,000,000",
        priceNote: "UZS",
        term: "4–7 weeks",
        best: "Running full sales through the bot",
        cta: "Choose Business",
        featured: true,
        features: [
          "Everything in Start",
          "Product catalogue: categories, photos, prices, search",
          "Cart and checkout",
          "Online payments via Payme and Click",
          "Delivery address and location sharing",
          "Order status tracking and automatic messages",
          "Loyalty: promo codes, discounts, points",
          "Integration with CRM, 1C or Google Sheets",
          "Extended admin panel: orders, products, reports",
          "Segmented broadcasts",
          "6 months of technical support",
        ],
      },
      {
        name: "Custom",
        tagline: "Complex solution",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Multi-role bots, AI or connections to internal systems",
        cta: "Request a quote",
        features: [
          "Multi-role bot (customer, courier, manager, branch)",
          "AI assistant answering free-form questions",
          "Telegram Mini App (a full interface inside the bot)",
          "Integration with ERP, warehouse or internal systems",
          "Voice message and document processing",
          "High-load readiness and monitoring",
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
      "Free consultation and bot scenario design",
      "BotFather registration and configuration",
      "Button structure and message copy",
      "Interface in Uzbek and Russian",
      "Admin panel and access rights",
      "Server deployment, HTTPS and backups",
      "Testing and verification with real users",
      "A video guide to managing the bot",
      "A Git repository with full code ownership on your side",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How a Telegram bot is built",
    sub: "Four stages — this is our fastest service.",
    steps: [
      {
        t: "Scenario design",
        time: "2–4 days",
        d: "We define what the bot must do and the path the user takes: which button does what.",
      },
      {
        t: "Copy and structure",
        time: "2–4 days",
        d: "Menus, sections and message copy are prepared in two languages. Once you approve, we move on.",
      },
      {
        t: "Development",
        time: "1–4 weeks",
        d: "The bot and admin panel are built and payments and integrations connected. You test at each stage.",
      },
      {
        t: "Launch",
        time: "2–4 days",
        d: "The bot is deployed, tested and opened to customers. We train you on managing it.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about Telegram bots.",
    items: [
      {
        q: "How much does a Telegram bot cost?",
        a: "Our pricing starts at 10,000,000 UZS — a bot with a button menu, information sections, enquiry capture and an admin panel. The full version with catalogue, cart, Payme/Click payments and CRM integration costs 25,000,000 UZS. For multi-role or AI-powered bots the price is agreed per project.",
      },
      {
        q: "How long does it take?",
        a: "The Start plan goes live in 2–3 weeks and Business in 4–7 weeks. It is our fastest service, which is why it is often used to test an idea.",
      },
      {
        q: "Can a bot replace a website?",
        a: "To start, yes. If your customers are on Telegram and Instagram you can begin selling quickly with a bot. But a website brings free traffic from Google and gives an official presence, which a bot cannot replace. Many clients run both.",
      },
      {
        q: "Can payments be taken inside the bot?",
        a: "Yes, on the Business plan payments via Payme and Click happen inside the bot. Setup work is included; the payment provider's commission is paid to them directly.",
      },
      {
        q: "Can I manage the bot myself?",
        a: "Yes, an admin panel is included in every plan: you edit text, prices, products and sections, see enquiries and orders, and send broadcasts.",
      },
      {
        q: "Is there a monthly fee for a bot?",
        a: "Using Telegram bots is free. The only ongoing cost is the server (cloud) the bot runs on — usually a small amount. On the Business plan the payment provider's commission is separate.",
      },
      {
        q: "Can we move to a mobile app later?",
        a: "Yes. The bot is built on a database and API, so a website or mobile app can later sit on the same system — the customer and order database stays the same.",
      },
      {
        q: "Can AI be connected?",
        a: "Yes. The button-based bot handles quick actions while AI answers free-form questions. We combine both in one bot; this falls under the Custom plan.",
      },
    ],
  },
  cta: {
    h: "Shall we start with a bot?",
    p: "In a free consultation we work out what the bot should cover and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const TELEGRAM_BOT: Record<Locale, ServiceContent> = { uz, ru, en };
