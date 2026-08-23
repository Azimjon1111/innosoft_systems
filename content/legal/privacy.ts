import type { Locale } from "@/i18n/routing";
import type { LegalDoc } from "./types";

/** Maxfiylik siyosati — /uz|ru|en/privacy */
export const PRIVACY: Record<Locale, LegalDoc> = {
  uz: {
    meta: {
      title: "Maxfiylik siyosati — Innosoft Systems",
      description:
        "Innosoft Systems shaxsiy ma'lumotlarni qanday to'plashi, ishlatishi va himoya qilishi. O'zbekiston Respublikasining shaxsiy ma'lumotlar to'g'risidagi qonunchiligiga muvofiq.",
    },
    hero: {
      eyebrow: "Huquqiy hujjatlar",
      h1: "Maxfiylik siyosati",
      lead: "Ushbu siyosat Innosoft Systems saytidan va xizmatlaridan foydalanganingizda qanday ma'lumotlarni to'plashimizni, ularni nima uchun ishlatishimizni, kim bilan bo'lishishimizni va sizda qanday huquqlar borligini tushuntiradi.",
      updatedLabel: "Oxirgi yangilanish",
      updated: "2026-08-23",
    },
    tocTitle: "Mundarija",
    sections: [
      {
        id: "umumiy",
        h: "Umumiy qoidalar",
        p: [
          "Innosoft Systems (keyingi o'rinlarda — «biz», «kompaniya») dasturiy ta'minot ishlab chiqish, veb-saytlar, mobil ilovalar, CRM va ERP tizimlari, Telegram botlar va sun'iy intellekt yechimlari bo'yicha xizmat ko'rsatadi. Mijozlarimiz va sayt tashrifchilarining ma'lumotlarini himoya qilish biz uchun texnik majburiyat emas, balki ishimizning asosidir.",
          "Ushbu siyosat innosoft-systems.uz sayti, uning barcha bo'limlari va shu sayt orqali yuborilgan murojaatlar uchun amal qiladi. Saytdan foydalanish orqali siz shu yerda tavsiflangan tartibda ma'lumot to'plash va qayta ishlashga rozilik bildirasiz.",
          "Biz O'zbekiston Respublikasining «Shaxsiy ma'lumotlar to'g'risida»gi qonuni talablariga amal qilamiz. Xalqaro mijozlar bilan ishlaganda esa qo'shimcha ravishda GDPR tamoyillari — maqsadning aniqligi, ma'lumot minimalligi va foydalanuvchi nazorati — asos qilib olinadi.",
        ],
      },
      {
        id: "malumotlar",
        h: "Qanday ma'lumotlarni to'playmiz",
        p: [
          "Biz faqat murojaatingizga javob berish va xizmat ko'rsatish uchun zarur bo'lgan ma'lumotlarni so'raymiz. Saytda ro'yxatdan o'tish, hisob yaratish yoki to'lov ma'lumotlarini kiritish talab qilinmaydi.",
        ],
        list: [
          {
            t: "Aloqa ma'lumotlari",
            d: "Ism, telefon raqami, elektron pochta manzili, kompaniya nomi — siz ariza formasi, Telegram yoki qo'ng'iroq orqali o'zingiz taqdim etganingizda.",
          },
          {
            t: "Murojaat mazmuni",
            d: "Loyihangiz haqida yozgan matningiz, taxminiy byudjet va muddat, texnik topshiriq yoki biriktirilgan hujjatlar.",
          },
          {
            t: "Texnik ma'lumotlar",
            d: "IP manzil, brauzer va operatsion tizim turi, qurilma toifasi, ekran o'lchami, murojaat qilingan sahifa manzili va tashrif vaqti.",
          },
          {
            t: "Foydalanish statistikasi",
            d: "Qaysi sahifalar ochilgani, saytda o'tkazilgan vaqt, qaysi manbadan kelganingiz (qidiruv tizimi, ijtimoiy tarmoq, reklama) — anonimlashtirilgan holda.",
          },
          {
            t: "Cookie fayllar",
            d: "Til tanlovi, mavzu (yorug'/qorong'i) va analitika identifikatorlari. Batafsil ma'lumot Cookie siyosatida keltirilgan.",
          },
        ],
        after: [
          "Biz maxsus toifadagi shaxsiy ma'lumotlarni — sog'liq, diniy e'tiqod, siyosiy qarashlar, biometrik ma'lumotlar — atayin to'plamaymiz va bunday ma'lumotlarni ariza formasiga yozishni so'ramaymiz.",
        ],
      },
      {
        id: "maqsad",
        h: "Ma'lumotlar nima uchun ishlatiladi",
        list: [
          {
            t: "Murojaatga javob berish",
            d: "Sizga qo'ng'iroq qilish yoki yozish, savolingizga aniqlik kiritish, taxminiy narx va muddatni hisoblab berish.",
          },
          {
            t: "Shartnoma tuzish va bajarish",
            d: "Texnik topshiriq tayyorlash, ishni bosqichlarga bo'lish, hisob-faktura va topshirish hujjatlarini rasmiylashtirish.",
          },
          {
            t: "Xizmat ko'rsatish va qo'llab-quvvatlash",
            d: "Ishga tushirilgan tizimni kuzatish, xatoliklarni bartaraf etish va yangilanishlarni yetkazish.",
          },
          {
            t: "Saytni yaxshilash",
            d: "Qaysi sahifalar foydali bo'layotganini tushunish, yuklanish tezligini oshirish, kontentni tushunarli qilish.",
          },
          {
            t: "Qonuniy majburiyatlar",
            d: "Buxgalteriya hisobi, soliq va shartnomaviy hujjatlarni qonunchilikda belgilangan muddat davomida saqlash.",
          },
        ],
        after: [
          "Biz sizning ma'lumotlaringizni sotmaymiz, ijaraga bermaymiz va reklama maqsadida uchinchi shaxslarga o'tkazmaymiz.",
        ],
      },
      {
        id: "asos",
        h: "Qayta ishlashning huquqiy asosi",
        p: [
          "Aloqa ma'lumotlaringizni ariza formasi orqali yuborganingizda — bu sizning aniq va ixtiyoriy roziligingiz. Rozilikni istalgan vaqtda qaytarib olishingiz mumkin.",
          "Shartnoma tuzilgan bo'lsa, ma'lumotlar shartnomani bajarish uchun qayta ishlanadi. Buxgalteriya va soliq hujjatlari esa qonun talabiga ko'ra saqlanadi.",
          "Saytning ishlashi uchun zarur cookie fayllar va anonim statistika bizning qonuniy manfaatimiz — xizmat sifatini oshirish — asosida ishlatiladi.",
        ],
      },
      {
        id: "uchinchi-tomon",
        h: "Uchinchi tomon xizmatlari",
        p: [
          "Sayt va ichki jarayonlarimizda quyidagi tashqi xizmatlardan foydalanamiz. Ularning har biri o'z maxfiylik siyosatiga ega va ma'lumotlarni faqat o'z vazifasi doirasida qayta ishlaydi.",
        ],
        list: [
          {
            t: "Analitika tizimlari",
            d: "Google Analytics va Yandex Metrica — tashriflar statistikasi. Ma'lumotlar anonimlashtirilgan holda, shaxsni aniqlash imkonisiz to'planadi.",
          },
          {
            t: "Telegram",
            d: "Murojaatlar bot yoki shaxsiy yozishma orqali kelganda, xabar mazmuni Telegram platformasi qoidalari asosida uzatiladi.",
          },
          {
            t: "Hosting va infratuzilma",
            d: "Sayt va mijoz tizimlari ishonchli provayder serverlarida joylashtiriladi; kirish faqat majburiy xodimlar uchun ochiq.",
          },
          {
            t: "Elektron pochta xizmati",
            d: "Yozishmalar korporativ pochta orqali olib boriladi va shifrlangan kanal orqali uzatiladi.",
          },
        ],
        after: [
          "Mijoz loyihasi doirasida boshqa integratsiyalar (to'lov tizimlari, SMS provayderlar, xarita xizmatlari) qo'shilsa, ular alohida shartnomada aniq ko'rsatiladi.",
        ],
      },
      {
        id: "saqlash",
        h: "Ma'lumotlarni saqlash muddati",
        p: [
          "Ariza qoldirgan, ammo hamkorlikka aylanmagan murojaatlar 12 oy davomida saqlanadi — bu davrda savolingizga qaytishimiz yoki takliflarimizni yangilashimiz mumkin.",
          "Shartnoma tuzilgan mijozlarning ma'lumotlari hamkorlik davomida va u tugagandan keyin qonunchilikda belgilangan muddat davomida saqlanadi.",
          "Muddat tugagach ma'lumotlar butunlay o'chiriladi yoki qaytarib tiklab bo'lmaydigan tarzda anonimlashtiriladi.",
        ],
        note: "Ma'lumotlaringizni muddatidan oldin o'chirishimizni so'rashingiz mumkin — bu talab qonun bilan saqlash majburiyati bo'lmagan barcha yozuvlarga nisbatan 30 kun ichida bajariladi.",
      },
      {
        id: "xavfsizlik",
        h: "Xavfsizlik choralari",
        list: [
          { t: "Shifrlash", d: "Sayt va barcha formalar HTTPS orqali ishlaydi; ma'lumotlar bazalari shifrlangan holda saqlanadi." },
          { t: "Kirish nazorati", d: "Har bir xodim faqat o'z vazifasi uchun zarur ma'lumotga kira oladi; kirish huquqlari muntazam qayta ko'riladi." },
          { t: "Zaxira nusxalar", d: "Muhim ma'lumotlar avtomatik zaxiralanadi va tiklanish jarayoni sinovdan o'tkaziladi." },
          { t: "Xodimlar majburiyati", d: "Jamoa a'zolari maxfiylik shartnomasini imzolaydi va mijoz ma'lumotlari bilan ishlash qoidalaridan xabardor." },
        ],
        after: [
          "Shunga qaramay, internet orqali ma'lumot uzatishning 100% xavfsiz usuli mavjud emasligini ochiq aytamiz. Agar xavfsizlik hodisasi sizning ma'lumotlaringizga taalluqli bo'lsa, sizni imkon qadar tez xabardor qilamiz.",
        ],
      },
      {
        id: "huquqlar",
        h: "Sizning huquqlaringiz",
        list: [
          { t: "Ma'lumot olish", d: "Qanday ma'lumotlaringiz saqlanayotgani haqida so'rov yuborishingiz mumkin." },
          { t: "Tuzatish", d: "Noto'g'ri yoki eskirgan ma'lumotni to'g'rilashni talab qilish." },
          { t: "O'chirish", d: "Ma'lumotlaringizni o'chirishni so'rash — qonuniy saqlash majburiyati bo'lmagan hollarda." },
          { t: "Cheklash", d: "Ma'lumotlaringizni qayta ishlashni to'xtatish yoki cheklashni talab qilish." },
          { t: "Rozilikni qaytarib olish", d: "Berilgan rozilikni istalgan vaqtda, oldingi qayta ishlashning qonuniyligiga ta'sir qilmagan holda bekor qilish." },
          { t: "Shikoyat qilish", d: "Shaxsiy ma'lumotlarni himoya qilish bo'yicha vakolatli davlat organiga murojaat qilish." },
        ],
        after: [
          "Har qanday so'rov info@innosoft-systems.uz manziliga yuboriladi va 30 kun ichida ko'rib chiqiladi. Shaxsingizni tasdiqlash uchun qo'shimcha ma'lumot so'rashimiz mumkin.",
        ],
      },
      {
        id: "bolalar",
        h: "Bolalar maxfiyligi",
        p: [
          "Xizmatlarimiz biznesga mo'ljallangan va 18 yoshga to'lmagan shaxslarga qaratilmagan. Biz bila turib bolalardan shaxsiy ma'lumot to'plamaymiz.",
          "Agar bolangizning ma'lumotlari bizga noto'g'ri yo'l bilan tushganini bilsangiz, biz bilan bog'laning — bunday ma'lumotlar darhol o'chiriladi.",
        ],
      },
      {
        id: "havolalar",
        h: "Tashqi saytlarga havolalar",
        p: [
          "Portfolio bo'limida va maqolalarda biz yaratgan saytlarga hamda uchinchi tomon manbalariga havolalar bo'lishi mumkin. Bunday saytlarning kontenti va maxfiylik amaliyoti uchun javobgar emasmiz.",
          "Havola orqali boshqa saytga o'tganingizda, o'sha saytning maxfiylik siyosatini alohida o'qib chiqishingizni tavsiya qilamiz.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Siyosatga o'zgartirishlar",
        p: [
          "Qonunchilik yoki ish jarayonlarimiz o'zgarganda ushbu siyosat yangilanishi mumkin. Yangi tahrir shu sahifada e'lon qilinadi va «Oxirgi yangilanish» sanasi o'zgaradi.",
          "Muhim o'zgarishlar bo'lganda, faol mijozlarni elektron pochta orqali xabardor qilamiz. Saytdan foydalanishda davom etish yangilangan shartlarni qabul qilishni anglatadi.",
        ],
      },
    ],
    contact: {
      h: "Savollaringiz bo'lsa",
      p: "Ushbu siyosat, ma'lumotlaringiz yoki huquqlaringizdan foydalanish bo'yicha savol tug'ilsa, quyidagi manzillar orqali bog'laning. Har bir murojaat javobsiz qolmaydi.",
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
      title: "Политика конфиденциальности — Innosoft Systems",
      description:
        "Как Innosoft Systems собирает, использует и защищает персональные данные. В соответствии с законодательством Республики Узбекистан о персональных данных.",
    },
    hero: {
      eyebrow: "Юридические документы",
      h1: "Политика конфиденциальности",
      lead: "Этот документ объясняет, какие данные мы собираем при использовании сайта и услуг Innosoft Systems, зачем они нужны, с кем мы ими делимся и какие права есть у вас.",
      updatedLabel: "Последнее обновление",
      updated: "2026-08-23",
    },
    tocTitle: "Содержание",
    sections: [
      {
        id: "umumiy",
        h: "Общие положения",
        p: [
          "Innosoft Systems (далее — «мы», «компания») занимается разработкой программного обеспечения: сайтов, мобильных приложений, CRM- и ERP-систем, Telegram-ботов и решений на базе искусственного интеллекта. Защита данных клиентов и посетителей сайта для нас не формальность, а основа работы.",
          "Политика распространяется на сайт innosoft-systems.uz, все его разделы и обращения, отправленные через сайт. Пользуясь сайтом, вы соглашаетесь на сбор и обработку данных в описанном здесь порядке.",
          "Мы соблюдаем требования закона Республики Узбекистан «О персональных данных». При работе с международными клиентами дополнительно опираемся на принципы GDPR — определённость цели, минимизация данных и контроль со стороны пользователя.",
        ],
      },
      {
        id: "malumotlar",
        h: "Какие данные мы собираем",
        p: [
          "Мы запрашиваем только те данные, которые нужны, чтобы ответить на обращение и оказать услугу. Регистрация, создание аккаунта и ввод платёжных данных на сайте не требуются.",
        ],
        list: [
          {
            t: "Контактные данные",
            d: "Имя, номер телефона, адрес электронной почты, название компании — если вы указали их сами через форму, Telegram или по телефону.",
          },
          {
            t: "Содержание обращения",
            d: "Описание проекта, ориентировочный бюджет и сроки, техническое задание или приложенные документы.",
          },
          {
            t: "Технические данные",
            d: "IP-адрес, тип браузера и операционной системы, категория устройства, размер экрана, адрес запрошенной страницы и время визита.",
          },
          {
            t: "Статистика использования",
            d: "Какие страницы открывались, сколько времени вы провели на сайте, из какого источника пришли (поиск, соцсети, реклама) — в обезличенном виде.",
          },
          {
            t: "Файлы cookie",
            d: "Выбор языка, тема оформления (светлая/тёмная) и идентификаторы аналитики. Подробности — в Политике cookie.",
          },
        ],
        after: [
          "Мы намеренно не собираем специальные категории данных — о здоровье, вероисповедании, политических взглядах, биометрию — и не просим указывать их в форме заявки.",
        ],
      },
      {
        id: "maqsad",
        h: "Зачем используются данные",
        list: [
          {
            t: "Ответ на обращение",
            d: "Позвонить или написать вам, уточнить задачу, рассчитать ориентировочную стоимость и сроки.",
          },
          {
            t: "Заключение и исполнение договора",
            d: "Подготовка технического задания, разбивка работ на этапы, оформление счетов и актов.",
          },
          {
            t: "Поддержка и сопровождение",
            d: "Мониторинг запущенной системы, устранение ошибок и доставка обновлений.",
          },
          {
            t: "Улучшение сайта",
            d: "Понимание, какие страницы полезны, ускорение загрузки, повышение понятности контента.",
          },
          {
            t: "Выполнение требований закона",
            d: "Хранение бухгалтерских, налоговых и договорных документов в установленные законом сроки.",
          },
        ],
        after: [
          "Мы не продаём, не сдаём в аренду и не передаём ваши данные третьим лицам в рекламных целях.",
        ],
      },
      {
        id: "asos",
        h: "Правовое основание обработки",
        p: [
          "Когда вы отправляете контактные данные через форму — это ваше явное и добровольное согласие. Отозвать его можно в любой момент.",
          "Если заключён договор, данные обрабатываются для его исполнения. Бухгалтерские и налоговые документы хранятся в силу требований закона.",
          "Необходимые для работы сайта файлы cookie и обезличенная статистика используются на основании нашего законного интереса — повышения качества сервиса.",
        ],
      },
      {
        id: "uchinchi-tomon",
        h: "Сторонние сервисы",
        p: [
          "В работе сайта и внутренних процессов мы используем перечисленные ниже внешние сервисы. У каждого из них своя политика конфиденциальности, и данные обрабатываются только в рамках его задачи.",
        ],
        list: [
          {
            t: "Системы аналитики",
            d: "Google Analytics и Яндекс Метрика — статистика посещений. Данные собираются обезличенно, без возможности идентификации личности.",
          },
          {
            t: "Telegram",
            d: "Если обращение приходит через бот или личную переписку, содержание сообщения передаётся по правилам платформы Telegram.",
          },
          {
            t: "Хостинг и инфраструктура",
            d: "Сайт и клиентские системы размещены на серверах надёжного провайдера; доступ открыт только необходимым сотрудникам.",
          },
          {
            t: "Электронная почта",
            d: "Переписка ведётся через корпоративную почту и передаётся по защищённому каналу.",
          },
        ],
        after: [
          "Если в рамках проекта клиента подключаются другие интеграции (платёжные системы, SMS-провайдеры, картографические сервисы), они прямо указываются в отдельном договоре.",
        ],
      },
      {
        id: "saqlash",
        h: "Сроки хранения данных",
        p: [
          "Обращения, не перешедшие в сотрудничество, хранятся 12 месяцев — в этот период мы можем вернуться к вашему вопросу или обновить предложение.",
          "Данные клиентов по договору хранятся в течение сотрудничества и после его завершения — в сроки, установленные законодательством.",
          "По истечении срока данные полностью удаляются или обезличиваются без возможности восстановления.",
        ],
        note: "Вы можете попросить удалить ваши данные досрочно — требование исполняется в течение 30 дней в отношении всех записей, которые мы не обязаны хранить по закону.",
      },
      {
        id: "xavfsizlik",
        h: "Меры безопасности",
        list: [
          { t: "Шифрование", d: "Сайт и все формы работают по HTTPS; базы данных хранятся в зашифрованном виде." },
          { t: "Контроль доступа", d: "Каждый сотрудник получает доступ только к данным, необходимым для его задач; права регулярно пересматриваются." },
          { t: "Резервные копии", d: "Важные данные копируются автоматически, а процедура восстановления проверяется." },
          { t: "Обязательства команды", d: "Сотрудники подписывают соглашение о конфиденциальности и знают правила работы с данными клиентов." },
        ],
        after: [
          "При этом честно отмечаем: абсолютно безопасного способа передачи данных через интернет не существует. Если инцидент затронет ваши данные, мы уведомим вас в кратчайший срок.",
        ],
      },
      {
        id: "huquqlar",
        h: "Ваши права",
        list: [
          { t: "Получение информации", d: "Запросить, какие ваши данные у нас хранятся." },
          { t: "Исправление", d: "Потребовать исправить неточные или устаревшие данные." },
          { t: "Удаление", d: "Запросить удаление данных — если нет обязанности хранить их по закону." },
          { t: "Ограничение", d: "Потребовать приостановить или ограничить обработку." },
          { t: "Отзыв согласия", d: "Отозвать согласие в любой момент — без влияния на законность предыдущей обработки." },
          { t: "Жалоба", d: "Обратиться в уполномоченный государственный орган по защите персональных данных." },
        ],
        after: [
          "Любой запрос направляйте на info@innosoft-systems.uz — мы рассмотрим его в течение 30 дней. Для подтверждения личности можем запросить дополнительные сведения.",
        ],
      },
      {
        id: "bolalar",
        h: "Конфиденциальность детей",
        p: [
          "Наши услуги рассчитаны на бизнес и не адресованы лицам младше 18 лет. Мы осознанно не собираем данные детей.",
          "Если вам известно, что данные вашего ребёнка попали к нам, свяжитесь с нами — такие данные будут немедленно удалены.",
        ],
      },
      {
        id: "havolalar",
        h: "Ссылки на внешние сайты",
        p: [
          "В разделе портфолио и в статьях могут быть ссылки на созданные нами сайты и сторонние источники. Мы не отвечаем за содержание и практики конфиденциальности таких сайтов.",
          "Переходя по ссылке на другой сайт, рекомендуем отдельно ознакомиться с его политикой конфиденциальности.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Изменения политики",
        p: [
          "При изменении законодательства или наших процессов политика может обновляться. Новая редакция публикуется на этой странице, а дата «Последнее обновление» меняется.",
          "О существенных изменениях мы уведомим активных клиентов по электронной почте. Продолжение использования сайта означает принятие обновлённых условий.",
        ],
      },
    ],
    contact: {
      h: "Остались вопросы",
      p: "Если у вас есть вопросы об этой политике, ваших данных или реализации прав — свяжитесь с нами по указанным контактам. Ни одно обращение не останется без ответа.",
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
      title: "Privacy Policy — Innosoft Systems",
      description:
        "How Innosoft Systems collects, uses and protects personal data, in line with the personal data legislation of the Republic of Uzbekistan.",
    },
    hero: {
      eyebrow: "Legal",
      h1: "Privacy Policy",
      lead: "This policy explains what data we collect when you use the Innosoft Systems website and services, why we need it, who we share it with, and what rights you have.",
      updatedLabel: "Last updated",
      updated: "2026-08-23",
    },
    tocTitle: "Contents",
    sections: [
      {
        id: "umumiy",
        h: "General provisions",
        p: [
          "Innosoft Systems (\"we\", \"the company\") builds software: websites, mobile apps, CRM and ERP systems, Telegram bots and AI solutions. Protecting the data of our clients and site visitors is not a formality for us — it is the foundation of the work.",
          "This policy applies to innosoft-systems.uz, all of its sections, and any enquiry submitted through the site. By using the site you agree to the collection and processing of data as described here.",
          "We comply with the Republic of Uzbekistan's Law on Personal Data. When working with international clients we additionally follow GDPR principles — purpose limitation, data minimisation and user control.",
        ],
      },
      {
        id: "malumotlar",
        h: "What data we collect",
        p: [
          "We only ask for the data needed to answer your enquiry and deliver the service. The site requires no registration, no account and no payment details.",
        ],
        list: [
          {
            t: "Contact details",
            d: "Name, phone number, email address and company name — where you have provided them yourself via the enquiry form, Telegram or a phone call.",
          },
          {
            t: "Enquiry content",
            d: "What you write about your project, an approximate budget and timeline, a specification or any attached documents.",
          },
          {
            t: "Technical data",
            d: "IP address, browser and operating system, device category, screen size, the page requested and the time of the visit.",
          },
          {
            t: "Usage statistics",
            d: "Which pages were opened, how long you stayed, and which source you came from (search, social media, ads) — in aggregated, anonymised form.",
          },
          {
            t: "Cookies",
            d: "Language choice, colour theme (light/dark) and analytics identifiers. Details are set out in the Cookie Policy.",
          },
        ],
        after: [
          "We deliberately do not collect special categories of data — health, religious belief, political views or biometrics — and do not ask you to enter them in the enquiry form.",
        ],
      },
      {
        id: "maqsad",
        h: "How the data is used",
        list: [
          {
            t: "Answering your enquiry",
            d: "Calling or writing back, clarifying the task, and estimating an indicative price and timeline.",
          },
          {
            t: "Entering into and performing a contract",
            d: "Preparing the specification, splitting the work into stages, and issuing invoices and handover documents.",
          },
          {
            t: "Support and maintenance",
            d: "Monitoring the launched system, fixing errors and delivering updates.",
          },
          {
            t: "Improving the site",
            d: "Understanding which pages are useful, improving load speed and making the content clearer.",
          },
          {
            t: "Legal obligations",
            d: "Retaining accounting, tax and contractual records for the periods required by law.",
          },
        ],
        after: [
          "We do not sell, rent or pass your data to third parties for advertising purposes.",
        ],
      },
      {
        id: "asos",
        h: "Legal basis for processing",
        p: [
          "When you submit contact details through the form, that is your explicit and voluntary consent. You may withdraw it at any time.",
          "Where a contract is in place, data is processed to perform it. Accounting and tax records are retained because the law requires it.",
          "Cookies necessary for the site to work, along with anonymised statistics, rely on our legitimate interest in improving service quality.",
        ],
      },
      {
        id: "uchinchi-tomon",
        h: "Third-party services",
        p: [
          "We use the external services listed below for the site and our internal processes. Each has its own privacy policy and processes data only within the scope of its task.",
        ],
        list: [
          {
            t: "Analytics",
            d: "Google Analytics and Yandex Metrica for visit statistics. Data is collected in anonymised form, without personal identification.",
          },
          {
            t: "Telegram",
            d: "Where an enquiry arrives through the bot or a direct chat, the message content is transmitted under Telegram's platform rules.",
          },
          {
            t: "Hosting and infrastructure",
            d: "The site and client systems run on a reliable provider's servers, with access limited to the staff who need it.",
          },
          {
            t: "Email",
            d: "Correspondence goes through corporate mail and is transmitted over an encrypted channel.",
          },
        ],
        after: [
          "If a client project introduces further integrations (payment systems, SMS providers, mapping services), they are named explicitly in the separate contract.",
        ],
      },
      {
        id: "saqlash",
        h: "How long we keep data",
        p: [
          "Enquiries that do not turn into an engagement are kept for 12 months — during that period we may return to your question or refresh our proposal.",
          "Client data under a contract is kept for the duration of the engagement and, afterwards, for the period set by law.",
          "Once the period ends, data is deleted in full or irreversibly anonymised.",
        ],
        note: "You can ask us to delete your data earlier — the request is carried out within 30 days for every record we are not legally obliged to retain.",
      },
      {
        id: "xavfsizlik",
        h: "Security measures",
        list: [
          { t: "Encryption", d: "The site and every form run over HTTPS; databases are stored encrypted." },
          { t: "Access control", d: "Each team member can reach only the data their role requires; permissions are reviewed regularly." },
          { t: "Backups", d: "Critical data is backed up automatically and the restore procedure is tested." },
          { t: "Team obligations", d: "Team members sign a confidentiality agreement and are trained on handling client data." },
        ],
        after: [
          "That said, we state plainly that no method of transmitting data over the internet is 100% secure. If an incident affects your data, we will notify you as quickly as possible.",
        ],
      },
      {
        id: "huquqlar",
        h: "Your rights",
        list: [
          { t: "Access", d: "Request confirmation of what data of yours we hold." },
          { t: "Rectification", d: "Ask us to correct inaccurate or outdated data." },
          { t: "Erasure", d: "Request deletion of your data, where no legal retention duty applies." },
          { t: "Restriction", d: "Ask us to suspend or limit processing." },
          { t: "Withdrawal of consent", d: "Withdraw consent at any time, without affecting the lawfulness of earlier processing." },
          { t: "Complaint", d: "Lodge a complaint with the competent state authority for personal data protection." },
        ],
        after: [
          "Send any request to info@innosoft-systems.uz and we will review it within 30 days. We may ask for additional information to verify your identity.",
        ],
      },
      {
        id: "bolalar",
        h: "Children's privacy",
        p: [
          "Our services are aimed at businesses and are not directed at anyone under 18. We do not knowingly collect data from children.",
          "If you believe a child's data has reached us, contact us — such data is deleted immediately.",
        ],
      },
      {
        id: "havolalar",
        h: "Links to external sites",
        p: [
          "The portfolio section and our articles may link to sites we have built and to third-party sources. We are not responsible for the content or privacy practices of those sites.",
          "When you follow a link to another site, we recommend reading its privacy policy separately.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Changes to this policy",
        p: [
          "This policy may be updated when legislation or our processes change. The new version is published on this page and the \"Last updated\" date changes accordingly.",
          "We will notify active clients by email about material changes. Continued use of the site means you accept the updated terms.",
        ],
      },
    ],
    contact: {
      h: "Questions",
      p: "If you have questions about this policy, your data or exercising your rights, get in touch using the details below. No enquiry goes unanswered.",
      companyLabel: "Company",
      company: "Innosoft Systems",
      addressLabel: "Address",
      emailLabel: "Email",
      phoneLabel: "Phone",
    },
    related: { h: "Other legal documents" },
  },
};
