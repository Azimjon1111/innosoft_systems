import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Klinikalar uchun raqamli tizim — soha sahifasi, restoranlar qolipida */
export const CLINICS: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Klinikalar uchun mobil ilova va raqamli tizim",
      description:
        "Klinika uchun ilova va tizim: onlayn navbat, elektron karta, tahlillar, telemeditsina va analitika. 14 ta g'oya — daromad effekti bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Klinikalar",
      h1: "Klinikalar uchun raqamli tizim va mobil ilova",
      lead: "Bemor oqimini ko'paytiradigan va administratsiya yukini kamaytiradigan yechim: onlayn navbat, elektron karta, tahlil natijalari ilovada, telemeditsina va aqlli eslatmalar. Quyida 14 ta aniq g'oya — har biri qanday pul keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["iOS va Android", "Onlayn navbat 24/7", "Elektron bemor kartasi", "Sug'urta va korporativ modul"],
    },
    why: {
      h: "Nega klinikaga raqamli tizim kerak?",
      sub: "Bemor klinikani tanlashdan oldin internetda qidiradi — va qulaylikni kutadi.",
      stats: [
        { v: "77%", l: "Bemorlar klinikani avval internetdan qidiradi" },
        { v: "+40%", l: "Ko'proq yangi bemor — onlayn navbati bor klinikalarda" },
        { v: "30%", l: "Qabullar bemor kelmasligi (no-show) sabab yo'qoladi — eslatmasiz" },
        { v: "3×", l: "Ilovali bemor takroriy qabulga ko'proq qaytadi" },
      ],
      source: "Manba: Accenture Digital Health Survey · MGMA no-show tadqiqotlari",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday daromad keltiradi",
      sub: "Tizim shunchaki sayt emas — quyidagi mexanikalarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Daromad effekti",
      items: [
        {
          t: "Onlayn navbat — 24/7",
          d: "Bemor telefonda kutmasdan, istalgan vaqtda yo'nalish, shifokor va qulay soatni tanlab yoziladi.",
          features: [
            "Yo'nalish → shifokor → bo'sh vaqt — 4 qadamda navbat",
            "Kechasi ham ishlaydi — administrator shart emas",
            "Bo'sh oynalar real vaqtda ko'rinadi",
            "Navbat SMS va push bilan tasdiqlanadi",
            "Administrator paneliga avtomatik tushadi",
          ],
          metric: {
            v: "+40%",
            l: "yangi bemor oqimi — onlayn navbat joriy etilganda",
            note: "Qo'ng'iroqlarning 30% ish vaqtidan tashqarida keladi — ular endi yo'qolmaydi",
          },
        },
        {
          t: "SMS va push eslatmalar",
          d: "Qabuldan 24 soat va 2 soat oldin avtomatik eslatma. Bemor unutmaydi — bo'sh oyna qolmaydi.",
          features: [
            "24 soat oldin: «Ertaga 15:00 da qabulingiz bor»",
            "2 soat oldin qisqa eslatma + manzil va xona",
            "Bir tugma bilan tasdiqlash yoki ko'chirish",
            "Bekor qilinsa — oyna darhol boshqa bemorga ochiladi",
            "Kelmaganlar statistikasi administratorga ko'rinadi",
          ],
          metric: {
            v: "−30%",
            l: "no-show kamayishi — avtomatik eslatmalar bilan",
            note: "1 bo'sh qabul = 100–400 ming so'm yo'qotilgan daromad",
          },
        },
        {
          t: "Shifokor profillari va reyting",
          d: "Har shifokor haqida: mutaxassislik, tajriba, ilmiy daraja, bemor izohlari. Bemor «o'z shifokorini» tanlaydi.",
          features: [
            "Foto, tajriba, daraja, qabul narxi — bitta sahifada",
            "Qaysi kasalliklar bilan ishlashi aniq yozilgan",
            "Haqiqiy bemor izohlari va 5 yulduzli reyting",
            "Profil ostida darhol «Navbat olish» tugmasi",
            "Shifokor bandligi kalendarda ko'rinadi",
          ],
          metric: {
            v: "+25%",
            l: "navbatga konversiya — shifokorni tanlash imkoni bilan",
            note: "Bemor kimga borishini bilsa, qaror tezroq qabul qilinadi",
          },
        },
        {
          t: "Elektron bemor kartasi (EMR)",
          d: "Butun tarix bitta bazada: qabullar, tashxislar, retseptlar, tahlillar. Shifokor 30 soniyada tanishadi.",
          features: [
            "Barcha qabullar va tashxislar xronologiyada",
            "Retseptlar va tayinlangan dorilar ro'yxati",
            "Allergiya va surunkali kasalliklar belgisi",
            "Qog'oz karta yo'qolishi muammosi yo'q",
            "Filiallar orasida yagona baza",
          ],
          metric: {
            v: "−20%",
            l: "qabul vaqti qisqarishi — tarix qidirishga vaqt ketmaydi",
            note: "Tejalgan vaqt = kuniga 2–3 ta qo'shimcha qabul",
          },
        },
        {
          t: "Tahlil natijalari — ilovada",
          d: "Laboratoriya natijasi tayyor bo'lishi bilan bemorga push keladi. Qog'oz olish uchun kelish shart emas.",
          features: [
            "Natija tayyor — bemorga avtomatik push",
            "PDF ko'rinishida yuklab olish va ulashish",
            "Oldingi natijalar bilan dinamika grafigi",
            "Shifokor izohi natija ostida",
            "Registraturaga «natijam tayyormi?» qo'ng'iroqlari yo'qoladi",
          ],
          metric: {
            v: "−50%",
            l: "registraturaga qo'ng'iroqlar kamayishi",
            note: "Administrator vaqti yangi bemorlarni qabul qilishga bo'shaydi",
          },
        },
        {
          t: "Onlayn to'lov va invoyslar",
          d: "Qabul, tahlil va muolajalar ilovadan to'lanadi — Payme, Click, Uzum. Kassada navbat yo'q.",
          features: [
            "Payme / Click / Uzum orqali bir bosishda to'lov",
            "Xizmatlar bo'yicha batafsil invoys",
            "To'lovlar tarixi bemor profilida",
            "Oldindan to'lov bilan navbat kafolati",
            "Kassa hisoboti avtomatik yig'iladi",
          ],
          metric: {
            v: "+12%",
            l: "kassa aylanmasi tezlashishi — navbatsiz to'lov bilan",
            note: "Oldindan to'lov no-show'ni ham qo'shimcha kamaytiradi",
          },
        },
        {
          t: "Davolanish kursi eslatmalari",
          d: "Shifokor takroriy qabul tayinlaganda tizim o'zi eslatadi: «Nazorat qabuliga vaqt bo'ldi».",
          features: [
            "Takroriy qabul sanasi tizimga yoziladi",
            "Muddat yaqinlashganda avtomatik push",
            "Dori ichish jadvali bo'yicha eslatmalar",
            "Kurs tugagach — nazorat tahlili taklifi",
            "6 oyda bir profilaktik tekshiruv eslatmasi",
          ],
          metric: {
            v: "+30%",
            l: "takroriy qabullar o'sishi — avtomatik eslatmalar bilan",
            note: "Davolanishni tugatgan bemor — eng oson qaytadigan mijoz",
          },
        },
        {
          t: "Telemeditsina — masofaviy konsultatsiya",
          d: "Viloyatdagi yoki band bemor shifokor bilan video orqali bog'lanadi. Klinika auditoriyasi shahar bilan cheklanmaydi.",
          features: [
            "Ilova ichida video-qo'ng'iroq — qo'shimcha dastur shart emas",
            "Onlayn konsultatsiya uchun alohida narx",
            "Retsept va tavsiyalar chat orqali yuboriladi",
            "Tahlil natijasini muhokama qilish uchun qulay",
            "Yozib olingan tavsiyalar bemor kartasida qoladi",
          ],
          metric: {
            v: "+15%",
            l: "qamrov kengayishi — viloyat va band bemorlar hisobiga",
            note: "Bo'sh oynalarni onlayn qabul bilan to'ldirish mumkin",
          },
        },
        {
          t: "Aqlli push-kampaniyalar",
          d: "Mavsumiy checkup, vaksinatsiya, yangi xizmat — to'g'ri segmentga to'g'ri vaqtda yuboriladi.",
          features: [
            "Segmentlar: yosh, jins, oxirgi tashrif, yo'nalish",
            "«Kuzgi checkup — 20% chegirma» kabi kampaniyalar",
            "Uzoq kelmagan bemorlarga qaytarish xabari",
            "Yangi shifokor yoki xizmat e'loni",
            "Har kampaniya natijasi o'lchanadi",
          ],
          metric: {
            v: "+18%",
            l: "tashriflar o'sishi — kampaniya yuborilgan oyda",
            note: "1 push = 0 so'm · 1 checkup paketi = 500 ming – 2 mln so'm",
          },
        },
        {
          t: "Oilaviy profil",
          d: "Bitta hisobda butun oila: bolalar, ota-onalar. Ona bolasini ham, o'zini ham bitta ilovadan yozadi.",
          features: [
            "Bitta akkauntda bir nechta bemor profili",
            "Bolalar uchun emlash kalendari",
            "Har a'zoning alohida tarixi va kartasi",
            "Oilaviy paketlar va chegirmalar",
            "Keksa ota-onaga farzand navbat olib beradi",
          ],
          metric: {
            v: "2.5×",
            l: "bitta akkauntdan keladigan LTV — oilaviy profil bilan",
            note: "Bitta qoniqqan ona = butun oila klinikangizda",
          },
        },
        {
          t: "Sug'urta va korporativ modul",
          d: "Sug'urta kompaniyalari va korporativ mijozlar bilan ishlash: yo'llanmalar, limitlar, hisobotlar — avtomatik.",
          features: [
            "Sug'urta polisi bo'yicha qabul rasmiylashtirish",
            "Limit va qoplama avtomatik tekshiriladi",
            "Korporativ shartnoma bo'yicha xodimlar ro'yxati",
            "Sug'urta kompaniyasiga oylik hisobot bir tugmada",
            "Kompaniyalar uchun alohida narx siyosati",
          ],
          metric: {
            v: "B2B",
            l: "barqaror korporativ daromad kanali ochiladi",
            note: "1 korporativ shartnoma = yuzlab bemor va oldindan to'lov",
          },
        },
        {
          t: "Registratura CRM paneli",
          d: "Har qo'ng'iroq va murojaat qayd etiladi: kim so'radi, nima taklif qilindi, nima bilan tugadi.",
          features: [
            "Qo'ng'iroqlar tarixi va holati bitta ekranda",
            "Yozilmagan murojaatlarga qayta aloqa vazifasi",
            "Qaysi kanaldan kelgani: sayt, ilova, telefon, tavsiya",
            "Administratorlar bo'yicha konversiya statistikasi",
            "Yo'qotilgan murojaat — yo'qotilgan daromad ko'rinadi",
          ],
          metric: {
            v: "+20%",
            l: "murojaatdan qabulga konversiya — nazorat bilan",
            note: "Javobsiz qolgan har 10 qo'ng'iroq = 3–4 yo'qotilgan bemor",
          },
        },
        {
          t: "Shifokor jadvali optimallashuvi",
          d: "Tizim qaysi soatlar band, qaysilari bo'sh qolishini ko'rsatadi — jadval talabga moslashadi.",
          features: [
            "Har shifokorning bandlik foizi ko'rinadi",
            "Bo'sh oynalar aniqlanishi bilan aksiya taklifi",
            "Eng talab yuqori soatlarga qo'shimcha qabul",
            "Ta'til va almashinuvlar bir joyda boshqariladi",
            "Kutish ro'yxati — oyna bo'shasa avtomatik taklif",
          ],
          metric: {
            v: "−25%",
            l: "bo'sh oynalar kamayishi — aqlli jadval bilan",
            note: "Har to'ldirilgan oyna — sof qo'shimcha daromad",
          },
        },
        {
          t: "Rahbar analitika paneli",
          d: "Daromad, yo'nalishlar rentabelligi, bemor qaytishi, shifokorlar yuklamasi — telefondan real vaqtda.",
          features: [
            "Kunlik / oylik daromad grafigi yo'nalishlar kesimida",
            "Eng daromadli va eng bo'sh xizmatlar TOP ro'yxati",
            "Bemor qaytish darajasi (retention)",
            "Shifokorlar bo'yicha qabul va daromad statistikasi",
            "O'sish yoki pasayish trendi darhol ko'rinadi",
          ],
          metric: {
            v: "−15%",
            l: "xarajatlar kamayishi — ma'lumotga asoslangan qarorlar bilan",
            note: "Qaysi yo'nalish zarar keltirayotganini bilish — birinchi qadam",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "+40%", l: "Yangi bemor oqimi (onlayn navbat)" },
        { v: "−30%", l: "No-show — kelmagan bemorlar" },
        { v: "+30%", l: "Takroriy qabullar o'sishi" },
        { v: "−50%", l: "Registraturaga qo'ng'iroqlar" },
        { v: "2.5×", l: "Oilaviy profil bilan LTV o'sishi" },
        { v: "−15%", l: "Xarajatlar — analitika hisobiga" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["veb-ilovalar", "mobile-ilovlar", "korporativ-saytlar", "crm-tizimlar"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["yurak-markazi", "shayana-farm", "dentium"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Tizim qancha vaqtda joriy etiladi?',
          a: "Onlayn navbat va bemor kartasi bilan birinchi bosqich odatda 2–3 oyda ishga tushadi. Filiallar va qo'shimcha modullar keyin bosqichma-bosqich ulanadi.",
        },
        {
          q: 'Mavjud dasturlarimiz bilan ishlaydimi?',
          a: "Ha — laboratoriya, kassa va 1C kabi tizimlar bilan integratsiya qilamiz. Ma'lumotlar ikki marta kiritilmaydi.",
        },
        {
          q: "Bemor ma'lumotlari xavfsizligi qanday ta'minlanadi?",
          a: "Ma'lumotlar shifrlangan bazada saqlanadi, har xodim faqat o'z vakolati doirasida ko'radi, barcha harakatlar audit izida qoladi.",
        },
      ],
    },
    cta: {
      h: "Klinikangiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada klinikangiz uchun qaysi modullar eng ko'p samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Мобильное приложение и цифровая система для клиник",
      description:
        "Приложение и система для клиники: онлайн-запись, электронная карта, анализы, телемедицина и аналитика. 14 идей с эффектом на доход.",
    },
    hero: {
      eyebrow: "Отрасли · Клиники",
      h1: "Цифровая система и приложение для клиник",
      lead: "Решение, которое увеличивает поток пациентов и снижает нагрузку на администраторов: онлайн-запись, электронная карта, результаты анализов в приложении, телемедицина и умные напоминания. Ниже — 14 конкретных идей с расчётом, как каждая приносит деньги.",
      ctaPrimary: "Смотреть идеи",
      proof: ["iOS и Android", "Онлайн-запись 24/7", "Электронная карта пациента", "Модуль страховых и корпоративных клиентов"],
    },
    why: {
      h: "Зачем клинике цифровая система?",
      sub: "Пациент ищет клинику в интернете — и ожидает удобства.",
      stats: [
        { v: "77%", l: "пациентов сначала ищут клинику в интернете" },
        { v: "+40%", l: "больше новых пациентов у клиник с онлайн-записью" },
        { v: "30%", l: "приёмов теряется из-за неявок — без напоминаний" },
        { v: "3×", l: "чаще возвращается пациент с приложением" },
      ],
      source: "Источник: Accenture Digital Health Survey · исследования MGMA по no-show",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Как каждая идея приносит доход",
      sub: "Система — не просто сайт: каждая из механик даёт измеримый результат.",
      effectLabel: "Эффект на доход",
      items: [
        {
          t: "Онлайн-запись — 24/7",
          d: "Пациент не ждёт на линии: в любое время выбирает направление, врача и удобный час.",
          features: [
            "Направление → врач → свободное время — запись за 4 шага",
            "Работает ночью — администратор не нужен",
            "Свободные окна видны в реальном времени",
            "Запись подтверждается SMS и push",
            "Автоматически попадает в панель администратора",
          ],
          metric: {
            v: "+40%",
            l: "поток новых пациентов — после запуска онлайн-записи",
            note: "30% звонков приходят вне рабочего времени — теперь они не теряются",
          },
        },
        {
          t: "SMS и push-напоминания",
          d: "Автоматическое напоминание за 24 часа и за 2 часа до приёма. Пациент не забывает — окно не пустует.",
          features: [
            "За 24 часа: «Завтра в 15:00 у вас приём»",
            "За 2 часа краткое напоминание + адрес и кабинет",
            "Подтверждение или перенос одной кнопкой",
            "При отмене окно сразу открывается другому пациенту",
            "Статистика неявок видна администратору",
          ],
          metric: {
            v: "−30%",
            l: "снижение неявок — с автоматическими напоминаниями",
            note: "1 пустой приём = 100–400 тыс. сум потерянного дохода",
          },
        },
        {
          t: "Профили врачей и рейтинг",
          d: "О каждом враче: специализация, стаж, степень, отзывы пациентов. Пациент выбирает «своего» врача.",
          features: [
            "Фото, стаж, степень, цена приёма — на одной странице",
            "Чётко указано, с какими заболеваниями работает",
            "Реальные отзывы и рейтинг в 5 звёзд",
            "Кнопка «Записаться» прямо под профилем",
            "Занятость врача видна в календаре",
          ],
          metric: {
            v: "+25%",
            l: "конверсия в запись — с возможностью выбрать врача",
            note: "Когда пациент знает, к кому идёт, решение принимается быстрее",
          },
        },
        {
          t: "Электронная карта пациента (EMR)",
          d: "Вся история в одной базе: приёмы, диагнозы, рецепты, анализы. Врач знакомится за 30 секунд.",
          features: [
            "Все приёмы и диагнозы в хронологии",
            "Рецепты и назначенные препараты",
            "Отметки об аллергиях и хронических заболеваниях",
            "Проблема потерянной бумажной карты исчезает",
            "Единая база между филиалами",
          ],
          metric: {
            v: "−20%",
            l: "короче приём — время не уходит на поиск истории",
            note: "Сэкономленное время = 2–3 дополнительных приёма в день",
          },
        },
        {
          t: "Результаты анализов — в приложении",
          d: "Как только результат готов, пациенту приходит push. Приезжать за бумагой не нужно.",
          features: [
            "Результат готов — пациенту автоматический push",
            "Скачивание в PDF и отправка врачу",
            "График динамики с прошлыми результатами",
            "Комментарий врача под результатом",
            "Звонки «готов ли мой анализ?» исчезают",
          ],
          metric: {
            v: "−50%",
            l: "меньше звонков в регистратуру",
            note: "Время администратора освобождается для новых пациентов",
          },
        },
        {
          t: "Онлайн-оплата и счета",
          d: "Приём, анализы и процедуры оплачиваются из приложения — Payme, Click, Uzum. Без очереди в кассу.",
          features: [
            "Оплата в один клик через Payme / Click / Uzum",
            "Детальный счёт по услугам",
            "История платежей в профиле пациента",
            "Гарантия записи предоплатой",
            "Кассовый отчёт собирается автоматически",
          ],
          metric: {
            v: "+12%",
            l: "ускорение оборота кассы — оплата без очередей",
            note: "Предоплата дополнительно снижает неявки",
          },
        },
        {
          t: "Напоминания о курсе лечения",
          d: "Когда врач назначает повторный приём, система сама напоминает: «Пора на контрольный приём».",
          features: [
            "Дата повторного приёма фиксируется в системе",
            "Автоматический push при приближении срока",
            "Напоминания по графику приёма лекарств",
            "По окончании курса — предложение контрольного анализа",
            "Раз в 6 месяцев — напоминание о профилактике",
          ],
          metric: {
            v: "+30%",
            l: "рост повторных приёмов — с автонапоминаниями",
            note: "Пациент, завершивший лечение, — самый лёгкий возврат",
          },
        },
        {
          t: "Телемедицина — дистанционные консультации",
          d: "Пациент из региона или занятой пациент связывается с врачом по видео. Аудитория клиники не ограничена городом.",
          features: [
            "Видеозвонок внутри приложения — без сторонних программ",
            "Отдельный тариф на онлайн-консультацию",
            "Рецепты и рекомендации приходят в чат",
            "Удобно для обсуждения результатов анализов",
            "Рекомендации сохраняются в карте пациента",
          ],
          metric: {
            v: "+15%",
            l: "расширение охвата — за счёт регионов и занятых пациентов",
            note: "Пустые окна можно заполнять онлайн-приёмами",
          },
        },
        {
          t: "Умные push-кампании",
          d: "Сезонный чекап, вакцинация, новая услуга — нужному сегменту в нужное время.",
          features: [
            "Сегменты: возраст, пол, последний визит, направление",
            "Кампании вида «Осенний чекап — скидка 20%»",
            "Возвратные сообщения давно не приходившим",
            "Анонсы нового врача или услуги",
            "Результат каждой кампании измеряется",
          ],
          metric: {
            v: "+18%",
            l: "рост визитов в месяц кампании",
            note: "1 push = 0 сум · 1 пакет чекапа = 500 тыс. – 2 млн сум",
          },
        },
        {
          t: "Семейный профиль",
          d: "Вся семья в одном аккаунте: дети, родители. Мама записывает и ребёнка, и себя из одного приложения.",
          features: [
            "Несколько профилей пациентов в одном аккаунте",
            "Календарь прививок для детей",
            "Отдельная история и карта каждого члена семьи",
            "Семейные пакеты и скидки",
            "Ребёнок записывает пожилых родителей",
          ],
          metric: {
            v: "2.5×",
            l: "LTV одного аккаунта — с семейным профилем",
            note: "Одна довольная мама = вся семья в вашей клинике",
          },
        },
        {
          t: "Модуль страховых и корпоративных клиентов",
          d: "Работа со страховыми и корпоративными клиентами: направления, лимиты, отчёты — автоматически.",
          features: [
            "Оформление приёма по страховому полису",
            "Автоматическая проверка лимита и покрытия",
            "Списки сотрудников по корпоративному договору",
            "Месячный отчёт страховой одной кнопкой",
            "Отдельная ценовая политика для компаний",
          ],
          metric: {
            v: "B2B",
            l: "открывается стабильный корпоративный канал дохода",
            note: "1 корпоративный договор = сотни пациентов и предоплата",
          },
        },
        {
          t: "CRM-панель регистратуры",
          d: "Каждый звонок и обращение фиксируется: кто спросил, что предложили, чем закончилось.",
          features: [
            "История и статус звонков на одном экране",
            "Задача на повторный контакт по незаписавшимся",
            "Канал обращения: сайт, приложение, телефон, рекомендация",
            "Статистика конверсии по администраторам",
            "Потерянное обращение = видимая потеря дохода",
          ],
          metric: {
            v: "+20%",
            l: "конверсия из обращения в приём — с контролем",
            note: "Каждые 10 неотвеченных звонков = 3–4 потерянных пациента",
          },
        },
        {
          t: "Оптимизация расписания врачей",
          d: "Система показывает, какие часы загружены, а какие пустуют — расписание подстраивается под спрос.",
          features: [
            "Видна загрузка каждого врача в процентах",
            "Акция при обнаружении пустых окон",
            "Дополнительные приёмы в часы пикового спроса",
            "Отпуска и замены управляются в одном месте",
            "Лист ожидания — автоматическое предложение при освобождении окна",
          ],
          metric: {
            v: "−25%",
            l: "меньше пустых окон — с умным расписанием",
            note: "Каждое заполненное окно — чистый дополнительный доход",
          },
        },
        {
          t: "Панель аналитики для руководителя",
          d: "Доход, рентабельность направлений, возврат пациентов, загрузка врачей — с телефона в реальном времени.",
          features: [
            "График дохода по дням и месяцам в разрезе направлений",
            "ТОП самых доходных и самых пустых услуг",
            "Показатель возврата пациентов (retention)",
            "Статистика приёмов и дохода по врачам",
            "Тренд роста или спада виден сразу",
          ],
          metric: {
            v: "−15%",
            l: "снижение расходов — решения на данных",
            note: "Знать, какое направление убыточно, — первый шаг",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "+40%", l: "Поток новых пациентов (онлайн-запись)" },
        { v: "−30%", l: "Неявки на приём" },
        { v: "+30%", l: "Рост повторных приёмов" },
        { v: "−50%", l: "Звонков в регистратуру" },
        { v: "2.5×", l: "LTV с семейным профилем" },
        { v: "−15%", l: "Расходы — за счёт аналитики" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["veb-ilovalar", "mobile-ilovlar", "korporativ-saytlar", "crm-tizimlar"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["yurak-markazi", "shayana-farm", "dentium"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Сколько занимает внедрение системы?',
          a: 'Первый этап с онлайн-записью и картой пациента обычно запускается за 2–3 месяца. Филиалы и дополнительные модули подключаются поэтапно.',
        },
        {
          q: 'Совместимо ли это с нашими текущими программами?',
          a: 'Да — интегрируемся с лабораторией, кассой, 1С и другими системами. Данные не вводятся дважды.',
        },
        {
          q: 'Как защищены данные пациентов?',
          a: 'Данные хранятся в зашифрованной базе, каждый сотрудник видит только своё, все действия остаются в аудиторском следе.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашей клиники",
      p: "На бесплатной консультации определим, какие модули дадут вашей клинике наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "Mobile App and Digital System for Clinics",
      description:
        "A clinic app and system: online booking, EMR, lab results, telemedicine and analytics. 14 ideas — each with its revenue effect.",
    },
    hero: {
      eyebrow: "Industries · Clinics",
      h1: "A Digital System and App for Clinics",
      lead: "A solution that grows patient flow and cuts the admin load: online booking, electronic records, lab results in the app, telemedicine and smart reminders. Below are 14 concrete ideas — each with the math on how it makes money.",
      ctaPrimary: "See the ideas",
      proof: ["iOS and Android", "Online booking 24/7", "Electronic medical records", "Insurance and corporate module"],
    },
    why: {
      h: "Why does a clinic need a digital system?",
      sub: "Patients search online before choosing a clinic — and they expect convenience.",
      stats: [
        { v: "77%", l: "of patients search for a clinic online first" },
        { v: "+40%", l: "more new patients at clinics with online booking" },
        { v: "30%", l: "of appointments are lost to no-shows — without reminders" },
        { v: "3×", l: "more often a patient with the app returns for follow-ups" },
      ],
      source: "Source: Accenture Digital Health Survey · MGMA no-show research",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "How each idea generates revenue",
      sub: "The system is more than a website — every one of these mechanics delivers a measurable result.",
      effectLabel: "Revenue effect",
      items: [
        {
          t: "Online booking — 24/7",
          d: "No waiting on the phone: patients pick a specialty, a doctor and a convenient hour at any time.",
          features: [
            "Specialty → doctor → free slot — booked in 4 steps",
            "Works at night — no receptionist needed",
            "Free slots visible in real time",
            "Booking confirmed by SMS and push",
            "Lands in the admin panel automatically",
          ],
          metric: {
            v: "+40%",
            l: "new patient flow — once online booking launches",
            note: "30% of calls come outside working hours — they are no longer lost",
          },
        },
        {
          t: "SMS and push reminders",
          d: "Automatic reminders 24 hours and 2 hours before the visit. Patients don't forget — slots don't sit empty.",
          features: [
            "24h ahead: \"You have an appointment tomorrow at 15:00\"",
            "2h ahead: a short reminder + address and room",
            "Confirm or reschedule with one tap",
            "A cancelled slot opens instantly to another patient",
            "No-show statistics visible to the admin",
          ],
          metric: {
            v: "−30%",
            l: "fewer no-shows — with automatic reminders",
            note: "1 empty appointment = 100–400k UZS of lost revenue",
          },
        },
        {
          t: "Doctor profiles and ratings",
          d: "Each doctor's specialty, experience, degrees and patient reviews. Patients choose \"their\" doctor.",
          features: [
            "Photo, experience, degree and price on one page",
            "Clear list of conditions the doctor treats",
            "Real patient reviews and a 5-star rating",
            "A Book Now button right under the profile",
            "The doctor's availability shown in a calendar",
          ],
          metric: {
            v: "+25%",
            l: "booking conversion — when patients can choose a doctor",
            note: "Knowing who they will see makes the decision faster",
          },
        },
        {
          t: "Electronic medical records (EMR)",
          d: "The whole history in one database: visits, diagnoses, prescriptions, tests. The doctor is up to speed in 30 seconds.",
          features: [
            "All visits and diagnoses in a timeline",
            "Prescriptions and prescribed medication",
            "Allergy and chronic-condition flags",
            "No more lost paper records",
            "One shared database across branches",
          ],
          metric: {
            v: "−20%",
            l: "shorter appointments — no time lost digging for history",
            note: "The saved time = 2–3 extra appointments a day",
          },
        },
        {
          t: "Lab results — in the app",
          d: "The moment a result is ready, the patient gets a push. No trip to collect paper.",
          features: [
            "Result ready — automatic push to the patient",
            "PDF download and sharing with a doctor",
            "A trend chart against previous results",
            "The doctor's comment under the result",
            "\"Is my result ready?\" calls disappear",
          ],
          metric: {
            v: "−50%",
            l: "fewer calls to the front desk",
            note: "Reception time is freed up for new patients",
          },
        },
        {
          t: "Online payment and invoices",
          d: "Visits, tests and procedures paid from the app — Payme, Click, Uzum. No queue at the cash desk.",
          features: [
            "One-tap payment via Payme / Click / Uzum",
            "An itemised invoice per service",
            "Payment history in the patient profile",
            "A booking guaranteed by prepayment",
            "The cash report assembles itself",
          ],
          metric: {
            v: "+12%",
            l: "faster cash turnover — queue-free payment",
            note: "Prepayment further reduces no-shows",
          },
        },
        {
          t: "Treatment course reminders",
          d: "When a doctor schedules a follow-up, the system reminds the patient itself: \"Time for your check-up\".",
          features: [
            "The follow-up date is recorded in the system",
            "An automatic push as the date approaches",
            "Reminders on the medication schedule",
            "A control-test offer when the course ends",
            "A preventive check-up nudge every 6 months",
          ],
          metric: {
            v: "+30%",
            l: "growth in follow-up visits — with automatic reminders",
            note: "A patient who finished treatment is the easiest one to bring back",
          },
        },
        {
          t: "Telemedicine — remote consultations",
          d: "A patient from the regions, or simply a busy one, connects with the doctor by video. The clinic's audience is no longer limited to one city.",
          features: [
            "In-app video calls — no third-party software",
            "A separate tariff for online consultations",
            "Prescriptions and advice delivered in chat",
            "Convenient for discussing lab results",
            "Recommendations stay in the patient record",
          ],
          metric: {
            v: "+15%",
            l: "wider reach — regional and busy patients",
            note: "Empty slots can be filled with online appointments",
          },
        },
        {
          t: "Smart push campaigns",
          d: "A seasonal check-up, vaccination or new service — sent to the right segment at the right time.",
          features: [
            "Segments: age, gender, last visit, specialty",
            "Campaigns like \"Autumn check-up — 20% off\"",
            "Win-back messages to long-absent patients",
            "Announcements of a new doctor or service",
            "Every campaign's result is measured",
          ],
          metric: {
            v: "+18%",
            l: "visit growth in the month a campaign runs",
            note: "1 push = 0 UZS · 1 check-up package = 500k–2M UZS",
          },
        },
        {
          t: "Family profiles",
          d: "The whole family in one account: children and parents. A mother books both her child and herself from one app.",
          features: [
            "Several patient profiles under one account",
            "A vaccination calendar for children",
            "A separate history and record per family member",
            "Family packages and discounts",
            "Adult children book visits for elderly parents",
          ],
          metric: {
            v: "2.5×",
            l: "LTV per account — with family profiles",
            note: "One happy mother = the whole family at your clinic",
          },
        },
        {
          t: "Insurance and corporate module",
          d: "Working with insurers and corporate clients: referrals, limits and reports — all automatic.",
          features: [
            "Visits processed under an insurance policy",
            "Limits and coverage checked automatically",
            "Employee lists under corporate contracts",
            "A monthly report to the insurer in one click",
            "A separate pricing policy for companies",
          ],
          metric: {
            v: "B2B",
            l: "a stable corporate revenue channel opens up",
            note: "1 corporate contract = hundreds of patients and prepayment",
          },
        },
        {
          t: "A front-desk CRM panel",
          d: "Every call and enquiry is logged: who asked, what was offered, how it ended.",
          features: [
            "Call history and status on one screen",
            "A follow-up task for enquiries that didn't book",
            "The channel recorded: site, app, phone, referral",
            "Conversion statistics per receptionist",
            "A lost enquiry becomes a visible lost sale",
          ],
          metric: {
            v: "+20%",
            l: "enquiry-to-visit conversion — with oversight",
            note: "Every 10 unanswered calls = 3–4 lost patients",
          },
        },
        {
          t: "Doctor schedule optimisation",
          d: "The system shows which hours are full and which sit empty — the schedule adapts to demand.",
          features: [
            "Each doctor's utilisation shown as a percentage",
            "A promotion triggered when empty slots appear",
            "Extra appointments in peak-demand hours",
            "Holidays and cover managed in one place",
            "A waiting list — automatic offers when a slot frees up",
          ],
          metric: {
            v: "−25%",
            l: "fewer empty slots — with a smart schedule",
            note: "Every filled slot is pure additional revenue",
          },
        },
        {
          t: "An executive analytics panel",
          d: "Revenue, profitability by specialty, patient retention and doctor utilisation — live, from a phone.",
          features: [
            "Daily and monthly revenue charts by specialty",
            "TOP most profitable and emptiest services",
            "Patient retention rate",
            "Visits and revenue per doctor",
            "Growth or decline trends visible at once",
          ],
          metric: {
            v: "−15%",
            l: "cost reduction — through data-driven decisions",
            note: "Knowing which specialty loses money is the first step",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "+40%", l: "New patient flow (online booking)" },
        { v: "−30%", l: "Appointment no-shows" },
        { v: "+30%", l: "Growth in follow-up visits" },
        { v: "−50%", l: "Calls to the front desk" },
        { v: "2.5×", l: "LTV with family profiles" },
        { v: "−15%", l: "Costs — thanks to analytics" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["veb-ilovalar", "mobile-ilovlar", "korporativ-saytlar", "crm-tizimlar"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["yurak-markazi", "shayana-farm", "dentium"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'How long does implementation take?',
          a: 'The first stage with online booking and patient records usually launches in 2–3 months. Branches and extra modules connect step by step.',
        },
        {
          q: 'Does it work with our existing software?',
          a: 'Yes — we integrate with lab systems, the cash desk, 1C and more. No double data entry.',
        },
        {
          q: 'How is patient data protected?',
          a: 'Data lives in an encrypted database, each employee sees only their scope, and every action stays in the audit trail.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your clinic",
      p: "In a free consultation we'll identify which modules will bring your clinic the most value, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
