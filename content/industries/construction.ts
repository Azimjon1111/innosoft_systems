import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Qurilish kompaniyalari uchun raqamli tizim — soha sahifasi */
export const CONSTRUCTION: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Qurilish kompaniyalari uchun raqamli tizim",
      description:
        "Qurilish uchun: portfolio sayti, narx kalkulyatori, lead CRM, smeta, obyekt nazorati. 14 ta g'oya — samarasi bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Qurilish",
      h1: "Qurilish kompaniyalari uchun raqamli tizim",
      lead: "Ariza olib keladigan sayt va obyektni nazoratda ushlaydigan ichki tizim: portfolio, narx kalkulyatori, smeta, bosqichlar kuzatuvi, materiallar hisobi va rahbar paneli. Quyida 14 ta aniq g'oya — har biri qancha keltirishi va tejashi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["Portfolio + kalkulyator", "Lead CRM", "Obyekt va smeta nazorati", "Rahbar uchun mobil panel"],
    },
    why: {
      h: "Nega qurilish biznesiga raqamli tizim kerak?",
      sub: "Shartnoma ishonchdan boshlanadi, foyda esa — nazoratdan.",
      stats: [
        { v: "×3", l: "Ko'proq ariza — portfolio va narxlari ochiq saytlarda" },
        { v: "20%", l: "Smeta xatosi — qo'lda hisoblanganda" },
        { v: "30%", l: "Obyektlar muddati kechikadi — bosqich nazorati bo'lmasa" },
        { v: "15%", l: "Material isrof bo'ladi — ombor hisobi yuritilmasa" },
      ],
      source: "Manba: McKinsey Construction Productivity · soha amaliyoti",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday samara beradi",
      sub: "Tizim shunchaki sayt emas — quyidagi modullarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Samara",
      items: [
        {
          t: "Portfolio — «oldin / keyin» bilan",
          d: "Topshirilgan obyektlar sifatli foto, dron video va raqamlar bilan. Qurilishda natija har qanday va'dadan kuchli.",
          features: [
            "Har obyekt: maydon, muddat, byudjet, natija",
            "«Oldin — keyin» slayder taqqoslash",
            "Dron video va 3D turlar",
            "Obyekt turlari bo'yicha filtr",
            "Mijoz izohi obyekt sahifasida",
          ],
          metric: {
            v: "×3",
            l: "ariza soni — ochiq portfolio bilan",
            note: "Mijoz ko'zi bilan ko'rgan ish — eng kuchli sotuvchi",
          },
        },
        {
          t: "Onlayn narx kalkulyatori",
          d: "Obyekt turi, maydon, ta'mir darajasi — mijoz taxminiy narxni o'zi hisoblaydi va ariza qoldiradi.",
          features: [
            "Obyekt turi va maydon bo'yicha hisob",
            "Ta'mir darajasi: kosmetik / kapital / lyuks",
            "Natija diapazonda: «168–214 mln so'm»",
            "Hisob oxirida telefon so'raladi — tayyor lead",
            "«Qimmat chiqadi» qo'rquvi olib tashlanadi",
          ],
          metric: {
            v: "+25%",
            l: "ariza oqimi — kalkulyator qo'shilganda",
            note: "Narxdan qo'rqqan mijoz umuman qo'ng'iroq qilmaydi",
          },
        },
        {
          t: "Lead CRM — arizadan shartnomagacha",
          d: "Har ariza bosqichma-bosqich kuzatiladi: yangi → o'lchov → smeta → shartnoma. Hech biri unutilmaydi.",
          features: [
            "Sayt, telefon, Telegram — barcha arizalar bitta panelda",
            "O'lchovga chiqish sanasi va mas'ul biriktiriladi",
            "Smeta yuborilgach avtomatik follow-up eslatmasi",
            "Rad sabablari qayd etiladi — takliflar yaxshilanadi",
            "Menejerlar bo'yicha konversiya ko'rinadi",
          ],
          metric: {
            v: "+20%",
            l: "arizadan shartnomaga konversiya — nazorat bilan",
            note: "Javobsiz qolgan ariza — raqobatchiga ketgan obyekt",
          },
        },
        {
          t: "Smeta — shablonlar asosida avtomatik",
          d: "Ish turlari va materiallar bazasidan smeta bir necha daqiqada yig'iladi. Narx o'zgarsa — yangilanadi.",
          features: [
            "Ish turlari katalogi narxlari bilan",
            "Material + ish haqi + ustama avtomatik",
            "Shablonlar: kvartira, ofis, fasad, tom",
            "Mijozga chiroyli PDF ko'rinishda",
            "Smeta versiyalari saqlanadi",
          ],
          metric: {
            v: "×3",
            l: "smeta tayyorlash tezligi",
            note: "Birinchi bo'lib smeta yuborgan ko'proq yutadi",
          },
        },
        {
          t: "Mijoz kabineti — obyekt bosqichlari",
          d: "Mijoz o'z obyektining holatini ko'radi: qora ishlov → elektrika → pardoz. Har bosqich foto bilan.",
          features: [
            "Bosqichlar rejasi va bajarilish foizi",
            "Har bosqich foto-hisobot bilan yopiladi",
            "To'lov grafigi bosqichlarga bog'langan",
            "Savol-javob chati kabinet ichida",
            "«Ishlar qanday ketyapti?» qo'ng'iroqlari yo'qoladi",
          ],
          metric: {
            v: "−50%",
            l: "mijoz bilan nizolar kamayishi — shaffoflik bilan",
            note: "Ko'rib turgan mijoz — ishonadigan va to'laydigan mijoz",
          },
        },
        {
          t: "Haftalik foto-hisobotlar",
          d: "Prorab haftada bir marta foto yuklaydi, tizim mijozga chiroyli hisobot qilib yuboradi.",
          features: [
            "Foto yuklash — prorab telefonidan 2 daqiqa",
            "Sana va bosqich avtomatik biriktiriladi",
            "Mijozga push: «Haftalik hisobot tayyor»",
            "Obyekt tarixi to'liq arxivda",
            "Nizo chiqsa — foto-xronika dalil",
          ],
          metric: {
            v: "+40%",
            l: "mijoz qoniqishi — muntazam hisobot bilan",
            note: "Qoniqqan mijoz keyingi obyektni ham sizga beradi",
          },
        },
        {
          t: "Materiallar hisobi — obyekt bo'yicha",
          d: "Qaysi obyektga qancha material ketdi, qancha qoldi — smeta bilan taqqoslab boriladi.",
          features: [
            "Kirim ombor orqali, chiqim obyekt bo'yicha",
            "Smeta-fakt taqqosi jonli ko'rinadi",
            "Ortiqcha sarf darhol ogohlantiradi",
            "Obyektlar aro ko'chirish hujjat bilan",
            "Qoldiq material keyingi obyektga o'tadi",
          ],
          metric: {
            v: "−15%",
            l: "material isrofi kamayishi",
            note: "Qurilishda isrof va yo'qolish — eng katta yashirin zarar",
          },
        },
        {
          t: "Ishchilar tabeli va ish haqi",
          d: "Kim qaysi obyektda nechta kun ishladi — tabel va hisob-kitob avtomatik yig'iladi.",
          features: [
            "Tabel obyekt kesimida yuritiladi",
            "Kunlik / ishbay stavkalar moslashuvchan",
            "Avanslar va ushlab qolishlar hisobda",
            "Obyekt tannarxiga ish haqi avtomatik qo'shiladi",
            "Oylik hisob-kitob bir tugmada",
          ],
          metric: {
            v: "−80%",
            l: "hisob-kitob vaqti qisqarishi",
            note: "Tabel daftardan chiqsa, bahs ham chiqadi",
          },
        },
        {
          t: "Ta'minotchilar bazasi va xarid",
          d: "Material narxlari ta'minotchilar bo'yicha taqqoslanadi — har xarid eng yaxshi narxda.",
          features: [
            "Ta'minotchilar va narxlar tarixi",
            "Xarid so'rovi → takliflar → tanlov",
            "Muddat va sifat bo'yicha reyting",
            "To'lov va qarzdorlik nazorati",
            "Katta hajmda chegirma muzokarasiga asos",
          ],
          metric: {
            v: "−10%",
            l: "xarid xarajatlari kamayishi — taqqoslash bilan",
            note: "Yillik material xaridining 10% — jiddiy summa",
          },
        },
        {
          t: "Grafik va muddat nazorati (Gantt)",
          d: "Har obyekt bosqichlari muddat bilan rejalanadi. Kechikish zanjiri oldindan ko'rinadi.",
          features: [
            "Gantt diagramma obyekt bo'yicha",
            "Bosqichlar bog'liqligi: biri kechiksa keyingisi suriladi",
            "Kritik yo'l ajratib ko'rsatiladi",
            "Prorabga bugungi ishlar ro'yxati",
            "Reja-fakt og'ish foizda ko'rinadi",
          ],
          metric: {
            v: "−30%",
            l: "muddat kechikishlari kamayishi",
            note: "Kechikkan obyekt = jarima + keyingi obyektning surilishi",
          },
        },
        {
          t: "Telegram-bot xabarnomalari",
          d: "Bosqich yopildi, to'lov muddati keldi, material tugayapti — mas'ulga darhol.",
          features: [
            "Mijozga: bosqich tugadi, to'lov muddati",
            "Prorabga: material yetkazildi, yangi vazifa",
            "Rahbarga: haftalik svodka barcha obyektlar bo'yicha",
            "To'lov kechiksa avtomatik eslatma",
            "Ilova o'rnatish shart emas",
          ],
          metric: {
            v: "×4",
            l: "muammoga javob tezligi",
            note: "O'z vaqtida bilingan muammo arzon yechiladi",
          },
        },
        {
          t: "Hujjatlar — shartnoma, akt, KS",
          d: "Shartnoma, qabul aktlari, KS-2/KS-3 shablondan yaratiladi va obyektga biriktiriladi.",
          features: [
            "Shablonlar: shartnoma, akt, kafolat xati",
            "Rekvizitlar avtomatik to'ldiriladi",
            "Hujjat obyekt va bosqichga bog'lanadi",
            "Imzolangan nusxa skaneri arxivda",
            "Istalgan hujjat soniyalarda topiladi",
          ],
          metric: {
            v: "−90%",
            l: "qog'oz hujjat aylanmasi kamayishi",
            note: "Yo'qolgan akt = to'lanmagan bosqich",
          },
        },
        {
          t: "Litsenziya va tender sahifasi",
          d: "Litsenziyalar, sertifikatlar, mutaxassislar tajribasi — tender va yirik buyurtmachi uchun tayyor paket.",
          features: [
            "Litsenziya va guvohnomalar ochiq sahifada",
            "Muhandislar tajribasi va sertifikatlari",
            "Bajarilgan obyektlar ro'yxati yuklab olinadigan PDF",
            "Xavfsizlik va sifat siyosati",
            "Tender talabiga bir havola bilan javob",
          ],
          metric: {
            v: "B2B",
            l: "tender va yirik shartnomalar eshigi ochiladi",
            note: "Saytsiz kompaniya yirik buyurtmachi ko'zida norasmiy",
          },
        },
        {
          t: "Rahbar paneli — obyektlar rentabelligi",
          d: "Har obyekt bo'yicha: smeta, sarflangan, qolgan foyda, debitorka — telefonda real vaqtda.",
          features: [
            "Obyektlar marjasi jonli hisobda",
            "Smeta-fakt og'ishlari obyekt kesimida",
            "Debitorka: kim qancha, qachondan beri",
            "Oylik daromad-xarajat dinamikasi",
            "Zarar ko'rsatayotgan obyekt darhol ko'rinadi",
          ],
          metric: {
            v: "−15%",
            l: "yashirin xarajatlar kamayishi — to'liq ko'rinish bilan",
            note: "Obyekt oxirida emas, jarayonda hisoblangan foyda — boshqariladigan foyda",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "×3", l: "Ariza soni (portfolio + kalkulyator)" },
        { v: "+20%", l: "Arizadan shartnomaga konversiya" },
        { v: "−30%", l: "Muddat kechikishlari" },
        { v: "−15%", l: "Material isrofi" },
        { v: "−50%", l: "Mijoz bilan nizolar" },
        { v: "−80%", l: "Tabel va hisob-kitob vaqti" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["korporativ-saytlar", "crm-tizimlar", "seo-xizmatlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["suvmash-jsc", "mesmer", "oikos"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Sayt va ichki tizimni birga qilish shartmi?',
          a: "Yo'q — ko'pchilik ariza keltiradigan sayt + CRM'dan boshlaydi; smeta va obyekt nazorati keyingi bosqichda ulanadi.",
        },
        {
          q: "Prorablar tizimga o'rganisha oladimi?",
          a: "Prorab uchun butun ish — telefondan foto yuklash va bosqichni belgilash. Yarim soatlik o'rgatish yetadi.",
        },
        {
          q: 'Smeta bazasini kim kiritadi?',
          a: "Boshlang'ich ish turlari va narxlar bazasini birga to'ldiramiz; keyin narxlar o'zgarganda o'zingiz bir joydan yangilaysiz.",
        },
      ],
    },
    cta: {
      h: "Kompaniyangiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada qurilish biznesingiz uchun qaysi modullar eng katta samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Цифровая система для строительных компаний",
      description:
        "Для стройки: сайт-портфолио, калькулятор цены, CRM лидов, сметы, контроль объектов. 14 идей с расчётом эффекта.",
    },
    hero: {
      eyebrow: "Отрасли · Строительство",
      h1: "Цифровая система для строительных компаний",
      lead: "Сайт, который приводит заявки, и внутренняя система, которая держит объект под контролем: портфолио, калькулятор, сметы, контроль этапов, учёт материалов и панель руководителя. Ниже — 14 конкретных идей с расчётом дохода и экономии.",
      ctaPrimary: "Смотреть идеи",
      proof: ["Портфолио + калькулятор", "CRM лидов", "Контроль объектов и смет", "Мобильная панель руководителя"],
    },
    why: {
      h: "Зачем строительному бизнесу цифровая система?",
      sub: "Договор начинается с доверия, а прибыль — с контроля.",
      stats: [
        { v: "×3", l: "больше заявок — у сайтов с портфолио и открытыми ценами" },
        { v: "20%", l: "ошибка сметы — при ручном расчёте" },
        { v: "30%", l: "объектов задерживается — без контроля этапов" },
        { v: "15%", l: "материалов теряется — без складского учёта" },
      ],
      source: "Источник: McKinsey Construction Productivity · отраслевая практика",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Какой эффект даёт каждая идея",
      sub: "Система — не просто сайт: каждый модуль даёт измеримый результат.",
      effectLabel: "Эффект",
      items: [
        {
          t: "Портфолио — с «до / после»",
          d: "Сданные объекты с качественными фото, дрон-видео и цифрами. В строительстве результат говорит громче обещаний.",
          features: [
            "Каждый объект: площадь, срок, бюджет, итог",
            "Слайдер сравнения «до — после»",
            "Дрон-видео и 3D-туры",
            "Фильтр по типам объектов",
            "Отзыв клиента на странице объекта",
          ],
          metric: {
            v: "×3",
            l: "заявок — с открытым портфолио",
            note: "Работа, увиденная своими глазами, — сильнейший продавец",
          },
        },
        {
          t: "Онлайн-калькулятор цены",
          d: "Тип объекта, площадь, уровень ремонта — клиент сам считает ориентировочную цену и оставляет заявку.",
          features: [
            "Расчёт по типу объекта и площади",
            "Уровень ремонта: косметический / капитальный / люкс",
            "Результат диапазоном: «168–214 млн сум»",
            "В конце расчёта запрашивается телефон — готовый лид",
            "Страх «выйдет дорого» снимается",
          ],
          metric: {
            v: "+25%",
            l: "поток заявок — с калькулятором",
            note: "Клиент, боящийся цены, вообще не звонит",
          },
        },
        {
          t: "CRM лидов — от заявки до договора",
          d: "Каждая заявка ведётся по этапам: новая → замер → смета → договор. Ни одна не забывается.",
          features: [
            "Сайт, телефон, Telegram — все заявки в одной панели",
            "Дата замера и ответственный закрепляются",
            "Автонапоминание о follow-up после отправки сметы",
            "Причины отказов фиксируются — предложения улучшаются",
            "Конверсия по менеджерам видна",
          ],
          metric: {
            v: "+20%",
            l: "конверсия из заявки в договор — с контролем",
            note: "Заявка без ответа — объект, ушедший конкуренту",
          },
        },
        {
          t: "Сметы — автоматически по шаблонам",
          d: "Смета собирается за минуты из базы работ и материалов. Изменились цены — пересчиталась.",
          features: [
            "Каталог видов работ с расценками",
            "Материал + работа + накладные автоматически",
            "Шаблоны: квартира, офис, фасад, кровля",
            "Красивый PDF для клиента",
            "Версии сметы сохраняются",
          ],
          metric: {
            v: "×3",
            l: "быстрее подготовка сметы",
            note: "Чаще выигрывает тот, кто отправил смету первым",
          },
        },
        {
          t: "Кабинет клиента — этапы объекта",
          d: "Клиент видит состояние своего объекта: черновая → электрика → отделка. Каждый этап с фото.",
          features: [
            "План этапов и процент выполнения",
            "Каждый этап закрывается фотоотчётом",
            "График платежей привязан к этапам",
            "Чат вопросов-ответов в кабинете",
            "Звонки «как идут работы?» исчезают",
          ],
          metric: {
            v: "−50%",
            l: "споров с клиентами — с прозрачностью",
            note: "Клиент, который видит, — клиент, который доверяет и платит",
          },
        },
        {
          t: "Еженедельные фотоотчёты",
          d: "Прораб раз в неделю загружает фото, система отправляет клиенту аккуратный отчёт.",
          features: [
            "Загрузка фото — 2 минуты с телефона прораба",
            "Дата и этап прикрепляются автоматически",
            "Клиенту push: «Еженедельный отчёт готов»",
            "Полная история объекта в архиве",
            "При споре фотохроника — доказательство",
          ],
          metric: {
            v: "+40%",
            l: "удовлетворённость клиентов — с регулярными отчётами",
            note: "Довольный клиент отдаёт вам и следующий объект",
          },
        },
        {
          t: "Учёт материалов — по объектам",
          d: "Сколько материала ушло на какой объект и сколько осталось — сверяется со сметой.",
          features: [
            "Приход через склад, расход по объектам",
            "Сравнение смета-факт вживую",
            "Перерасход сразу предупреждает",
            "Перемещения между объектами с документом",
            "Остатки переходят на следующий объект",
          ],
          metric: {
            v: "−15%",
            l: "потерь материалов",
            note: "Потери и растраты — крупнейший скрытый убыток стройки",
          },
        },
        {
          t: "Табель рабочих и зарплата",
          d: "Кто на каком объекте сколько дней отработал — табель и расчёт собираются автоматически.",
          features: [
            "Табель ведётся в разрезе объектов",
            "Гибкие ставки: подённые / сдельные",
            "Авансы и удержания в учёте",
            "Зарплата автоматически ложится в себестоимость объекта",
            "Месячный расчёт одной кнопкой",
          ],
          metric: {
            v: "−80%",
            l: "времени на расчёты",
            note: "Табель из тетради рождает споры",
          },
        },
        {
          t: "База поставщиков и закупки",
          d: "Цены на материалы сравниваются по поставщикам — каждая закупка по лучшей цене.",
          features: [
            "Поставщики и история цен",
            "Заявка на закупку → предложения → выбор",
            "Рейтинг по срокам и качеству",
            "Контроль оплат и задолженности",
            "База для переговоров о скидках на объём",
          ],
          metric: {
            v: "−10%",
            l: "затрат на закупки — со сравнением",
            note: "10% годовых закупок материалов — серьёзная сумма",
          },
        },
        {
          t: "График и контроль сроков (Гант)",
          d: "Этапы каждого объекта планируются со сроками. Цепочка задержек видна заранее.",
          features: [
            "Диаграмма Ганта по объекту",
            "Связи этапов: задержка одного сдвигает следующий",
            "Критический путь выделяется",
            "Прорабу — список работ на сегодня",
            "Отклонение план-факт в процентах",
          ],
          metric: {
            v: "−30%",
            l: "задержек сроков",
            note: "Просроченный объект = штраф + сдвиг следующего",
          },
        },
        {
          t: "Telegram-бот уведомлений",
          d: "Этап закрыт, срок оплаты подошёл, материал заканчивается — ответственному мгновенно.",
          features: [
            "Клиенту: этап завершён, срок оплаты",
            "Прорабу: материал доставлен, новая задача",
            "Руководителю: недельная сводка по всем объектам",
            "Автонапоминание при задержке оплаты",
            "Устанавливать приложение не нужно",
          ],
          metric: {
            v: "×4",
            l: "быстрее реакция на проблемы",
            note: "Вовремя замеченная проблема решается дёшево",
          },
        },
        {
          t: "Документы — договор, акт, КС",
          d: "Договоры, акты приёмки, КС-2/КС-3 создаются из шаблона и крепятся к объекту.",
          features: [
            "Шаблоны: договор, акт, гарантийное письмо",
            "Реквизиты заполняются автоматически",
            "Документ привязан к объекту и этапу",
            "Скан подписанного экземпляра в архиве",
            "Любой документ находится за секунды",
          ],
          metric: {
            v: "−90%",
            l: "бумажного документооборота",
            note: "Потерянный акт = неоплаченный этап",
          },
        },
        {
          t: "Страница лицензий и тендеров",
          d: "Лицензии, сертификаты, опыт специалистов — готовый пакет для тендеров и крупных заказчиков.",
          features: [
            "Лицензии и свидетельства на открытой странице",
            "Опыт и сертификаты инженеров",
            "Список сданных объектов в скачиваемом PDF",
            "Политика безопасности и качества",
            "Ответ на требования тендера одной ссылкой",
          ],
          metric: {
            v: "B2B",
            l: "открывается дверь тендеров и крупных договоров",
            note: "Компания без сайта выглядит неформальной для крупного заказчика",
          },
        },
        {
          t: "Панель руководителя — рентабельность объектов",
          d: "По каждому объекту: смета, потрачено, остаток прибыли, дебиторка — в телефоне в реальном времени.",
          features: [
            "Маржа объектов в живом расчёте",
            "Отклонения смета-факт по объектам",
            "Дебиторка: кто, сколько, с какого числа",
            "Динамика доходов и расходов по месяцам",
            "Убыточный объект виден сразу",
          ],
          metric: {
            v: "−15%",
            l: "скрытых расходов — при полной видимости",
            note: "Прибыль, посчитанная в процессе, а не в конце, — управляемая прибыль",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "×3", l: "Заявок (портфолио + калькулятор)" },
        { v: "+20%", l: "Конверсия в договор" },
        { v: "−30%", l: "Задержек сроков" },
        { v: "−15%", l: "Потерь материалов" },
        { v: "−50%", l: "Споров с клиентами" },
        { v: "−80%", l: "Времени на табель и расчёты" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["korporativ-saytlar", "crm-tizimlar", "seo-xizmatlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["suvmash-jsc", "mesmer", "oikos"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Обязательно ли делать сайт и внутреннюю систему вместе?',
          a: 'Нет — большинство начинает с сайта, приводящего заявки, и CRM; сметы и контроль объектов подключаются следующим этапом.',
        },
        {
          q: 'Освоят ли прорабы систему?',
          a: 'Вся работа прораба — загрузить фото с телефона и отметить этап. Получаса обучения достаточно.',
        },
        {
          q: 'Кто заполняет базу смет?',
          a: 'Стартовую базу видов работ и расценок заполняем вместе; дальше при изменении цен обновляете сами в одном месте.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашей компании",
      p: "На бесплатной консультации определим, какие модули дадут вашему строительному бизнесу наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "A Digital System for Construction Companies",
      description:
        "For construction: a portfolio site, price calculator, lead CRM, estimates and site control. 14 ideas with their effects.",
    },
    hero: {
      eyebrow: "Industries · Construction",
      h1: "A Digital System for Construction Companies",
      lead: "A website that brings enquiries and an internal system that keeps every site under control: portfolio, calculator, estimates, stage tracking, materials accounting and an executive panel. Below are 14 concrete ideas — each with the math on what it earns and saves.",
      ctaPrimary: "See the ideas",
      proof: ["Portfolio + calculator", "Lead CRM", "Site and estimate control", "Mobile executive panel"],
    },
    why: {
      h: "Why does a construction business need a digital system?",
      sub: "Contracts start with trust; profit starts with control.",
      stats: [
        { v: "×3", l: "more enquiries — for sites with portfolios and open pricing" },
        { v: "20%", l: "estimate error — when calculated by hand" },
        { v: "30%", l: "of projects run late — without stage control" },
        { v: "15%", l: "of materials are lost — without stock records" },
      ],
      source: "Source: McKinsey Construction Productivity · industry practice",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "The effect of each idea",
      sub: "The system is more than a website — every module delivers a measurable result.",
      effectLabel: "Effect",
      items: [
        {
          t: "A portfolio — with before / after",
          d: "Delivered projects with quality photos, drone footage and numbers. In construction, results speak louder than promises.",
          features: [
            "Each project: area, timeline, budget, outcome",
            "A before/after comparison slider",
            "Drone video and 3D tours",
            "Filters by project type",
            "A client testimonial on the project page",
          ],
          metric: {
            v: "×3",
            l: "more enquiries — with an open portfolio",
            note: "Work seen with one's own eyes is the strongest salesperson",
          },
        },
        {
          t: "An online price calculator",
          d: "Project type, area, finish level — the client estimates the price themselves and leaves a request.",
          features: [
            "Calculation by project type and area",
            "Finish levels: cosmetic / full / luxury",
            "The result as a range: \"168–214M UZS\"",
            "A phone number requested at the end — a ready lead",
            "The \"it'll be too expensive\" fear removed",
          ],
          metric: {
            v: "+25%",
            l: "more enquiries — once the calculator is added",
            note: "A client afraid of the price never calls at all",
          },
        },
        {
          t: "Lead CRM — from enquiry to contract",
          d: "Every enquiry moves through stages: new → measurement → estimate → contract. None gets forgotten.",
          features: [
            "Site, phone, Telegram — all enquiries in one panel",
            "Measurement dates and owners assigned",
            "An automatic follow-up after the estimate is sent",
            "Rejection reasons recorded — offers improve",
            "Conversion visible per manager",
          ],
          metric: {
            v: "+20%",
            l: "enquiry-to-contract conversion — with oversight",
            note: "An unanswered enquiry is a project handed to a competitor",
          },
        },
        {
          t: "Estimates — automatic from templates",
          d: "An estimate assembles in minutes from a base of works and materials. Prices change — it recalculates.",
          features: [
            "A catalogue of work types with rates",
            "Materials + labour + overheads automatically",
            "Templates: apartment, office, facade, roof",
            "A polished PDF for the client",
            "Estimate versions preserved",
          ],
          metric: {
            v: "×3",
            l: "faster estimate preparation",
            note: "The company that sends the estimate first usually wins",
          },
        },
        {
          t: "A client portal — project stages",
          d: "The client sees their project's state: shell → electrics → finishing. Every stage with photos.",
          features: [
            "The stage plan and completion percentage",
            "Each stage closed with a photo report",
            "The payment schedule tied to stages",
            "A Q&A chat inside the portal",
            "\"How is the work going?\" calls disappear",
          ],
          metric: {
            v: "−50%",
            l: "fewer client disputes — with transparency",
            note: "A client who can see is a client who trusts and pays",
          },
        },
        {
          t: "Weekly photo reports",
          d: "The foreman uploads photos once a week; the system sends the client a neat report.",
          features: [
            "Photo upload — 2 minutes from the foreman's phone",
            "Date and stage attached automatically",
            "A push to the client: \"Your weekly report is ready\"",
            "The full project history archived",
            "In a dispute, the photo timeline is evidence",
          ],
          metric: {
            v: "+40%",
            l: "client satisfaction — with regular reporting",
            note: "A satisfied client gives you the next project too",
          },
        },
        {
          t: "Materials accounting — per project",
          d: "How much material went to which site and what remains — checked against the estimate.",
          features: [
            "Receipts via the warehouse, usage per project",
            "Estimate-vs-actual comparison live",
            "Overuse triggers an immediate alert",
            "Transfers between sites with documents",
            "Leftovers carry over to the next project",
          ],
          metric: {
            v: "−15%",
            l: "less material loss",
            note: "Loss and waste are construction's biggest hidden cost",
          },
        },
        {
          t: "Worker timesheets and pay",
          d: "Who worked how many days on which site — timesheets and payroll assemble automatically.",
          features: [
            "Timesheets kept per project",
            "Flexible rates: daily / piece-rate",
            "Advances and deductions tracked",
            "Wages flow into the project's cost automatically",
            "The monthly calculation in one click",
          ],
          metric: {
            v: "−80%",
            l: "less time on payroll",
            note: "A notebook timesheet breeds disputes",
          },
        },
        {
          t: "A supplier base and purchasing",
          d: "Material prices compared across suppliers — every purchase at the best price.",
          features: [
            "Suppliers and price history",
            "Purchase request → offers → selection",
            "Ratings by delivery and quality",
            "Payment and debt control",
            "A basis for volume-discount negotiations",
          ],
          metric: {
            v: "−10%",
            l: "lower purchasing costs — through comparison",
            note: "10% of annual material spend is serious money",
          },
        },
        {
          t: "Schedules and deadline control (Gantt)",
          d: "Each project's stages planned with deadlines. A chain of delays is visible in advance.",
          features: [
            "A Gantt chart per project",
            "Stage dependencies: one slips, the next shifts",
            "The critical path highlighted",
            "The foreman's task list for today",
            "Plan-vs-actual deviation in percent",
          ],
          metric: {
            v: "−30%",
            l: "fewer deadline overruns",
            note: "A late project = penalties + the next project pushed back",
          },
        },
        {
          t: "Telegram bot notifications",
          d: "A stage closed, a payment due, materials running low — the right person notified instantly.",
          features: [
            "To the client: stage complete, payment due",
            "To the foreman: materials delivered, new task",
            "To the director: a weekly all-projects summary",
            "An automatic reminder on late payment",
            "No app installation needed",
          ],
          metric: {
            v: "×4",
            l: "faster reaction to problems",
            note: "A problem caught in time is cheap to fix",
          },
        },
        {
          t: "Documents — contracts, acts, certificates",
          d: "Contracts, acceptance acts and completion certificates created from templates and tied to the project.",
          features: [
            "Templates: contract, act, warranty letter",
            "Details filled in automatically",
            "Documents linked to project and stage",
            "Signed scans in the archive",
            "Any document found in seconds",
          ],
          metric: {
            v: "−90%",
            l: "less paper document flow",
            note: "A lost act is an unpaid stage",
          },
        },
        {
          t: "A licences and tender page",
          d: "Licences, certificates and specialist experience — a ready package for tenders and large clients.",
          features: [
            "Licences and certificates on an open page",
            "Engineers' experience and credentials",
            "A downloadable PDF of delivered projects",
            "Safety and quality policies",
            "Tender requirements answered with one link",
          ],
          metric: {
            v: "B2B",
            l: "the door to tenders and large contracts opens",
            note: "A company without a site looks informal to large clients",
          },
        },
        {
          t: "An executive panel — project profitability",
          d: "Per project: estimate, spent, remaining profit, receivables — on a phone in real time.",
          features: [
            "Project margins computed live",
            "Estimate-vs-actual deviations per project",
            "Receivables: who, how much, since when",
            "Monthly income and expense dynamics",
            "A loss-making project visible at once",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden costs — with full visibility",
            note: "Profit computed during the project, not after, is manageable profit",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "×3", l: "Enquiries (portfolio + calculator)" },
        { v: "+20%", l: "Enquiry-to-contract conversion" },
        { v: "−30%", l: "Deadline overruns" },
        { v: "−15%", l: "Material losses" },
        { v: "−50%", l: "Client disputes" },
        { v: "−80%", l: "Timesheet and payroll time" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["korporativ-saytlar", "crm-tizimlar", "seo-xizmatlar", "biznes-avtomatlashtirish"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["suvmash-jsc", "mesmer", "oikos"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'Do the site and internal system have to be built together?',
          a: 'No — most start with a lead-generating site plus CRM; estimates and site control connect at the next stage.',
        },
        {
          q: 'Will foremen manage the system?',
          a: "A foreman's whole job is uploading photos from a phone and marking stages. Half an hour of training is enough.",
        },
        {
          q: 'Who fills in the estimate base?',
          a: 'We fill the initial base of work types and rates together; afterwards you update prices yourself in one place.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your company",
      p: "In a free consultation we'll identify which modules will give your construction business the biggest effect, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
