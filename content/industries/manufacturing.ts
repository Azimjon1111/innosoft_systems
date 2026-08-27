import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Ishlab chiqarish uchun raqamli tizimlar — soha sahifasi, restoranlar qolipida */
export const MANUFACTURING: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Ishlab chiqarish uchun ERP va avtomatlashtirish",
      description:
        "Zavod uchun raqamli tizim: ombor hisobi, ishlab chiqarish rejasi, sifat nazorati, tannarx va rahbar paneli. 14 ta g'oya samarasi bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Ishlab chiqarish",
      h1: "Ishlab chiqarish uchun raqamli tizimlar",
      lead: "Excel va daftar o'rniga yagona tizim: ombor real vaqtda, ishlab chiqarish rejasi, sifat nazorati, avtomatik tannarx va rahbar uchun jonli panel. Quyida 14 ta aniq g'oya — har biri qancha tejashi va qancha keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["ERP va ombor hisobi", "Shtrix-kod / QR bilan", "1C bilan integratsiya", "Rahbar uchun mobil panel"],
    },
    why: {
      h: "Nega ishlab chiqarishga raqamli tizim kerak?",
      sub: "Sotuv Excel'da, ombor daftarda, hisob 1C'da bo'lsa — raqamlar hech qachon mos kelmaydi.",
      stats: [
        { v: "30%", l: "Ish vaqti qo'lda hisobot yig'ishga ketadi — tizimsiz korxonalarda" },
        { v: "8–12%", l: "Ombordagi yo'qotish va nomuvofiqlik — qo'lda hisob yuritilganda" },
        { v: "×2", l: "Buyurtma bajarish sikli sekinlashadi — bo'limlar kelishmaganda" },
        { v: "20%", l: "Tannarx xatosi — kalkulyatsiya qo'lda qilinganda" },
      ],
      source: "Manba: Deloitte Smart Manufacturing · APQC benchmark tadqiqotlari",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday samara beradi",
      sub: "Tizim shunchaki dastur emas — quyidagi modullarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Samara",
      items: [
        {
          t: "Ombor hisobi — real vaqtda",
          d: "Xomashyo va tayyor mahsulot shtrix-kod/QR bilan kirim-chiqim qilinadi. Qoldiq har soniyada aniq.",
          features: [
            "Kirim, chiqim, ko'chirish — skaner bilan bir soniyada",
            "Qoldiq real vaqtda, barcha omborlar kesimida",
            "Minimal zaxira chegarasi — avtomatik ogohlantirish",
            "Partiya va yaroqlilik muddati kuzatuvi",
            "Inventarizatsiya kunlar emas, soatlar ichida",
          ],
          metric: {
            v: "−90%",
            l: "inventarizatsiya xatolari kamayishi — skaner hisobi bilan",
            note: "Ombordagi 8–12% yo'qotish asosan hisob xatosidan kelib chiqadi",
          },
        },
        {
          t: "Ishlab chiqarish rejasi (MRP)",
          d: "Buyurtmalar asosida tizim qancha xomashyo, qachon kerakligini o'zi hisoblaydi.",
          features: [
            "Buyurtma kirdi — xomashyo ehtiyoji avtomatik hisoblanadi",
            "Yetishmaydigan pozitsiyalar bo'yicha xarid rejasi",
            "Sex yuklamasi kunlar bo'yicha rejalashtiriladi",
            "Muddatlar mijoz buyurtmasiga bog'lanadi",
            "Reja o'zgarsa — butun zanjir qayta hisoblanadi",
          ],
          metric: {
            v: "−40%",
            l: "xomashyo yetishmasligi sabab to'xtashlar kamayishi",
            note: "1 kun to'xtagan liniya = ish haqi + ijaraning bekor ketishi",
          },
        },
        {
          t: "Buyurtmani boshidan oxirigacha kuzatish",
          d: "Har buyurtma holati ko'rinadi: qabul → ishlab chiqarish → sifat nazorati → omborda → yetkazildi.",
          features: [
            "Har buyurtma uchun bosqichma-bosqich status",
            "Mijozga avtomatik xabar: «buyurtmangiz tayyor»",
            "Kechikish xavfi oldindan ko'rinadi",
            "Menejer «qayerda turibdi?» deb sex aylanmaydi",
            "Bajarilish muddati statistikasi yig'iladi",
          ],
          metric: {
            v: "−30%",
            l: "muddat buzilishlari kamayishi — jarayon ko'rinadigan bo'lganda",
            note: "O'z vaqtida topshirilgan buyurtma = qaytadigan mijoz",
          },
        },
        {
          t: "Uskunalar va texnik xizmat (TX) rejasi",
          d: "Har stanokning TX jadvali, ehtiyot qismlar va ta'mirlash tarixi bitta tizimda.",
          features: [
            "Har uskunaning pasporti va TX kalendari",
            "Motoresurs bo'yicha avtomatik TX eslatmasi",
            "Ehtiyot qismlar zaxirasi nazorati",
            "Nosozlik jurnali: sabab, muddat, xarajat",
            "Qaysi uskuna ko'p to'xtayotgani ko'rinadi",
          ],
          metric: {
            v: "−25%",
            l: "rejadan tashqari to'xtashlar kamayishi",
            note: "Rejali TX avariyaviy ta'mirdan 3–5 barobar arzon",
          },
        },
        {
          t: "Smena va ish haqi hisobi",
          d: "Kim qachon keldi, qancha mahsulot berdi — tabel va ishbay hisob avtomatik yig'iladi.",
          features: [
            "Smena davomiyligi va kelmaganlar avtomatik qayd",
            "Ishbay: har ishchi bergan hajm tizimda",
            "Brak ayirmalari qoidaga ko'ra hisoblanadi",
            "Oylik hisob-kitob bir tugmada",
            "Sex bo'yicha unumdorlik taqqoslanadi",
          ],
          metric: {
            v: "−80%",
            l: "oylik hisob-kitob vaqti qisqarishi",
            note: "Buxgalter 3 kunlik ishni 2 soatda yakunlaydi",
          },
        },
        {
          t: "Sifat nazorati (QC) moduli",
          d: "Har partiya belgilangan checklist bo'yicha tekshiriladi. Brak sababi bilan qayd etiladi.",
          features: [
            "Bosqichlar bo'yicha QC checklistlar",
            "Brak: sabab, smena, mas'ul — hammasi yoziladi",
            "Partiya kuzatuvi: muammo qaysi partiyadan chiqqani aniq",
            "Rasm biriktirish — dalil bilan",
            "Brak sabablari bo'yicha Pareto tahlili",
          ],
          metric: {
            v: "−20%",
            l: "brak darajasi kamayishi — sabablar ko'ringanda",
            note: "Brakning asosiy sababi topilsa, u tizimli yo'qotiladi",
          },
        },
        {
          t: "Avtomatik tannarx kalkulyatsiyasi",
          d: "Xomashyo, ish haqi, energiya, amortizatsiya — har mahsulot tannarxi real ma'lumotdan hisoblanadi.",
          features: [
            "Retsept/spetsifikatsiya bo'yicha xomashyo sarfi",
            "Ish haqi va qo'shimcha xarajatlar taqsimoti",
            "Narx o'zgarsa tannarx avtomatik yangilanadi",
            "Rejadagi va haqiqiy tannarx taqqoslanadi",
            "Qaysi mahsulot zarar keltirayotgani ko'rinadi",
          ],
          metric: {
            v: "±2%",
            l: "tannarx aniqligi — 20% xato o'rniga",
            note: "Noto'g'ri tannarx = noto'g'ri narx = yashirin zarar",
          },
        },
        {
          t: "Sotuv bo'limi bilan yagona zanjir",
          d: "Sotuv CRM'i ishlab chiqarish bilan bog'lanadi: menejer omborda nima borligini va muddatni darhol ko'radi.",
          features: [
            "Menejer qoldiq va ishlab chiqarish muddatini jonli ko'radi",
            "Tijoriy taklif tizimdan bir necha daqiqada",
            "Buyurtma tasdiqlangach avtomatik rejaga tushadi",
            "Mijoz tarixi: narxlar, hajmlar, qarzdorlik",
            "«Omborda bor deb sotib, yo'q chiqishi» tugaydi",
          ],
          metric: {
            v: "×3",
            l: "tijoriy taklif tayyorlash tezligi",
            note: "Birinchi javob bergan yetkazib beruvchi ko'proq yutadi",
          },
        },
        {
          t: "Yetkazib beruvchilar va xarid moduli",
          d: "Xarid so'rovlari, narx taqqoslash va yetkazib beruvchi reytingi — tartibli jarayonga aylanadi.",
          features: [
            "Xarid so'rovi → takliflar → tanlov — bitta oqim",
            "Yetkazib beruvchilar narxi tarixiy taqqoslanadi",
            "Kechikish va sifat bo'yicha reyting",
            "Shartnoma va to'lov muddatlari nazorati",
            "Xarid tarixi bo'yicha eng yaxshi narx ko'rinadi",
          ],
          metric: {
            v: "−10%",
            l: "xarid xarajatlari kamayishi — taqqoslash bilan",
            note: "Yillik xaridning 10% = katta summa",
          },
        },
        {
          t: "KPI dashboard — sex va liniyalar",
          d: "Ishlab chiqarilgan hajm, unumdorlik, brak, to'xtashlar — jonli ekranda, sex kesimida.",
          features: [
            "Kunlik reja/fakt har liniya bo'yicha",
            "Unumdorlik smenalar kesimida taqqoslanadi",
            "To'xtash sabablari ro'yxati va davomiyligi",
            "Sexdagi katta ekranga chiqarish mumkin",
            "Trend: o'sish yoki pasayish darhol ko'rinadi",
          ],
          metric: {
            v: "+15%",
            l: "unumdorlik o'sishi — ko'rsatkichlar oshkor bo'lganda",
            note: "O'lchanadigan narsa boshqariladi — Deming printsipi",
          },
        },
        {
          t: "Telegram-bot ogohlantirishlari",
          d: "Muhim hodisa — mas'ulga darhol: liniya to'xtadi, zaxira tugayapti, buyurtma kechikish xavfida.",
          features: [
            "Liniya to'xtadi — sex boshlig'iga zudlik bilan xabar",
            "Minimal zaxiradan tushdi — ta'minotchiga signal",
            "Buyurtma muddati xavf ostida — menejerga",
            "Kunlik qisqa svodka rahbarga ertalab",
            "Qo'shimcha ilova o'rnatish shart emas",
          ],
          metric: {
            v: "×4",
            l: "hodisaga javob tezligi — darhol xabar bilan",
            note: "1 soat oldin bilingan muammo 10 barobar arzon yechiladi",
          },
        },
        {
          t: "Elektron hujjat aylanmasi",
          d: "Invoys, TTN, dalolatnoma, ichki talabnomalar — tizimda yaratiladi va tasdiqlanadi.",
          features: [
            "Hujjatlar shablondan bir bosishda",
            "Tasdiqlash zanjiri: kim, qachon, nima uchun",
            "Buyurtma bilan bog'langan hujjatlar paketi",
            "Qidiruv: istalgan hujjat soniyalarda topiladi",
            "Arxiv — qog'oz papkalarsiz",
          ],
          metric: {
            v: "−90%",
            l: "qog'oz hujjat aylanmasi kamayishi",
            note: "Yo'qolgan TTN va imzo kutish — endi muammo emas",
          },
        },
        {
          t: "1C va soliq tizimlari bilan integratsiya",
          d: "Ma'lumot ikki marta kiritilmaydi: tizim 1C, bank va elektron faktura bilan almashadi.",
          features: [
            "Kirim-chiqim hujjatlari 1C'ga avtomatik",
            "Elektron faktura (didox va sh.k.) integratsiyasi",
            "Bank ko'chirmasi bilan solishtirish",
            "Buxgalteriya bilan raqamlar doim mos",
            "Ikkilangan kiritish xatolari yo'qoladi",
          ],
          metric: {
            v: "−60%",
            l: "buxgalteriya bilan kelishmovchiliklar kamayishi",
            note: "Oy yopilishi 10 kundan 2–3 kunga tushadi",
          },
        },
        {
          t: "Rahbar uchun mobil panel",
          d: "Daromad, ishlab chiqarish hajmi, ombor qiymati, qarzdorlik — telefonda, istalgan joydan.",
          features: [
            "Asosiy raqamlar bitta ekranda",
            "Kunlik/oylik dinamika grafiklari",
            "Debitorka va kreditorka holati",
            "Har bo'lim bo'yicha chuqurlashish mumkin",
            "Safarda ham korxona nazorat ostida",
          ],
          metric: {
            v: "−15%",
            l: "yashirin xarajatlar kamayishi — to'liq ko'rinish bilan",
            note: "Rahbar ko'rmagan joyda pul yo'qoladi",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "−90%", l: "Ombor hisobi xatolari" },
        { v: "−40%", l: "Xomashyo sabab to'xtashlar" },
        { v: "+15%", l: "Unumdorlik (KPI oshkorligi)" },
        { v: "±2%", l: "Tannarx aniqligi" },
        { v: "−80%", l: "Oylik hisob-kitob vaqti" },
        { v: "−15%", l: "Yashirin xarajatlar" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["erp-tizimlar", "biznes-avtomatlashtirish", "dasturiy-taminot", "veb-ilovalar"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["serkon-east", "suvmash-jsc", "grandpharm"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: "Joriy etish ishlab chiqarishni to'xtatib qo'ymaydimi?",
          a: "Yo'q — tizim modul bo'yicha, mavjud jarayon bilan parallel joriy etiladi. Avval ombor, keyin reja, so'ng qolganlari.",
        },
        {
          q: '1C bilan integratsiya bormi?',
          a: "Ha, kirim-chiqim hujjatlari va to'lovlar 1C bilan avtomatik almashinadi, elektron faktura (didox) ham ulanadi.",
        },
        {
          q: "Ishchilar tizimga o'rganisha oladimi?",
          a: "Interfeys skaner va bir tugmali amallarga qurilgan. Ombor xodimi yarim kunda, sex boshlig'i bir kunda o'rganadi — o'qitish bizdan.",
        },
      ],
    },
    cta: {
      h: "Korxonangiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada ishlab chiqarishingiz uchun qaysi modullar eng katta samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "ERP и автоматизация производства",
      description:
        "Цифровая система для завода: склад, план производства, контроль качества, себестоимость и панель руководителя. 14 идей с эффектом.",
    },
    hero: {
      eyebrow: "Отрасли · Производство",
      h1: "Цифровые системы для производства",
      lead: "Вместо Excel и тетрадей — единая система: склад в реальном времени, производственный план, контроль качества, автоматическая себестоимость и живая панель для руководителя. Ниже — 14 конкретных идей с расчётом экономии и дохода.",
      ctaPrimary: "Смотреть идеи",
      proof: ["ERP и складской учёт", "Штрих-код / QR", "Интеграция с 1С", "Мобильная панель руководителя"],
    },
    why: {
      h: "Зачем производству цифровая система?",
      sub: "Когда продажи в Excel, склад в тетради, а учёт в 1С — цифры не сходятся никогда.",
      stats: [
        { v: "30%", l: "рабочего времени уходит на ручные отчёты — без системы" },
        { v: "8–12%", l: "потери и расхождения на складе — при ручном учёте" },
        { v: "×2", l: "медленнее цикл заказа — когда отделы не согласованы" },
        { v: "20%", l: "ошибка себестоимости — при ручной калькуляции" },
      ],
      source: "Источник: Deloitte Smart Manufacturing · бенчмарки APQC",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Какой эффект даёт каждая идея",
      sub: "Система — не просто программа: каждый модуль даёт измеримый результат.",
      effectLabel: "Эффект",
      items: [
        {
          t: "Складской учёт — в реальном времени",
          d: "Сырьё и готовая продукция приходуются по штрих-коду/QR. Остаток точен в любую секунду.",
          features: [
            "Приход, расход, перемещение — сканером за секунду",
            "Остатки в реальном времени по всем складам",
            "Порог минимального запаса — автоматическое предупреждение",
            "Партионный учёт и сроки годности",
            "Инвентаризация за часы, а не дни",
          ],
          metric: {
            v: "−90%",
            l: "ошибок инвентаризации — со сканерным учётом",
            note: "8–12% складских потерь — в основном ошибки учёта",
          },
        },
        {
          t: "Производственный план (MRP)",
          d: "По заказам система сама считает, сколько сырья и когда потребуется.",
          features: [
            "Заказ пришёл — потребность в сырье считается автоматически",
            "План закупок по дефицитным позициям",
            "Загрузка цехов планируется по дням",
            "Сроки привязаны к заказу клиента",
            "Изменился план — пересчитывается вся цепочка",
          ],
          metric: {
            v: "−40%",
            l: "простоев из-за нехватки сырья",
            note: "1 день простоя линии = зарплата + аренда впустую",
          },
        },
        {
          t: "Заказ под контролем от и до",
          d: "Статус каждого заказа виден: принят → производство → ОТК → на складе → отгружен.",
          features: [
            "Пошаговый статус по каждому заказу",
            "Клиенту автоматическое уведомление: «заказ готов»",
            "Риск задержки виден заранее",
            "Менеджер не ходит по цеху с вопросом «где заказ?»",
            "Копится статистика сроков исполнения",
          ],
          metric: {
            v: "−30%",
            l: "срывов сроков — когда процесс прозрачен",
            note: "Заказ, сданный вовремя, — возвращающийся клиент",
          },
        },
        {
          t: "Оборудование и план ТО",
          d: "График ТО каждого станка, запчасти и история ремонтов — в одной системе.",
          features: [
            "Паспорт и календарь ТО каждой единицы",
            "Автонапоминание о ТО по моторесурсу",
            "Контроль запаса запчастей",
            "Журнал неисправностей: причина, срок, стоимость",
            "Видно, какой станок простаивает чаще",
          ],
          metric: {
            v: "−25%",
            l: "внеплановых остановок",
            note: "Плановое ТО в 3–5 раз дешевле аварийного ремонта",
          },
        },
        {
          t: "Смены и расчёт зарплаты",
          d: "Кто когда пришёл, сколько выработал — табель и сдельный расчёт собираются автоматически.",
          features: [
            "Продолжительность смен и неявки фиксируются сами",
            "Сдельщина: выработка каждого рабочего в системе",
            "Вычеты за брак считаются по правилам",
            "Месячный расчёт одной кнопкой",
            "Сравнение производительности по цехам",
          ],
          metric: {
            v: "−80%",
            l: "времени на расчёт зарплаты",
            note: "Бухгалтер закрывает 3-дневную работу за 2 часа",
          },
        },
        {
          t: "Модуль контроля качества (ОТК)",
          d: "Каждая партия проверяется по чек-листу. Брак фиксируется с причиной.",
          features: [
            "Чек-листы ОТК по этапам",
            "Брак: причина, смена, ответственный — всё записано",
            "Прослеживаемость партий: откуда пошла проблема",
            "Фотофиксация — с доказательством",
            "Парето-анализ причин брака",
          ],
          metric: {
            v: "−20%",
            l: "уровня брака — когда причины видны",
            note: "Найденная главная причина брака устраняется системно",
          },
        },
        {
          t: "Автоматическая калькуляция себестоимости",
          d: "Сырьё, зарплата, энергия, амортизация — себестоимость каждого изделия из реальных данных.",
          features: [
            "Расход сырья по рецептуре/спецификации",
            "Распределение зарплаты и накладных",
            "Изменилась цена — себестоимость пересчиталась",
            "Сравнение плановой и фактической себестоимости",
            "Видно, какой продукт приносит убыток",
          ],
          metric: {
            v: "±2%",
            l: "точность себестоимости — вместо 20% ошибки",
            note: "Неверная себестоимость = неверная цена = скрытый убыток",
          },
        },
        {
          t: "Единая цепочка с отделом продаж",
          d: "CRM продаж связана с производством: менеджер сразу видит остатки и сроки.",
          features: [
            "Менеджер видит остатки и сроки производства вживую",
            "Коммерческое предложение из системы за минуты",
            "Подтверждённый заказ автоматически падает в план",
            "История клиента: цены, объёмы, задолженность",
            "«Продали то, чего нет на складе» — исключено",
          ],
          metric: {
            v: "×3",
            l: "быстрее подготовка коммерческого предложения",
            note: "Чаще выигрывает тот, кто ответил первым",
          },
        },
        {
          t: "Поставщики и модуль закупок",
          d: "Заявки на закупку, сравнение цен и рейтинг поставщиков — упорядоченный процесс.",
          features: [
            "Заявка → предложения → выбор — один поток",
            "Историческое сравнение цен поставщиков",
            "Рейтинг по срывам сроков и качеству",
            "Контроль договоров и сроков оплаты",
            "Лучшая цена видна по истории закупок",
          ],
          metric: {
            v: "−10%",
            l: "затрат на закупки — за счёт сравнения",
            note: "10% годовых закупок — крупная сумма",
          },
        },
        {
          t: "KPI-дашборд — цеха и линии",
          d: "Объём выпуска, производительность, брак, простои — на живом экране в разрезе цехов.",
          features: [
            "План/факт дня по каждой линии",
            "Сравнение производительности по сменам",
            "Причины и длительность простоев",
            "Можно вывести на большой экран в цехе",
            "Тренд роста или спада виден сразу",
          ],
          metric: {
            v: "+15%",
            l: "рост производительности — когда показатели открыты",
            note: "Управляется то, что измеряется — принцип Деминга",
          },
        },
        {
          t: "Telegram-бот уведомлений",
          d: "Важное событие — ответственному мгновенно: линия встала, запас заканчивается, заказ под угрозой.",
          features: [
            "Линия встала — начальнику цеха немедленно",
            "Запас ниже минимума — сигнал снабженцу",
            "Срок заказа под угрозой — менеджеру",
            "Короткая утренняя сводка руководителю",
            "Ставить отдельное приложение не нужно",
          ],
          metric: {
            v: "×4",
            l: "быстрее реакция на инциденты",
            note: "Проблема, замеченная на час раньше, решается в 10 раз дешевле",
          },
        },
        {
          t: "Электронный документооборот",
          d: "Счета, ТТН, акты, внутренние заявки — создаются и согласуются в системе.",
          features: [
            "Документы из шаблона в один клик",
            "Цепочка согласования: кто, когда, почему",
            "Пакет документов привязан к заказу",
            "Поиск: любой документ за секунды",
            "Архив без бумажных папок",
          ],
          metric: {
            v: "−90%",
            l: "бумажного документооборота",
            note: "Потерянные ТТН и ожидание подписи — больше не проблема",
          },
        },
        {
          t: "Интеграция с 1С и налоговыми сервисами",
          d: "Данные не вводятся дважды: система обменивается с 1С, банком и электронными фактурами.",
          features: [
            "Приходно-расходные документы в 1С автоматически",
            "Интеграция с электронными фактурами (didox и др.)",
            "Сверка с банковской выпиской",
            "Цифры с бухгалтерией всегда сходятся",
            "Ошибки двойного ввода исчезают",
          ],
          metric: {
            v: "−60%",
            l: "расхождений с бухгалтерией",
            note: "Закрытие месяца — с 10 дней до 2–3",
          },
        },
        {
          t: "Мобильная панель руководителя",
          d: "Выручка, объём выпуска, стоимость склада, задолженность — в телефоне, из любой точки.",
          features: [
            "Ключевые цифры на одном экране",
            "Графики динамики по дням и месяцам",
            "Состояние дебиторки и кредиторки",
            "Углубление по каждому отделу",
            "Предприятие под контролем даже в командировке",
          ],
          metric: {
            v: "−15%",
            l: "скрытых расходов — при полной видимости",
            note: "Деньги теряются там, куда руководитель не смотрит",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "−90%", l: "Ошибок складского учёта" },
        { v: "−40%", l: "Простоев из-за сырья" },
        { v: "+15%", l: "Производительность (открытые KPI)" },
        { v: "±2%", l: "Точность себестоимости" },
        { v: "−80%", l: "Времени на расчёт зарплаты" },
        { v: "−15%", l: "Скрытых расходов" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["erp-tizimlar", "biznes-avtomatlashtirish", "dasturiy-taminot", "veb-ilovalar"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["serkon-east", "suvmash-jsc", "grandpharm"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Не остановит ли внедрение производство?',
          a: 'Нет — система внедряется помодульно, параллельно текущим процессам. Сначала склад, затем план, потом остальное.',
        },
        {
          q: 'Есть ли интеграция с 1С?',
          a: 'Да, приходно-расходные документы и платежи обмениваются с 1С автоматически, подключаются и электронные фактуры (didox).',
        },
        {
          q: 'Освоят ли систему рабочие?',
          a: 'Интерфейс построен на сканере и действиях в одну кнопку. Кладовщик осваивается за полдня, начальник цеха — за день; обучение с нас.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашего предприятия",
      p: "На бесплатной консультации определим, какие модули дадут вашему производству наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "ERP and Manufacturing Automation",
      description:
        "A digital system for factories: inventory, production planning, QC, costing and an executive panel. 14 ideas with their effects.",
    },
    hero: {
      eyebrow: "Industries · Manufacturing",
      h1: "Digital Systems for Manufacturing",
      lead: "One system instead of Excel and notebooks: real-time inventory, a production plan, quality control, automated costing and a live panel for the director. Below are 14 concrete ideas — each with the math on what it saves and earns.",
      ctaPrimary: "See the ideas",
      proof: ["ERP and inventory", "Barcode / QR based", "1C integration", "Mobile executive panel"],
    },
    why: {
      h: "Why does a factory need a digital system?",
      sub: "When sales live in Excel, the warehouse in a notebook and accounting in 1C — the numbers never match.",
      stats: [
        { v: "30%", l: "of working time goes into manual reports — without a system" },
        { v: "8–12%", l: "warehouse losses and discrepancies — with manual records" },
        { v: "×2", l: "slower order cycle — when departments aren't in sync" },
        { v: "20%", l: "costing error — when calculated by hand" },
      ],
      source: "Source: Deloitte Smart Manufacturing · APQC benchmarks",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "The effect of each idea",
      sub: "The system is more than software — every module delivers a measurable result.",
      effectLabel: "Effect",
      items: [
        {
          t: "Real-time inventory",
          d: "Raw materials and finished goods move via barcode/QR. The balance is exact at any second.",
          features: [
            "Receipt, issue, transfer — one second with a scanner",
            "Live balances across all warehouses",
            "Minimum-stock thresholds with automatic alerts",
            "Batch tracking and expiry dates",
            "Stocktaking in hours, not days",
          ],
          metric: {
            v: "−90%",
            l: "fewer stocktaking errors — with scanner-based records",
            note: "8–12% of warehouse losses are mostly record-keeping errors",
          },
        },
        {
          t: "Production planning (MRP)",
          d: "From incoming orders the system calculates how much raw material is needed, and when.",
          features: [
            "An order arrives — material demand is computed automatically",
            "A purchasing plan for shortage items",
            "Workshop load planned by day",
            "Deadlines tied to the customer order",
            "If the plan changes, the whole chain recalculates",
          ],
          metric: {
            v: "−40%",
            l: "fewer stoppages caused by missing materials",
            note: "1 day of a stopped line = wages + rent spent for nothing",
          },
        },
        {
          t: "Order tracking end to end",
          d: "Every order's status is visible: accepted → production → QC → in stock → shipped.",
          features: [
            "Step-by-step status per order",
            "An automatic message to the customer: \"your order is ready\"",
            "Delay risk visible in advance",
            "No more walking the floor asking \"where is it?\"",
            "Lead-time statistics accumulate",
          ],
          metric: {
            v: "−30%",
            l: "fewer missed deadlines — once the process is visible",
            note: "An order delivered on time is a returning customer",
          },
        },
        {
          t: "Equipment and maintenance planning",
          d: "Each machine's maintenance schedule, spare parts and repair history in one system.",
          features: [
            "A passport and maintenance calendar per machine",
            "Automatic maintenance reminders by running hours",
            "Spare-parts stock control",
            "A fault log: cause, duration, cost",
            "It's clear which machine stops most often",
          ],
          metric: {
            v: "−25%",
            l: "fewer unplanned stoppages",
            note: "Planned maintenance is 3–5× cheaper than emergency repair",
          },
        },
        {
          t: "Shifts and payroll calculation",
          d: "Who came when and how much they produced — timesheets and piece-rate pay assemble automatically.",
          features: [
            "Shift length and absences recorded automatically",
            "Piece rates: each worker's output in the system",
            "Defect deductions computed by rule",
            "The monthly calculation in one click",
            "Productivity compared across workshops",
          ],
          metric: {
            v: "−80%",
            l: "less time spent on payroll",
            note: "The accountant closes 3 days of work in 2 hours",
          },
        },
        {
          t: "Quality control (QC) module",
          d: "Every batch is checked against a defined checklist. Defects are logged with their cause.",
          features: [
            "QC checklists per stage",
            "Defects: cause, shift, responsible — all recorded",
            "Batch traceability: where the problem started",
            "Photo evidence attached",
            "Pareto analysis of defect causes",
          ],
          metric: {
            v: "−20%",
            l: "lower defect rate — once causes are visible",
            note: "Find the main cause of defects and it can be removed systematically",
          },
        },
        {
          t: "Automated cost calculation",
          d: "Materials, wages, energy, depreciation — each product's cost computed from real data.",
          features: [
            "Material usage by recipe/specification",
            "Allocation of wages and overheads",
            "Prices change — costs recalculate automatically",
            "Planned vs actual cost compared",
            "Loss-making products become visible",
          ],
          metric: {
            v: "±2%",
            l: "costing accuracy — instead of a 20% error",
            note: "Wrong cost = wrong price = hidden loss",
          },
        },
        {
          t: "One chain with the sales team",
          d: "The sales CRM connects to production: managers instantly see stock and lead times.",
          features: [
            "Managers see live stock and production timelines",
            "A commercial proposal from the system in minutes",
            "A confirmed order drops straight into the plan",
            "Customer history: prices, volumes, receivables",
            "\"Sold what wasn't in stock\" — eliminated",
          ],
          metric: {
            v: "×3",
            l: "faster preparation of commercial proposals",
            note: "The supplier who answers first usually wins",
          },
        },
        {
          t: "Suppliers and purchasing module",
          d: "Purchase requests, price comparison and supplier ratings become an orderly process.",
          features: [
            "Request → offers → selection — one flow",
            "Historical price comparison per supplier",
            "Ratings by delays and quality",
            "Contract and payment-term control",
            "The best price visible from purchase history",
          ],
          metric: {
            v: "−10%",
            l: "lower purchasing costs — through comparison",
            note: "10% of annual purchasing is serious money",
          },
        },
        {
          t: "KPI dashboards — workshops and lines",
          d: "Output, productivity, defects, downtime — on a live screen, per workshop.",
          features: [
            "Daily plan vs actual per line",
            "Productivity compared across shifts",
            "Downtime causes and durations",
            "Can be shown on a big screen in the workshop",
            "Growth or decline trends visible at once",
          ],
          metric: {
            v: "+15%",
            l: "productivity gain — when the numbers are public",
            note: "What gets measured gets managed — Deming's principle",
          },
        },
        {
          t: "Telegram bot alerts",
          d: "Critical events reach the right person instantly: a stopped line, low stock, an order at risk.",
          features: [
            "Line stopped — the shop chief notified immediately",
            "Stock below minimum — a signal to procurement",
            "Order deadline at risk — to the manager",
            "A short morning summary for the director",
            "No extra app to install",
          ],
          metric: {
            v: "×4",
            l: "faster incident response",
            note: "A problem caught an hour earlier costs 10× less to fix",
          },
        },
        {
          t: "Electronic document flow",
          d: "Invoices, waybills, acts and internal requests are created and approved inside the system.",
          features: [
            "Documents from templates in one click",
            "An approval chain: who, when, why",
            "A document package tied to each order",
            "Search: any document in seconds",
            "An archive without paper folders",
          ],
          metric: {
            v: "−90%",
            l: "less paper document flow",
            note: "Lost waybills and waiting for signatures — no longer a problem",
          },
        },
        {
          t: "Integration with 1C and tax services",
          d: "No double entry: the system exchanges data with 1C, the bank and e-invoicing.",
          features: [
            "Receipt/issue documents flow into 1C automatically",
            "E-invoice integration (didox and others)",
            "Reconciliation against bank statements",
            "Numbers always match accounting",
            "Double-entry errors disappear",
          ],
          metric: {
            v: "−60%",
            l: "fewer discrepancies with accounting",
            note: "Month-end close drops from 10 days to 2–3",
          },
        },
        {
          t: "A mobile panel for the director",
          d: "Revenue, output volume, inventory value, receivables — on a phone, from anywhere.",
          features: [
            "The key numbers on a single screen",
            "Daily and monthly trend charts",
            "Receivables and payables status",
            "Drill-down into every department",
            "The company under control even while travelling",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden costs — with full visibility",
            note: "Money leaks where the director isn't looking",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "−90%", l: "Inventory record errors" },
        { v: "−40%", l: "Material-related stoppages" },
        { v: "+15%", l: "Productivity (open KPIs)" },
        { v: "±2%", l: "Costing accuracy" },
        { v: "−80%", l: "Payroll calculation time" },
        { v: "−15%", l: "Hidden costs" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["erp-tizimlar", "biznes-avtomatlashtirish", "dasturiy-taminot", "veb-ilovalar"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["serkon-east", "suvmash-jsc", "grandpharm"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'Will implementation stop production?',
          a: 'No — the system rolls out module by module alongside current processes. Inventory first, then planning, then the rest.',
        },
        {
          q: 'Is there 1C integration?',
          a: 'Yes — receipts, issues and payments exchange with 1C automatically, and e-invoicing (didox) connects too.',
        },
        {
          q: 'Will shop-floor workers manage it?',
          a: 'The interface is built around scanners and one-tap actions. A storekeeper learns it in half a day, a shop chief in a day — training is on us.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your plant",
      p: "In a free consultation we'll identify which modules will give your production the biggest effect, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
