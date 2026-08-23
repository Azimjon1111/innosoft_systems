import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Kontekst reklama" sahifasi.
 * SEO: "Google Ads", "kontekst reklama", "reklama sozlash",
 * "Google reklama narxi", "Instagram reklama", "lid narxi".
 *
 * Narx modeli: INDIVIDUAL — reklama byudjeti va sohaga bog'liq.
 */

const uz: ServiceContent = {
  meta: {
    title: "Kontekst reklama — Google Ads sozlash va boshqarish",
    description:
      "Google Ads va ijtimoiy tarmoq reklamasini sozlash hamda boshqarish: kalit so'zlar, e'lonlar, kuzatuv va optimizatsiya. Xizmat narxi individual — omillar sahifada.",
  },
  hero: {
    eyebrow: "Kontekst reklama / Google Ads",
    h1: "Kontekst reklama — birinchi mijoz bugundanoq",
    lead:
      "SEO oylar talab qiladi, reklama esa bugun ishga tushadi. Biz e'lonni sizni qidirayotgan odamga ko'rsatamiz, har bir so'mni kuzatamiz va byudjetni natija chiqayotgan joyga yo'naltiramiz.",
    ctaPrimary: "Bepul hisob-kitob so'rash",
    ctaSecondary: "Jarayonni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "Har bir arizaning narxi ko'rinadi",
      "Byudjet sizning akkauntingizda",
    ],
  },
  intro: {
    h: "Kontekst reklama nima va u kimga foydali?",
    p: [
      "Kontekst reklama — foydalanuvchi biror narsani qidirganda, aynan shu so'rovga mos e'lonni ko'rsatish. Odam «Toshkentda konditsioner o'rnatish» deb yozadi va birinchi natijalarda sizning e'loningizni ko'radi. Ya'ni siz e'tiborni sotib olmaysiz — allaqachon mavjud ehtiyojga javob berasiz.",
      "Reklamaning SEO'dan asosiy farqi — tezlik. SEO natijasi 4–8 oyda ko'rinadi, reklama esa sozlangan kunidan ariza keltira boshlaydi. Kamchiligi ham shundan kelib chiqadi: byudjet tugashi bilan trafik ham to'xtaydi. Shuning uchun eng yaxshi natija ikkalasini birga olib borganda chiqadi.",
      "Innosoft Systems reklamani «e'lon joylash» sifatida emas, o'lchanadigan jarayon sifatida olib boradi. Avval kuzatuvni sozlaymiz — qaysi so'rov ariza keltirgani ko'rinishi kerak. Keyin kampaniya ishga tushadi va har hafta samarasiz so'rovlar o'chiriladi, ishlayotganiga esa byudjet qo'shiladi.",
    ],
  },
  definition: {
    term: "Kontekst reklama nima?",
    text:
      "Kontekst reklama — foydalanuvchining qidiruv so'roviga yoki qiziqishlariga mos e'lonni ko'rsatib, bosish uchun to'lanadigan reklama turi.",
  },
  quickWins: {
    eyebrow: "Nimalar kiradi",
    h: "Xizmatga nimalar kiradi",
    sub: "Ro'yxatdan sizga keraklilarini tanlaymiz — reja individual tuziladi:",
    items: [
      "Kalit so'zlar va raqobat tahlili",
      "Google Ads akkauntini sozlash",
      "Qidiruv, ko'rsatish va remarketing kampaniyalari",
      "Instagram va Facebook reklamasi",
      "E'lon matnlari va kreativlar",
      "Konversiya kuzatuvini sozlash",
      "Qo'nish sahifasini baholash va tavsiyalar",
      "Salbiy so'zlar bilan ishlash (behuda bosishni kesish)",
      "Haftalik optimizatsiya va stavka boshqaruvi",
      "Oylik hisobot: ariza soni va narxi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz olib borgan loyihalar",
    sub: "Reklama trafigi uchun qurilgan va optimallashtirilgan saytlar.",
    cta: "Barcha loyihalar",
    slugs: ["mountain-and-sea", "sts-market", "cleanza"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Kontekst reklama nima beradi?",
    sub: "Uning kuchi tezlik va o'lchanuvchanlikda.",
    items: [
      {
        t: "Natija bugundan",
        d: "Kampaniya ishga tushgan kuni birinchi tashriflar keladi. Yangi mahsulot yoki aksiyani tez sinash uchun eng qulay kanal.",
      },
      {
        t: "Har bir so'm ko'rinadi",
        d: "Qaysi so'rov necha ariza keltirgani va bitta ariza qanchaga tushgani raqamda. Bu — marketingdagi eng shaffof kanal.",
      },
      {
        t: "Faqat qiziqqanlarga",
        d: "E'lon aynan sizning mahsulotingizni qidirayotgan odamga ko'rsatiladi. Bu televizor yoki bannerdan farqli — behuda auditoriya yo'q.",
      },
      {
        t: "Byudjet to'liq nazoratda",
        d: "Kunlik chegara, hudud, vaqt va qurilma bo'yicha cheklov. Istalgan payt to'xtatish yoki oshirish mumkin.",
      },
      {
        t: "Qaytib kelmaganlarni qaytarish",
        d: "Saytga kirib, ariza qoldirmagan foydalanuvchiga remarketing orqali qayta murojaat qilinadi — bu odatda eng arzon ariza manbai.",
      },
      {
        t: "SEO uchun ma'lumot",
        d: "Reklama qaysi so'rovlar haqiqatda ariza keltirishini tez ko'rsatadi. Bu ma'lumot keyinchalik SEO rejasini aniqroq qiladi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlarga mos",
    h: "Kontekst reklama kimlar uchun samarali",
    sub: "Mahsuloti qidiriladigan va bitta mijoz qiymati reklama xarajatini oqlaydigan bizneslar.",
    items: [
      {
        t: "Tez ariza kerak bo'lganlar",
        d: "Yangi ochilgan biznes yoki sotuv rejasi qisilgan holat: SEO'ni kutishga vaqt yo'q.",
      },
      {
        t: "Mavsumiy bizneslar",
        d: "Konditsioner, isitish, bayram xizmatlari — talab ko'tarilgan paytda tez ko'rinish kerak.",
      },
      {
        t: "Xizmat ko'rsatuvchilar",
        d: "Klinika, yurist, ta'mirlash, klining — bitta mijoz qiymati yuqori, shuning uchun reklama tez o'zini oqlaydi.",
      },
      {
        t: "Internet-do'konlar",
        d: "Mahsulot kartochkalari uchun qidiruv va shopping kampaniyalari.",
      },
      {
        t: "Yangi mahsulotni sinovchilar",
        d: "G'oya bozorda ishlaydimi yoki yo'qmi — buni bir-ikki haftalik reklama aniq ko'rsatadi.",
      },
      {
        t: "SEO'ni endi boshlaganlar",
        d: "SEO natija bergunicha reklama trafikni ushlab turadi. Keyinchalik reklama byudjeti kamaytiriladi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Ish formatlari",
    h: "Reklama bo'yicha uch format",
    sub: "Xizmat narxi va reklama byudjeti — bu ikki alohida narsa. Byudjet to'g'ridan-to'g'ri Google yoki Meta'ga to'lanadi.",
    note:
      "Muhim: reklama byudjeti sizning o'z akkauntingizdan to'lanadi va u bizga o'tmaydi — siz har bir so'mni o'zingiz ko'rib turasiz. Biz faqat sozlash va boshqarish xizmati uchun haq olamiz. Aniq summa bepul hisob-kitobdan keyin, soha va byudjet hajmiga qarab beriladi.",
    tiers: [
      {
        name: "Sozlash",
        tagline: "Bir martalik ishga tushirish",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "1–2 hafta",
        best: "Akkauntni to'g'ri sozlab, keyin o'z jamoangiz bilan yuritish",
        cta: "Hisob-kitob so'rash",
        features: [
          "Kalit so'zlar va raqobat tahlili",
          "Google Ads akkauntini noldan sozlash",
          "Qidiruv kampaniyalari va e'lon guruhlari",
          "E'lon matnlari (o'zbek va rus tilida)",
          "Salbiy so'zlar ro'yxati",
          "Konversiya kuzatuvi va analitikani ulash",
          "Qo'nish sahifasi bo'yicha tavsiyalar",
          "Akkauntni boshqarish bo'yicha o'qitish",
        ],
      },
      {
        name: "Boshqaruv",
        tagline: "Doimiy yuritish va optimizatsiya",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "Reklamadan doimiy va bashorat qilinadigan ariza oqimi",
        cta: "Hisob-kitob so'rash",
        featured: true,
        features: [
          "Barcha Sozlash ishlari",
          "Haftalik optimizatsiya: stavkalar, so'rovlar, e'lonlar",
          "Samarasiz so'rovlarni o'chirish va byudjetni qayta taqsimlash",
          "Remarketing kampaniyalari",
          "Instagram va Facebook reklamasi",
          "E'lon va kreativlarni muntazam yangilash",
          "A/B testlash: sarlavha, matn, sahifa",
          "Oylik hisobot: ariza soni, narxi va dinamikasi",
          "Har oy natijalar bo'yicha uchrashuv",
        ],
      },
      {
        name: "Kompleks",
        tagline: "Reklama + qo'nish sahifasi + tahlil",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "Katta byudjet va bir nechta yo'nalish bilan ishlash",
        cta: "Taklif so'rash",
        features: [
          "Barcha Boshqaruv ishlari",
          "Kampaniyalar uchun alohida qo'nish sahifalari",
          "Chuqur analitika: qaysi kanal qanday mijoz keltiryapti",
          "CRM bilan bog'lash: ariza bitimga aylandimi",
          "Bir nechta hudud, til yoki mahsulot yo'nalishi",
          "Shopping va katalog kampaniyalari",
          "Konversiya optimizatsiyasi bo'yicha tavsiyalar",
          "Shaxsiy menejer",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Narx omillari",
    h: "Narxga qanday omillar ta'sir qiladi",
    sub: "Xizmat narxi va kutilayotgan natija quyidagilarga bog'liq.",
    items: [
      "Reklama byudjeti hajmi: kichik byudjetga kamroq boshqaruv vaqti kerak",
      "Soha raqobati: bosish narxi qanchalik yuqori",
      "Kampaniyalar soni va turi: faqat qidiruvmi yoki remarketing va shopping ham",
      "Platformalar: faqat Google yoki Instagram/Facebook ham",
      "Hudud va til: bitta shahar yoki butun O'zbekiston, bir yoki uch til",
      "Mahsulotlar soni: bitta xizmat yoki katta katalog",
      "Qo'nish sahifasining holati: mavjudmi yoki yaratish kerakmi",
      "Kuzatuv holati: analitika sozlanganmi yoki noldan qilish kerakmi",
      "Hisobot chuqurligi: oddiy hisobot yoki CRM bilan bog'langan tahlil",
      "Akkaunt tarixi: yangi akkauntmi yoki avval ishlatilganmi",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Reklama qanday ishga tushiriladi",
    sub: "Odatda birinchi arizalar ishga tushirilgandan keyin bir necha kun ichida keladi.",
    steps: [
      {
        t: "Tahlil va hisob-kitob",
        time: "2–4 kun",
        d: "Sohangiz, raqobat va so'rovlar tahlil qilinadi. Taxminiy bosish narxi va kutilayotgan ariza soni hisoblanadi.",
      },
      {
        t: "Kuzatuvni sozlash",
        time: "2–3 kun",
        d: "Analitika va konversiya kuzatuvi ulanadi. Busiz reklama «ko'r» ishlaydi — qaysi so'rov ariza berayotgani ko'rinmaydi.",
      },
      {
        t: "Kampaniyalarni qurish",
        time: "3–7 kun",
        d: "Kalit so'zlar, e'lon guruhlari, matnlar va salbiy so'zlar tayyorlanadi. Byudjet va hudud sozlanadi.",
      },
      {
        t: "Ishga tushirish",
        time: "1 kun",
        d: "Kampaniyalar yoqiladi. Birinchi kunlarda kuzatuv zichroq bo'ladi — noto'g'ri so'rovlar darhol kesiladi.",
      },
      {
        t: "Optimizatsiya",
        time: "har hafta",
        d: "Ishlamayotgan so'rov va e'lonlar o'chiriladi, ishlayotganiga byudjet qo'shiladi. Ariza narxi bosqichma-bosqich tushiriladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Kontekst reklama bo'yicha eng ko'p so'raladigan savollarga ochiq javoblar.",
    items: [
      {
        q: "Reklama xizmati qancha turadi?",
        a: "Xizmat narxi individual va u byudjet hajmi, soha raqobati hamda kampaniyalar soniga bog'liq. Muhim nuqta: reklama byudjeti bu narxga kirmaydi — u sizning akkauntingizdan to'g'ridan-to'g'ri Google yoki Meta'ga to'lanadi. Aniq summani bepul hisob-kitobdan keyin aytamiz.",
      },
      {
        q: "Byudjet kimning akkauntida bo'ladi?",
        a: "Sizniki. Google Ads akkaunti sizning kompaniyangiz nomiga ochiladi, karta ham sizniki bo'ladi. Biz boshqaruv huquqi olamiz. Bu shaffoflik demak: har bir so'm qayerga ketganini o'zingiz ko'rasiz va hamkorlik to'xtasa akkaunt sizda qoladi.",
      },
      {
        q: "Qancha byudjet kerak?",
        a: "Bu sohaga bog'liq: bir bosish narxi 500 so'mdan 15 000 so'mgacha bo'lishi mumkin. Hisob-kitob bosqichida sohangizdagi taxminiy bosish narxini va oyiga qancha ariza kutish mumkinligini ko'rsatamiz. Juda kichik byudjet bilan boshlash mumkin, lekin ma'lumot yig'ilishi sekinroq bo'ladi.",
      },
      {
        q: "Bitta ariza qanchaga tushadi?",
        a: "Buni oldindan aniq aytib bo'lmaydi — u soha, mavsum, qo'nish sahifasi sifati va raqobatga bog'liq. Lekin biz birinchi 2–4 haftadan keyin haqiqiy raqamni ko'rsatamiz va uni bosqichma-bosqich tushirish ustida ishlaymiz.",
      },
      {
        q: "SEO bilan reklama orasida qaysi biri yaxshiroq?",
        a: "Ular boshqa vazifani bajaradi. Reklama darhol natija beradi, lekin to'lov to'xtasa trafik ham to'xtaydi. SEO sekin, lekin uzoq muddatli. Ko'p mijozimiz reklamadan boshlab, parallel SEO olib boradi va vaqt o'tishi bilan reklama ulushini kamaytiradi.",
      },
      {
        q: "Saytim reklama uchun tayyormi?",
        a: "Buni hisob-kitob bosqichida tekshiramiz. Agar sayt sekin bo'lsa, mobilda noqulay bo'lsa yoki aloqa tugmasi ko'rinmasa — reklama pulini behuda sarflaydi. Bunday holatda avval sahifani tuzatishni tavsiya qilamiz.",
      },
      {
        q: "Natijani qanday ko'raman?",
        a: "Analitika va konversiya kuzatuvi orqali: necha bosish, necha ariza, bitta ariza qanchaga tushdi, qaysi so'rov ishladi. Har oy yozma hisobot va uchrashuv bo'ladi. Xohlasangiz, akkauntga o'zingiz ham kirib ko'rishingiz mumkin.",
      },
      {
        q: "Instagram reklamasi ham qilasizmi?",
        a: "Ha, Instagram va Facebook reklamasi Boshqaruv va Kompleks shartlariga kiradi. O'zbekiston bozorida ko'p sohalar uchun aynan ijtimoiy tarmoq reklamasi Google'dan arzonroq ariza beradi — buni hisob-kitobda ko'rsatamiz.",
      },
    ],
  },
  cta: {
    h: "Reklama sizga qancha ariza keltira oladi?",
    p: "Bepul hisob-kitobda sohangizdagi bosish narxini, taxminiy ariza sonini va kerakli byudjetni ko'rsatamiz. Majburiyat yo'q.",
    button: "Bepul hisob-kitob so'rash",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Контекстная реклама — настройка и ведение Google Ads",
    description:
      "Настройка и ведение Google Ads и рекламы в соцсетях: ключевые слова, объявления, отслеживание и оптимизация. Стоимость услуги индивидуальная — факторы на странице.",
  },
  hero: {
    eyebrow: "Контекстная реклама / Google Ads",
    h1: "Контекстная реклама — первые клиенты уже сегодня",
    lead:
      "SEO требует месяцев, реклама запускается сегодня. Мы показываем объявление тому, кто уже ищет вас, отслеживаем каждый сум и направляем бюджет туда, где есть результат.",
    ctaPrimary: "Запросить бесплатный расчёт",
    ctaSecondary: "Посмотреть процесс",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Видна стоимость каждой заявки",
      "Бюджет на вашем аккаунте",
    ],
  },
  intro: {
    h: "Что такое контекстная реклама и кому она полезна?",
    p: [
      "Контекстная реклама — показ объявления, точно соответствующего тому, что человек ищет. Пользователь набирает «установка кондиционера в Ташкенте» и видит ваше объявление в первых результатах. То есть вы не покупаете внимание — вы отвечаете на уже существующую потребность.",
      "Главное отличие рекламы от SEO — скорость. Результат SEO виден через 4–8 месяцев, а реклама начинает приводить заявки в день настройки. Отсюда же и её минус: закончился бюджет — прекратился трафик. Поэтому лучший результат даёт их сочетание.",
      "Innosoft Systems ведёт рекламу не как «размещение объявлений», а как измеряемый процесс. Сначала настраиваем отслеживание — должно быть видно, какой запрос приносит заявки. Затем запускаем кампании и каждую неделю отключаем неэффективные запросы, добавляя бюджет туда, где есть отдача.",
    ],
  },
  definition: {
    term: "Что такое контекстная реклама?",
    text:
      "Контекстная реклама — вид рекламы с оплатой за клик, при котором объявление показывается в соответствии с поисковым запросом или интересами пользователя.",
  },
  quickWins: {
    eyebrow: "Что входит",
    h: "Что входит в услугу",
    sub: "Из этого списка выбираем нужное — план составляется индивидуально:",
    items: [
      "Анализ ключевых слов и конкурентов",
      "Настройка аккаунта Google Ads",
      "Поисковые, медийные и ремаркетинговые кампании",
      "Реклама в Instagram и Facebook",
      "Тексты объявлений и креативы",
      "Настройка отслеживания конверсий",
      "Оценка посадочной страницы и рекомендации",
      "Работа с минус-словами (отсечение пустых кликов)",
      "Еженедельная оптимизация и управление ставками",
      "Ежемесячный отчёт: количество и стоимость заявок",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Проекты, которые мы вели",
    sub: "Сайты, построенные и оптимизированные под рекламный трафик.",
    cta: "Все проекты",
    slugs: ["mountain-and-sea", "sts-market", "cleanza"],
  },
  benefits: {
    eyebrow: "Зачем нужна",
    h: "Что даёт контекстная реклама",
    sub: "Её сила — в скорости и измеримости.",
    items: [
      {
        t: "Результат с первого дня",
        d: "Первые визиты приходят в день запуска кампании. Самый удобный канал, чтобы быстро проверить новый продукт или акцию.",
      },
      {
        t: "Виден каждый сум",
        d: "Сколько заявок принёс каждый запрос и во сколько обошлась одна заявка — в цифрах. Это самый прозрачный канал в маркетинге.",
      },
      {
        t: "Только заинтересованным",
        d: "Объявление видит тот, кто ищет именно ваш продукт. В отличие от телевидения или баннеров, пустой аудитории нет.",
      },
      {
        t: "Бюджет под контролем",
        d: "Ограничения по дневному лимиту, региону, времени и устройствам. Остановить или увеличить можно в любой момент.",
      },
      {
        t: "Возврат тех, кто ушёл",
        d: "Пользователю, зашедшему на сайт и не оставившему заявку, показываем ремаркетинг — обычно это самый дешёвый источник заявок.",
      },
      {
        t: "Данные для SEO",
        d: "Реклама быстро показывает, какие запросы действительно приносят заявки. Эти данные затем делают SEO-план точнее.",
      },
    ],
  },
  audience: {
    eyebrow: "Кому подходит",
    h: "Кому реклама приносит результат",
    sub: "Бизнесу, чей продукт ищут и где ценность клиента окупает рекламные расходы.",
    items: [
      {
        t: "Тем, кому заявки нужны быстро",
        d: "Только открывшийся бизнес или горящий план продаж: ждать SEO некогда.",
      },
      {
        t: "Сезонному бизнесу",
        d: "Кондиционеры, отопление, праздничные услуги — нужно быть на виду в момент всплеска спроса.",
      },
      {
        t: "Сервисным компаниям",
        d: "Клиника, юрист, ремонт, клининг — высокая ценность клиента, поэтому реклама окупается быстро.",
      },
      {
        t: "Интернет-магазинам",
        d: "Поисковые и шопинг-кампании под карточки товаров.",
      },
      {
        t: "Тем, кто проверяет новый продукт",
        d: "Работает идея на рынке или нет — пара недель рекламы даёт ясный ответ.",
      },
      {
        t: "Тем, кто только начал SEO",
        d: "Пока SEO не дало результата, реклама удерживает трафик. Позже её долю можно снижать.",
      },
    ],
  },
  pricing: {
    eyebrow: "Форматы работы",
    h: "Три формата работы по рекламе",
    sub: "Стоимость услуги и рекламный бюджет — две разные вещи. Бюджет оплачивается напрямую Google или Meta.",
    note:
      "Важно: рекламный бюджет оплачивается с вашего собственного аккаунта и к нам не поступает — вы видите каждый сум. Мы берём оплату только за настройку и ведение. Точная сумма называется после бесплатного расчёта, исходя из ниши и объёма бюджета.",
    tiers: [
      {
        name: "Настройка",
        tagline: "Разовый запуск",
        price: "По договору",
        priceNote: "",
        term: "1–2 недели",
        best: "Настроить аккаунт правильно и дальше вести его своей командой",
        cta: "Запросить расчёт",
        features: [
          "Анализ ключевых слов и конкурентов",
          "Настройка аккаунта Google Ads с нуля",
          "Поисковые кампании и группы объявлений",
          "Тексты объявлений (узбекский и русский)",
          "Список минус-слов",
          "Подключение отслеживания конверсий и аналитики",
          "Рекомендации по посадочной странице",
          "Обучение управлению аккаунтом",
        ],
      },
      {
        name: "Ведение",
        tagline: "Постоянная работа и оптимизация",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Постоянному и прогнозируемому потоку заявок с рекламы",
        cta: "Запросить расчёт",
        featured: true,
        features: [
          "Все работы тарифа «Настройка»",
          "Еженедельная оптимизация: ставки, запросы, объявления",
          "Отключение неэффективных запросов и перераспределение бюджета",
          "Ремаркетинговые кампании",
          "Реклама в Instagram и Facebook",
          "Регулярное обновление объявлений и креативов",
          "A/B-тесты: заголовки, тексты, страницы",
          "Ежемесячный отчёт: количество, стоимость и динамика заявок",
          "Ежемесячная встреча по результатам",
        ],
      },
      {
        name: "Комплекс",
        tagline: "Реклама + посадочные + аналитика",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Большим бюджетам и работе по нескольким направлениям",
        cta: "Запросить предложение",
        features: [
          "Все работы тарифа «Ведение»",
          "Отдельные посадочные страницы под кампании",
          "Глубокая аналитика: какой канал каких клиентов приводит",
          "Связка с CRM: превратилась ли заявка в сделку",
          "Несколько регионов, языков или продуктовых направлений",
          "Шопинг- и каталожные кампании",
          "Рекомендации по оптимизации конверсии",
          "Персональный менеджер",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Факторы цены",
    h: "Какие факторы влияют на цену",
    sub: "Стоимость услуги и ожидаемый результат зависят от следующего.",
    items: [
      "Объём рекламного бюджета: небольшому бюджету требуется меньше времени на ведение",
      "Конкуренция в нише: насколько высока стоимость клика",
      "Количество и типы кампаний: только поиск или также ремаркетинг и шопинг",
      "Площадки: только Google или ещё Instagram/Facebook",
      "Регион и язык: один город или весь Узбекистан, один язык или три",
      "Количество продуктов: одна услуга или большой каталог",
      "Состояние посадочной страницы: есть она или её нужно создать",
      "Состояние отслеживания: аналитика настроена или делается с нуля",
      "Глубина отчётности: обычный отчёт или аналитика в связке с CRM",
      "История аккаунта: новый он или уже использовался",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как запускается реклама",
    sub: "Обычно первые заявки приходят в течение нескольких дней после запуска.",
    steps: [
      {
        t: "Анализ и расчёт",
        time: "2–4 дня",
        d: "Анализируем нишу, конкурентов и запросы. Считаем ориентировочную стоимость клика и ожидаемое количество заявок.",
      },
      {
        t: "Настройка отслеживания",
        time: "2–3 дня",
        d: "Подключаем аналитику и отслеживание конверсий. Без этого реклама работает «вслепую» — непонятно, какой запрос даёт заявки.",
      },
      {
        t: "Сборка кампаний",
        time: "3–7 дней",
        d: "Готовим ключевые слова, группы объявлений, тексты и минус-слова. Настраиваем бюджет и регионы.",
      },
      {
        t: "Запуск",
        time: "1 день",
        d: "Включаем кампании. В первые дни наблюдение плотнее — нерелевантные запросы отсекаются сразу.",
      },
      {
        t: "Оптимизация",
        time: "еженедельно",
        d: "Отключаем неработающие запросы и объявления, добавляем бюджет работающим. Стоимость заявки поэтапно снижается.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Открытые ответы на самые частые вопросы о контекстной рекламе.",
    items: [
      {
        q: "Сколько стоит услуга по рекламе?",
        a: "Стоимость услуги индивидуальна и зависит от объёма бюджета, конкуренции в нише и количества кампаний. Важный момент: рекламный бюджет в эту цену не входит — он оплачивается с вашего аккаунта напрямую Google или Meta. Точную сумму называем после бесплатного расчёта.",
      },
      {
        q: "На чьём аккаунте будет бюджет?",
        a: "На вашем. Аккаунт Google Ads открывается на вашу компанию, карта тоже ваша. Мы получаем права управления. Это прозрачность: вы видите, куда ушёл каждый сум, а при прекращении сотрудничества аккаунт остаётся у вас.",
      },
      {
        q: "Какой бюджет нужен?",
        a: "Зависит от ниши: стоимость клика может быть от 500 до 15 000 сум. На этапе расчёта покажем ориентировочную стоимость клика в вашей нише и сколько заявок можно ожидать в месяц. Начать можно и с небольшого бюджета, но данные будут накапливаться медленнее.",
      },
      {
        q: "Во сколько обойдётся одна заявка?",
        a: "Точно сказать заранее нельзя — это зависит от ниши, сезона, качества посадочной страницы и конкуренции. Но уже через 2–4 недели мы показываем реальную цифру и работаем над её поэтапным снижением.",
      },
      {
        q: "Что лучше — SEO или реклама?",
        a: "Они решают разные задачи. Реклама даёт результат сразу, но останавливается вместе с оплатой. SEO медленное, но долгосрочное. Многие наши клиенты начинают с рекламы, параллельно ведут SEO и со временем снижают долю рекламы.",
      },
      {
        q: "Готов ли мой сайт к рекламе?",
        a: "Это проверяем на этапе расчёта. Если сайт медленный, неудобен на мобильном или на нём не видно кнопки связи — реклама будет расходовать деньги впустую. В таком случае сначала рекомендуем доработать страницу.",
      },
      {
        q: "Как я увижу результат?",
        a: "Через аналитику и отслеживание конверсий: сколько кликов, сколько заявок, во сколько обошлась заявка, какой запрос сработал. Ежемесячно предоставляем письменный отчёт и встречу. При желании вы можете заходить в аккаунт сами.",
      },
      {
        q: "Делаете ли вы рекламу в Instagram?",
        a: "Да, реклама в Instagram и Facebook входит в тарифы «Ведение» и «Комплекс». На рынке Узбекистана во многих нишах именно соцсети дают более дешёвую заявку, чем Google, — мы покажем это в расчёте.",
      },
    ],
  },
  cta: {
    h: "Сколько заявок может принести реклама?",
    p: "На бесплатном расчёте покажем стоимость клика в вашей нише, ориентировочное количество заявок и необходимый бюджет. Без обязательств.",
    button: "Запросить бесплатный расчёт",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "PPC advertising — Google Ads setup and management",
    description:
      "Google Ads and social advertising setup and management: keywords, creatives, tracking and optimisation. Service pricing is individual — the factors are on this page.",
  },
  hero: {
    eyebrow: "PPC advertising / Google Ads",
    h1: "PPC advertising — your first customers today",
    lead:
      "SEO takes months; advertising starts today. We put your ad in front of the people already searching for you, track every som and move budget to whatever is producing results.",
    ctaPrimary: "Request a free estimate",
    ctaSecondary: "See the process",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Cost per enquiry is visible",
      "Budget stays in your account",
    ],
  },
  intro: {
    h: "What is PPC advertising and who benefits from it?",
    p: [
      "PPC advertising shows an ad that matches exactly what someone is searching for. A user types 'air conditioner installation in Tashkent' and sees your ad among the first results. You are not buying attention — you are answering demand that already exists.",
      "The key difference from SEO is speed. SEO shows results in four to eight months; advertising starts producing enquiries the day it is configured. Its weakness follows from the same fact: when the budget stops, so does the traffic. That is why the two work best together.",
      "Innosoft Systems runs advertising as a measured process rather than 'placing ads'. First we set up tracking — it must be visible which query produces enquiries. Then campaigns launch and every week we switch off what does not work and add budget to what does.",
    ],
  },
  definition: {
    term: "What is PPC advertising?",
    text:
      "PPC advertising is pay-per-click advertising in which an ad is shown according to a user's search query or interests.",
  },
  quickWins: {
    eyebrow: "What's involved",
    h: "What the service includes",
    sub: "We select what you need from this list — the plan is built individually:",
    items: [
      "Keyword and competitor research",
      "Google Ads account setup",
      "Search, display and remarketing campaigns",
      "Instagram and Facebook advertising",
      "Ad copy and creatives",
      "Conversion tracking setup",
      "Landing page assessment and recommendations",
      "Negative keyword management (cutting wasted clicks)",
      "Weekly optimisation and bid management",
      "Monthly reporting: enquiry volume and cost",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Projects we have run",
    sub: "Sites built and optimised for advertising traffic.",
    cta: "All projects",
    slugs: ["mountain-and-sea", "sts-market", "cleanza"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What PPC advertising delivers",
    sub: "Its strengths are speed and measurability.",
    items: [
      {
        t: "Results from day one",
        d: "The first visits arrive on the day the campaign goes live. It is the most convenient channel for testing a new product or promotion quickly.",
      },
      {
        t: "Every som is visible",
        d: "How many enquiries each query produced and what each one cost, in numbers. It is the most transparent channel in marketing.",
      },
      {
        t: "Only interested people",
        d: "The ad reaches someone searching for your product specifically. Unlike television or banners, there is no wasted audience.",
      },
      {
        t: "Budget under control",
        d: "Daily caps and limits by region, time and device. You can pause or increase at any moment.",
      },
      {
        t: "Bringing back the ones who left",
        d: "Visitors who did not enquire are reached again through remarketing — usually the cheapest source of enquiries.",
      },
      {
        t: "Data for SEO",
        d: "Advertising quickly shows which queries genuinely produce enquiries. That data then sharpens the SEO plan.",
      },
    ],
  },
  audience: {
    eyebrow: "Who it suits",
    h: "Who PPC works for",
    sub: "Businesses whose product is searched for and where customer value justifies the ad spend.",
    items: [
      {
        t: "Those who need enquiries fast",
        d: "A newly opened business or a tight sales target: there is no time to wait for SEO.",
      },
      {
        t: "Seasonal businesses",
        d: "Air conditioning, heating, holiday services — you need visibility exactly when demand spikes.",
      },
      {
        t: "Service companies",
        d: "Clinics, lawyers, repairs, cleaning — high customer value means advertising pays back quickly.",
      },
      {
        t: "Online stores",
        d: "Search and shopping campaigns for individual product listings.",
      },
      {
        t: "Those testing a new product",
        d: "Whether an idea works in the market becomes clear after a couple of weeks of advertising.",
      },
      {
        t: "Those starting SEO",
        d: "Advertising holds up traffic until SEO delivers. Its share can be reduced later.",
      },
    ],
  },
  pricing: {
    eyebrow: "Ways of working",
    h: "Three formats for advertising work",
    sub: "The service fee and the ad budget are two different things. The budget is paid directly to Google or Meta.",
    note:
      "Important: the advertising budget is paid from your own account and never passes through us — you see every som. We charge only for setup and management. The exact figure is given after a free estimate based on your niche and budget size.",
    tiers: [
      {
        name: "Setup",
        tagline: "One-off launch",
        price: "On request",
        priceNote: "",
        term: "1–2 weeks",
        best: "Getting the account set up properly and running it in-house afterwards",
        cta: "Request an estimate",
        features: [
          "Keyword and competitor research",
          "Google Ads account built from scratch",
          "Search campaigns and ad groups",
          "Ad copy (Uzbek and Russian)",
          "Negative keyword list",
          "Conversion tracking and analytics connection",
          "Landing page recommendations",
          "Training on managing the account",
        ],
      },
      {
        name: "Management",
        tagline: "Ongoing running and optimisation",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "A steady, predictable flow of enquiries from advertising",
        cta: "Request an estimate",
        featured: true,
        features: [
          "Everything in Setup",
          "Weekly optimisation: bids, queries, ads",
          "Switching off unproductive queries and reallocating budget",
          "Remarketing campaigns",
          "Instagram and Facebook advertising",
          "Regular refreshes of ads and creatives",
          "A/B testing: headlines, copy, pages",
          "Monthly reporting: enquiry volume, cost and trend",
          "A monthly review meeting",
        ],
      },
      {
        name: "Comprehensive",
        tagline: "Ads + landing pages + analytics",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "Larger budgets and several product directions",
        cta: "Request a quote",
        features: [
          "Everything in Management",
          "Dedicated landing pages per campaign",
          "Deep analytics: which channel brings which customers",
          "CRM connection: did the enquiry become a deal",
          "Multiple regions, languages or product lines",
          "Shopping and catalogue campaigns",
          "Conversion optimisation recommendations",
          "A dedicated manager",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Pricing factors",
    h: "What affects the price",
    sub: "The service fee and expected results depend on the following.",
    items: [
      "Advertising budget size: a smaller budget needs less management time",
      "Niche competition: how high the cost per click runs",
      "Number and type of campaigns: search only, or remarketing and shopping too",
      "Platforms: Google alone or Instagram/Facebook as well",
      "Region and language: one city or all of Uzbekistan, one language or three",
      "Number of products: a single service or a large catalogue",
      "Landing page condition: does one exist or must it be built",
      "Tracking condition: is analytics configured or does it start from zero",
      "Reporting depth: standard reports or analysis tied into your CRM",
      "Account history: brand new or previously used",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How advertising is launched",
    sub: "First enquiries usually arrive within days of launch.",
    steps: [
      {
        t: "Analysis and estimate",
        time: "2–4 days",
        d: "We analyse your niche, competitors and queries, and calculate indicative cost per click and expected enquiry volume.",
      },
      {
        t: "Tracking setup",
        time: "2–3 days",
        d: "Analytics and conversion tracking are connected. Without them advertising runs blind — you cannot see which query converts.",
      },
      {
        t: "Building campaigns",
        time: "3–7 days",
        d: "Keywords, ad groups, copy and negative keywords are prepared, and budget and regions configured.",
      },
      {
        t: "Launch",
        time: "1 day",
        d: "Campaigns go live. Monitoring is tightest in the first days so irrelevant queries are cut immediately.",
      },
      {
        t: "Optimisation",
        time: "weekly",
        d: "Unproductive queries and ads are switched off and budget moved to what works. Cost per enquiry comes down step by step.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Straight answers to the questions we hear most about PPC advertising.",
    items: [
      {
        q: "How much does the advertising service cost?",
        a: "The service fee is individual and depends on budget size, niche competition and the number of campaigns. Importantly, the advertising budget is not part of that fee — it is paid from your own account directly to Google or Meta. We give the exact figure after a free estimate.",
      },
      {
        q: "Whose account holds the budget?",
        a: "Yours. The Google Ads account is opened in your company's name and the card is yours; we take management rights. That means transparency: you see where every som went, and if the engagement ends the account stays with you.",
      },
      {
        q: "How much budget is needed?",
        a: "It depends on the niche: cost per click can run from 500 to 15,000 UZS. During the estimate we show the indicative cost per click in your niche and how many enquiries to expect per month. You can start small, though data accumulates more slowly.",
      },
      {
        q: "What will one enquiry cost?",
        a: "That cannot be stated precisely in advance — it depends on niche, season, landing page quality and competition. But after two to four weeks we show the real figure and work on bringing it down.",
      },
      {
        q: "Which is better, SEO or advertising?",
        a: "They solve different problems. Advertising delivers immediately but stops with payment; SEO is slow but lasting. Many clients start with ads, run SEO in parallel and reduce the advertising share over time.",
      },
      {
        q: "Is my site ready for advertising?",
        a: "We check that during the estimate. If the site is slow, awkward on mobile or the contact button is not visible, advertising will waste money. In that case we recommend fixing the page first.",
      },
      {
        q: "How will I see the results?",
        a: "Through analytics and conversion tracking: how many clicks, how many enquiries, what each cost and which queries worked. You get a written report and a meeting each month, and you can log into the account yourself if you wish.",
      },
      {
        q: "Do you run Instagram advertising too?",
        a: "Yes, Instagram and Facebook advertising is included in the Management and Comprehensive plans. In many Uzbek niches social advertising produces cheaper enquiries than Google — we show that in the estimate.",
      },
    ],
  },
  cta: {
    h: "How many enquiries could advertising bring you?",
    p: "In a free estimate we show the cost per click in your niche, the expected enquiry volume and the budget required. No obligation.",
    button: "Request a free estimate",
    secondary: "Message us on Telegram",
  },
};

export const PPC_ADS: Record<Locale, ServiceContent> = { uz, ru, en };
