import type { Locale } from "@/i18n/routing";
import type { LegalDoc } from "./types";

/** Cookie siyosati — /uz|ru|en/cookies */
export const COOKIES: Record<Locale, LegalDoc> = {
  uz: {
    meta: {
      title: "Cookie siyosati — Innosoft Systems",
      description:
        "Innosoft Systems saytida cookie fayllar nima uchun ishlatiladi, qanday turlari bor, qancha saqlanadi va ularni qanday boshqarish mumkin.",
    },
    hero: {
      eyebrow: "Huquqiy hujjatlar",
      h1: "Cookie siyosati",
      lead: "Ushbu sahifa innosoft-systems.uz saytida cookie fayllardan qanday foydalanishimizni, ular qanday ma'lumot saqlashini va brauzeringiz orqali ularni qanday boshqarishingiz mumkinligini tushuntiradi.",
      updatedLabel: "Oxirgi yangilanish",
      updated: "2026-08-23",
    },
    tocTitle: "Mundarija",
    sections: [
      {
        id: "nima",
        h: "Cookie nima",
        p: [
          "Cookie — bu sayt tashrifingiz vaqtida brauzeringizga yozib qo'yiladigan kichik matn fayli. U saytga sizni «eslab qolish» imkonini beradi: masalan, tanlangan tilni yoki qorong'i mavzuni.",
          "Cookie fayllar dastur emas, ular qurilmangizda hech narsa ishga tushira olmaydi va viruslarni tarqata olmaydi. Ularda odatda shaxsni bevosita aniqlaydigan ma'lumot saqlanmaydi.",
          "Cookie'lardan tashqari, saytda brauzerning mahalliy xotirasi (localStorage) ham ishlatilishi mumkin — u ham xuddi shu maqsadda, ya'ni tanlovlaringizni saqlash uchun xizmat qiladi.",
        ],
      },
      {
        id: "nega",
        h: "Nima uchun ishlatamiz",
        list: [
          { t: "Saytni ishlatish uchun", d: "Til tanlovi va mavzu (yorug'/qorong'i) kabi asosiy sozlamalarni saqlash." },
          { t: "Xavfsizlik", d: "Formalar orqali yuborilgan so'rovlarni himoya qilish va avtomatlashtirilgan suiiste'molning oldini olish." },
          { t: "Statistika", d: "Qaysi sahifalar ko'proq o'qilayotganini, tashrif qancha davom etganini anonim tarzda tushunish." },
          { t: "Sifatni oshirish", d: "Sekin yuklanadigan yoki tushunarsiz bo'limlarni aniqlab, saytni yaxshilash." },
        ],
        after: [
          "Biz cookie'lardan sizni turli saytlar bo'ylab kuzatib borish yoki shaxsiylashtirilgan reklama ko'rsatish uchun foydalanmaymiz.",
        ],
      },
      {
        id: "turlari",
        h: "Qanday cookie fayllar ishlatiladi",
        p: [
          "Quyidagi jadvalda saytda ishlatiladigan cookie toifalari, ularning vazifasi va taxminiy saqlanish muddati keltirilgan.",
        ],
        table: {
          head: ["Toifa", "Vazifasi", "Muddati"],
          rows: [
            [
              "Zaruriy",
              "Saytning to'g'ri ishlashi, sahifalar orasida harakatlanish va formalarni himoya qilish. Ularsiz sayt to'liq ishlamaydi.",
              "Sessiya davomida",
            ],
            [
              "Sozlamalar",
              "Tanlangan til (uz / ru / en) va mavzu (yorug' yoki qorong'i) eslab qolinadi.",
              "12 oygacha",
            ],
            [
              "Analitika",
              "Anonim tashrif statistikasi: sahifalar, manba, qurilma turi. Shaxsni aniqlab bo'lmaydi.",
              "2 yilgacha",
            ],
            [
              "Uchinchi tomon",
              "Yotqizilgan video yoki xarita kabi tashqi elementlar ochilganda o'sha xizmat tomonidan qo'yilishi mumkin.",
              "Xizmat siyosatiga ko'ra",
            ],
          ],
        },
        after: [
          "Zaruriy cookie fayllar saytning ishlashi uchun majburiy bo'lgani sababli o'chirilmaydi; qolgan toifalarni brauzeringiz orqali boshqarishingiz mumkin.",
        ],
      },
      {
        id: "uchinchi",
        h: "Uchinchi tomon cookie'lari",
        p: [
          "Tashrif statistikasi uchun Google Analytics va Yandex Metrica xizmatlaridan foydalanishimiz mumkin. Bu xizmatlar o'z cookie'larini qo'yadi va ma'lumotni anonimlashtirilgan holda qayta ishlaydi.",
          "Sahifaga tashqi kontent — masalan, YouTube video yoki xarita — joylashtirilgan bo'lsa, o'sha platforma ham o'z cookie'larini qo'yishi mumkin.",
        ],
        after: [
          "Bunday cookie'lar ustidan nazorat tegishli xizmatning o'z siyosati bilan belgilanadi. Ularning shartlarini o'sha xizmat saytidan o'qib chiqishingiz mumkin.",
        ],
      },
      {
        id: "boshqarish",
        h: "Cookie'larni qanday boshqarish mumkin",
        p: [
          "Barcha zamonaviy brauzerlar cookie fayllarni ko'rish, o'chirish yoki ularni qabul qilishni cheklash imkonini beradi. Sozlamalar odatda «Maxfiylik» yoki «Sayt sozlamalari» bo'limida joylashgan.",
        ],
        list: [
          { t: "Google Chrome", d: "Sozlamalar → Maxfiylik va xavfsizlik → Uchinchi tomon cookie fayllari." },
          { t: "Safari", d: "Sozlamalar → Maxfiylik → Cookie fayllar va sayt ma'lumotlarini boshqarish." },
          { t: "Mozilla Firefox", d: "Sozlamalar → Maxfiylik va xavfsizlik → Cookie fayllar va sayt ma'lumotlari." },
          { t: "Microsoft Edge", d: "Sozlamalar → Cookie fayllar va sayt ruxsatlari." },
        ],
        note: "Diqqat: barcha cookie fayllarni o'chirsangiz, til va mavzu tanlovingiz saqlanmaydi va har safar qaytadan tanlash kerak bo'ladi.",
      },
      {
        id: "rozilik",
        h: "Rozilik va uni qaytarib olish",
        p: [
          "Saytdan foydalanishni davom ettirish orqali siz ushbu siyosatda tavsiflangan cookie fayllardan foydalanishga rozilik bildirasiz.",
          "Rozilikni istalgan vaqtda qaytarib olishingiz mumkin — buning uchun brauzeringizdagi cookie fayllarni o'chirish va kelgusida ularni bloklash yetarli.",
          "Rozilikni qaytarib olish oldin to'plangan anonim statistikaning qonuniyligiga ta'sir qilmaydi.",
        ],
      },
      {
        id: "malumot",
        h: "Cookie va shaxsiy ma'lumotlar",
        p: [
          "Cookie fayllar orqali to'plangan ma'lumot, agar u shaxsni aniqlash imkonini bersa, Maxfiylik siyosatimizda belgilangan tartibda qayta ishlanadi.",
          "Biz cookie orqali olingan ma'lumotni sotmaymiz va uchinchi shaxslarga reklama maqsadida bermaymiz.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Siyosatga o'zgartirishlar",
        p: [
          "Saytga yangi funksiyalar yoki xizmatlar qo'shilganda ushbu siyosat yangilanishi mumkin. Yangi tahrir shu sahifada e'lon qilinadi.",
          "Sahifa yuqorisidagi «Oxirgi yangilanish» sanasi orqali eng so'nggi tahrirni tekshirishingiz mumkin.",
        ],
      },
    ],
    contact: {
      h: "Savollaringiz bo'lsa",
      p: "Cookie fayllar yoki ma'lumotlaringiz bo'yicha savolingiz bo'lsa, quyidagi manzillar orqali bemalol bog'laning.",
      companyLabel: "Kompaniya",
      company: "Innosoft Systems",
      addressLabel: "Manzil",
      emailLabel: "Elektron pochta",
      phoneLabel: "Telefon",
    },
    related: { h: "Boshqa huquqiy hujjatlar" },
  },

  ru: {
    meta: {
      title: "Политика cookie — Innosoft Systems",
      description:
        "Зачем на сайте Innosoft Systems используются файлы cookie, какие бывают типы, сколько они хранятся и как ими управлять.",
    },
    hero: {
      eyebrow: "Юридические документы",
      h1: "Политика cookie",
      lead: "Эта страница объясняет, как мы используем файлы cookie на сайте innosoft-systems.uz, какую информацию они хранят и как вы можете управлять ими через браузер.",
      updatedLabel: "Последнее обновление",
      updated: "2026-08-23",
    },
    tocTitle: "Содержание",
    sections: [
      {
        id: "nima",
        h: "Что такое cookie",
        p: [
          "Cookie — небольшой текстовый файл, который записывается в ваш браузер во время визита на сайт. Он позволяет сайту «запомнить» вас: например, выбранный язык или тёмную тему.",
          "Файлы cookie не являются программами: они не могут ничего запустить на вашем устройстве и не распространяют вирусы. Как правило, они не содержат данных, прямо идентифицирующих личность.",
          "Помимо cookie, сайт может использовать локальное хранилище браузера (localStorage) — оно служит той же цели: сохранять ваши настройки.",
        ],
      },
      {
        id: "nega",
        h: "Зачем мы их используем",
        list: [
          { t: "Для работы сайта", d: "Сохранение базовых настроек — выбранного языка и темы оформления (светлая/тёмная)." },
          { t: "Безопасность", d: "Защита запросов, отправляемых через формы, и предотвращение автоматизированных злоупотреблений." },
          { t: "Статистика", d: "Обезличенное понимание того, какие страницы читают чаще и сколько длится визит." },
          { t: "Улучшение качества", d: "Выявление медленных или непонятных разделов и доработка сайта." },
        ],
        after: [
          "Мы не используем cookie для отслеживания вас на других сайтах и для показа персонализированной рекламы.",
        ],
      },
      {
        id: "turlari",
        h: "Какие cookie используются",
        p: [
          "В таблице ниже приведены категории cookie, их назначение и ориентировочный срок хранения.",
        ],
        table: {
          head: ["Категория", "Назначение", "Срок"],
          rows: [
            [
              "Необходимые",
              "Корректная работа сайта, навигация между страницами и защита форм. Без них сайт работает не полностью.",
              "На время сессии",
            ],
            [
              "Настройки",
              "Запоминание выбранного языка (uz / ru / en) и темы оформления.",
              "До 12 месяцев",
            ],
            [
              "Аналитика",
              "Обезличенная статистика визитов: страницы, источник, тип устройства. Личность не определяется.",
              "До 2 лет",
            ],
            [
              "Сторонние",
              "Могут устанавливаться внешним сервисом при открытии встроенных элементов — видео или карты.",
              "По политике сервиса",
            ],
          ],
        },
        after: [
          "Необходимые cookie обязательны для работы сайта и не отключаются; остальными категориями можно управлять через браузер.",
        ],
      },
      {
        id: "uchinchi",
        h: "Сторонние cookie",
        p: [
          "Для статистики визитов мы можем использовать Google Analytics и Яндекс Метрику. Эти сервисы устанавливают собственные cookie и обрабатывают данные в обезличенном виде.",
          "Если на странице размещён внешний контент — например, видео YouTube или карта, — соответствующая платформа также может устанавливать свои cookie.",
        ],
        after: [
          "Управление такими cookie определяется политикой самого сервиса. С их условиями можно ознакомиться на сайте соответствующего сервиса.",
        ],
      },
      {
        id: "boshqarish",
        h: "Как управлять cookie",
        p: [
          "Все современные браузеры позволяют просматривать, удалять и ограничивать приём файлов cookie. Настройки обычно находятся в разделе «Конфиденциальность» или «Настройки сайтов».",
        ],
        list: [
          { t: "Google Chrome", d: "Настройки → Конфиденциальность и безопасность → Сторонние файлы cookie." },
          { t: "Safari", d: "Настройки → Конфиденциальность → Управление данными сайтов." },
          { t: "Mozilla Firefox", d: "Настройки → Приватность и защита → Куки и данные сайтов." },
          { t: "Microsoft Edge", d: "Настройки → Файлы cookie и разрешения сайтов." },
        ],
        note: "Обратите внимание: при удалении всех файлов cookie выбор языка и темы не сохранится, и его придётся делать заново при каждом визите.",
      },
      {
        id: "rozilik",
        h: "Согласие и его отзыв",
        p: [
          "Продолжая пользоваться сайтом, вы соглашаетесь на использование файлов cookie, описанных в этой политике.",
          "Отозвать согласие можно в любой момент — достаточно удалить cookie в браузере и заблокировать их приём в дальнейшем.",
          "Отзыв согласия не влияет на законность ранее собранной обезличенной статистики.",
        ],
      },
      {
        id: "malumot",
        h: "Cookie и персональные данные",
        p: [
          "Если данные, полученные через cookie, позволяют идентифицировать личность, они обрабатываются в порядке, установленном нашей Политикой конфиденциальности.",
          "Мы не продаём данные, полученные через cookie, и не передаём их третьим лицам в рекламных целях.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Изменения политики",
        p: [
          "При добавлении новых функций или сервисов политика может обновляться. Новая редакция публикуется на этой странице.",
          "Проверить актуальность можно по дате «Последнее обновление» в верхней части страницы.",
        ],
      },
    ],
    contact: {
      h: "Остались вопросы",
      p: "Если у вас есть вопросы о файлах cookie или ваших данных — свяжитесь с нами по указанным контактам.",
      companyLabel: "Компания",
      company: "Innosoft Systems",
      addressLabel: "Адрес",
      emailLabel: "Электронная почта",
      phoneLabel: "Телефон",
    },
    related: { h: "Другие юридические документы" },
  },

  en: {
    meta: {
      title: "Cookie Policy — Innosoft Systems",
      description:
        "Why the Innosoft Systems website uses cookies, which types exist, how long they are stored and how you can manage them.",
    },
    hero: {
      eyebrow: "Legal",
      h1: "Cookie Policy",
      lead: "This page explains how we use cookies on innosoft-systems.uz, what information they store, and how you can manage them through your browser.",
      updatedLabel: "Last updated",
      updated: "2026-08-23",
    },
    tocTitle: "Contents",
    sections: [
      {
        id: "nima",
        h: "What cookies are",
        p: [
          "A cookie is a small text file written to your browser while you visit a site. It lets the site \"remember\" you — for example, your chosen language or the dark theme.",
          "Cookies are not programs: they cannot run anything on your device and cannot spread viruses. As a rule they hold no directly identifying information.",
          "Alongside cookies, the site may use the browser's local storage (localStorage) — it serves the same purpose of keeping your preferences.",
        ],
      },
      {
        id: "nega",
        h: "Why we use them",
        list: [
          { t: "To run the site", d: "Storing core preferences such as the chosen language and the colour theme (light/dark)." },
          { t: "Security", d: "Protecting requests submitted through forms and preventing automated abuse." },
          { t: "Statistics", d: "Understanding, in anonymised form, which pages are read most and how long a visit lasts." },
          { t: "Quality", d: "Spotting slow or confusing sections so the site can be improved." },
        ],
        after: [
          "We do not use cookies to track you across other websites or to serve personalised advertising.",
        ],
      },
      {
        id: "turlari",
        h: "Which cookies are used",
        p: [
          "The table below lists the categories of cookies used on the site, their purpose and their approximate lifetime.",
        ],
        table: {
          head: ["Category", "Purpose", "Lifetime"],
          rows: [
            [
              "Essential",
              "Correct operation of the site, navigation between pages and form protection. Without them the site does not work fully.",
              "For the session",
            ],
            [
              "Preferences",
              "Remembering the chosen language (uz / ru / en) and colour theme.",
              "Up to 12 months",
            ],
            [
              "Analytics",
              "Anonymised visit statistics: pages, source, device type. No personal identification.",
              "Up to 2 years",
            ],
            [
              "Third party",
              "May be set by an external service when embedded elements such as video or maps are opened.",
              "Per that service's policy",
            ],
          ],
        },
        after: [
          "Essential cookies are required for the site to work and cannot be switched off; the other categories can be managed through your browser.",
        ],
      },
      {
        id: "uchinchi",
        h: "Third-party cookies",
        p: [
          "We may use Google Analytics and Yandex Metrica for visit statistics. These services set their own cookies and process data in anonymised form.",
          "If a page embeds external content — a YouTube video or a map, for instance — that platform may also set its own cookies.",
        ],
        after: [
          "Control over such cookies is governed by that service's own policy, which you can read on its website.",
        ],
      },
      {
        id: "boshqarish",
        h: "How to manage cookies",
        p: [
          "Every modern browser lets you view, delete and restrict cookies. The settings are usually under \"Privacy\" or \"Site settings\".",
        ],
        list: [
          { t: "Google Chrome", d: "Settings → Privacy and security → Third-party cookies." },
          { t: "Safari", d: "Settings → Privacy → Manage website data." },
          { t: "Mozilla Firefox", d: "Settings → Privacy & Security → Cookies and Site Data." },
          { t: "Microsoft Edge", d: "Settings → Cookies and site permissions." },
        ],
        note: "Note: if you delete all cookies, your language and theme choices will not be kept and you will need to set them again on each visit.",
      },
      {
        id: "rozilik",
        h: "Consent and withdrawal",
        p: [
          "By continuing to use the site you consent to the cookies described in this policy.",
          "You can withdraw consent at any time — delete the cookies in your browser and block them going forward.",
          "Withdrawing consent does not affect the lawfulness of anonymised statistics collected earlier.",
        ],
      },
      {
        id: "malumot",
        h: "Cookies and personal data",
        p: [
          "Where information obtained through cookies makes identification possible, it is processed under our Privacy Policy.",
          "We do not sell data obtained through cookies and do not pass it to third parties for advertising.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Changes to this policy",
        p: [
          "This policy may be updated as new features or services are added to the site. New versions are published on this page.",
          "You can check how current it is via the \"Last updated\" date at the top of the page.",
        ],
      },
    ],
    contact: {
      h: "Questions",
      p: "If you have questions about cookies or your data, get in touch using the details below.",
      companyLabel: "Company",
      company: "Innosoft Systems",
      addressLabel: "Address",
      emailLabel: "Email",
      phoneLabel: "Phone",
    },
    related: { h: "Other legal documents" },
  },
};
