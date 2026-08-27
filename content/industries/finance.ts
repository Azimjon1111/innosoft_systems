import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Moliya tashkilotlari (MFO, lizing, sug'urta, lombard) uchun raqamli tizim */
export const FINANCE: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Moliya tashkilotlari uchun raqamli tizim",
      description:
        "MFO va lizing uchun: onlayn ariza, skoring, mijoz kabineti, to'lov eslatmalari, portfel monitoringi. 14 ta g'oya — samarasi bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Moliya",
      h1: "Moliya tashkilotlari uchun raqamli tizim",
      lead: "MFO, lizing, sug'urta va lombardlar uchun yechim: onlayn ariza va skoring, mijoz kabineti, avtomatik to'lov eslatmalari, portfel monitoringi va rahbar analitikasi. Quyida 14 ta aniq g'oya — har biri qancha keltirishi va tejashi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["Onlayn ariza + skoring", "Mijoz kabineti", "Portfel monitoringi", "Xavfsizlik va audit izi"],
    },
    why: {
      h: "Nega moliya tashkilotiga raqamli tizim kerak?",
      sub: "Qarz portfeli Excel'da yuritilsa — kechikkan to'lov ham kech ko'rinadi.",
      stats: [
        { v: "×2", l: "Ko'proq ariza — onlayn topshirish imkoni bo'lsa" },
        { v: "30%", l: "To'lovlar kechikadi — eslatma tizimi bo'lmasa" },
        { v: "50%", l: "Operator vaqti «qoldiq qancha?» savollariga ketadi" },
        { v: "×3", l: "Ariza ko'rib chiqish sekinlashadi — qog'oz jarayonda" },
      ],
      source: "Manba: CGAP raqamli moliya tadqiqotlari · soha amaliyoti",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday samara beradi",
      sub: "Tizim shunchaki hisob dasturi emas — quyidagi modullarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Samara",
      items: [
        {
          t: "Onlayn ariza — 24/7",
          d: "Mijoz ofisga kelmasdan ariza topshiradi: summa, muddat, hujjatlar — hammasi telefondan.",
          features: [
            "Ariza formasi 5 daqiqada to'ldiriladi",
            "Hujjatlar foto qilib yuklanadi",
            "Taxminiy shartlar darhol ko'rsatiladi",
            "Ariza holati kuzatiladi: ko'rilmoqda → tasdiqlandi",
            "Kechasi kelgan ariza ertalab navbatda",
          ],
          metric: {
            v: "×2",
            l: "ariza oqimi — onlayn kanal ochilganda",
            note: "Ofisga borishga vaqti yo'q mijoz — yo'qotilgan mijoz edi",
          },
        },
        {
          t: "Avtomatik skoring — dastlabki baho",
          d: "Tizim belgilangan mezonlar bo'yicha arizani o'zi baholaydi: daromad, tarix, garov. Xodim faqat chegaraviy holatlarni ko'radi.",
          features: [
            "Mezonlar: yosh, daromad, qarz yuki, tarix",
            "Yashil / sariq / qizil avtomatik belgilash",
            "Aniq rad sabablari qayd etiladi",
            "Xodim vaqti murakkab holatlarga qoladi",
            "Mezonlarni tashkilot o'zi sozlaydi",
          ],
          metric: {
            v: "×3",
            l: "ariza ko'rib chiqish tezligi",
            note: "Tez javob bergan tashkilot mijozni yutadi",
          },
        },
        {
          t: "Mijoz kabineti — shartnoma va qoldiq",
          d: "Shartnoma, to'lov grafigi, qoldiq, keyingi to'lov sanasi — mijoz telefonida.",
          features: [
            "Joriy qoldiq va keyingi to'lov ko'rinadi",
            "To'lov grafigi oylar bo'yicha",
            "Shartnoma va hujjatlar PDF arxivi",
            "To'lovlar tarixi kvitansiyalar bilan",
            "«Qoldiq qancha?» qo'ng'iroqlari yo'qoladi",
          ],
          metric: {
            v: "−50%",
            l: "operatorga qo'ng'iroqlar kamayishi",
            note: "Operator vaqti yangi mijozlarga bo'shaydi",
          },
        },
        {
          t: "To'lov eslatmalari — push va SMS",
          d: "To'lovga 3 kun qolganda, kunida va kechikkanda — avtomatik eslatma. Ko'p kechikish shunchaki unutishdan.",
          features: [
            "3 kun oldin: «To'lovingizga 3 kun qoldi»",
            "To'lov kunida qisqa eslatma",
            "Kechikkanda: muloyim, keyin qat'iy shakl",
            "To'lov havolasi eslatma ichida",
            "Eslatma tarixi mijoz kartasida",
          ],
          metric: {
            v: "−30%",
            l: "kechikkan to'lovlar kamayishi",
            note: "O'z vaqtidagi eslatma — undiruv xarajatisiz undirilgan qarz",
          },
        },
        {
          t: "Onlayn to'lov integratsiyasi",
          d: "Payme, Click, Uzum orqali to'lov — kassa navbatisiz. To'lov darhol shartnomaga yoziladi.",
          features: [
            "Barcha to'lov tizimlari bitta oynada",
            "To'lov avtomatik shartnomaga o'tiradi",
            "Qisman to'lov ham qabul qilinadi",
            "Kvitansiya avtomatik shakllanadi",
            "Kassa hisoboti o'zi yig'iladi",
          ],
          metric: {
            v: "+20%",
            l: "o'z vaqtida to'lovlar — to'lash oson bo'lganda",
            note: "To'lash qiyin bo'lsa, mijoz keyinga qoldiradi",
          },
        },
        {
          t: "KYC — hujjatlar onlayn",
          d: "Pasport, selfi, daromad ma'lumotnomasi onlayn yuklanadi va tekshiruv ro'yxati bo'yicha ko'riladi.",
          features: [
            "Hujjatlar ro'yxati mahsulot turiga qarab",
            "Foto sifatini dastlabki tekshirish",
            "Tekshiruv checklist'i xodim uchun",
            "Yetishmayotgan hujjat — avtomatik so'rov",
            "Hujjatlar shifrlangan arxivda",
          ],
          metric: {
            v: "−60%",
            l: "rasmiylashtirish vaqti qisqarishi",
            note: "Bir kelishda yakunlangan shartnoma — qoniqqan mijoz",
          },
        },
        {
          t: "Portfel monitoringi — NPL nazorati",
          d: "Portfel holati jonli: joriy, 1–30 kun, 30–90 kun, muammoli. Har toifa bilan alohida ish.",
          features: [
            "Portfel kechikish toifalari bo'yicha",
            "NPL foizi jonli hisoblanadi",
            "Muammoli shartnomalar mas'ulga biriktiriladi",
            "Undiruv bosqichlari qayd etiladi",
            "Trend: portfel yaxshilanyaptimi, yomonlashyaptimi",
          ],
          metric: {
            v: "−25%",
            l: "muammoli portfel ulushi — erta aralashuv bilan",
            note: "30-kungacha ko'rilgan kechikish undirilishi 4 barobar oson",
          },
        },
        {
          t: "Foiz va jarima avtomatik hisobi",
          d: "Annuitet, differensial, jarima foizlari — qo'l hisobisiz, xatosiz.",
          features: [
            "Grafik turlari: annuitet, differensial, moslashuvchan",
            "Muddatidan oldin yopish qayta hisobi",
            "Jarima qoidalari shartnoma bo'yicha",
            "Har o'zgarish tarixda qoladi",
            "Mijozga har doim tushunarli taqsimot",
          ],
          metric: {
            v: "±0%",
            l: "hisob xatosi — avtomatik hisoblash bilan",
            note: "Hisob xatosi — mijoz ishonchi va regulator bilan muammo",
          },
        },
        {
          t: "Tasdiqlash zanjiri — kredit qo'mitasi",
          d: "Ariza belgilangan zanjir bo'ylab yuradi: xodim → nazoratchi → qo'mita. Har qaror izli.",
          features: [
            "Summaga qarab tasdiqlash darajalari",
            "Har bosqichda izoh va qaror qayd etiladi",
            "Kim, qachon, nima uchun — audit izi",
            "Qaror muddati nazorati",
            "Masofadan tasdiqlash — telefondan",
          ],
          metric: {
            v: "×2",
            l: "qaror tezligi — raqamli zanjir bilan",
            note: "Audit izi — ichki nazorat va regulator uchun tayyor javob",
          },
        },
        {
          t: "Telegram-bot — balans va to'lovlar",
          d: "Mijoz botdan qoldiq so'raydi, to'lov sanasini bilib oladi, eslatma sozlaydi.",
          features: [
            "Qoldiq va keyingi to'lov — bir buyruqda",
            "To'lov havolasi bot ichida",
            "Filial manzillari va ish vaqti",
            "Yangi mahsulotlar haqida xabar",
            "Ilova o'rnatishni istamaganlar uchun",
          ],
          metric: {
            v: "−40%",
            l: "ma'lumot so'rab qilingan murojaatlar",
            note: "Bot javob bergan savol — operatorga tushmagan yuk",
          },
        },
        {
          t: "Filiallar tarmog'i — yagona baza",
          d: "Barcha filiallar bitta tizimda: mijoz istalgan filialda xizmat oladi, rahbar hammasini ko'radi.",
          features: [
            "Mijoz tarixi filialdan qat'i nazar yagona",
            "Filiallar bo'yicha portfel taqqoslanadi",
            "Kassa va hujjatlar filial kesimida",
            "Limitlar va vakolatlar markazdan",
            "Yangi filial ochish — bir sozlash",
          ],
          metric: {
            v: "+15%",
            l: "filiallar samaradorligi — taqqoslash va nazorat bilan",
            note: "Qaysi filial ortda qolayotgani darhol ko'rinadi",
          },
        },
        {
          t: "Regulator hisobotlari — bir tugmada",
          d: "Markaziy bank va soliq uchun davriy hisobotlar tizimdagi ma'lumotdan avtomatik yig'iladi.",
          features: [
            "Hisobot shablonlari talab formatida",
            "Davr tanlanadi — hisobot tayyor",
            "Raqamlar operatsion baza bilan doim mos",
            "Eksport: Excel, PDF",
            "Hisobot muddati kalendari eslatma bilan",
          ],
          metric: {
            v: "−80%",
            l: "hisobot tayyorlash vaqti qisqarishi",
            note: "Qo'lda yig'ilgan hisobot — xato va jarima xavfi",
          },
        },
        {
          t: "Sotuv CRM — lead'dan shartnomagacha",
          d: "Reklamadan kelgan har so'rov qayd etiladi va shartnomagacha kuzatiladi.",
          features: [
            "Lead manbai: sayt, bot, filial, tavsiya",
            "Holatlar: yangi → aloqa → ariza → shartnoma",
            "Aloqa bo'lmaganga qayta qo'ng'iroq vazifasi",
            "Kanallar bo'yicha konversiya va narx",
            "Reklama byudjeti samarasi ko'rinadi",
          ],
          metric: {
            v: "+20%",
            l: "lead'dan shartnomaga konversiya",
            note: "Qaysi kanal foyda berayotganini bilmay reklama qilish — pul yoqish",
          },
        },
        {
          t: "Rahbar analitika paneli",
          d: "Portfel, berilgan mablag', NPL, daromad, filiallar — telefonda real vaqtda.",
          features: [
            "Portfel hajmi va o'sish dinamikasi",
            "NPL va kechikishlar trendi",
            "Daromad mahsulotlar kesimida",
            "Filiallar reytingi",
            "Har ko'rsatkich bo'yicha chuqurlashish",
          ],
          metric: {
            v: "−15%",
            l: "yashirin yo'qotishlar — to'liq ko'rinish bilan",
            note: "Portfeldagi muammo qancha erta ko'rinsa, shuncha arzon yechiladi",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "×2", l: "Ariza oqimi (onlayn kanal)" },
        { v: "−30%", l: "Kechikkan to'lovlar" },
        { v: "−25%", l: "Muammoli portfel" },
        { v: "×3", l: "Ariza ko'rib chiqish tezligi" },
        { v: "−50%", l: "Operatorga qo'ng'iroqlar" },
        { v: "−80%", l: "Hisobot tayyorlash vaqti" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["veb-ilovalar", "dasturiy-taminot", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Regulator talablariga mos keladimi?',
          a: "Ha — audit izi, kirish nazorati va hisobot shablonlari boshidan qonun talablariga moslab quriladi; hisobotlar bir tugmada yig'iladi.",
        },
        {
          q: "Mavjud bazadagi ma'lumotlar ko'chadimi?",
          a: "Ha — Excel yoki eski dasturdagi shartnomalar va mijozlar bazasini yangi tizimga biz ko'chirib beramiz.",
        },
        {
          q: 'Tizim qancha vaqtda joriy etiladi?',
          a: 'Onlayn ariza va mijoz kabineti bilan birinchi bosqich 2–3 oy; skoring va portfel monitoringi keyingi bosqichda.',
        },
      ],
    },
    cta: {
      h: "Tashkilotingiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada moliya tashkilotingiz uchun qaysi modullar eng katta samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Цифровая система для финансовых организаций",
      description:
        "Для МФО и лизинга: онлайн-заявка, скоринг, кабинет клиента, напоминания об оплате, мониторинг портфеля. 14 идей с эффектом.",
    },
    hero: {
      eyebrow: "Отрасли · Финансы",
      h1: "Цифровая система для финансовых организаций",
      lead: "Решение для МФО, лизинга, страхования и ломбардов: онлайн-заявка и скоринг, кабинет клиента, автоматические напоминания об оплате, мониторинг портфеля и аналитика руководителя. Ниже — 14 конкретных идей с расчётом дохода и экономии.",
      ctaPrimary: "Смотреть идеи",
      proof: ["Онлайн-заявка + скоринг", "Кабинет клиента", "Мониторинг портфеля", "Безопасность и аудиторский след"],
    },
    why: {
      h: "Зачем финансовой организации цифровая система?",
      sub: "Если кредитный портфель ведётся в Excel — просрочка тоже видна с опозданием.",
      stats: [
        { v: "×2", l: "больше заявок — с возможностью онлайн-подачи" },
        { v: "30%", l: "платежей задерживается — без системы напоминаний" },
        { v: "50%", l: "времени операторов уходит на вопросы «какой остаток?»" },
        { v: "×3", l: "медленнее рассмотрение заявки — при бумажном процессе" },
      ],
      source: "Источник: исследования CGAP по цифровым финансам · отраслевая практика",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Какой эффект даёт каждая идея",
      sub: "Система — не просто учётная программа: каждый модуль даёт измеримый результат.",
      effectLabel: "Эффект",
      items: [
        {
          t: "Онлайн-заявка — 24/7",
          d: "Клиент подаёт заявку, не приходя в офис: сумма, срок, документы — всё с телефона.",
          features: [
            "Форма заявки заполняется за 5 минут",
            "Документы загружаются фото",
            "Ориентировочные условия показываются сразу",
            "Статус отслеживается: на рассмотрении → одобрено",
            "Ночная заявка утром уже в очереди",
          ],
          metric: {
            v: "×2",
            l: "поток заявок — с открытием онлайн-канала",
            note: "Клиент без времени на офис раньше был потерянным клиентом",
          },
        },
        {
          t: "Автоматический скоринг — первичная оценка",
          d: "Система сама оценивает заявку по заданным критериям: доход, история, залог. Сотрудник видит только пограничные случаи.",
          features: [
            "Критерии: возраст, доход, долговая нагрузка, история",
            "Автоматическая маркировка: зелёный / жёлтый / красный",
            "Причины отказа фиксируются явно",
            "Время сотрудников — на сложные случаи",
            "Критерии настраивает сама организация",
          ],
          metric: {
            v: "×3",
            l: "быстрее рассмотрение заявок",
            note: "Организация, ответившая быстрее, забирает клиента",
          },
        },
        {
          t: "Кабинет клиента — договор и остаток",
          d: "Договор, график платежей, остаток, дата следующего платежа — в телефоне клиента.",
          features: [
            "Текущий остаток и следующий платёж видны",
            "График платежей по месяцам",
            "PDF-архив договоров и документов",
            "История платежей с квитанциями",
            "Звонки «какой у меня остаток?» исчезают",
          ],
          metric: {
            v: "−50%",
            l: "звонков операторам",
            note: "Время операторов освобождается для новых клиентов",
          },
        },
        {
          t: "Напоминания об оплате — push и SMS",
          d: "За 3 дня, в день платежа и при просрочке — автоматическое напоминание. Большинство просрочек — просто забывчивость.",
          features: [
            "За 3 дня: «До платежа осталось 3 дня»",
            "Краткое напоминание в день платежа",
            "При просрочке: мягкая, затем строгая форма",
            "Ссылка на оплату внутри напоминания",
            "История напоминаний в карточке клиента",
          ],
          metric: {
            v: "−30%",
            l: "просроченных платежей",
            note: "Своевременное напоминание — долг, взысканный без затрат",
          },
        },
        {
          t: "Интеграция онлайн-оплаты",
          d: "Оплата через Payme, Click, Uzum — без очереди в кассу. Платёж сразу ложится в договор.",
          features: [
            "Все платёжные системы в одном окне",
            "Платёж автоматически попадает в договор",
            "Принимается и частичная оплата",
            "Квитанция формируется автоматически",
            "Кассовый отчёт собирается сам",
          ],
          metric: {
            v: "+20%",
            l: "платежей вовремя — когда платить легко",
            note: "Если платить сложно, клиент откладывает",
          },
        },
        {
          t: "KYC — документы онлайн",
          d: "Паспорт, селфи, справка о доходах загружаются онлайн и проверяются по чек-листу.",
          features: [
            "Список документов зависит от продукта",
            "Первичная проверка качества фото",
            "Чек-лист проверки для сотрудника",
            "Недостающий документ — автоматический запрос",
            "Документы в зашифрованном архиве",
          ],
          metric: {
            v: "−60%",
            l: "времени на оформление",
            note: "Договор, закрытый за один визит, — довольный клиент",
          },
        },
        {
          t: "Мониторинг портфеля — контроль NPL",
          d: "Состояние портфеля вживую: текущие, 1–30 дней, 30–90 дней, проблемные. С каждой категорией — отдельная работа.",
          features: [
            "Портфель по категориям просрочки",
            "Процент NPL считается вживую",
            "Проблемные договоры закрепляются за ответственным",
            "Этапы взыскания фиксируются",
            "Тренд: портфель улучшается или ухудшается",
          ],
          metric: {
            v: "−25%",
            l: "доли проблемного портфеля — с ранним вмешательством",
            note: "Просрочка, замеченная до 30 дней, взыскивается в 4 раза легче",
          },
        },
        {
          t: "Автоматический расчёт процентов и пени",
          d: "Аннуитет, дифференцированный график, пени — без ручного счёта, без ошибок.",
          features: [
            "Типы графиков: аннуитет, дифференцированный, гибкий",
            "Пересчёт при досрочном погашении",
            "Правила пени по договору",
            "Каждое изменение остаётся в истории",
            "Клиенту всегда понятная разбивка",
          ],
          metric: {
            v: "±0%",
            l: "ошибок расчёта — с автоматикой",
            note: "Ошибка расчёта — проблема с доверием клиента и регулятором",
          },
        },
        {
          t: "Цепочка согласования — кредитный комитет",
          d: "Заявка движется по заданной цепочке: сотрудник → контролёр → комитет. Каждое решение оставляет след.",
          features: [
            "Уровни согласования в зависимости от суммы",
            "Комментарий и решение на каждом этапе",
            "Кто, когда, почему — аудиторский след",
            "Контроль сроков решения",
            "Удалённое согласование — с телефона",
          ],
          metric: {
            v: "×2",
            l: "быстрее решения — с цифровой цепочкой",
            note: "Аудиторский след — готовый ответ внутреннему контролю и регулятору",
          },
        },
        {
          t: "Telegram-бот — баланс и платежи",
          d: "Клиент спрашивает у бота остаток, узнаёт дату платежа, настраивает напоминания.",
          features: [
            "Остаток и следующий платёж — одной командой",
            "Ссылка на оплату внутри бота",
            "Адреса филиалов и график работы",
            "Сообщения о новых продуктах",
            "Для тех, кто не ставит приложения",
          ],
          metric: {
            v: "−40%",
            l: "обращений за информацией",
            note: "Вопрос, на который ответил бот, — нагрузка, не дошедшая до оператора",
          },
        },
        {
          t: "Сеть филиалов — единая база",
          d: "Все филиалы в одной системе: клиент обслуживается в любом, руководитель видит всё.",
          features: [
            "Единая история клиента независимо от филиала",
            "Сравнение портфеля по филиалам",
            "Касса и документы в разрезе филиалов",
            "Лимиты и полномочия из центра",
            "Открытие нового филиала — одна настройка",
          ],
          metric: {
            v: "+15%",
            l: "эффективность филиалов — со сравнением и контролем",
            note: "Отстающий филиал виден сразу",
          },
        },
        {
          t: "Отчёты регулятору — одной кнопкой",
          d: "Периодические отчёты для ЦБ и налоговой собираются автоматически из данных системы.",
          features: [
            "Шаблоны отчётов в требуемом формате",
            "Выбирается период — отчёт готов",
            "Цифры всегда сходятся с операционной базой",
            "Экспорт: Excel, PDF",
            "Календарь сроков отчётности с напоминаниями",
          ],
          metric: {
            v: "−80%",
            l: "времени на подготовку отчётности",
            note: "Отчёт, собранный вручную, — риск ошибки и штрафа",
          },
        },
        {
          t: "CRM продаж — от лида до договора",
          d: "Каждое обращение из рекламы фиксируется и ведётся до договора.",
          features: [
            "Источник лида: сайт, бот, филиал, рекомендация",
            "Статусы: новый → контакт → заявка → договор",
            "Задача перезвонить по недозвону",
            "Конверсия и стоимость по каналам",
            "Эффективность рекламного бюджета видна",
          ],
          metric: {
            v: "+20%",
            l: "конверсия из лида в договор",
            note: "Реклама без знания каналов — сжигание денег",
          },
        },
        {
          t: "Панель аналитики руководителя",
          d: "Портфель, выдачи, NPL, доход, филиалы — в телефоне в реальном времени.",
          features: [
            "Объём портфеля и динамика роста",
            "Тренд NPL и просрочек",
            "Доход в разрезе продуктов",
            "Рейтинг филиалов",
            "Углубление по каждому показателю",
          ],
          metric: {
            v: "−15%",
            l: "скрытых потерь — при полной видимости",
            note: "Чем раньше видна проблема в портфеле, тем дешевле решение",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "×2", l: "Поток заявок (онлайн-канал)" },
        { v: "−30%", l: "Просроченных платежей" },
        { v: "−25%", l: "Проблемного портфеля" },
        { v: "×3", l: "Скорость рассмотрения заявок" },
        { v: "−50%", l: "Звонков операторам" },
        { v: "−80%", l: "Времени на отчётность" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["veb-ilovalar", "dasturiy-taminot", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Соответствует ли это требованиям регулятора?',
          a: 'Да — аудиторский след, контроль доступа и шаблоны отчётности строятся под требования закона с самого начала; отчёты собираются одной кнопкой.',
        },
        {
          q: 'Перенесутся ли данные из текущей базы?',
          a: 'Да — договоры и базу клиентов из Excel или старой программы переносим в новую систему мы.',
        },
        {
          q: 'Сколько занимает внедрение?',
          a: 'Первый этап с онлайн-заявкой и кабинетом клиента — 2–3 месяца; скоринг и мониторинг портфеля — следующим этапом.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашей организации",
      p: "На бесплатной консультации определим, какие модули дадут вашей организации наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "A Digital System for Financial Organisations",
      description:
        "For MFIs and leasing: online applications, scoring, a client portal, reminders and portfolio monitoring. 14 ideas with effects.",
    },
    hero: {
      eyebrow: "Industries · Finance",
      h1: "A Digital System for Financial Organisations",
      lead: "A solution for MFIs, leasing, insurance and pawnshops: online applications with scoring, a client portal, automatic payment reminders, portfolio monitoring and executive analytics. Below are 14 concrete ideas — each with the math on what it earns and saves.",
      ctaPrimary: "See the ideas",
      proof: ["Online applications + scoring", "Client portal", "Portfolio monitoring", "Security and audit trail"],
    },
    why: {
      h: "Why does a financial organisation need a digital system?",
      sub: "If the loan portfolio lives in Excel, overdue payments are also seen too late.",
      stats: [
        { v: "×2", l: "more applications — with online submission" },
        { v: "30%", l: "of payments arrive late — without a reminder system" },
        { v: "50%", l: "of operator time goes to \"what's my balance?\" questions" },
        { v: "×3", l: "slower application review — with a paper process" },
      ],
      source: "Source: CGAP digital finance research · industry practice",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "The effect of each idea",
      sub: "The system is more than bookkeeping software — every module delivers a measurable result.",
      effectLabel: "Effect",
      items: [
        {
          t: "Online applications — 24/7",
          d: "Clients apply without visiting the office: amount, term, documents — all from a phone.",
          features: [
            "The application form takes 5 minutes",
            "Documents uploaded as photos",
            "Indicative terms shown immediately",
            "Status tracked: under review → approved",
            "A night application is in the queue by morning",
          ],
          metric: {
            v: "×2",
            l: "application flow — once the online channel opens",
            note: "A client with no time for the office used to be a lost client",
          },
        },
        {
          t: "Automatic scoring — the first pass",
          d: "The system grades applications by set criteria: income, history, collateral. Staff only see borderline cases.",
          features: [
            "Criteria: age, income, debt load, history",
            "Automatic green / yellow / red flags",
            "Explicit rejection reasons recorded",
            "Staff time reserved for complex cases",
            "Criteria configured by the organisation itself",
          ],
          metric: {
            v: "×3",
            l: "faster application review",
            note: "The organisation that answers first wins the client",
          },
        },
        {
          t: "A client portal — contract and balance",
          d: "The contract, payment schedule, balance and next due date — on the client's phone.",
          features: [
            "Current balance and next payment visible",
            "The payment schedule by month",
            "A PDF archive of contracts and documents",
            "Payment history with receipts",
            "\"What's my balance?\" calls disappear",
          ],
          metric: {
            v: "−50%",
            l: "fewer calls to operators",
            note: "Operator time is freed for new clients",
          },
        },
        {
          t: "Payment reminders — push and SMS",
          d: "3 days before, on the day, and when overdue — automatic reminders. Most delays are simple forgetfulness.",
          features: [
            "3 days ahead: \"3 days until your payment\"",
            "A short reminder on the due date",
            "When overdue: gentle first, firm later",
            "A payment link inside the reminder",
            "Reminder history on the client card",
          ],
          metric: {
            v: "−30%",
            l: "fewer late payments",
            note: "A timely reminder is debt collected at zero cost",
          },
        },
        {
          t: "Online payment integration",
          d: "Payment via Payme, Click, Uzum — no queue at the till. The payment posts to the contract instantly.",
          features: [
            "All payment systems in one window",
            "Payments post to the contract automatically",
            "Partial payments accepted",
            "Receipts generated automatically",
            "The cash report assembles itself",
          ],
          metric: {
            v: "+20%",
            l: "more on-time payments — when paying is easy",
            note: "When paying is hard, clients postpone",
          },
        },
        {
          t: "KYC — documents online",
          d: "Passport, selfie and income statement uploaded online and reviewed against a checklist.",
          features: [
            "The document list depends on the product",
            "A first-pass photo-quality check",
            "A review checklist for staff",
            "Missing documents requested automatically",
            "Documents in an encrypted archive",
          ],
          metric: {
            v: "−60%",
            l: "less time on processing",
            note: "A contract closed in one visit is a happy client",
          },
        },
        {
          t: "Portfolio monitoring — NPL control",
          d: "The portfolio live: current, 1–30 days, 30–90 days, problem loans. Each bucket handled separately.",
          features: [
            "The portfolio by delinquency bucket",
            "The NPL ratio computed live",
            "Problem contracts assigned to owners",
            "Collection stages recorded",
            "The trend: improving or deteriorating",
          ],
          metric: {
            v: "−25%",
            l: "smaller problem-loan share — with early intervention",
            note: "A delay caught before day 30 is 4× easier to collect",
          },
        },
        {
          t: "Automatic interest and penalty calculation",
          d: "Annuity, straight-line, penalties — no manual math, no errors.",
          features: [
            "Schedule types: annuity, straight-line, flexible",
            "Recalculation on early repayment",
            "Penalty rules per contract",
            "Every change kept in the history",
            "An always-clear breakdown for the client",
          ],
          metric: {
            v: "±0%",
            l: "calculation errors — with automation",
            note: "A calculation error is a problem with trust and the regulator",
          },
        },
        {
          t: "An approval chain — the credit committee",
          d: "Applications move along a defined chain: officer → supervisor → committee. Every decision leaves a trace.",
          features: [
            "Approval levels depending on the amount",
            "A comment and decision at every step",
            "Who, when, why — an audit trail",
            "Decision-deadline control",
            "Remote approval — from a phone",
          ],
          metric: {
            v: "×2",
            l: "faster decisions — with a digital chain",
            note: "The audit trail is a ready answer for internal control and the regulator",
          },
        },
        {
          t: "A Telegram bot — balance and payments",
          d: "Clients ask the bot for their balance, learn the due date and set reminders.",
          features: [
            "Balance and next payment — one command",
            "A payment link inside the bot",
            "Branch addresses and opening hours",
            "News about new products",
            "For those who won't install an app",
          ],
          metric: {
            v: "−40%",
            l: "fewer information requests",
            note: "A question the bot answers never reaches an operator",
          },
        },
        {
          t: "A branch network — one database",
          d: "All branches in one system: clients served at any branch, the director sees everything.",
          features: [
            "One client history regardless of branch",
            "Portfolio compared across branches",
            "Cash and documents per branch",
            "Limits and authority set centrally",
            "Opening a new branch is one configuration",
          ],
          metric: {
            v: "+15%",
            l: "branch efficiency — with comparison and oversight",
            note: "The lagging branch is visible at once",
          },
        },
        {
          t: "Regulatory reports — in one click",
          d: "Periodic reports for the central bank and tax authorities assemble automatically from system data.",
          features: [
            "Report templates in the required format",
            "Pick the period — the report is ready",
            "Numbers always match the operational base",
            "Export: Excel, PDF",
            "A reporting calendar with reminders",
          ],
          metric: {
            v: "−80%",
            l: "less time preparing reports",
            note: "A hand-built report risks errors and fines",
          },
        },
        {
          t: "Sales CRM — from lead to contract",
          d: "Every enquiry from advertising is logged and tracked to a contract.",
          features: [
            "Lead source: site, bot, branch, referral",
            "Statuses: new → contacted → application → contract",
            "A callback task for unanswered leads",
            "Conversion and cost per channel",
            "Advertising ROI made visible",
          ],
          metric: {
            v: "+20%",
            l: "lead-to-contract conversion",
            note: "Advertising without channel data is burning money",
          },
        },
        {
          t: "An executive analytics panel",
          d: "Portfolio, disbursements, NPL, revenue, branches — on a phone in real time.",
          features: [
            "Portfolio size and growth dynamics",
            "NPL and delinquency trends",
            "Revenue per product",
            "A branch ranking",
            "Drill-down on every metric",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden losses — with full visibility",
            note: "The earlier a portfolio problem is seen, the cheaper the fix",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "×2", l: "Application flow (online channel)" },
        { v: "−30%", l: "Late payments" },
        { v: "−25%", l: "Problem portfolio" },
        { v: "×3", l: "Application review speed" },
        { v: "−50%", l: "Calls to operators" },
        { v: "−80%", l: "Reporting time" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["veb-ilovalar", "dasturiy-taminot", "telegram-botlar", "biznes-avtomatlashtirish"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'Does it meet regulatory requirements?',
          a: 'Yes — the audit trail, access control and report templates are built to legal requirements from day one; reports assemble in one click.',
        },
        {
          q: 'Will data migrate from our current base?',
          a: 'Yes — we migrate contracts and the client base from Excel or your old software ourselves.',
        },
        {
          q: 'How long does implementation take?',
          a: 'The first stage with online applications and the client portal takes 2–3 months; scoring and portfolio monitoring follow.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your organisation",
      p: "In a free consultation we'll identify which modules will give your organisation the biggest effect, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
