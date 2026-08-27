import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Ta'lim markazlari uchun raqamli platforma — soha sahifasi */
export const EDUCATION: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Ta'lim markazlari uchun LMS va mobil ilova",
      description:
        "O'quv markazi uchun: onlayn yozilish, LMS, davomat, to'lov eslatmalari, ota-ona kabineti. 14 ta g'oya — daromad effekti bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Ta'lim",
      h1: "Ta'lim markazlari uchun raqamli platforma",
      lead: "O'quvchini yo'qotmaydigan tizim: onlayn yozilish, LMS va video darslar, davomat, to'lov eslatmalari, ota-ona kabineti va direktor analitikasi. Quyida 14 ta aniq g'oya — har biri qanday pul keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["LMS + mobil ilova", "Ota-ona kabineti", "Onlayn to'lov", "Davomat va testlar"],
    },
    why: {
      h: "Nega o'quv markaziga raqamli tizim kerak?",
      sub: "Ota-ona natijani ko'rmasa — bola boshqa markazga o'tadi.",
      stats: [
        { v: "80%", l: "Ota-onalar markazni tanlashdan oldin internetdan qidiradi" },
        { v: "30%", l: "O'quvchilar yiliga yo'qotiladi — aloqa va natija ko'rinmasa (churn)" },
        { v: "40%", l: "To'lovlar kechikadi — eslatma tizimi bo'lmasa" },
        { v: "×2", l: "Sinov darsga yozilish o'sadi — onlayn forma bo'lsa" },
      ],
      source: "Manba: HolonIQ EdTech tadqiqotlari · o'quv markazlari amaliyoti",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday daromad keltiradi",
      sub: "Platforma shunchaki jurnal emas — quyidagi mexanikalarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Daromad effekti",
      items: [
        {
          t: "Onlayn yozilish va sinov dars",
          d: "Ota-ona saytdan kurs tanlab, sinov darsga bir daqiqada yoziladi. Qo'ng'iroq kutish shart emas.",
          features: [
            "Kurslar katalogi: dastur, jadval, narx, o'qituvchi",
            "Sinov darsga yozilish — 3 ta maydonli forma",
            "Bo'sh joylar guruhlar bo'yicha jonli ko'rinadi",
            "Ariza administrator paneliga darhol tushadi",
            "Sinov darsdan oldin avtomatik eslatma",
          ],
          metric: {
            v: "×2",
            l: "sinov darsga yozilishlar — onlayn forma bilan",
            note: "Kechqurun qidirgan ota-ona ertalabgacha kutmaydi — raqobatchiga yoziladi",
          },
        },
        {
          t: "LMS — video darslar va materiallar",
          d: "Darslar, taqdimotlar va qo'shimcha materiallar platformada. Dars qoldirgan o'quvchi ortda qolmaydi.",
          features: [
            "Har mavzu bo'yicha video va material arxivi",
            "Dars qoldirganlar yozuvni keyin ko'radi",
            "Materiallar guruh bo'yicha ochiladi",
            "Ko'rilganlik statistikasi o'qituvchiga ko'rinadi",
            "Onlayn guruhlar uchun to'liq masofaviy format",
          ],
          metric: {
            v: "+25%",
            l: "auditoriya kengayishi — onlayn va aralash guruhlar hisobiga",
            note: "Bitta o'qituvchi bir vaqtda ko'proq o'quvchiga xizmat qiladi",
          },
        },
        {
          t: "Davomat — QR yoki bir bosishda",
          d: "O'quvchi kelganda belgilanadi, kelmasa ota-onaga avtomatik xabar ketadi.",
          features: [
            "Davomat bir bosishda yoki QR skan bilan",
            "Kelmagan o'quvchi — ota-onaga darhol push/SMS",
            "Davomat foizi o'quvchi profilida",
            "Qoldirilgan darslar hisobda ko'rinadi",
            "Qog'oz jurnal umuman kerak emas",
          ],
          metric: {
            v: "−80%",
            l: "qo'lda hisob yuritish vaqti kamayishi",
            note: "Xabardor ota-ona — xotirjam ota-ona; ishonch ortadi",
          },
        },
        {
          t: "To'lov eslatmalari va onlayn to'lov",
          d: "Oylik to'lov muddati kelganda avtomatik eslatma, to'lash — ilovadan bir bosishda.",
          features: [
            "Muddat 3 kun qolganda avtomatik eslatma",
            "Payme / Click / Uzum orqali onlayn to'lov",
            "Qarzdorlik holati administrator panelida",
            "To'lov tarixi ota-ona kabinetida",
            "Chegirma va imtiyozlar avtomatik hisoblanadi",
          ],
          metric: {
            v: "−40%",
            l: "kechikkan to'lovlar kamayishi",
            note: "Har oy kechikkan to'lov — muzlagan aylanma mablag'",
          },
        },
        {
          t: "Uy vazifasi va onlayn testlar",
          d: "Vazifalar platformada beriladi va tekshiriladi. Test natijasi darhol chiqadi.",
          features: [
            "Vazifa topshirish va muddat nazorati",
            "Testlar avtomatik baholanadi",
            "Xatolar tahlili o'quvchiga darhol",
            "Natijalar o'quvchi reytingiga yig'iladi",
            "O'qituvchi vaqti tekshiruvdan bo'shaydi",
          ],
          metric: {
            v: "+20%",
            l: "o'zlashtirish yaxshilanishi — muntazam nazorat bilan",
            note: "Natijali o'quvchi — eng yaxshi reklama",
          },
        },
        {
          t: "Ota-ona kabineti",
          d: "Bolaning davomati, baholari, o'qituvchi izohi va to'lovlar — ota-ona telefonida.",
          features: [
            "Davomat va baholar jonli ko'rinadi",
            "O'qituvchining oylik izohi",
            "Test natijalari dinamikasi grafikda",
            "To'lovlar va qarzdorlik holati",
            "O'qituvchi bilan chat — raqamlar almashmasdan",
          ],
          metric: {
            v: "−25%",
            l: "o'quvchi ketishi (churn) kamayishi — natija ko'rinsa",
            note: "Ota-ona natijani ko'rsa, to'lovni davom ettiradi",
          },
        },
        {
          t: "Jadval va xonalar boshqaruvi",
          d: "O'qituvchilar, guruhlar va xonalar bitta jadvalda. To'qnashuvlar avtomatik aniqlanadi.",
          features: [
            "Jadval o'qituvchi, guruh va xona kesimida",
            "Ikki guruh bir xonaga tushsa — ogohlantirish",
            "Xonalar bandligi foizda ko'rinadi",
            "Dars ko'chirilsa hammaga avtomatik xabar",
            "Bo'sh xona va bo'sh soatlar darhol topiladi",
          ],
          metric: {
            v: "−20%",
            l: "bo'sh xona-soatlar kamayishi",
            note: "Har band qilingan xona-soat — qo'shimcha guruh imkoniyati",
          },
        },
        {
          t: "Dars eslatmalari — push",
          d: "Darsdan 2 soat oldin o'quvchiga eslatma. Dars bekor bo'lsa yoki ko'chsa — hammaga bir bosishda xabar.",
          features: [
            "Darsdan oldin avtomatik push",
            "Bekor qilish/ko'chirish — guruhga ommaviy xabar",
            "Imtihon va muhim sanalar eslatmasi",
            "Yangi guruh ochilishi haqida e'lon",
            "SMS o'rniga push — 0 so'm xarajat",
          ],
          metric: {
            v: "−30%",
            l: "darsga kelmaslik kamayishi",
            note: "Kelgan o'quvchi — o'zlashtiradigan va qoladigan o'quvchi",
          },
        },
        {
          t: "Gamifikatsiya va sertifikatlar",
          d: "Ball, reyting, bosqich sertifikatlari — o'quvchini oxirigacha yetaklaydigan motivatsiya.",
          features: [
            "Davomat va natija uchun ball tizimi",
            "Guruh va markaz bo'yicha reyting",
            "Bosqich tugaganda avtomatik sertifikat",
            "Sertifikat QR bilan tekshiriladi — soxtalashtirib bo'lmaydi",
            "Eng yaxshi o'quvchilar doskasi",
          ],
          metric: {
            v: "+20%",
            l: "kursni oxirigacha tugatish darajasi",
            note: "Kursni tugatgan o'quvchi keyingi bosqichga yoziladi",
          },
        },
        {
          t: "Lead CRM — so'rovdan shartnomagacha",
          d: "Instagram, Telegram va saytdan kelgan har so'rov qayd etiladi va sinov darsgacha kuzatiladi.",
          features: [
            "Barcha kanallardan so'rovlar bitta panelda",
            "Holatlar: yangi → aloqa → sinov dars → shartnoma",
            "Aloqa bo'lmagan so'rovga qayta qo'ng'iroq vazifasi",
            "Qaysi kanal ko'proq o'quvchi berayotgani ko'rinadi",
            "Administratorlar bo'yicha konversiya",
          ],
          metric: {
            v: "+20%",
            l: "so'rovdan yozilishga konversiya — nazorat bilan",
            note: "Javobsiz qolgan har 10 so'rov = 2–3 yo'qotilgan o'quvchi",
          },
        },
        {
          t: "Referal — do'stingni olib kel",
          d: "O'quvchi do'stini olib kelsa, ikkalasi ham chegirma oladi. Ta'limda tavsiya eng kuchli kanal.",
          features: [
            "Shaxsiy referal kod har o'quvchida",
            "Taklif qilgan: oylik to'lovga chegirma",
            "Yangi kelgan: birinchi oyga 10% chegirma",
            "Sinfdoshlar va kursdoshlarga ulashish oson",
            "Kim nechta o'quvchi keltirgani ko'rinadi",
          ],
          metric: {
            v: "5×",
            l: "arzonroq o'quvchi jalb qilish — reklamaga nisbatan",
            note: "Ta'limda yozilishlarning 60% gacha tavsiya orqali keladi",
          },
        },
        {
          t: "Yozib olingan onlayn kurslar",
          d: "Bir marta yozilgan kurs qayta-qayta sotiladi — o'qituvchi bandligidan qat'i nazar.",
          features: [
            "Video kurslar do'koni platforma ichida",
            "Sotib olganga avtomatik kirish ochiladi",
            "Jonli guruhga qo'shimcha sifatida ham sotiladi",
            "Viloyatlardan ham o'quvchi qabul qilinadi",
            "Bir kontent — cheksiz sotuv",
          ],
          metric: {
            v: "+15%",
            l: "passiv daromad kanali — jonli darslarga qo'shimcha",
            note: "Yozilgan kurs kechasi ham daromad keltiradi",
          },
        },
        {
          t: "O'qituvchi KPI va ish haqi",
          d: "Dars soati, guruh to'ldirilishi, o'quvchi natijasi — ish haqi shaffof hisoblanadi.",
          features: [
            "O'tilgan darslar avtomatik hisobda",
            "Guruh to'ldirilishi va saqlanish foizi",
            "O'quvchilarning o'rtacha natijasi",
            "Oylik hisob-kitob bir tugmada",
            "Eng samarali o'qituvchilar ko'rinadi",
          ],
          metric: {
            v: "−80%",
            l: "oylik hisob-kitob vaqti qisqarishi",
            note: "Shaffof KPI — o'qituvchini ushlab qolishning ham usuli",
          },
        },
        {
          t: "Direktor analitika paneli",
          d: "O'quvchilar soni, tushum, qarzdorlik, guruhlar to'ldirilishi, churn — telefonda real vaqtda.",
          features: [
            "Oylik tushum va o'sish dinamikasi",
            "Guruhlar to'ldirilishi foizda",
            "Ketgan o'quvchilar va sabablari",
            "Qarzdorlik ro'yxati bir bosishda",
            "Fanlar bo'yicha rentabellik taqqoslanadi",
          ],
          metric: {
            v: "−15%",
            l: "yashirin yo'qotishlar kamayishi — to'liq ko'rinish bilan",
            note: "To'lmagan guruh va sezilmagan churn — asosiy yo'qotish manbalari",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "×2", l: "Sinov darsga yozilishlar" },
        { v: "−25%", l: "O'quvchi ketishi (churn)" },
        { v: "−40%", l: "Kechikkan to'lovlar" },
        { v: "+20%", l: "Kursni tugatish darajasi" },
        { v: "5×", l: "Arzonroq o'quvchi jalb qilish" },
        { v: "−80%", l: "Qo'lda hisob-kitob vaqti" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["veb-ilovalar", "mobile-ilovlar", "crm-tizimlar", "korporativ-saytlar"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["elma-lms", "ung-academy"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Platforma qancha vaqtda ishga tushadi?',
          a: "Yozilish, davomat va to'lov moduli bilan birinchi bosqich odatda 1,5–2 oyda tayyor. LMS va ota-ona kabineti keyingi bosqichda.",
        },
        {
          q: "Kichik markazga ham to'g'ri keladimi?",
          a: "Ha — tizim modulli: 2–3 guruhli markaz davomat va to'lovdan boshlaydi, o'sgani sari qolganini ulaydi.",
        },
        {
          q: "To'lovlarni qanday qabul qiladi?",
          a: "Payme, Click, Uzum integratsiyasi bor; eslatmalar avtomatik yuboriladi, qarzdorlik panelda jonli ko'rinadi.",
        },
      ],
    },
    cta: {
      h: "Markazingiz uchun platforma yarataylik",
      p: "Bepul konsultatsiyada o'quv markazingiz uchun qaysi modullar eng ko'p samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "LMS и приложение для учебных центров",
      description:
        "Для учебного центра: онлайн-запись, LMS, посещаемость, напоминания об оплате, кабинет родителя. 14 идей с эффектом на доход.",
    },
    hero: {
      eyebrow: "Отрасли · Образование",
      h1: "Цифровая платформа для учебных центров",
      lead: "Система, которая не теряет учеников: онлайн-запись, LMS и видеоуроки, посещаемость, напоминания об оплате, кабинет родителя и аналитика директора. Ниже — 14 конкретных идей с расчётом, как каждая приносит деньги.",
      ctaPrimary: "Смотреть идеи",
      proof: ["LMS + мобильное приложение", "Кабинет родителя", "Онлайн-оплата", "Посещаемость и тесты"],
    },
    why: {
      h: "Зачем учебному центру цифровая система?",
      sub: "Если родитель не видит результата — ребёнок уходит в другой центр.",
      stats: [
        { v: "80%", l: "родителей ищут центр в интернете перед выбором" },
        { v: "30%", l: "учеников теряется в год — без связи и видимого результата" },
        { v: "40%", l: "платежей задерживается — без системы напоминаний" },
        { v: "×2", l: "больше записей на пробный урок — с онлайн-формой" },
      ],
      source: "Источник: исследования HolonIQ EdTech · практика учебных центров",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Как каждая идея приносит доход",
      sub: "Платформа — не просто журнал: каждая механика даёт измеримый результат.",
      effectLabel: "Эффект на доход",
      items: [
        {
          t: "Онлайн-запись и пробный урок",
          d: "Родитель выбирает курс на сайте и записывается на пробный урок за минуту. Ждать звонка не нужно.",
          features: [
            "Каталог курсов: программа, расписание, цена, преподаватель",
            "Запись на пробный урок — форма из 3 полей",
            "Свободные места видны по группам вживую",
            "Заявка сразу попадает администратору",
            "Автонапоминание перед пробным уроком",
          ],
          metric: {
            v: "×2",
            l: "записей на пробные уроки — с онлайн-формой",
            note: "Родитель, ищущий вечером, не ждёт утра — записывается к конкуренту",
          },
        },
        {
          t: "LMS — видеоуроки и материалы",
          d: "Уроки, презентации и материалы на платформе. Пропустивший урок ученик не отстаёт.",
          features: [
            "Архив видео и материалов по каждой теме",
            "Пропустившие смотрят запись позже",
            "Материалы открываются по группам",
            "Статистика просмотров видна преподавателю",
            "Полный дистанционный формат для онлайн-групп",
          ],
          metric: {
            v: "+25%",
            l: "расширение аудитории — онлайн и смешанные группы",
            note: "Один преподаватель обслуживает больше учеников одновременно",
          },
        },
        {
          t: "Посещаемость — QR или один клик",
          d: "Пришедший отмечается, о не пришедшем родитель узнаёт автоматически.",
          features: [
            "Отметка одним кликом или QR-сканом",
            "Не пришёл — родителю сразу push/SMS",
            "Процент посещаемости в профиле ученика",
            "Пропущенные уроки видны в учёте",
            "Бумажный журнал не нужен вовсе",
          ],
          metric: {
            v: "−80%",
            l: "времени на ручной учёт",
            note: "Информированный родитель — спокойный родитель; доверие растёт",
          },
        },
        {
          t: "Напоминания об оплате и онлайн-платежи",
          d: "Подошёл срок месячной оплаты — автоматическое напоминание, оплата из приложения в один клик.",
          features: [
            "Автонапоминание за 3 дня до срока",
            "Онлайн-оплата через Payme / Click / Uzum",
            "Задолженность видна в панели администратора",
            "История платежей в кабинете родителя",
            "Скидки и льготы считаются автоматически",
          ],
          metric: {
            v: "−40%",
            l: "просроченных платежей",
            note: "Каждый месяц задержки — замороженные оборотные средства",
          },
        },
        {
          t: "Домашние задания и онлайн-тесты",
          d: "Задания выдаются и проверяются на платформе. Результат теста — мгновенно.",
          features: [
            "Сдача заданий и контроль сроков",
            "Тесты оцениваются автоматически",
            "Разбор ошибок ученику сразу",
            "Результаты копятся в рейтинг",
            "Время преподавателя освобождается от проверки",
          ],
          metric: {
            v: "+20%",
            l: "лучше усвоение — с регулярным контролем",
            note: "Ученик с результатом — лучшая реклама центра",
          },
        },
        {
          t: "Кабинет родителя",
          d: "Посещаемость, оценки, комментарий преподавателя и платежи — в телефоне родителя.",
          features: [
            "Посещаемость и оценки вживую",
            "Ежемесячный комментарий преподавателя",
            "Динамика результатов тестов на графике",
            "Платежи и состояние задолженности",
            "Чат с преподавателем — без обмена номерами",
          ],
          metric: {
            v: "−25%",
            l: "оттока учеников — когда результат виден",
            note: "Родитель, видящий результат, продолжает платить",
          },
        },
        {
          t: "Управление расписанием и кабинетами",
          d: "Преподаватели, группы и кабинеты в одном расписании. Конфликты выявляются автоматически.",
          features: [
            "Расписание по преподавателю, группе и кабинету",
            "Две группы в одном кабинете — предупреждение",
            "Занятость кабинетов в процентах",
            "Перенос урока — автоматическое оповещение всем",
            "Свободные кабинеты и часы находятся мгновенно",
          ],
          metric: {
            v: "−20%",
            l: "пустых кабинето-часов",
            note: "Каждый занятый час — возможность дополнительной группы",
          },
        },
        {
          t: "Напоминания об уроках — push",
          d: "За 2 часа до урока — напоминание ученику. Урок отменён или перенесён — всем сообщается одной кнопкой.",
          features: [
            "Автоматический push перед уроком",
            "Отмена/перенос — массовое сообщение группе",
            "Напоминания об экзаменах и важных датах",
            "Анонс открытия новых групп",
            "Push вместо SMS — 0 сум затрат",
          ],
          metric: {
            v: "−30%",
            l: "пропусков занятий",
            note: "Пришедший ученик — усваивающий и остающийся ученик",
          },
        },
        {
          t: "Геймификация и сертификаты",
          d: "Баллы, рейтинг, сертификаты этапов — мотивация, которая доводит ученика до конца.",
          features: [
            "Баллы за посещаемость и результаты",
            "Рейтинг по группе и по центру",
            "Автоматический сертификат по завершении этапа",
            "Сертификат проверяется по QR — не подделать",
            "Доска лучших учеников",
          ],
          metric: {
            v: "+20%",
            l: "доля завершающих курс",
            note: "Завершивший курс записывается на следующий этап",
          },
        },
        {
          t: "CRM лидов — от заявки до договора",
          d: "Каждая заявка из Instagram, Telegram и сайта фиксируется и ведётся до пробного урока.",
          features: [
            "Заявки со всех каналов в одной панели",
            "Статусы: новая → контакт → пробный урок → договор",
            "Задача перезвонить по недозвону",
            "Видно, какой канал приводит больше учеников",
            "Конверсия по администраторам",
          ],
          metric: {
            v: "+20%",
            l: "конверсия из заявки в запись — с контролем",
            note: "Каждые 10 заявок без ответа = 2–3 потерянных ученика",
          },
        },
        {
          t: "Рефералы — приведи друга",
          d: "Ученик приводит друга — скидку получают оба. В образовании рекомендация — сильнейший канал.",
          features: [
            "Персональный реферальный код у каждого ученика",
            "Пригласившему: скидка на месячную оплату",
            "Новому: 10% на первый месяц",
            "Легко делиться с одноклассниками",
            "Видно, кто сколько учеников привёл",
          ],
          metric: {
            v: "5×",
            l: "дешевле привлечение ученика — против рекламы",
            note: "До 60% записей в образовании приходит по рекомендации",
          },
        },
        {
          t: "Записанные онлайн-курсы",
          d: "Курс, записанный один раз, продаётся многократно — независимо от занятости преподавателя.",
          features: [
            "Магазин видеокурсов внутри платформы",
            "Купившему доступ открывается автоматически",
            "Продаётся и как дополнение к живой группе",
            "Приём учеников из регионов",
            "Один контент — неограниченные продажи",
          ],
          metric: {
            v: "+15%",
            l: "канал пассивного дохода — дополнение к живым урокам",
            note: "Записанный курс приносит доход даже ночью",
          },
        },
        {
          t: "KPI преподавателей и зарплата",
          d: "Часы, наполняемость групп, результаты учеников — зарплата считается прозрачно.",
          features: [
            "Проведённые уроки в автоматическом учёте",
            "Наполняемость и удержание группы",
            "Средний результат учеников",
            "Месячный расчёт одной кнопкой",
            "Видны самые эффективные преподаватели",
          ],
          metric: {
            v: "−80%",
            l: "времени на расчёт зарплаты",
            note: "Прозрачный KPI — ещё и способ удержать преподавателя",
          },
        },
        {
          t: "Панель аналитики директора",
          d: "Число учеников, выручка, задолженность, наполняемость групп, отток — в телефоне, в реальном времени.",
          features: [
            "Месячная выручка и динамика роста",
            "Наполняемость групп в процентах",
            "Ушедшие ученики и причины",
            "Список задолженностей одной кнопкой",
            "Сравнение рентабельности по предметам",
          ],
          metric: {
            v: "−15%",
            l: "скрытых потерь — при полной видимости",
            note: "Недозаполненные группы и незамеченный отток — главные источники потерь",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "×2", l: "Записей на пробные уроки" },
        { v: "−25%", l: "Отток учеников" },
        { v: "−40%", l: "Просроченных платежей" },
        { v: "+20%", l: "Доля завершающих курс" },
        { v: "5×", l: "Дешевле привлечение ученика" },
        { v: "−80%", l: "Времени на ручной учёт" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["veb-ilovalar", "mobile-ilovlar", "crm-tizimlar", "korporativ-saytlar"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["elma-lms", "ung-academy"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Сколько занимает запуск платформы?',
          a: 'Первый этап с записью, посещаемостью и оплатой обычно готов за 1,5–2 месяца. LMS и кабинет родителя — следующим этапом.',
        },
        {
          q: 'Подойдёт ли это небольшому центру?',
          a: 'Да — система модульная: центр с 2–3 группами начинает с посещаемости и оплаты, остальное подключает по мере роста.',
        },
        {
          q: 'Как принимаются платежи?',
          a: 'Есть интеграция Payme, Click, Uzum; напоминания уходят автоматически, задолженность видна в панели вживую.',
        },
      ],
    },
    cta: {
      h: "Создадим платформу для вашего центра",
      p: "На бесплатной консультации определим, какие модули дадут вашему центру наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "LMS and App for Learning Centres",
      description:
        "For learning centres: online enrolment, LMS, attendance, payment reminders and a parent portal. 14 ideas with revenue effects.",
    },
    hero: {
      eyebrow: "Industries · Education",
      h1: "A Digital Platform for Learning Centres",
      lead: "A system that doesn't lose students: online enrolment, an LMS with video lessons, attendance, payment reminders, a parent portal and a director's analytics panel. Below are 14 concrete ideas — each with the math on how it makes money.",
      ctaPrimary: "See the ideas",
      proof: ["LMS + mobile app", "Parent portal", "Online payment", "Attendance and tests"],
    },
    why: {
      h: "Why does a learning centre need a digital system?",
      sub: "If parents can't see progress, the child moves to another centre.",
      stats: [
        { v: "80%", l: "of parents research a centre online before choosing" },
        { v: "30%", l: "of students churn per year — without communication and visible results" },
        { v: "40%", l: "of payments arrive late — without a reminder system" },
        { v: "×2", l: "more trial-lesson sign-ups — with an online form" },
      ],
      source: "Source: HolonIQ EdTech research · learning-centre practice",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "How each idea generates revenue",
      sub: "The platform is more than a register — every mechanic delivers a measurable result.",
      effectLabel: "Revenue effect",
      items: [
        {
          t: "Online enrolment and trial lessons",
          d: "A parent picks a course on the site and books a trial lesson in a minute. No waiting for a call back.",
          features: [
            "A course catalogue: syllabus, schedule, price, teacher",
            "Trial-lesson sign-up — a 3-field form",
            "Free places visible live per group",
            "The request lands with the administrator instantly",
            "An automatic reminder before the trial lesson",
          ],
          metric: {
            v: "×2",
            l: "trial-lesson sign-ups — with an online form",
            note: "A parent searching at night won't wait until morning — they'll book a competitor",
          },
        },
        {
          t: "LMS — video lessons and materials",
          d: "Lessons, slides and extra materials on the platform. A student who misses a class doesn't fall behind.",
          features: [
            "A video and material archive per topic",
            "Absentees watch the recording later",
            "Materials unlocked per group",
            "View statistics visible to the teacher",
            "A fully remote format for online groups",
          ],
          metric: {
            v: "+25%",
            l: "audience growth — online and blended groups",
            note: "One teacher serves more students at once",
          },
        },
        {
          t: "Attendance — QR or one tap",
          d: "Students are marked on arrival; if one doesn't show, the parent is notified automatically.",
          features: [
            "Marking with one tap or a QR scan",
            "Absent — an instant push/SMS to the parent",
            "Attendance percentage in the student profile",
            "Missed lessons visible in the records",
            "No paper register needed at all",
          ],
          metric: {
            v: "−80%",
            l: "less time on manual record-keeping",
            note: "An informed parent is a calm parent; trust grows",
          },
        },
        {
          t: "Payment reminders and online payment",
          d: "When the monthly fee is due, an automatic reminder goes out; payment takes one tap in the app.",
          features: [
            "An automatic reminder 3 days before the due date",
            "Online payment via Payme / Click / Uzum",
            "Debts visible in the admin panel",
            "Payment history in the parent portal",
            "Discounts and benefits computed automatically",
          ],
          metric: {
            v: "−40%",
            l: "fewer late payments",
            note: "Every late month is frozen working capital",
          },
        },
        {
          t: "Homework and online tests",
          d: "Assignments are issued and checked on the platform. Test results are instant.",
          features: [
            "Submission and deadline control",
            "Tests graded automatically",
            "An instant error breakdown for the student",
            "Results accumulate into a rating",
            "Teacher time freed from marking",
          ],
          metric: {
            v: "+20%",
            l: "better learning outcomes — with regular checks",
            note: "A student with results is the centre's best advertising",
          },
        },
        {
          t: "A parent portal",
          d: "Attendance, grades, the teacher's comments and payments — on the parent's phone.",
          features: [
            "Attendance and grades live",
            "A monthly comment from the teacher",
            "Test-result trends on a chart",
            "Payments and outstanding balance",
            "Chat with the teacher — without exchanging numbers",
          ],
          metric: {
            v: "−25%",
            l: "less student churn — when progress is visible",
            note: "A parent who sees results keeps paying",
          },
        },
        {
          t: "Schedule and room management",
          d: "Teachers, groups and rooms in one timetable. Conflicts detected automatically.",
          features: [
            "The timetable by teacher, group and room",
            "Two groups in one room — a warning",
            "Room utilisation as a percentage",
            "A moved lesson notifies everyone automatically",
            "Free rooms and hours found instantly",
          ],
          metric: {
            v: "−20%",
            l: "fewer empty room-hours",
            note: "Every booked hour is a chance for another group",
          },
        },
        {
          t: "Lesson reminders — push",
          d: "A reminder 2 hours before class. Cancelled or moved — the whole group informed with one tap.",
          features: [
            "An automatic push before each lesson",
            "Cancellation/move — a bulk message to the group",
            "Exam and key-date reminders",
            "Announcements of new groups opening",
            "Push instead of SMS — zero cost",
          ],
          metric: {
            v: "−30%",
            l: "fewer missed classes",
            note: "A student who attends is a student who learns and stays",
          },
        },
        {
          t: "Gamification and certificates",
          d: "Points, ratings and stage certificates — motivation that carries a student to the finish.",
          features: [
            "Points for attendance and results",
            "Ratings per group and per centre",
            "An automatic certificate at stage completion",
            "QR-verified certificates — impossible to fake",
            "A best-students leaderboard",
          ],
          metric: {
            v: "+20%",
            l: "higher course-completion rate",
            note: "A student who finishes signs up for the next stage",
          },
        },
        {
          t: "Lead CRM — from enquiry to contract",
          d: "Every enquiry from Instagram, Telegram and the site is logged and tracked to the trial lesson.",
          features: [
            "Enquiries from all channels in one panel",
            "Statuses: new → contacted → trial → contract",
            "A callback task for unanswered enquiries",
            "It's clear which channel brings students",
            "Conversion per administrator",
          ],
          metric: {
            v: "+20%",
            l: "enquiry-to-enrolment conversion — with oversight",
            note: "Every 10 unanswered enquiries = 2–3 lost students",
          },
        },
        {
          t: "Referrals — bring a friend",
          d: "A student brings a friend and both get a discount. In education, recommendation is the strongest channel.",
          features: [
            "A personal referral code for every student",
            "Referrer: a discount on the monthly fee",
            "Newcomer: 10% off the first month",
            "Easy sharing with classmates",
            "It's visible who brought how many students",
          ],
          metric: {
            v: "5×",
            l: "cheaper student acquisition — versus advertising",
            note: "Up to 60% of education enrolments come by recommendation",
          },
        },
        {
          t: "Recorded online courses",
          d: "A course recorded once sells again and again — regardless of the teacher's availability.",
          features: [
            "A video-course store inside the platform",
            "Access opens automatically after purchase",
            "Sold as an add-on to live groups too",
            "Students accepted from the regions",
            "One piece of content — unlimited sales",
          ],
          metric: {
            v: "+15%",
            l: "a passive income channel — on top of live lessons",
            note: "A recorded course earns even at night",
          },
        },
        {
          t: "Teacher KPIs and payroll",
          d: "Teaching hours, group fill rates and student results — pay computed transparently.",
          features: [
            "Lessons taught tracked automatically",
            "Group fill and retention rates",
            "Average student results",
            "The monthly calculation in one click",
            "The most effective teachers stand out",
          ],
          metric: {
            v: "−80%",
            l: "less time on payroll",
            note: "Transparent KPIs also help retain teachers",
          },
        },
        {
          t: "A director's analytics panel",
          d: "Student numbers, revenue, debts, group fill rates and churn — on a phone, in real time.",
          features: [
            "Monthly revenue and growth trends",
            "Group fill rates as percentages",
            "Departed students and their reasons",
            "The debtors list in one click",
            "Profitability compared across subjects",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden losses — with full visibility",
            note: "Under-filled groups and unnoticed churn are the main loss sources",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "×2", l: "Trial-lesson sign-ups" },
        { v: "−25%", l: "Student churn" },
        { v: "−40%", l: "Late payments" },
        { v: "+20%", l: "Course completion rate" },
        { v: "5×", l: "Cheaper student acquisition" },
        { v: "−80%", l: "Manual record-keeping time" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["veb-ilovalar", "mobile-ilovlar", "crm-tizimlar", "korporativ-saytlar"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["elma-lms", "ung-academy"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'How long does the platform take to launch?',
          a: 'The first stage with enrolment, attendance and payments is usually ready in 1.5–2 months. The LMS and parent portal follow.',
        },
        {
          q: 'Does it fit a small centre?',
          a: "Yes — it's modular: a centre with 2–3 groups starts with attendance and payments and adds the rest as it grows.",
        },
        {
          q: 'How are payments collected?',
          a: 'Payme, Click and Uzum are integrated; reminders go out automatically and debts are visible live in the panel.',
        },
      ],
    },
    cta: {
      h: "Let's build the platform for your centre",
      p: "In a free consultation we'll identify which modules will bring your centre the most value, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
