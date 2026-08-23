import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "IT autsorsing" xizmat sahifasi.
 * SEO: "IT autsorsing", "dasturchi yollash", "IT bo'limi autsorsing",
 * "masofaviy dasturchi", "dedicated team", "IT autsorsing narxi".
 *
 * Narx modeli boshqacha: bir martalik emas, OYLIK to'lov.
 */

const uz: ServiceContent = {
  meta: {
    title: "IT autsorsing — dasturchi va jamoa oyiga 15 mln so'mdan",
    description:
      "IT autsorsing: tajribali dasturchi yoki to'liq jamoa oyiga 15 mln so'mdan. Ishga qabul, soliq va ta'til tashvishisiz. Kichik jamoa — oyiga 45 mln so'mdan. Toshkent va masofadan.",
  },
  hero: {
    eyebrow: "IT autsorsing / Masofaviy jamoa",
    h1: "IT autsorsing — oyiga 15 mln so'mdan",
    lead:
      "O'z IT bo'limingizni qurish uchun ishga qabul, soliq, ta'til va texnika kerak. Autsorsingda esa siz faqat natijaga to'laysiz: tajribali dasturchi yoki to'liq jamoa loyihangizga bugundan qo'shiladi va kerak bo'lmasa — bir oyda to'xtatiladi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "1–2 haftada boshlash",
      "Kod va huquqlar to'liq sizniki",
    ],
  },
  intro: {
    h: "IT autsorsing nima va u kimga foydali?",
    p: [
      "IT autsorsing — kompaniya o'z ichida IT bo'limi qurish o'rniga, kerakli mutaxassislarni tashqi jamoadan olishi. Siz vazifani berasiz, biz esa dasturchi, dizayner, tester yoki loyiha menejerini ajratamiz. Ular sizning loyihangizda, sizning tartibingizda va sizning kalendaringiz bo'yicha ishlaydi.",
      "Farqi shundaki, siz ishga qabul, soliq, ta'til, kasallik varaqasi, texnika va o'quv xarajatlari bilan shug'ullanmaysiz. Mutaxassis kerak bo'lmay qolsa — shartnoma bir oylik ogohlantirish bilan to'xtatiladi. Yangi yo'nalish ochilsa — jamoa bir necha hafta ichida kengaytiriladi.",
      "Innosoft Systems'da autsorsing «soat sotish» emas. Har bir loyihaga texnik rahbar biriktiriladi: u arxitektura, kod sifati va muddat uchun javob beradi. Siz har kuni dasturchini nazorat qilib o'tirmaysiz — haftalik demo va hisobotni olasiz.",
    ],
  },
  definition: {
    term: "IT autsorsing nima?",
    text:
      "IT autsorsing — kompaniya o'z shtatida IT mutaxassis saqlash o'rniga, dasturchi yoki to'liq jamoani tashqi hamkordan oylik shart asosida jalb qilishi.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "IT autsorsingning afzalliklari",
    sub: "Nima uchun kompaniyalar o'z IT bo'limini qurmasdan tashqi jamoani tanlaydi:",
    items: [
      "Ishga qabul bilan shug'ullanmaysiz",
      "Soliq, ta'til va kasallik varaqasi yo'q",
      "Texnika va litsenziya bizning zimmamizda",
      "1–2 haftada boshlash mumkin",
      "Kerak bo'lmasa bir oyda to'xtatasiz",
      "Jamoani tez kengaytirish mumkin",
      "Texnik rahbar sifat uchun javob beradi",
      "Dasturchi ketsa, o'rni to'ldiriladi",
      "Kod va huquqlar sizniki",
      "Haftalik demo va hisobot",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz olib borgan loyihalar",
    sub: "Har bir loyiha noldan: tahlil, dizayn va texnik qismi biz tomonimizdan bajarilgan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Autsorsing biznesga nima beradi?",
    sub: "Bu — xodim yollashning arzon varianti emas, boshqa boshqaruv modeli.",
    items: [
      {
        t: "Tez boshlash",
        d: "Dasturchini ishga qabul qilish odatda 1–3 oy oladi. Autsorsingda mutaxassis 1–2 haftada loyihaga kirishadi.",
      },
      {
        t: "Moslashuvchan hajm",
        d: "Loyiha faol bo'lganda jamoa kengayadi, tinch davrda kichrayadi. Xodimni ishdan bo'shatish muammosi yo'q.",
      },
      {
        t: "Yashirin xarajat yo'q",
        d: "Soliq, ta'til, kasallik varaqasi, texnika, litsenziya va o'quv — hammasi oylik to'lovga kiradi.",
      },
      {
        t: "Bir kishiga bog'liq emassiz",
        d: "Dasturchi kasal bo'lsa yoki ketsa, o'rni jamoadan to'ldiriladi. Loyiha to'xtab qolmaydi.",
      },
      {
        t: "Tajriba almashinuvi",
        d: "Mutaxassis yolg'iz emas: uning ortida jamoa, texnik rahbar va boshqa loyihalardagi tajriba turadi.",
      },
      {
        t: "Sifat nazorati",
        d: "Kod tekshiruvi (code review), texnik hujjat va standartlar jamoa ichida majburiy. Bitta dasturchi yollaganda bu bo'lmaydi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "IT autsorsing kimlar uchun foydali",
    sub: "O'z IT bo'limini saqlash oqlanmaydigan yoki hozircha erta bo'lgan holatlar.",
    items: [
      {
        t: "IT bo'limi yo'q kompaniyalar",
        d: "Sayt, tizim yoki ilova kerak, lekin doimiy dasturchi saqlash oqlanmaydi.",
      },
      {
        t: "Vaqtincha yuklama oshgan jamoalar",
        d: "O'z dasturchilaringiz bor, lekin muddat qisilyapti — biz qo'shimcha kuch bo'lib qo'shilamiz.",
      },
      {
        t: "Yetishmayotgan mutaxassislik",
        d: "Mobil ishlab chiqish, DevOps, dizayn yoki testlash — bitta loyiha uchun shtatga olish qimmat.",
      },
      {
        t: "Startaplar",
        d: "Texnik jamoa hali yo'q, lekin mahsulotni tez chiqarish kerak. Keyinchalik jamoani o'z ichingizga o'tkazish mumkin.",
      },
      {
        t: "Xorijiy kompaniyalar",
        d: "O'zbekistonda vakolatxona ochmasdan, mahalliy narxda malakali jamoa bilan ishlash.",
      },
      {
        t: "Mavjud tizimni qo'llab-quvvatlash",
        d: "Sayt yoki dastur bor, uni yaratgan jamoa yo'q — biz uni o'z zimmamizga olamiz.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "IT autsorsing narxi — oylik tariflar",
    sub: "Bu xizmat oylik to'lov asosida ishlaydi. Shartnoma bir oylik ogohlantirish bilan to'xtatiladi.",
    note:
      "Narxlar 2026-yil uchun va bitta oy uchun ko'rsatilgan; yakuniy hisob-kitob mutaxassis darajasi (junior / middle / senior) va yo'nalishga qarab tasdiqlanadi. Minimal muddat — 2 oy. Bulut va uchinchi tomon xizmatlari alohida to'lanadi.",
    tiers: [
      {
        name: "Mutaxassis",
        tagline: "Bitta dasturchi to'liq bandlikda",
        price: "15 000 000",
        priceNote: "so'm / oyiga",
        term: "Minimal 2 oy",
        best: "Doimiy, lekin bitta odam ko'taradigan hajmdagi ish",
        cta: "Mutaxassis so'rash",
        features: [
          "Bitta mutaxassis to'liq bandlikda (oyiga ~160 soat)",
          "Yo'nalishni siz tanlaysiz: frontend, backend, mobil, QA yoki dizayn",
          "Sizning tizimingizda ishlash (Jira, Trello yoki bizniki)",
          "Har hafta demo va bajarilgan ishlar hisoboti",
          "Texnik rahbar tomonidan kod tekshiruvi",
          "Kasallik yoki ta'til vaqtida o'rin bosuvchi",
          "Texnika, litsenziya va ish joyi bizning zimmamizda",
          "Kod sizning repozitoriyingizda",
          "Bir oylik ogohlantirish bilan to'xtatish",
        ],
      },
      {
        name: "Jamoa",
        tagline: "3–4 kishilik jamoa",
        price: "45 000 000",
        priceNote: "so'm / oyiga",
        term: "Minimal 3 oy",
        best: "To'liq mahsulot ustida doimiy ishlash",
        cta: "Jamoa so'rash",
        featured: true,
        features: [
          "3–4 mutaxassis (odatda backend, frontend, QA va qisman dizayn)",
          "Loyiha menejeri va texnik rahbar",
          "Sprintlar bo'yicha ish va yo'l xaritasi",
          "Har hafta demo, har sprint yakunida hisobot",
          "Kod tekshiruvi, testlash va texnik hujjat majburiy",
          "DevOps: serverlar, CI/CD, monitoring va zaxira nusxa",
          "Jamoa tarkibini oy sayin moslashtirish imkoniyati",
          "Barcha kod va huquqlar sizga tegishli",
          "Bir oylik ogohlantirish bilan to'xtatish",
        ],
      },
      {
        name: "Dedicated",
        tagline: "Kengaytirilgan jamoa",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Doimiy mahsulot rivoji va bir nechta yo'nalish",
        cta: "Taklif so'rash",
        features: [
          "5+ mutaxassisdan iborat maxsus jamoa",
          "Bir nechta yo'nalish parallel (veb, mobil, DevOps, ma'lumot tahlili)",
          "Sizning jarayoningiz va kalendaringiz bo'yicha to'liq integratsiya",
          "Arxitektura va texnik strategiya bo'yicha maslahat (CTO as a service)",
          "Kelishilgan SLA va javob berish muddati",
          "Xavfsizlik talablari va NDA bo'yicha ishlash",
          "Jamoani bosqichma-bosqich sizning shtatingizga o'tkazish imkoniyati",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul konsultatsiya va vazifani baholash",
      "Mutaxassis tanlash va siz bilan tanishtirish (suhbat o'tkazishingiz mumkin)",
      "Sinov davri: birinchi 2 hafta ichida mos kelmasa, almashtiramiz",
      "Texnika, dasturiy litsenziya va ish joyi",
      "Soliq va mehnat munosabatlari bilan bog'liq barcha masalalar",
      "Texnik rahbar tomonidan kod tekshiruvi va sifat nazorati",
      "Har haftalik demo va bajarilgan ishlar hisoboti",
      "Sizning repozitoriyingizda ishlash — kod boshidanoq sizda",
      "Maxfiylik shartnomasi (NDA)",
      "Kasallik va ta'til vaqtida o'rin bosuvchi",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Hamkorlik qanday boshlanadi",
    sub: "Odatda birinchi suhbatdan ishning boshlanishigacha 1–2 hafta.",
    steps: [
      {
        t: "Bepul konsultatsiya",
        time: "1–2 kun",
        d: "Vazifangiz, texnologiyalar va hajmni muhokama qilamiz. Qaysi mutaxassislar va qancha muddat kerakligini aytamiz.",
      },
      {
        t: "Jamoa tarkibini kelishish",
        time: "2–4 kun",
        d: "Nomzodlarni taklif qilamiz. Xohlasangiz, ular bilan o'zingiz suhbat o'tkazasiz va tanlaysiz.",
      },
      {
        t: "Shartnoma va NDA",
        time: "1–2 kun",
        d: "Oylik shart, muddat, maxfiylik va intellektual mulk huquqlari yozma rasmiylashtiriladi.",
      },
      {
        t: "Loyihaga kirish",
        time: "3–5 kun",
        d: "Mutaxassis tizimlaringizga ulanadi, kodni o'rganadi va birinchi vazifalarni oladi.",
      },
      {
        t: "Doimiy ish",
        time: "davomiy",
        d: "Sprintlar bo'yicha ish, har haftalik demo va hisobot. Jamoa hajmi ehtiyojga qarab o'zgartiriladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "IT autsorsing bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "IT autsorsing qancha turadi?",
        a: "Bitta mutaxassis to'liq bandlikda oyiga 15 000 000 so'mdan boshlanadi. 3–4 kishilik jamoa (loyiha menejeri va texnik rahbar bilan) oyiga 45 000 000 so'mdan. Kengaytirilgan jamoa yoki bir nechta yo'nalish kerak bo'lsa, narx kelishuv asosida belgilanadi. Aniq summa mutaxassis darajasiga (junior / middle / senior) va yo'nalishga bog'liq.",
      },
      {
        q: "Dasturchini o'zim yollaganim arzonroq emasmi?",
        a: "Oylik maoshni solishtirsangiz — ha. Lekin hisobga soliq, ta'til, kasallik varaqasi, texnika, litsenziya, ishga qabul xarajati va bo'sh turgan vaqt qo'shilsa, farq ancha kamayadi. Bundan tashqari, autsorsingda ortingizda jamoa turadi: mutaxassis ketsa yoki kasal bo'lsa, loyiha to'xtamaydi.",
      },
      {
        q: "Mutaxassisni o'zim tanlay olamanmi?",
        a: "Ha. Biz nomzodlarni taklif qilamiz, siz esa ular bilan suhbat o'tkazib tanlaysiz. Birinchi 2 hafta ichida mos kelmasa, almashtiramiz — bu narxga kiradi.",
      },
      {
        q: "Ular kimning tartibida ishlaydi?",
        a: "Sizning tartibingizda. Mutaxassis sizning vazifa boshqaruv tizimingizda (Jira, Trello, Notion) ishlaydi, sizning yig'ilishlaringizga qo'shiladi va sizning prioritetlaringizni bajaradi. Biz esa sifat va texnik tomonni nazorat qilamiz.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Ish boshidanoq sizning Git repozitoriyingizda olib boriladi, barcha intellektual mulk huquqlari shartnomada sizga biriktiriladi.",
      },
      {
        q: "Maxfiylik qanday ta'minlanadi?",
        a: "Har bir hamkorlik NDA bilan boshlanadi. Kerak bo'lsa, mutaxassislar bilan alohida maxfiylik shartnomasi tuziladi va kirish huquqlari cheklanadi.",
      },
      {
        q: "Shartnomani qachon to'xtatsam bo'ladi?",
        a: "Minimal muddat (Mutaxassis uchun 2 oy, Jamoa uchun 3 oy) tugagach, bir oylik ogohlantirish bilan istalgan vaqtda to'xtatishingiz mumkin. Jarima yoki qo'shimcha to'lov yo'q.",
      },
      {
        q: "Jamoani keyinchalik o'z shtatimga olsam bo'ladimi?",
        a: "Ha, bu odatiy stsenariy. Dedicated tarifida jamoani bosqichma-bosqich sizning shtatingizga o'tkazish shartlari alohida kelishiladi.",
      },
      {
        q: "Masofadan ishlaysizmi yoki ofisimizda?",
        a: "Odatda masofadan — bu tezroq va arzonroq. Zarur bo'lsa, mutaxassis muntazam ravishda ofisingizda bo'lishi yoki gibrid tartibda ishlashi mumkin; bu shartnomada kelishiladi.",
      },
    ],
  },
  cta: {
    h: "Jamoangizni kuchaytiramizmi?",
    p: "Bepul konsultatsiyada vazifangizni baholaymiz, qanday mutaxassislar va qancha muddat kerakligini aytamiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "IT-аутсорсинг — разработчик и команда от 15 млн сум в месяц",
    description:
      "IT-аутсорсинг: опытный разработчик или полноценная команда от 15 млн сум в месяц. Без найма, налогов и отпусков. Небольшая команда — от 45 млн сум в месяц. Ташкент и удалённо.",
  },
  hero: {
    eyebrow: "IT-аутсорсинг / Удалённая команда",
    h1: "IT-аутсорсинг — от 15 млн сум в месяц",
    lead:
      "Чтобы построить собственный IT-отдел, нужны найм, налоги, отпуска и техника. В аутсорсинге вы платите только за результат: опытный разработчик или целая команда подключаются к проекту уже сейчас, а при необходимости работа останавливается за месяц.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Старт за 1–2 недели",
      "Код и права полностью ваши",
    ],
  },
  intro: {
    h: "Что такое IT-аутсорсинг и кому он выгоден?",
    p: [
      "IT-аутсорсинг — это привлечение нужных специалистов из внешней команды вместо построения собственного IT-отдела. Вы ставите задачу, мы выделяем разработчика, дизайнера, тестировщика или менеджера проекта. Они работают на вашем проекте, по вашим правилам и в вашем календаре.",
      "Разница в том, что вы не занимаетесь наймом, налогами, отпусками, больничными, техникой и обучением. Если специалист больше не нужен — договор прекращается с уведомлением за месяц. Если открывается новое направление — команда расширяется за несколько недель.",
      "В Innosoft Systems аутсорсинг — это не «продажа часов». За каждым проектом закреплён технический руководитель, отвечающий за архитектуру, качество кода и сроки. Вам не нужно ежедневно контролировать разработчика — вы получаете еженедельное демо и отчёт.",
    ],
  },
  definition: {
    term: "Что такое IT-аутсорсинг?",
    text:
      "IT-аутсорсинг — привлечение разработчика или целой команды у внешнего партнёра на условиях ежемесячной оплаты вместо содержания IT-специалистов в собственном штате.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Преимущества IT-аутсорсинга",
    sub: "Почему компании выбирают внешнюю команду вместо своего IT-отдела:",
    items: [
      "Вы не занимаетесь наймом",
      "Нет налогов, отпусков и больничных",
      "Техника и лицензии на нашей стороне",
      "Старт возможен за 1–2 недели",
      "Останавливаете за месяц, если не нужно",
      "Команду можно быстро расширить",
      "Техлид отвечает за качество",
      "Если разработчик уходит, его заменяют",
      "Код и права принадлежат вам",
      "Еженедельное демо и отчёт",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Проекты, которые мы вели",
    sub: "Каждый проект с нуля: анализ, дизайн и разработка выполнены нами.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Зачем нужен",
    h: "Что аутсорсинг даёт бизнесу",
    sub: "Это не дешёвая замена найму, а другая модель управления.",
    items: [
      {
        t: "Быстрый старт",
        d: "Наём разработчика обычно занимает 1–3 месяца. В аутсорсинге специалист входит в проект за 1–2 недели.",
      },
      {
        t: "Гибкий объём",
        d: "В активной фазе команда расширяется, в спокойной — сокращается. Проблемы увольнения не возникает.",
      },
      {
        t: "Нет скрытых расходов",
        d: "Налоги, отпуска, больничные, техника, лицензии и обучение уже включены в ежемесячную оплату.",
      },
      {
        t: "Вы не зависите от одного человека",
        d: "Если разработчик заболел или ушёл, его заменяют из команды. Проект не останавливается.",
      },
      {
        t: "Обмен опытом",
        d: "Специалист не один: за ним команда, технический руководитель и опыт других проектов.",
      },
      {
        t: "Контроль качества",
        d: "Code review, техническая документация и стандарты обязательны внутри команды. При найме одного разработчика этого обычно нет.",
      },
    ],
  },
  audience: {
    eyebrow: "Кто заказывает",
    h: "Кому выгоден IT-аутсорсинг",
    sub: "Случаи, когда содержать свой IT-отдел не оправдано или пока рано.",
    items: [
      {
        t: "Компании без IT-отдела",
        d: "Нужен сайт, система или приложение, но держать постоянного разработчика не оправдано.",
      },
      {
        t: "Команды с временной перегрузкой",
        d: "Свои разработчики есть, но сроки поджимают — мы подключаемся как дополнительная мощность.",
      },
      {
        t: "Недостающая экспертиза",
        d: "Мобильная разработка, DevOps, дизайн или тестирование — брать в штат под один проект дорого.",
      },
      {
        t: "Стартапы",
        d: "Технической команды ещё нет, а продукт нужно выпустить быстро. Позже команду можно перевести к себе.",
      },
      {
        t: "Зарубежные компании",
        d: "Работать с квалифицированной командой по местным ставкам, не открывая представительство в Узбекистане.",
      },
      {
        t: "Поддержка существующей системы",
        d: "Сайт или программа есть, а создавшей их команды нет — мы берём поддержку на себя.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость IT-аутсорсинга — ежемесячные тарифы",
    sub: "Услуга работает по ежемесячной оплате. Договор прекращается с уведомлением за месяц.",
    note:
      "Цены указаны на 2026 год и за один месяц; итоговая ставка зависит от уровня специалиста (junior / middle / senior) и направления. Минимальный срок — 2 месяца. Облачные и сторонние сервисы оплачиваются отдельно.",
    tiers: [
      {
        name: "Специалист",
        tagline: "Один разработчик на полную занятость",
        price: "15 000 000",
        priceNote: "сум / месяц",
        term: "Минимум 2 месяца",
        best: "Постоянному объёму работ, который тянет один человек",
        cta: "Запросить специалиста",
        features: [
          "Один специалист на полной занятости (около 160 часов в месяц)",
          "Направление выбираете вы: frontend, backend, мобильная разработка, QA или дизайн",
          "Работа в вашей системе (Jira, Trello или нашей)",
          "Еженедельное демо и отчёт о выполненных работах",
          "Code review со стороны технического руководителя",
          "Замена на время болезни или отпуска",
          "Техника, лицензии и рабочее место на нашей стороне",
          "Код в вашем репозитории",
          "Прекращение с уведомлением за месяц",
        ],
      },
      {
        name: "Команда",
        tagline: "Команда из 3–4 человек",
        price: "45 000 000",
        priceNote: "сум / месяц",
        term: "Минимум 3 месяца",
        best: "Постоянной работе над полноценным продуктом",
        cta: "Запросить команду",
        featured: true,
        features: [
          "3–4 специалиста (обычно backend, frontend, QA и частично дизайн)",
          "Менеджер проекта и технический руководитель",
          "Работа спринтами и дорожная карта",
          "Еженедельное демо, отчёт по итогам каждого спринта",
          "Обязательные code review, тестирование и техническая документация",
          "DevOps: серверы, CI/CD, мониторинг и резервное копирование",
          "Возможность ежемесячно корректировать состав команды",
          "Весь код и права принадлежат вам",
          "Прекращение с уведомлением за месяц",
        ],
      },
      {
        name: "Dedicated",
        tagline: "Расширенная команда",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Постоянному развитию продукта и нескольким направлениям",
        cta: "Запросить предложение",
        features: [
          "Выделенная команда из 5+ специалистов",
          "Несколько направлений параллельно (веб, мобильная разработка, DevOps, аналитика)",
          "Полная интеграция в ваши процессы и календарь",
          "Консультации по архитектуре и технической стратегии (CTO as a service)",
          "Согласованный SLA и время реакции",
          "Работа по требованиям безопасности и NDA",
          "Возможность поэтапного перевода команды в ваш штат",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная консультация и оценка задачи",
      "Подбор специалиста и знакомство с вами (вы можете провести собеседование)",
      "Пробный период: если в первые 2 недели специалист не подошёл, меняем",
      "Техника, лицензии на ПО и рабочее место",
      "Все вопросы налогов и трудовых отношений",
      "Code review и контроль качества со стороны техлида",
      "Еженедельное демо и отчёт о выполненных работах",
      "Работа в вашем репозитории — код у вас с самого начала",
      "Соглашение о конфиденциальности (NDA)",
      "Замена на время болезни и отпуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как начинается сотрудничество",
    sub: "Обычно от первого разговора до начала работ проходит 1–2 недели.",
    steps: [
      {
        t: "Бесплатная консультация",
        time: "1–2 дня",
        d: "Обсуждаем задачу, технологии и объём. Говорим, какие специалисты и на какой срок нужны.",
      },
      {
        t: "Согласование состава",
        time: "2–4 дня",
        d: "Предлагаем кандидатов. При желании вы сами проводите собеседование и выбираете.",
      },
      {
        t: "Договор и NDA",
        time: "1–2 дня",
        d: "Письменно фиксируем ежемесячные условия, срок, конфиденциальность и права на интеллектуальную собственность.",
      },
      {
        t: "Вход в проект",
        time: "3–5 дней",
        d: "Специалист подключается к вашим системам, изучает код и берёт первые задачи.",
      },
      {
        t: "Постоянная работа",
        time: "постоянно",
        d: "Работа спринтами, еженедельное демо и отчёт. Размер команды меняется под потребность.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы об IT-аутсорсинге.",
    items: [
      {
        q: "Сколько стоит IT-аутсорсинг?",
        a: "Один специалист на полной занятости — от 15 000 000 сум в месяц. Команда из 3–4 человек (с менеджером проекта и техлидом) — от 45 000 000 сум в месяц. Для расширенной команды или нескольких направлений цена определяется по договору. Точная ставка зависит от уровня специалиста (junior / middle / senior) и направления.",
      },
      {
        q: "Разве нанять разработчика самому не дешевле?",
        a: "Если сравнивать только оклад — да. Но если добавить налоги, отпуска, больничные, технику, лицензии, стоимость найма и простои, разница заметно сокращается. К тому же в аутсорсинге за специалистом стоит команда: если он уходит или заболел, проект не останавливается.",
      },
      {
        q: "Могу ли я сам выбрать специалиста?",
        a: "Да. Мы предлагаем кандидатов, вы проводите с ними собеседование и выбираете. Если в первые 2 недели человек не подошёл, мы его заменим — это входит в стоимость.",
      },
      {
        q: "По чьим правилам они работают?",
        a: "По вашим. Специалист работает в вашей системе задач (Jira, Trello, Notion), участвует в ваших встречах и выполняет ваши приоритеты. Мы контролируем качество и техническую сторону.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Работа с самого начала ведётся в вашем Git-репозитории, а все права на интеллектуальную собственность закрепляются за вами в договоре.",
      },
      {
        q: "Как обеспечивается конфиденциальность?",
        a: "Каждое сотрудничество начинается с NDA. При необходимости заключаются отдельные соглашения о конфиденциальности со специалистами и ограничиваются права доступа.",
      },
      {
        q: "Когда можно прекратить договор?",
        a: "После минимального срока (2 месяца для тарифа «Специалист», 3 месяца для «Команды») вы можете прекратить сотрудничество в любой момент с уведомлением за месяц. Штрафов и доплат нет.",
      },
      {
        q: "Можно ли позже перевести команду в свой штат?",
        a: "Да, это обычный сценарий. В тарифе Dedicated условия поэтапного перевода команды к вам согласуются отдельно.",
      },
      {
        q: "Вы работаете удалённо или в нашем офисе?",
        a: "Обычно удалённо — так быстрее и дешевле. При необходимости специалист может регулярно бывать в вашем офисе или работать в гибридном режиме; это фиксируется в договоре.",
      },
    ],
  },
  cta: {
    h: "Усилим вашу команду?",
    p: "На бесплатной консультации оценим задачу и скажем, какие специалисты и на какой срок нужны. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "IT outsourcing — developers and teams from 15M UZS per month",
    description:
      "IT outsourcing: an experienced developer or a full team from 15M UZS per month. No hiring, taxes or holiday admin. A small team — from 45M UZS per month. Tashkent and remote.",
  },
  hero: {
    eyebrow: "IT outsourcing / Remote team",
    h1: "IT outsourcing — from 15M UZS per month",
    lead:
      "Building your own IT department means hiring, taxes, holidays and hardware. With outsourcing you pay for output: an experienced developer or a full team joins your project now, and can be stood down with a month's notice.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Start within 1–2 weeks",
      "Code and rights entirely yours",
    ],
  },
  intro: {
    h: "What is IT outsourcing and who benefits from it?",
    p: [
      "IT outsourcing means drawing the specialists you need from an external team instead of building an in-house IT department. You set the task; we assign a developer, designer, tester or project manager. They work on your project, by your rules and to your calendar.",
      "The difference is that you do not deal with hiring, taxes, holidays, sick leave, hardware or training. When a specialist is no longer needed the engagement ends with a month's notice. When a new direction opens, the team scales up within weeks.",
      "At Innosoft Systems outsourcing is not 'selling hours'. Every project has a technical lead accountable for architecture, code quality and deadlines. You do not have to supervise a developer daily — you get a weekly demo and report.",
    ],
  },
  definition: {
    term: "What is IT outsourcing?",
    text:
      "IT outsourcing is engaging a developer or a full team from an external partner on a monthly basis instead of keeping IT specialists on your own payroll.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "Advantages of IT outsourcing",
    sub: "Why companies choose an external team over building their own IT department:",
    items: [
      "You do not deal with hiring",
      "No taxes, holidays or sick leave",
      "Hardware and licences are on us",
      "You can start within 1–2 weeks",
      "Stand down with a month's notice",
      "The team can scale quickly",
      "A tech lead is accountable for quality",
      "If a developer leaves, they are replaced",
      "The code and rights are yours",
      "Weekly demos and reports",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Projects we have run",
    sub: "Every project from scratch: analysis, design and engineering delivered by us.",
    cta: "All projects",
    slugs: ["logistatrans-app", "anibla", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What outsourcing gives your business",
    sub: "This is not a cheap substitute for hiring — it is a different management model.",
    items: [
      {
        t: "A fast start",
        d: "Hiring a developer usually takes one to three months. With outsourcing a specialist joins the project in one to two weeks.",
      },
      {
        t: "Flexible capacity",
        d: "The team grows in busy phases and shrinks in quiet ones. There is no redundancy problem.",
      },
      {
        t: "No hidden costs",
        d: "Taxes, holidays, sick leave, hardware, licences and training are already inside the monthly fee.",
      },
      {
        t: "You do not depend on one person",
        d: "If a developer falls ill or leaves, the team covers. The project does not stall.",
      },
      {
        t: "Shared experience",
        d: "The specialist is not alone: behind them stand a team, a technical lead and experience from other projects.",
      },
      {
        t: "Quality control",
        d: "Code review, technical documentation and standards are mandatory inside the team — something a single hire rarely brings.",
      },
    ],
  },
  audience: {
    eyebrow: "Who orders it",
    h: "Who benefits from IT outsourcing",
    sub: "Situations where maintaining an in-house IT department is not justified, or not yet.",
    items: [
      {
        t: "Companies without an IT department",
        d: "You need a website, system or app, but a permanent developer is not justified.",
      },
      {
        t: "Teams under temporary load",
        d: "You have your own developers but deadlines are tight — we join as extra capacity.",
      },
      {
        t: "Missing expertise",
        d: "Mobile development, DevOps, design or testing — expensive to hire for a single project.",
      },
      {
        t: "Startups",
        d: "No technical team yet, but the product must ship fast. The team can be transferred in-house later.",
      },
      {
        t: "Foreign companies",
        d: "Work with a qualified team at local rates without opening a representative office in Uzbekistan.",
      },
      {
        t: "Supporting an existing system",
        d: "You have a website or program but not the team that built it — we take over support.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "IT outsourcing price — monthly plans",
    sub: "This service works on a monthly basis. Engagements end with a month's notice.",
    note:
      "Prices are for 2026 and per month; the final rate depends on seniority (junior / middle / senior) and discipline. Minimum term is 2 months. Cloud and third-party services are billed separately.",
    tiers: [
      {
        name: "Specialist",
        tagline: "One full-time developer",
        price: "15,000,000",
        priceNote: "UZS / month",
        term: "Minimum 2 months",
        best: "Steady work that one person can carry",
        cta: "Request a specialist",
        features: [
          "One full-time specialist (around 160 hours a month)",
          "You choose the discipline: frontend, backend, mobile, QA or design",
          "Work inside your systems (Jira, Trello or ours)",
          "Weekly demo and a report of work completed",
          "Code review by a technical lead",
          "Cover during illness or holiday",
          "Hardware, licences and workspace on our side",
          "Code in your repository",
          "Termination with a month's notice",
        ],
      },
      {
        name: "Team",
        tagline: "A team of three to four",
        price: "45,000,000",
        priceNote: "UZS / month",
        term: "Minimum 3 months",
        best: "Continuous work on a full product",
        cta: "Request a team",
        featured: true,
        features: [
          "3–4 specialists (typically backend, frontend, QA and part-time design)",
          "A project manager and a technical lead",
          "Sprint-based delivery and a roadmap",
          "Weekly demos and a report at the end of each sprint",
          "Mandatory code review, testing and technical documentation",
          "DevOps: servers, CI/CD, monitoring and backups",
          "Team composition adjustable month to month",
          "All code and rights belong to you",
          "Termination with a month's notice",
        ],
      },
      {
        name: "Dedicated",
        tagline: "Extended team",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Continuous product development across several disciplines",
        cta: "Request a quote",
        features: [
          "A dedicated team of five or more specialists",
          "Several disciplines in parallel (web, mobile, DevOps, analytics)",
          "Full integration into your processes and calendar",
          "Architecture and technical strategy advice (CTO as a service)",
          "An agreed SLA and response times",
          "Work under your security requirements and NDA",
          "Option to transfer the team to your payroll in stages",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free consultation and task assessment",
      "Specialist selection and introduction (you may interview them)",
      "A trial period: if the fit is wrong in the first two weeks, we replace them",
      "Hardware, software licences and workspace",
      "All tax and employment matters",
      "Code review and quality control by a technical lead",
      "Weekly demos and reports of work completed",
      "Work in your repository — the code is yours from day one",
      "A non-disclosure agreement (NDA)",
      "Cover during illness and holiday",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How the engagement starts",
    sub: "From first conversation to work starting is usually one to two weeks.",
    steps: [
      {
        t: "Free consultation",
        time: "1–2 days",
        d: "We discuss your task, technologies and scope, and advise which specialists you need and for how long.",
      },
      {
        t: "Agreeing the team",
        time: "2–4 days",
        d: "We propose candidates. If you wish, you interview them yourself and make the choice.",
      },
      {
        t: "Contract and NDA",
        time: "1–2 days",
        d: "Monthly terms, duration, confidentiality and intellectual property rights are set out in writing.",
      },
      {
        t: "Onboarding",
        time: "3–5 days",
        d: "The specialist connects to your systems, studies the codebase and picks up the first tasks.",
      },
      {
        t: "Ongoing work",
        time: "ongoing",
        d: "Sprint-based delivery with weekly demos and reports. Team size flexes with demand.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about IT outsourcing.",
    items: [
      {
        q: "How much does IT outsourcing cost?",
        a: "One full-time specialist starts at 15,000,000 UZS per month. A team of three to four (with a project manager and technical lead) starts at 45,000,000 UZS per month. For an extended team or several disciplines the price is agreed per engagement. The exact rate depends on seniority (junior / middle / senior) and discipline.",
      },
      {
        q: "Isn't hiring a developer directly cheaper?",
        a: "On salary alone, yes. But once you add taxes, holidays, sick leave, hardware, licences, recruitment costs and idle time, the gap narrows considerably. On top of that, outsourcing puts a team behind the individual: if they leave or fall ill, the project keeps moving.",
      },
      {
        q: "Can I choose the specialist myself?",
        a: "Yes. We propose candidates, you interview them and decide. If the fit is wrong in the first two weeks we replace them at no extra cost.",
      },
      {
        q: "Whose process do they follow?",
        a: "Yours. The specialist works in your task system (Jira, Trello, Notion), joins your meetings and delivers your priorities. We oversee quality and the technical side.",
      },
      {
        q: "Who owns the code?",
        a: "You do. Work runs in your Git repository from day one, and all intellectual property rights are assigned to you in the contract.",
      },
      {
        q: "How is confidentiality handled?",
        a: "Every engagement starts with an NDA. Where required we sign separate confidentiality agreements with individual specialists and restrict access rights.",
      },
      {
        q: "When can I end the engagement?",
        a: "After the minimum term (2 months for Specialist, 3 months for Team) you can end it at any point with a month's notice. There are no penalties or extra charges.",
      },
      {
        q: "Can the team be moved onto our payroll later?",
        a: "Yes, that is a common scenario. Under the Dedicated plan the terms for transferring the team to you in stages are agreed separately.",
      },
      {
        q: "Do you work remotely or from our office?",
        a: "Usually remotely — it is faster and cheaper. Where needed a specialist can attend your office regularly or work in a hybrid arrangement; this is set out in the contract.",
      },
    ],
  },
  cta: {
    h: "Shall we strengthen your team?",
    p: "In a free consultation we assess your task and advise which specialists you need and for how long. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const IT_OUTSOURCING: Record<Locale, ServiceContent> = { uz, ru, en };
