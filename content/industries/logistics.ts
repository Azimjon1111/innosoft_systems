import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Logistika kompaniyalari uchun raqamli tizim (TMS) — soha sahifasi */
export const LOGISTICS: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Logistika uchun raqamli tizim",
      description:
        "Logistika uchun: yuk kuzatuvi, marshrut optimallashuvi, haydovchi ilovasi, dispetcher paneli. 14 ta g'oya — samarasi bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Logistika",
      h1: "Logistika uchun raqamli tizim",
      lead: "Qo'ng'iroq va Excel o'rniga yagona tizim: yuk holati real vaqtda, marshrutlar optimal, haydovchida mobil ilova, dispetcherda jonli panel, rahbarda reys rentabelligi. Quyida 14 ta aniq g'oya — har biri qancha tejashi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["TMS + haydovchi ilovasi", "GPS monitoring", "Mijoz kabineti", "1C bilan integratsiya"],
    },
    why: {
      h: "Nega logistikaga raqamli tizim kerak?",
      sub: "Yuk qayerdaligini bilish uchun uchta qo'ng'iroq kerak bo'lsa — tizim yo'q degani.",
      stats: [
        { v: "60%", l: "Dispetcher vaqti «yuk qayerda?» qo'ng'iroqlariga ketadi" },
        { v: "15–20%", l: "Ortiqcha yoqilg'i va masofa — marshrut optimallashtirilmasa" },
        { v: "30%", l: "Transport bo'sh qaytadi — yuk topish tizimsiz bo'lsa" },
        { v: "×2", l: "Hujjat aylanishi sekinlashadi — qog'oz TTN bilan" },
      ],
      source: "Manba: McKinsey Travel & Logistics · ATRI operatsion tadqiqotlari",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday samara beradi",
      sub: "Tizim shunchaki xarita emas — quyidagi modullarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Samara",
      items: [
        {
          t: "Yuk kuzatuvi — real vaqtda",
          d: "Har buyurtma holati ko'rinadi: yuklandi → yo'lda → bojxonada → yetkazildi. Mijoz ham, dispetcher ham bir xil rasmni ko'radi.",
          features: [
            "Yuk holati xaritada jonli nuqta bilan",
            "Har bosqichda mijozga avtomatik xabar",
            "Taxminiy yetib borish vaqti (ETA)",
            "Kechikish xavfi oldindan ko'rinadi",
            "Butun reys tarixi arxivda qoladi",
          ],
          metric: {
            v: "−60%",
            l: "«yuk qayerda?» qo'ng'iroqlari kamayishi",
            note: "Dispetcher vaqti yangi buyurtmalarga bo'shaydi",
          },
        },
        {
          t: "Marshrut optimallashuvi",
          d: "Tizim manzillar, yuk hajmi va vaqt oynalari bo'yicha eng qisqa marshrutni o'zi quradi.",
          features: [
            "Ko'p nuqtali marshrut avtomatik tuziladi",
            "Vaqt oynalari va ustuvorliklar hisobga olinadi",
            "Transport sig'imi bo'yicha yuk taqsimoti",
            "Yo'l holati va cheklovlar inobatga olinadi",
            "Reja va fakt marshrut taqqoslanadi",
          ],
          metric: {
            v: "−20%",
            l: "yoqilg'i va masofa tejalishi — optimal marshrutlar bilan",
            note: "Har mashina oyiga o'rtacha 400–800 km ortiqcha yuradi",
          },
        },
        {
          t: "Haydovchi mobil ilovasi",
          d: "Reys topshirig'i, manzillar, hujjatlar va yetkazish tasdig'i (foto + imzo) — haydovchi telefonida.",
          features: [
            "Kunlik reys va manzillar ro'yxati",
            "Navigatsiyaga bir bosishda o'tish",
            "Yetkazish tasdig'i: foto, imzo, geo-belgi",
            "Muammo yuz bersa — foto bilan xabar",
            "Qo'ng'iroqsiz, yozma va izli muloqot",
          ],
          metric: {
            v: "−50%",
            l: "yetkazish bo'yicha nizolar kamayishi — POD dalili bilan",
            note: "Foto + imzo + vaqt belgisi = bahslashib bo'lmaydigan dalil",
          },
        },
        {
          t: "GPS monitoring integratsiyasi",
          d: "Park qayerda, qanday tezlikda, marshrutdan chetlashdimi — bitta ekranda.",
          features: [
            "Barcha transport bitta xaritada",
            "Marshrutdan chetlashish — avtomatik ogohlantirish",
            "Tezlik va to'xtashlar tarixi",
            "Yoqilg'i quyish nuqtalari bilan solishtirish",
            "Mavjud GPS provayderlar bilan ulanadi",
          ],
          metric: {
            v: "−15%",
            l: "norejali yurishlar va shaxsiy foydalanish kamayishi",
            note: "Nazorat borligini bilishning o'zi intizomni o'zgartiradi",
          },
        },
        {
          t: "Elektron hujjatlar — TTN va invoys",
          d: "Yuk xati, invoys, ishonchnoma tizimda yaratiladi, imzolanadi va reysga biriktiriladi.",
          features: [
            "Hujjatlar shablondan bir bosishda",
            "Har reysga hujjatlar paketi biriktiriladi",
            "Haydovchida hujjatning PDF nusxasi",
            "Qidiruv: istalgan TTN soniyalarda topiladi",
            "Didox va elektron faktura bilan integratsiya",
          ],
          metric: {
            v: "−90%",
            l: "qog'oz hujjat aylanmasi kamayishi",
            note: "Yo'qolgan TTN = to'lovning kechikishi; endi bunday bo'lmaydi",
          },
        },
        {
          t: "Mijoz kabineti va tarif kalkulyatori",
          d: "Mijoz o'zi hisoblaydi, o'zi buyurtma beradi, o'zi kuzatadi — menejersiz.",
          features: [
            "Yo'nalish va og'irlik bo'yicha narx kalkulyatori",
            "Onlayn buyurtma — telefon shart emas",
            "Yuklari holati shaxsiy kabinetda",
            "Hujjatlar va hisob-fakturalar arxivi",
            "Doimiy mijozga maxsus tariflar",
          ],
          metric: {
            v: "+25%",
            l: "yangi mijoz so'rovlari — onlayn kalkulyator bilan",
            note: "Narxni darhol bilgan mijoz raqobatchini qidirib o'tirmaydi",
          },
        },
        {
          t: "Dispetcher paneli — bo'sh transport",
          d: "Qaysi mashina qayerda bo'shashi ko'rinadi — qaytish reysi oldindan sotiladi.",
          features: [
            "Transport holati: bandda, bo'shamoqda, bo'sh",
            "Bo'shash vaqti va joyi prognozi",
            "Qaytish yo'nalishiga yuk qidirish",
            "Buyurtma va transport bir ekranda juftlanadi",
            "Reys zichligi kalendarda ko'rinadi",
          ],
          metric: {
            v: "+15%",
            l: "park yuklamasi o'sishi — bo'sh qaytishlar kamayadi",
            note: "Bo'sh qaytgan har reys — ikki tomonlama zarar",
          },
        },
        {
          t: "Telegram-bot xabarnomalari",
          d: "Mijozga yuk holati, haydovchiga topshiriq, rahbarga hodisalar — hammasi botda.",
          features: [
            "Mijozga: yuklandi / yo'lda / yetkazildi",
            "Haydovchiga yangi reys topshirig'i",
            "Kechikish xavfi — dispetcherga darhol",
            "Ertalabki svodka rahbarga",
            "Ilova o'rnatishni istamaganlar uchun ideal",
          ],
          metric: {
            v: "×4",
            l: "hodisaga javob tezligi — darhol xabar bilan",
            note: "Kechikishni mijozdan oldin bilish — obro'ni saqlaydi",
          },
        },
        {
          t: "Reys rentabelligi hisobi",
          d: "Har reys bo'yicha: daromad, yoqilg'i, yo'l haqi, haydovchi ulushi — foyda aniq ko'rinadi.",
          features: [
            "Reys xarajatlari moddalar bo'yicha",
            "Yoqilg'i sarfi norma va fakt taqqosida",
            "Yo'nalishlar bo'yicha rentabellik reytingi",
            "Zarar keltiradigan yo'nalishlar ko'rinadi",
            "Valyuta va kurslar hisobga olinadi",
          ],
          metric: {
            v: "±2%",
            l: "reys foydasi aniqligi — taxmin o'rniga",
            note: "Qaysi yo'nalish zarar berayotganini bilmaslik — eng qimmat xato",
          },
        },
        {
          t: "Texnik xizmat va shinalar nazorati",
          d: "Har mashinaning TX jadvali, moy, shinalar resursi — muddat kelganda tizim eslatadi.",
          features: [
            "Probeg bo'yicha avtomatik TX eslatmasi",
            "Shinalar resursi va almashtirish tarixi",
            "Sug'urta va texnik ko'rik muddatlari",
            "Ta'mirlash tarixi va xarajatlari mashina kesimida",
            "Qaysi mashina qimmatga tushayotgani ko'rinadi",
          ],
          metric: {
            v: "−25%",
            l: "yo'lda qolish va avariyaviy ta'mir kamayishi",
            note: "Yo'lda qolgan yuk mashinasi = jarima + obro' + yuk xavfi",
          },
        },
        {
          t: "Haydovchi ish haqi — reys bo'yicha",
          d: "Km, reys soni, yuk turi bo'yicha stavkalar — oylik avtomatik yig'iladi.",
          features: [
            "Stavkalar: km, reys, tonna — moslashuvchan",
            "Avans va ushlab qolishlar hisobda",
            "Haydovchi o'z hisobini ilovada ko'radi",
            "Oylik hisob-kitob bir tugmada",
            "Bahsli savollar tarix bilan yechiladi",
          ],
          metric: {
            v: "−80%",
            l: "oylik hisob-kitob vaqti qisqarishi",
            note: "Shaffof hisob — haydovchi bilan nizolarning tugashi",
          },
        },
        {
          t: "Buyurtmachi bilan shartnoma va qarzdorlik",
          d: "Shartnomalar, to'lov muddatlari va debitorka nazorati — pul qachon kelishi aniq.",
          features: [
            "Har mijoz bo'yicha shartnoma va tariflar",
            "To'lov muddati o'tsa avtomatik eslatma",
            "Debitorka ro'yxati muddati bo'yicha",
            "Akt solishtirmasi bir tugmada",
            "To'lov intizomi bo'yicha mijoz reytingi",
          ],
          metric: {
            v: "−30%",
            l: "muddati o'tgan debitorka kamayishi",
            note: "O'z vaqtida eslatilgan qarz — undirilgan qarz",
          },
        },
        {
          t: "1C va buxgalteriya integratsiyasi",
          d: "Reys yopilishi bilan hujjatlar 1C'ga o'tadi. Ikki marta kiritish yo'q.",
          features: [
            "Hisob-faktura va aktlar 1C'ga avtomatik",
            "To'lovlar bank ko'chirmasi bilan solishtiriladi",
            "Elektron faktura integratsiyasi",
            "Buxgalteriya bilan raqamlar doim mos",
            "Oy yopilishi tezlashadi",
          ],
          metric: {
            v: "−60%",
            l: "buxgalteriya bilan kelishmovchiliklar kamayishi",
            note: "Bitta manba — bitta haqiqat: bahs qolmaydi",
          },
        },
        {
          t: "Rahbar analitika paneli",
          d: "Park yuklamasi, reyslar, daromad, xarajat, debitorka — telefonda, istalgan joydan.",
          features: [
            "Kunlik/oylik daromad va reyslar dinamikasi",
            "Park yuklamasi foizda",
            "Yo'nalishlar rentabelligi TOP ro'yxati",
            "Debitorka va kreditorka holati",
            "Har ko'rsatkich bo'yicha chuqurlashish",
          ],
          metric: {
            v: "−15%",
            l: "yashirin xarajatlar kamayishi — to'liq ko'rinish bilan",
            note: "Rahbar ko'rmagan reys — nazoratsiz xarajat",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "−60%", l: "«Yuk qayerda?» qo'ng'iroqlari" },
        { v: "−20%", l: "Yoqilg'i va masofa" },
        { v: "+15%", l: "Park yuklamasi" },
        { v: "±2%", l: "Reys foydasi aniqligi" },
        { v: "−30%", l: "Muddati o'tgan debitorka" },
        { v: "−90%", l: "Qog'oz hujjatlar" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["dasturiy-taminot", "mobile-ilovlar", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["logistatrans", "logistatrans-app", "grandpharm"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Tizim qancha vaqtda joriy etiladi?',
          a: 'Kuzatuv, haydovchi ilovasi va dispetcher paneli bilan birinchi bosqich odatda 2–3 oyda ishga tushadi.',
        },
        {
          q: 'Mavjud GPS trekerlarimiz bilan ishlaydimi?',
          a: 'Ha — Wialon va boshqa mashhur GPS provayderlar bilan ulanamiz; qurilmalarni almashtirish shart emas.',
        },
        {
          q: 'Haydovchilar ilovani qabul qiladimi?',
          a: "Ilova 3 ta tugmali soddalikda: reys, navigatsiya, tasdiq. Telegram-bot varianti ham bor — ilova o'rnatishni istamaganlar uchun.",
        },
      ],
    },
    cta: {
      h: "Kompaniyangiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada logistikangiz uchun qaysi modullar eng katta samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Цифровая система для логистики",
      description:
        "Для логистики: трекинг грузов, оптимизация маршрутов, приложение водителя, панель диспетчера. 14 идей с расчётом эффекта.",
    },
    hero: {
      eyebrow: "Отрасли · Логистика",
      h1: "Цифровая система для логистики",
      lead: "Вместо звонков и Excel — единая система: статус груза в реальном времени, оптимальные маршруты, мобильное приложение у водителя, живая панель у диспетчера, рентабельность рейсов у руководителя. Ниже — 14 конкретных идей с расчётом экономии.",
      ctaPrimary: "Смотреть идеи",
      proof: ["TMS + приложение водителя", "GPS-мониторинг", "Кабинет клиента", "Интеграция с 1С"],
    },
    why: {
      h: "Зачем логистике цифровая система?",
      sub: "Если чтобы узнать, где груз, нужно три звонка — системы нет.",
      stats: [
        { v: "60%", l: "времени диспетчера уходит на звонки «где груз?»" },
        { v: "15–20%", l: "лишнего топлива и километража — без оптимизации маршрутов" },
        { v: "30%", l: "транспорта возвращается порожняком — без системы поиска грузов" },
        { v: "×2", l: "медленнее документооборот — с бумажными ТТН" },
      ],
      source: "Источник: McKinsey Travel & Logistics · операционные исследования ATRI",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Какой эффект даёт каждая идея",
      sub: "Система — не просто карта: каждый модуль даёт измеримый результат.",
      effectLabel: "Эффект",
      items: [
        {
          t: "Трекинг груза — в реальном времени",
          d: "Статус каждого заказа виден: загружен → в пути → на таможне → доставлен. Клиент и диспетчер видят одну картину.",
          features: [
            "Груз — живая точка на карте",
            "Автоматическое уведомление клиенту на каждом этапе",
            "Расчётное время прибытия (ETA)",
            "Риск задержки виден заранее",
            "Вся история рейса остаётся в архиве",
          ],
          metric: {
            v: "−60%",
            l: "звонков «где груз?»",
            note: "Время диспетчера освобождается для новых заказов",
          },
        },
        {
          t: "Оптимизация маршрутов",
          d: "Система сама строит кратчайший маршрут по адресам, объёму груза и временным окнам.",
          features: [
            "Многоточечный маршрут строится автоматически",
            "Учитываются временные окна и приоритеты",
            "Распределение грузов по вместимости транспорта",
            "Учёт дорожной обстановки и ограничений",
            "Сравнение планового и фактического маршрута",
          ],
          metric: {
            v: "−20%",
            l: "экономия топлива и километража — с оптимальными маршрутами",
            note: "Каждая машина проезжает лишних 400–800 км в месяц",
          },
        },
        {
          t: "Мобильное приложение водителя",
          d: "Задание на рейс, адреса, документы и подтверждение доставки (фото + подпись) — в телефоне водителя.",
          features: [
            "Список рейсов и адресов на день",
            "Переход в навигацию одним нажатием",
            "Подтверждение доставки: фото, подпись, геометка",
            "Проблема в пути — сообщение с фото",
            "Письменная, прослеживаемая коммуникация без звонков",
          ],
          metric: {
            v: "−50%",
            l: "споров по доставке — с доказательством POD",
            note: "Фото + подпись + время = неоспоримое доказательство",
          },
        },
        {
          t: "Интеграция GPS-мониторинга",
          d: "Где парк, с какой скоростью, отклонился ли от маршрута — на одном экране.",
          features: [
            "Весь транспорт на одной карте",
            "Отклонение от маршрута — автоматическое предупреждение",
            "История скорости и остановок",
            "Сверка с точками заправок",
            "Подключение к существующим GPS-провайдерам",
          ],
          metric: {
            v: "−15%",
            l: "нецелевых поездок и личного использования",
            note: "Само знание о контроле меняет дисциплину",
          },
        },
        {
          t: "Электронные документы — ТТН и счета",
          d: "Накладные, счета и доверенности создаются в системе, подписываются и крепятся к рейсу.",
          features: [
            "Документы из шаблона в один клик",
            "Пакет документов привязан к каждому рейсу",
            "PDF-копия документа у водителя",
            "Поиск: любая ТТН за секунды",
            "Интеграция с didox и электронными фактурами",
          ],
          metric: {
            v: "−90%",
            l: "бумажного документооборота",
            note: "Потерянная ТТН = задержка оплаты; больше такого не будет",
          },
        },
        {
          t: "Кабинет клиента и калькулятор тарифов",
          d: "Клиент сам считает, сам заказывает, сам отслеживает — без менеджера.",
          features: [
            "Калькулятор цены по направлению и весу",
            "Онлайн-заказ — звонить не нужно",
            "Статус грузов в личном кабинете",
            "Архив документов и счетов",
            "Спецтарифы для постоянных клиентов",
          ],
          metric: {
            v: "+25%",
            l: "заявок новых клиентов — с онлайн-калькулятором",
            note: "Клиент, сразу узнавший цену, не ищет конкурента",
          },
        },
        {
          t: "Панель диспетчера — свободный транспорт",
          d: "Видно, какая машина где освобождается — обратный рейс продаётся заранее.",
          features: [
            "Статус транспорта: занят, освобождается, свободен",
            "Прогноз времени и места освобождения",
            "Поиск груза на обратное направление",
            "Заказ и транспорт сопоставляются на одном экране",
            "Плотность рейсов видна в календаре",
          ],
          metric: {
            v: "+15%",
            l: "рост загрузки парка — меньше порожних возвратов",
            note: "Каждый порожний рейс — двойной убыток",
          },
        },
        {
          t: "Telegram-бот уведомлений",
          d: "Клиенту — статус груза, водителю — задание, руководителю — события. Всё в боте.",
          features: [
            "Клиенту: загружен / в пути / доставлен",
            "Водителю — задание на новый рейс",
            "Риск задержки — диспетчеру немедленно",
            "Утренняя сводка руководителю",
            "Идеально для тех, кто не ставит приложения",
          ],
          metric: {
            v: "×4",
            l: "быстрее реакция на события",
            note: "Узнать о задержке раньше клиента — сохранить репутацию",
          },
        },
        {
          t: "Расчёт рентабельности рейса",
          d: "По каждому рейсу: доход, топливо, дорожные сборы, доля водителя — прибыль видна точно.",
          features: [
            "Расходы рейса по статьям",
            "Расход топлива: норма и факт",
            "Рейтинг рентабельности по направлениям",
            "Убыточные направления видны",
            "Учёт валют и курсов",
          ],
          metric: {
            v: "±2%",
            l: "точность прибыли рейса — вместо догадок",
            note: "Не знать, какое направление убыточно, — самая дорогая ошибка",
          },
        },
        {
          t: "ТО и контроль шин",
          d: "График ТО каждой машины, масло, ресурс шин — система напоминает при подходе срока.",
          features: [
            "Автонапоминание о ТО по пробегу",
            "Ресурс шин и история замен",
            "Сроки страховки и техосмотра",
            "История и стоимость ремонтов по машине",
            "Видно, какая машина обходится дорого",
          ],
          metric: {
            v: "−25%",
            l: "поломок в пути и аварийных ремонтов",
            note: "Вставшая на трассе фура = штраф + репутация + риск груза",
          },
        },
        {
          t: "Зарплата водителей — по рейсам",
          d: "Ставки за км, рейс, тип груза — месячная зарплата собирается автоматически.",
          features: [
            "Гибкие ставки: км, рейс, тонна",
            "Авансы и удержания в учёте",
            "Водитель видит свой счёт в приложении",
            "Месячный расчёт одной кнопкой",
            "Спорные вопросы решаются историей",
          ],
          metric: {
            v: "−80%",
            l: "времени на расчёт зарплаты",
            note: "Прозрачный расчёт — конец споров с водителями",
          },
        },
        {
          t: "Договоры и дебиторка заказчиков",
          d: "Договоры, сроки оплаты и контроль дебиторки — ясно, когда придут деньги.",
          features: [
            "Договоры и тарифы по каждому клиенту",
            "Автонапоминание при просрочке оплаты",
            "Дебиторка по срокам давности",
            "Акт сверки одной кнопкой",
            "Рейтинг клиентов по платёжной дисциплине",
          ],
          metric: {
            v: "−30%",
            l: "просроченной дебиторки",
            note: "Вовремя напомненный долг — взысканный долг",
          },
        },
        {
          t: "Интеграция с 1С и бухгалтерией",
          d: "Рейс закрыт — документы уходят в 1С. Двойного ввода нет.",
          features: [
            "Счета и акты в 1С автоматически",
            "Сверка платежей с банковской выпиской",
            "Интеграция электронных фактур",
            "Цифры с бухгалтерией всегда сходятся",
            "Закрытие месяца ускоряется",
          ],
          metric: {
            v: "−60%",
            l: "расхождений с бухгалтерией",
            note: "Один источник — одна правда: споров не остаётся",
          },
        },
        {
          t: "Панель аналитики руководителя",
          d: "Загрузка парка, рейсы, доход, расходы, дебиторка — в телефоне, из любой точки.",
          features: [
            "Динамика дохода и рейсов по дням и месяцам",
            "Загрузка парка в процентах",
            "ТОП направлений по рентабельности",
            "Состояние дебиторки и кредиторки",
            "Углубление по каждому показателю",
          ],
          metric: {
            v: "−15%",
            l: "скрытых расходов — при полной видимости",
            note: "Рейс, которого не видит руководитель, — неконтролируемый расход",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "−60%", l: "Звонков «где груз?»" },
        { v: "−20%", l: "Топлива и километража" },
        { v: "+15%", l: "Загрузка парка" },
        { v: "±2%", l: "Точность прибыли рейса" },
        { v: "−30%", l: "Просроченной дебиторки" },
        { v: "−90%", l: "Бумажных документов" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["dasturiy-taminot", "mobile-ilovlar", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["logistatrans", "logistatrans-app", "grandpharm"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Сколько занимает внедрение?',
          a: 'Первый этап с трекингом, приложением водителя и панелью диспетчера обычно запускается за 2–3 месяца.',
        },
        {
          q: 'Работает ли это с нашими GPS-трекерами?',
          a: 'Да — подключаемся к Wialon и другим популярным GPS-провайдерам; менять оборудование не нужно.',
        },
        {
          q: 'Примут ли водители приложение?',
          a: 'Приложение просто как три кнопки: рейс, навигация, подтверждение. Есть и вариант с Telegram-ботом для тех, кто не ставит приложения.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашей компании",
      p: "На бесплатной консультации определим, какие модули дадут вашей логистике наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "A Digital System for Logistics",
      description:
        "For logistics: cargo tracking, route optimisation, a driver app and a dispatcher panel. 14 ideas — each with its effect.",
    },
    hero: {
      eyebrow: "Industries · Logistics",
      h1: "A Digital System for Logistics",
      lead: "One system instead of phone calls and Excel: live cargo status, optimal routes, a mobile app for drivers, a live panel for dispatchers and per-trip profitability for the director. Below are 14 concrete ideas — each with the math on what it saves.",
      ctaPrimary: "See the ideas",
      proof: ["TMS + driver app", "GPS monitoring", "Client portal", "1C integration"],
    },
    why: {
      h: "Why does logistics need a digital system?",
      sub: "If finding out where the cargo is takes three phone calls — there is no system.",
      stats: [
        { v: "60%", l: "of dispatcher time goes to \"where is my cargo?\" calls" },
        { v: "15–20%", l: "extra fuel and mileage — without route optimisation" },
        { v: "30%", l: "of trucks return empty — without a backhaul system" },
        { v: "×2", l: "slower document flow — with paper waybills" },
      ],
      source: "Source: McKinsey Travel & Logistics · ATRI operational research",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "The effect of each idea",
      sub: "The system is more than a map — every module delivers a measurable result.",
      effectLabel: "Effect",
      items: [
        {
          t: "Cargo tracking — in real time",
          d: "Every order's status is visible: loaded → in transit → at customs → delivered. Client and dispatcher see the same picture.",
          features: [
            "The cargo as a live dot on the map",
            "An automatic client notification at every stage",
            "An estimated time of arrival (ETA)",
            "Delay risk visible in advance",
            "The full trip history kept in the archive",
          ],
          metric: {
            v: "−60%",
            l: "fewer \"where is my cargo?\" calls",
            note: "Dispatcher time is freed for new orders",
          },
        },
        {
          t: "Route optimisation",
          d: "The system builds the shortest route itself, from addresses, cargo volume and time windows.",
          features: [
            "Multi-stop routes built automatically",
            "Time windows and priorities respected",
            "Loads distributed by vehicle capacity",
            "Road conditions and restrictions considered",
            "Planned vs actual route compared",
          ],
          metric: {
            v: "−20%",
            l: "fuel and mileage saved — with optimal routes",
            note: "Each truck drives 400–800 unnecessary km a month",
          },
        },
        {
          t: "A driver mobile app",
          d: "The trip assignment, addresses, documents and proof of delivery (photo + signature) — on the driver's phone.",
          features: [
            "The day's trips and addresses listed",
            "One-tap handover to navigation",
            "Proof of delivery: photo, signature, geotag",
            "Problems reported with a photo",
            "Written, traceable communication without calls",
          ],
          metric: {
            v: "−50%",
            l: "fewer delivery disputes — with POD evidence",
            note: "Photo + signature + timestamp = indisputable proof",
          },
        },
        {
          t: "GPS monitoring integration",
          d: "Where the fleet is, at what speed, off-route or not — on one screen.",
          features: [
            "The whole fleet on one map",
            "Route deviation — an automatic alert",
            "Speed and stop history",
            "Cross-checks against fuel stops",
            "Connects to existing GPS providers",
          ],
          metric: {
            v: "−15%",
            l: "fewer off-purpose trips and personal use",
            note: "Knowing there is oversight changes discipline by itself",
          },
        },
        {
          t: "Electronic documents — waybills and invoices",
          d: "Waybills, invoices and powers of attorney are created in the system, signed and attached to the trip.",
          features: [
            "Documents from templates in one click",
            "A document package tied to every trip",
            "A PDF copy with the driver",
            "Search: any waybill in seconds",
            "Integration with didox and e-invoicing",
          ],
          metric: {
            v: "−90%",
            l: "less paper document flow",
            note: "A lost waybill = delayed payment; not anymore",
          },
        },
        {
          t: "A client portal and tariff calculator",
          d: "Clients calculate, order and track by themselves — no manager needed.",
          features: [
            "A price calculator by route and weight",
            "Online ordering — no phone call required",
            "Cargo status in a personal account",
            "An archive of documents and invoices",
            "Special tariffs for regular clients",
          ],
          metric: {
            v: "+25%",
            l: "more new-client enquiries — with the online calculator",
            note: "A client who sees the price at once doesn't go looking for a competitor",
          },
        },
        {
          t: "A dispatcher panel — free vehicles",
          d: "It's visible which truck frees up where — the return trip is sold in advance.",
          features: [
            "Vehicle status: busy, freeing up, free",
            "A forecast of when and where it frees up",
            "Backhaul search for the return leg",
            "Orders and vehicles matched on one screen",
            "Trip density visible in a calendar",
          ],
          metric: {
            v: "+15%",
            l: "higher fleet utilisation — fewer empty returns",
            note: "Every empty return trip is a double loss",
          },
        },
        {
          t: "Telegram bot notifications",
          d: "Cargo status to the client, assignments to the driver, incidents to the director — all in the bot.",
          features: [
            "To the client: loaded / in transit / delivered",
            "A new trip assignment to the driver",
            "Delay risk — to the dispatcher immediately",
            "A morning summary for the director",
            "Ideal for those who won't install an app",
          ],
          metric: {
            v: "×4",
            l: "faster reaction to events",
            note: "Learning about a delay before the client does protects your reputation",
          },
        },
        {
          t: "Per-trip profitability",
          d: "Per trip: revenue, fuel, road fees, the driver's share — profit visible precisely.",
          features: [
            "Trip costs by line item",
            "Fuel consumption: norm vs actual",
            "A profitability ranking by route",
            "Loss-making routes exposed",
            "Currencies and exchange rates handled",
          ],
          metric: {
            v: "±2%",
            l: "trip profit accuracy — instead of guesswork",
            note: "Not knowing which route loses money is the costliest mistake",
          },
        },
        {
          t: "Maintenance and tyre control",
          d: "Each truck's maintenance schedule, oil and tyre life — the system reminds when due.",
          features: [
            "Automatic maintenance reminders by mileage",
            "Tyre life and replacement history",
            "Insurance and inspection deadlines",
            "Repair history and costs per vehicle",
            "It's clear which truck costs too much",
          ],
          metric: {
            v: "−25%",
            l: "fewer roadside breakdowns and emergency repairs",
            note: "A truck stuck on the highway = fines + reputation + cargo risk",
          },
        },
        {
          t: "Driver pay — per trip",
          d: "Rates per km, per trip, per cargo type — the monthly total assembles automatically.",
          features: [
            "Flexible rates: km, trip, tonne",
            "Advances and deductions tracked",
            "Drivers see their balance in the app",
            "The monthly calculation in one click",
            "Disputes settled by the history",
          ],
          metric: {
            v: "−80%",
            l: "less time on payroll",
            note: "Transparent pay ends disputes with drivers",
          },
        },
        {
          t: "Client contracts and receivables",
          d: "Contracts, payment terms and receivables control — it's clear when the money arrives.",
          features: [
            "Contracts and tariffs per client",
            "An automatic reminder on overdue payment",
            "Receivables aged by due date",
            "A reconciliation act in one click",
            "A client rating by payment discipline",
          ],
          metric: {
            v: "−30%",
            l: "less overdue receivables",
            note: "A debt reminded in time is a debt collected",
          },
        },
        {
          t: "1C and accounting integration",
          d: "When a trip closes, the documents flow into 1C. No double entry.",
          features: [
            "Invoices and acts into 1C automatically",
            "Payments reconciled against bank statements",
            "E-invoice integration",
            "Numbers always match accounting",
            "Month-end close speeds up",
          ],
          metric: {
            v: "−60%",
            l: "fewer discrepancies with accounting",
            note: "One source — one truth: nothing left to argue about",
          },
        },
        {
          t: "An executive analytics panel",
          d: "Fleet utilisation, trips, revenue, costs, receivables — on a phone, from anywhere.",
          features: [
            "Revenue and trip dynamics by day and month",
            "Fleet utilisation as a percentage",
            "TOP routes by profitability",
            "Receivables and payables status",
            "Drill-down on every metric",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden costs — with full visibility",
            note: "A trip the director doesn't see is an uncontrolled cost",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "−60%", l: "\"Where is my cargo?\" calls" },
        { v: "−20%", l: "Fuel and mileage" },
        { v: "+15%", l: "Fleet utilisation" },
        { v: "±2%", l: "Trip profit accuracy" },
        { v: "−30%", l: "Overdue receivables" },
        { v: "−90%", l: "Paper documents" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["dasturiy-taminot", "mobile-ilovlar", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["logistatrans", "logistatrans-app", "grandpharm"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'How long does implementation take?',
          a: 'The first stage with tracking, the driver app and the dispatcher panel usually launches in 2–3 months.',
        },
        {
          q: 'Does it work with our existing GPS trackers?',
          a: 'Yes — we connect to Wialon and other popular GPS providers; no need to replace hardware.',
        },
        {
          q: 'Will drivers accept the app?',
          a: "It's as simple as three buttons: trip, navigation, confirmation. There's also a Telegram-bot option for those who won't install apps.",
        },
      ],
    },
    cta: {
      h: "Let's build the system for your company",
      p: "In a free consultation we'll identify which modules will give your logistics the biggest effect, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
