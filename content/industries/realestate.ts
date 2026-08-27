import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Ko'chmas mulk — agentlik va quruvchilar uchun raqamli tizim */
export const REALESTATE: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Ko'chmas mulk uchun raqamli tizim",
      description:
        "Ko'chmas mulk uchun: katalog, lead CRM, ko'rsatuvlar, shaxmatka, ipoteka kalkulyatori. 14 ta g'oya — daromad effekti bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Ko'chmas mulk",
      h1: "Ko'chmas mulk uchun raqamli tizim",
      lead: "Agentlik va quruvchilar uchun yechim: chiroyli katalog, lead CRM, ko'rsatuvlar kalendari, quruvchi uchun jonli shaxmatka, to'lov grafigi nazorati va rahbar paneli. Quyida 14 ta aniq g'oya — har biri qanday pul keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["Katalog + 3D turlar", "Lead CRM", "Shaxmatka (quruvchi uchun)", "Ipoteka kalkulyatori"],
    },
    why: {
      h: "Nega ko'chmas mulkka raqamli tizim kerak?",
      sub: "Xaridor uyni avval telefonida ko'radi — keyin ko'rsatuvga keladi.",
      stats: [
        { v: "90%", l: "Xaridorlar qidiruvni internetdan boshlaydi" },
        { v: "50%", l: "Lead'lar yo'qoladi — birinchi soatda javob berilmasa" },
        { v: "×2", l: "Ko'proq so'rov — sifatli foto va 3D turi bor obyektlarda" },
        { v: "30%", l: "Agent vaqti mos obyekt qidirishga ketadi — baza tartibsiz bo'lsa" },
      ],
      source: "Manba: NAR Home Buyers tadqiqotlari · soha amaliyoti",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday daromad keltiradi",
      sub: "Tizim shunchaki e'lonlar taxtasi emas — quyidagi modullarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Samara",
      items: [
        {
          t: "Obyektlar katalogi — filtrlar bilan",
          d: "Tuman, narx, xonalar, maydon bo'yicha qidiruv. Har obyekt sifatli foto va to'liq ma'lumot bilan.",
          features: [
            "Filtrlar: tuman, narx, xona, maydon, holat",
            "Xaritada qidiruv — tuman bo'yicha ko'rish",
            "Sifatli foto galereya va video",
            "Narx m² hisobida avtomatik",
            "Yangi obyekt ijtimoiy tarmoqqa bir bosishda",
          ],
          metric: {
            v: "×2",
            l: "so'rovlar soni — sifatli katalog bilan",
            note: "Yomon foto bilan yaxshi uy ham sotilmaydi",
          },
        },
        {
          t: "3D tur va video ko'rsatuv",
          d: "Xaridor uyni telefonida aylanib ko'radi. Ko'rsatuvga faqat jiddiy xaridorlar keladi.",
          features: [
            "360° panorama va 3D turlar",
            "Video-ko'rsatuv agent izohi bilan",
            "Planirovka chizmasi har obyektda",
            "Masofadagi xaridor ham qaror qila oladi",
            "Bo'sh ko'rsatuvlar keskin kamayadi",
          ],
          metric: {
            v: "−40%",
            l: "besamar ko'rsatuvlar kamayishi",
            note: "Agent vaqti jiddiy xaridorlarga qoladi",
          },
        },
        {
          t: "Lead CRM — so'rovdan bitimgacha",
          d: "Sayt, Instagram, telefon — barcha so'rovlar bitta panelda, birinchi soatda javob nazoratda.",
          features: [
            "Barcha kanallar bitta oqimda",
            "Yangi lead — agentga darhol push",
            "Holatlar: yangi → aloqa → ko'rsatuv → bitim",
            "Javob vaqti o'lchanadi",
            "Kanal samarasi ko'rinadi",
          ],
          metric: {
            v: "+30%",
            l: "lead'dan ko'rsatuvga konversiya — tez javob bilan",
            note: "Birinchi soatda javob olgan xaridor boshqani qidirmaydi",
          },
        },
        {
          t: "Xaridor talablari bazasi — avtomatik moslash",
          d: "Xaridor talabi yozib qo'yiladi. Mos obyekt bazaga tushishi bilan agent va xaridorga xabar keladi.",
          features: [
            "Talab: tuman, byudjet, xonalar, muddat",
            "Yangi obyekt kirdi — mosligi avtomatik tekshiriladi",
            "Xaridorga push: «Sizga mos yangi obyekt»",
            "Agent unutgan xaridorni tizim eslaydi",
            "Eski talab ham yangi obyektda ishlaydi",
          ],
          metric: {
            v: "×2",
            l: "obyekt-xaridor moslashuvi tezligi",
            note: "Xaridor kutmaydi — kim birinchi taklif qilsa, o'sha yutadi",
          },
        },
        {
          t: "Ko'rsatuvlar kalendari",
          d: "Ko'rsatuvlar agentlar bo'yicha rejalashtiriladi, xaridorga eslatma boradi, natija qayd etiladi.",
          features: [
            "Kalendar agent va obyekt kesimida",
            "Xaridorga 2 soat oldin eslatma",
            "Ko'rsatuv natijasi: qiziqdi / rad / o'ylayapti",
            "Rad sabablari yig'iladi — narx siyosatiga signal",
            "Bir obyektga ketma-ket ko'rsatuvlar rejalanadi",
          ],
          metric: {
            v: "−30%",
            l: "kelmay qolgan ko'rsatuvlar — eslatmalar bilan",
            note: "Har bekor ketgan ko'rsatuv — agentning yo'qolgan soati",
          },
        },
        {
          t: "Shaxmatka — quruvchi uchun jonli sotuv doskasi",
          d: "Yangi turar-joy majmuasida har xonadon holati: bo'sh, band, sotilgan. Sayt va ofis bir xil rasmni ko'radi.",
          features: [
            "Blok, qavat, xonadon — vizual shaxmatka",
            "Holatlar: bo'sh / band / sotilgan / to'lovda",
            "Narx qavat va tomon bo'yicha farqlanadi",
            "Saytda jonli qoldiq ko'rinadi",
            "Ikki agent bitta xonadonni sotib qo'yolmaydi",
          ],
          metric: {
            v: "±0",
            l: "ikki marta sotish xatosi — jonli shaxmatka bilan",
            note: "Bitta xato = ikki norozi xaridor va obro' zarari",
          },
        },
        {
          t: "Ipoteka va bo'lib to'lash kalkulyatori",
          d: "Xaridor oyiga qancha to'lashini obyekt sahifasida darhol hisoblaydi.",
          features: [
            "Boshlang'ich to'lov va muddat slayderi",
            "Oylik to'lov darhol ko'rinadi",
            "Bank ipoteka dasturlari taqqoslanadi",
            "Quruvchining ichki bo'lib to'lash rejasi",
            "Hisob oxirida ariza tugmasi — tayyor lead",
          ],
          metric: {
            v: "+15%",
            l: "konversiya — «oyiga qancha?» savoliga darhol javob bilan",
            note: "Byudjetiga mosligini ko'rgan xaridor arizaga o'tadi",
          },
        },
        {
          t: "To'lov grafigi nazorati",
          d: "Bo'lib to'lashda har xaridorning grafigi, to'langan va qolgan summalar — avtomatik nazoratda.",
          features: [
            "Har bitim bo'yicha to'lov grafigi",
            "Muddat yaqinlashganda avtomatik eslatma",
            "Kechikkanlar ro'yxati mas'ul bilan",
            "To'lovlar shartnomaga avtomatik yoziladi",
            "Debitorka holati rahbarga jonli",
          ],
          metric: {
            v: "−30%",
            l: "kechikkan to'lovlar kamayishi",
            note: "Quruvchi uchun to'lov intizomi = qurilish grafigi",
          },
        },
        {
          t: "Telegram-bot — yangi obyektlar",
          d: "Obuna bo'lgan xaridorga mos yangi obyekt haqida push. Baza o'z-o'zidan ishlaydi.",
          features: [
            "Obuna: tuman va byudjet bo'yicha",
            "Yangi obyekt — mos obunachilarga darhol",
            "Narx tushdi — kuzatayotganlarga xabar",
            "Bot ichida ko'rsatuvga yozilish",
            "Agent bilan bog'lanish bir tugmada",
          ],
          metric: {
            v: "+20%",
            l: "qaytgan xaridorlar — push obunalari bilan",
            note: "Bugun olmagan xaridor 3 oydan keyin oladi — aloqani uzmang",
          },
        },
        {
          t: "Shartnoma va hujjatlar shabloni",
          d: "Bron, oldi-sotdi, komissiya shartnomalari shablondan — rekvizitlar avtomatik to'ladi.",
          features: [
            "Shablonlar: bron, shartnoma, dalolatnoma",
            "Xaridor va obyekt ma'lumotlari avtomatik",
            "Hujjat bitimga biriktiriladi",
            "Imzolangan skan arxivda",
            "Yuristga faqat maxsus holatlar qoladi",
          ],
          metric: {
            v: "−80%",
            l: "hujjat tayyorlash vaqti qisqarishi",
            note: "Bron paytidagi kutish — xaridorning sovish payti",
          },
        },
        {
          t: "Agent KPI va komissiya hisobi",
          d: "Har agentning ko'rsatuvlari, bitimlari va komissiyasi shaffof hisoblanadi.",
          features: [
            "Lead → ko'rsatuv → bitim voronkasi agent kesimida",
            "Komissiya qoidalari: foiz, fix, aralash",
            "Bitim yopilgach hisob avtomatik",
            "Agentlar reytingi — sog'lom raqobat",
            "Oylik hisob-kitob bir tugmada",
          ],
          metric: {
            v: "−80%",
            l: "komissiya hisob-kitobi vaqti",
            note: "Shaffof komissiya — agentlar nizosining tugashi",
          },
        },
        {
          t: "Egalar kabineti — ijara boshqaruvi",
          d: "Ijaraga berilgan obyektlar egasi uchun: to'lovlar, shartnoma muddati, hisobotlar.",
          features: [
            "Obyekt egasiga oylik hisobot",
            "Ijara to'lovi holati jonli",
            "Shartnoma muddati tugashiga eslatma",
            "Ta'mir va xarajatlar qaydi",
            "Egasi bilan ishonch — uzoq hamkorlik",
          ],
          metric: {
            v: "+25%",
            l: "boshqaruvdagi obyektlar soni o'sishi",
            note: "Hisobot beradigan agentlikka egalar obyektini ishonadi",
          },
        },
        {
          t: "Marketing kanallari analitikasi",
          d: "Qaysi kanal lead beryapti, qaysi biri bitimgacha yetkazyapti — reklama byudjeti aniq taqsimlanadi.",
          features: [
            "Lead manbai avtomatik belgilanadi",
            "Kanal bo'yicha: lead soni, narxi, konversiyasi",
            "Bitimgacha yetgan kanallar ko'rinadi",
            "OLX, Instagram, sayt taqqoslanadi",
            "Byudjet samarasiz kanaldan samaralisiga",
          ],
          metric: {
            v: "−25%",
            l: "reklama xarajati tejalishi — aniq taqsimot bilan",
            note: "Lead bergan, ammo bitim bermagan kanal — yashirin zarar",
          },
        },
        {
          t: "Rahbar analitika paneli",
          d: "Voronka, bitimlar, komissiya, agentlar, qoldiq obyektlar — telefonda real vaqtda.",
          features: [
            "Oylik bitimlar va komissiya dinamikasi",
            "Voronka: lead → ko'rsatuv → bitim",
            "Agentlar reytingi va yuklamasi",
            "Uzoq sotilmayotgan obyektlar ro'yxati",
            "Quruvchida: bloklar bo'yicha sotuv tempi",
          ],
          metric: {
            v: "−15%",
            l: "yashirin yo'qotishlar — to'liq ko'rinish bilan",
            note: "Sekin sotilayotgan obyekt vaqtida ko'rinsa, narx siyosati tuzatiladi",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "×2", l: "So'rovlar (katalog + 3D)" },
        { v: "+30%", l: "Lead'dan ko'rsatuvga konversiya" },
        { v: "−40%", l: "Besamar ko'rsatuvlar" },
        { v: "−30%", l: "Kechikkan to'lovlar" },
        { v: "−80%", l: "Hujjat va komissiya hisobi vaqti" },
        { v: "−25%", l: "Reklama xarajati" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["korporativ-saytlar", "crm-tizimlar", "telegram-botlar", "seo-xizmatlar"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: 'Agentlik uchun ham, quruvchi uchun ham bormi?',
          a: "Ha — agentlikka katalog + lead CRM, quruvchiga shaxmatka + to'lov grafigi. Ikkalasi bitta tizimda ham ishlaydi.",
        },
        {
          q: "OLX va Instagram'dagi e'lonlarimiz nima bo'ladi?",
          a: "Ular qoladi — tizim barcha kanallardan kelgan so'rovlarni bitta panelga yig'adi va qaysi kanal bitim berayotganini ko'rsatadi.",
        },
        {
          q: 'Qancha vaqtda ishga tushadi?',
          a: 'Katalog va CRM bilan birinchi bosqich odatda 1,5–2 oyda tayyor; shaxmatka va kalkulyatorlar keyingi bosqichda.',
        },
      ],
    },
    cta: {
      h: "Biznesingiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada agentlik yoki qurilish loyihangiz uchun qaysi modullar eng katta samara berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Цифровая система для недвижимости",
      description:
        "Для недвижимости: каталог, CRM лидов, показы, шахматка, ипотечный калькулятор. 14 идей — каждая с эффектом на доход.",
    },
    hero: {
      eyebrow: "Отрасли · Недвижимость",
      h1: "Цифровая система для недвижимости",
      lead: "Решение для агентств и застройщиков: красивый каталог, CRM лидов, календарь показов, живая шахматка для застройщика, контроль графиков оплат и панель руководителя. Ниже — 14 конкретных идей с расчётом дохода.",
      ctaPrimary: "Смотреть идеи",
      proof: ["Каталог + 3D-туры", "CRM лидов", "Шахматка (для застройщика)", "Ипотечный калькулятор"],
    },
    why: {
      h: "Зачем недвижимости цифровая система?",
      sub: "Покупатель сначала смотрит квартиру в телефоне — и только потом приходит на показ.",
      stats: [
        { v: "90%", l: "покупателей начинают поиск в интернете" },
        { v: "50%", l: "лидов теряется — без ответа в первый час" },
        { v: "×2", l: "больше обращений — у объектов с качественными фото и 3D" },
        { v: "30%", l: "времени агента уходит на поиск подходящего объекта — в хаотичной базе" },
      ],
      source: "Источник: исследования NAR Home Buyers · отраслевая практика",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Как каждая идея приносит доход",
      sub: "Система — не просто доска объявлений: каждый модуль даёт измеримый результат.",
      effectLabel: "Эффект",
      items: [
        {
          t: "Каталог объектов — с фильтрами",
          d: "Поиск по району, цене, комнатам, площади. Каждый объект с качественными фото и полными данными.",
          features: [
            "Фильтры: район, цена, комнаты, площадь, состояние",
            "Поиск по карте — просмотр по районам",
            "Качественная фотогалерея и видео",
            "Цена за м² считается автоматически",
            "Новый объект в соцсети одной кнопкой",
          ],
          metric: {
            v: "×2",
            l: "обращений — с качественным каталогом",
            note: "С плохими фото не продаётся даже хорошая квартира",
          },
        },
        {
          t: "3D-туры и видеопоказы",
          d: "Покупатель обходит квартиру в телефоне. На показ приезжают только серьёзные покупатели.",
          features: [
            "Панорамы 360° и 3D-туры",
            "Видеопоказ с комментарием агента",
            "Планировка на каждом объекте",
            "Иногородний покупатель тоже принимает решение",
            "Пустых показов резко меньше",
          ],
          metric: {
            v: "−40%",
            l: "безрезультатных показов",
            note: "Время агента остаётся серьёзным покупателям",
          },
        },
        {
          t: "CRM лидов — от обращения до сделки",
          d: "Сайт, Instagram, телефон — все обращения в одной панели, ответ в первый час под контролем.",
          features: [
            "Все каналы в одном потоке",
            "Новый лид — мгновенный push агенту",
            "Статусы: новый → контакт → показ → сделка",
            "Время ответа измеряется",
            "Эффективность каналов видна",
          ],
          metric: {
            v: "+30%",
            l: "конверсия из лида в показ — с быстрым ответом",
            note: "Покупатель, получивший ответ в первый час, не ищет других",
          },
        },
        {
          t: "База запросов покупателей — автоподбор",
          d: "Запрос покупателя записывается. Как только подходящий объект попадает в базу — агенту и покупателю уходит уведомление.",
          features: [
            "Запрос: район, бюджет, комнаты, срок",
            "Новый объект — соответствие проверяется автоматически",
            "Покупателю push: «Новый объект по вашему запросу»",
            "Система помнит покупателя, которого забыл агент",
            "Старый запрос работает и на новых объектах",
          ],
          metric: {
            v: "×2",
            l: "скорость подбора объект-покупатель",
            note: "Покупатель не ждёт — выигрывает тот, кто предложил первым",
          },
        },
        {
          t: "Календарь показов",
          d: "Показы планируются по агентам, покупателю уходит напоминание, результат фиксируется.",
          features: [
            "Календарь в разрезе агентов и объектов",
            "Напоминание покупателю за 2 часа",
            "Итог показа: заинтересован / отказ / думает",
            "Причины отказов копятся — сигнал ценовой политике",
            "Последовательные показы по одному объекту",
          ],
          metric: {
            v: "−30%",
            l: "несостоявшихся показов — с напоминаниями",
            note: "Каждый сорвавшийся показ — потерянный час агента",
          },
        },
        {
          t: "Шахматка — живая доска продаж застройщика",
          d: "В новостройке статус каждой квартиры: свободна, бронь, продана. Сайт и офис видят одну картину.",
          features: [
            "Блок, этаж, квартира — визуальная шахматка",
            "Статусы: свободна / бронь / продана / в оплате",
            "Цена различается по этажам и сторонам",
            "На сайте живой остаток",
            "Два агента не продадут одну квартиру",
          ],
          metric: {
            v: "±0",
            l: "ошибок двойной продажи — с живой шахматкой",
            note: "Одна ошибка = два недовольных покупателя и удар по репутации",
          },
        },
        {
          t: "Калькулятор ипотеки и рассрочки",
          d: "Покупатель сразу на странице объекта считает, сколько платить в месяц.",
          features: [
            "Слайдеры первоначального взноса и срока",
            "Ежемесячный платёж виден сразу",
            "Сравнение ипотечных программ банков",
            "Внутренняя рассрочка застройщика",
            "Кнопка заявки в конце расчёта — готовый лид",
          ],
          metric: {
            v: "+15%",
            l: "конверсия — с мгновенным ответом на «сколько в месяц?»",
            note: "Покупатель, увидевший посильный платёж, переходит к заявке",
          },
        },
        {
          t: "Контроль графиков оплат",
          d: "При рассрочке график каждого покупателя, оплачено и остаток — под автоматическим контролем.",
          features: [
            "График платежей по каждой сделке",
            "Автонапоминание при приближении срока",
            "Список просрочивших с ответственным",
            "Платежи автоматически ложатся в договор",
            "Дебиторка руководителю вживую",
          ],
          metric: {
            v: "−30%",
            l: "просроченных платежей",
            note: "Для застройщика платёжная дисциплина = график стройки",
          },
        },
        {
          t: "Telegram-бот — новые объекты",
          d: "Подписанному покупателю приходит push о подходящем новом объекте. База работает сама.",
          features: [
            "Подписка по району и бюджету",
            "Новый объект — подходящим подписчикам сразу",
            "Цена снизилась — уведомление наблюдающим",
            "Запись на показ внутри бота",
            "Связь с агентом одной кнопкой",
          ],
          metric: {
            v: "+20%",
            l: "вернувшихся покупателей — с push-подписками",
            note: "Кто не купил сегодня, купит через 3 месяца — не теряйте связь",
          },
        },
        {
          t: "Шаблоны договоров и документов",
          d: "Бронь, купля-продажа, комиссионные договоры из шаблона — реквизиты заполняются сами.",
          features: [
            "Шаблоны: бронь, договор, акт",
            "Данные покупателя и объекта автоматически",
            "Документ прикрепляется к сделке",
            "Подписанный скан в архиве",
            "Юристу остаются только особые случаи",
          ],
          metric: {
            v: "−80%",
            l: "времени на подготовку документов",
            note: "Ожидание при брони — время остывания покупателя",
          },
        },
        {
          t: "KPI агентов и расчёт комиссии",
          d: "Показы, сделки и комиссия каждого агента считаются прозрачно.",
          features: [
            "Воронка лид → показ → сделка по агентам",
            "Правила комиссии: процент, фикс, смешанные",
            "Расчёт автоматически при закрытии сделки",
            "Рейтинг агентов — здоровая конкуренция",
            "Месячный расчёт одной кнопкой",
          ],
          metric: {
            v: "−80%",
            l: "времени на расчёт комиссии",
            note: "Прозрачная комиссия — конец споров между агентами",
          },
        },
        {
          t: "Кабинет собственников — управление арендой",
          d: "Для владельцев сдаваемых объектов: платежи, сроки договора, отчёты.",
          features: [
            "Ежемесячный отчёт владельцу",
            "Статус арендной платы вживую",
            "Напоминание об окончании договора",
            "Учёт ремонтов и расходов",
            "Доверие владельца — долгое сотрудничество",
          ],
          metric: {
            v: "+25%",
            l: "рост числа объектов в управлении",
            note: "Владельцы доверяют объекты агентству, которое отчитывается",
          },
        },
        {
          t: "Аналитика маркетинговых каналов",
          d: "Какой канал даёт лиды, а какой доводит до сделки — бюджет распределяется точно.",
          features: [
            "Источник лида отмечается автоматически",
            "По каналу: число лидов, цена, конверсия",
            "Видны каналы, доходящие до сделки",
            "Сравнение OLX, Instagram, сайта",
            "Бюджет — из неэффективного канала в эффективный",
          ],
          metric: {
            v: "−25%",
            l: "экономия рекламных затрат — с точным распределением",
            note: "Канал с лидами, но без сделок — скрытый убыток",
          },
        },
        {
          t: "Панель аналитики руководителя",
          d: "Воронка, сделки, комиссия, агенты, зависшие объекты — в телефоне в реальном времени.",
          features: [
            "Динамика сделок и комиссии по месяцам",
            "Воронка: лид → показ → сделка",
            "Рейтинг и загрузка агентов",
            "Список долго не продающихся объектов",
            "У застройщика: темп продаж по блокам",
          ],
          metric: {
            v: "−15%",
            l: "скрытых потерь — при полной видимости",
            note: "Зависший объект, замеченный вовремя, — повод скорректировать цену",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "×2", l: "Обращений (каталог + 3D)" },
        { v: "+30%", l: "Конверсия из лида в показ" },
        { v: "−40%", l: "Безрезультатных показов" },
        { v: "−30%", l: "Просроченных платежей" },
        { v: "−80%", l: "Времени на документы и комиссию" },
        { v: "−25%", l: "Рекламных затрат" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["korporativ-saytlar", "crm-tizimlar", "telegram-botlar", "seo-xizmatlar"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Подходит ли это и агентству, и застройщику?',
          a: 'Да — агентству каталог + CRM лидов, застройщику шахматка + графики оплат. Работает и вместе в одной системе.',
        },
        {
          q: 'Что будет с нашими объявлениями на OLX и в Instagram?',
          a: 'Они остаются — система собирает обращения со всех каналов в одну панель и показывает, какой канал даёт сделки.',
        },
        {
          q: 'Сколько занимает запуск?',
          a: 'Первый этап с каталогом и CRM обычно готов за 1,5–2 месяца; шахматка и калькуляторы — следующим этапом.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашего бизнеса",
      p: "На бесплатной консультации определим, какие модули дадут вашему агентству или проекту застройки наибольший эффект, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "A Digital System for Real Estate",
      description:
        "For real estate: a catalogue, lead CRM, viewings, a sales board and a mortgage calculator. 14 ideas with revenue effects.",
    },
    hero: {
      eyebrow: "Industries · Real Estate",
      h1: "A Digital System for Real Estate",
      lead: "A solution for agencies and developers: a polished catalogue, lead CRM, a viewing calendar, a live sales board for developers, payment-schedule control and an executive panel. Below are 14 concrete ideas — each with the math on how it makes money.",
      ctaPrimary: "See the ideas",
      proof: ["Catalogue + 3D tours", "Lead CRM", "Sales board (for developers)", "Mortgage calculator"],
    },
    why: {
      h: "Why does real estate need a digital system?",
      sub: "Buyers see the apartment on their phone first — and only then come to a viewing.",
      stats: [
        { v: "90%", l: "of buyers start their search online" },
        { v: "50%", l: "of leads are lost — without a reply in the first hour" },
        { v: "×2", l: "more enquiries — for listings with quality photos and 3D" },
        { v: "30%", l: "of an agent's time goes to finding a match — in a messy database" },
      ],
      source: "Source: NAR Home Buyers research · industry practice",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "How each idea generates revenue",
      sub: "The system is more than a listings board — every module delivers a measurable result.",
      effectLabel: "Effect",
      items: [
        {
          t: "A property catalogue — with filters",
          d: "Search by district, price, rooms and area. Every listing with quality photos and complete details.",
          features: [
            "Filters: district, price, rooms, area, condition",
            "Map search — browse by district",
            "A quality photo gallery and video",
            "Price per m² computed automatically",
            "New listings shared to social media in one tap",
          ],
          metric: {
            v: "×2",
            l: "more enquiries — with a quality catalogue",
            note: "Even a good apartment won't sell with bad photos",
          },
        },
        {
          t: "3D tours and video viewings",
          d: "Buyers walk through the apartment on their phone. Only serious buyers come to viewings.",
          features: [
            "360° panoramas and 3D tours",
            "Video viewings with the agent's commentary",
            "A floor plan on every listing",
            "Out-of-town buyers can decide too",
            "Empty viewings drop sharply",
          ],
          metric: {
            v: "−40%",
            l: "fewer fruitless viewings",
            note: "Agent time is saved for serious buyers",
          },
        },
        {
          t: "Lead CRM — from enquiry to deal",
          d: "Site, Instagram, phone — every enquiry in one panel, with the first-hour reply under control.",
          features: [
            "All channels in one stream",
            "A new lead — an instant push to the agent",
            "Statuses: new → contacted → viewing → deal",
            "Response time measured",
            "Channel performance visible",
          ],
          metric: {
            v: "+30%",
            l: "lead-to-viewing conversion — with a fast reply",
            note: "A buyer answered within the hour doesn't look elsewhere",
          },
        },
        {
          t: "A buyer-demand base — automatic matching",
          d: "Buyer requirements are recorded. The moment a matching property enters the base, agent and buyer are notified.",
          features: [
            "The request: district, budget, rooms, timeline",
            "New listings checked against requests automatically",
            "A push to the buyer: \"A new match for your request\"",
            "The system remembers buyers the agent forgot",
            "Old requests keep working on new listings",
          ],
          metric: {
            v: "×2",
            l: "faster property-buyer matching",
            note: "Buyers don't wait — whoever offers first wins",
          },
        },
        {
          t: "A viewing calendar",
          d: "Viewings planned per agent, reminders sent to buyers, outcomes recorded.",
          features: [
            "A calendar by agent and property",
            "A reminder to the buyer 2 hours ahead",
            "The outcome: interested / declined / thinking",
            "Rejection reasons accumulate — a pricing signal",
            "Back-to-back viewings per property",
          ],
          metric: {
            v: "−30%",
            l: "fewer no-show viewings — with reminders",
            note: "Every cancelled viewing is an agent's lost hour",
          },
        },
        {
          t: "The sales board — a developer's live inventory",
          d: "In a new development, every apartment's status: free, reserved, sold. Site and office see the same picture.",
          features: [
            "Block, floor, unit — a visual board",
            "Statuses: free / reserved / sold / paying",
            "Prices vary by floor and orientation",
            "The website shows live availability",
            "Two agents can't sell the same unit",
          ],
          metric: {
            v: "±0",
            l: "double-selling errors — with a live board",
            note: "One mistake = two unhappy buyers and reputational damage",
          },
        },
        {
          t: "A mortgage and instalment calculator",
          d: "Buyers calculate their monthly payment right on the listing page.",
          features: [
            "Down-payment and term sliders",
            "The monthly payment shown instantly",
            "Bank mortgage programs compared",
            "The developer's own instalment plan",
            "An application button after the calculation — a ready lead",
          ],
          metric: {
            v: "+15%",
            l: "conversion — with an instant answer to \"how much a month?\"",
            note: "A buyer who sees an affordable payment moves to apply",
          },
        },
        {
          t: "Payment-schedule control",
          d: "With instalments, each buyer's schedule, paid and outstanding amounts — under automatic control.",
          features: [
            "A payment schedule per deal",
            "An automatic reminder as the date nears",
            "An overdue list with owners assigned",
            "Payments post to the contract automatically",
            "Receivables live for the director",
          ],
          metric: {
            v: "−30%",
            l: "fewer late payments",
            note: "For a developer, payment discipline = the construction schedule",
          },
        },
        {
          t: "A Telegram bot — new listings",
          d: "Subscribed buyers get a push about matching new listings. The base works by itself.",
          features: [
            "Subscriptions by district and budget",
            "New listings — to matching subscribers instantly",
            "Price drops — notified to watchers",
            "Viewing bookings inside the bot",
            "One-tap contact with an agent",
          ],
          metric: {
            v: "+20%",
            l: "returning buyers — with push subscriptions",
            note: "Who doesn't buy today buys in 3 months — keep the connection",
          },
        },
        {
          t: "Contract and document templates",
          d: "Reservation, sale and commission contracts from templates — details fill themselves.",
          features: [
            "Templates: reservation, contract, act",
            "Buyer and property data auto-filled",
            "Documents attached to the deal",
            "Signed scans in the archive",
            "Only special cases reach the lawyer",
          ],
          metric: {
            v: "−80%",
            l: "less time preparing documents",
            note: "Waiting at reservation time is when the buyer cools off",
          },
        },
        {
          t: "Agent KPIs and commission calculation",
          d: "Every agent's viewings, deals and commission computed transparently.",
          features: [
            "The lead → viewing → deal funnel per agent",
            "Commission rules: percent, fixed, mixed",
            "Automatic calculation when a deal closes",
            "An agent leaderboard — healthy competition",
            "The monthly calculation in one click",
          ],
          metric: {
            v: "−80%",
            l: "less time on commission maths",
            note: "Transparent commission ends disputes between agents",
          },
        },
        {
          t: "An owners' portal — rental management",
          d: "For owners of rented properties: payments, contract terms, reports.",
          features: [
            "A monthly report to the owner",
            "Rent payment status live",
            "A contract-expiry reminder",
            "Repairs and expenses recorded",
            "Owner trust — long-term cooperation",
          ],
          metric: {
            v: "+25%",
            l: "growth in properties under management",
            note: "Owners entrust properties to the agency that reports",
          },
        },
        {
          t: "Marketing channel analytics",
          d: "Which channel brings leads and which brings deals — the budget is allocated precisely.",
          features: [
            "Lead sources tagged automatically",
            "Per channel: lead count, cost, conversion",
            "Channels that reach a deal exposed",
            "OLX, Instagram and the site compared",
            "Budget shifted from weak channels to strong",
          ],
          metric: {
            v: "−25%",
            l: "advertising savings — with precise allocation",
            note: "A channel with leads but no deals is a hidden loss",
          },
        },
        {
          t: "An executive analytics panel",
          d: "The funnel, deals, commission, agents and stale listings — on a phone in real time.",
          features: [
            "Deal and commission dynamics by month",
            "The funnel: lead → viewing → deal",
            "Agent ranking and workload",
            "A list of long-unsold properties",
            "For developers: sales pace per block",
          ],
          metric: {
            v: "−15%",
            l: "fewer hidden losses — with full visibility",
            note: "A stale listing seen in time is a reason to adjust the price",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "×2", l: "Enquiries (catalogue + 3D)" },
        { v: "+30%", l: "Lead-to-viewing conversion" },
        { v: "−40%", l: "Fruitless viewings" },
        { v: "−30%", l: "Late payments" },
        { v: "−80%", l: "Document and commission time" },
        { v: "−25%", l: "Advertising spend" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["korporativ-saytlar", "crm-tizimlar", "telegram-botlar", "seo-xizmatlar"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'Does it fit both agencies and developers?',
          a: 'Yes — a catalogue plus lead CRM for agencies, a sales board plus payment schedules for developers. They also work together in one system.',
        },
        {
          q: 'What happens to our OLX and Instagram listings?',
          a: 'They stay — the system gathers enquiries from every channel into one panel and shows which channel produces deals.',
        },
        {
          q: 'How long does launch take?',
          a: 'The first stage with the catalogue and CRM is usually ready in 1.5–2 months; the sales board and calculators follow.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your business",
      p: "In a free consultation we'll identify which modules will give your agency or development project the biggest effect, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
