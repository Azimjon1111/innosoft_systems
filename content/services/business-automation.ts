import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "Biznes jarayonlarini avtomatlashtirish" xizmat sahifasi.
 * SEO: "biznes avtomatlashtirish", "jarayonlarni avtomatlashtirish",
 * "Excel'dan chiqish", "hujjat aylanmasi", "Telegram bot bilan
 * avtomatlashtirish", "integratsiya", "avtomatlashtirish narxi".
 */

const uz: ServiceContent = {
  meta: {
    title: "Biznes jarayonlarini avtomatlashtirish — 15 mln so'mdan",
    description:
      "Qo'lda bajarilayotgan ishlarni avtomatlashtirish 15 mln so'mdan. Excel, Telegram, sayt va 1C bir tizimga bog'lanadi; hisobot va hujjat o'zi shakllanadi. To'liq yechim — 35 mln so'm.",
  },
  hero: {
    eyebrow: "Biznes avtomatlashtirish",
    h1: "Biznes jarayonlarini avtomatlashtirish — 15 mln so'mdan",
    lead:
      "Xodimlaringiz vaqtining katta qismini bir joydan ikkinchi joyga ma'lumot ko'chirishga sarflayaptimi? Biz shu takrorlanuvchi ishlarni dasturga topshiramiz: ariza o'zi qayd etiladi, hujjat o'zi shakllanadi, hisobot o'zi yig'iladi.",
    ctaPrimary: "Bepul konsultatsiya olish",
    ctaSecondary: "Narxlarni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "3–8 haftada natija",
      "Mavjud dasturlaringiz bilan bog'lanadi",
    ],
  },
  intro: {
    h: "Biznes avtomatlashtirish nima va u nimadan boshlanadi?",
    p: [
      "Avtomatlashtirish — bu butun biznesni bir kechada dasturga o'tkazish emas. Bu — har kuni takrorlanadigan, ko'p vaqt oladigan va xatoga moyil ishlarni topib, ularni dasturga topshirish. Masalan: saytdan kelgan arizani qo'lda Excel'ga ko'chirish, hisob-fakturani qo'lda to'ldirish, har oy hisobotni bir necha fayldan yig'ish, xodimga vazifani qo'lda eslatib turish.",
      "Ko'p kompaniya «bizga CRM yoki ERP kerak» deb boshlaydi, aslida esa muammo ikki-uchta aniq jarayonda bo'ladi. Katta tizim qurishdan oldin shu jarayonlarni avtomatlashtirish ancha arzon va tez natija beradi — ba'zan bir necha haftada.",
      "Innosoft Systems avval jarayonni o'lchaydi: qaysi ish qancha vaqt olayapti va qayerda xato chiqayapti. Keyin eng ko'p vaqt yeyayotgan joydan boshlaydi. Mavjud dasturlaringizni (1C, Excel, Google Sheets, sayt, Telegram) tashlab yubormaymiz — ularni bir-biriga bog'laymiz.",
    ],
  },
  definition: {
    term: "Biznes avtomatlashtirish nima?",
    text:
      "Biznes avtomatlashtirish — takrorlanuvchi qo'l mehnatini (ma'lumot kiritish, hujjat tayyorlash, hisobot yig'ish, eslatma yuborish) dasturga topshirib, vaqt va xatolarni kamaytirish.",
  },
  quickWins: {
    eyebrow: "Qisqacha",
    h: "Avtomatlashtirish nima beradi",
    sub: "Nima uchun avtomatlashtirish katta tizimdan oldin qilinadi:",
    items: [
      "Qo'lda ma'lumot ko'chirish tugaydi",
      "Inson xatosi keskin kamayadi",
      "Hujjat bir soniyada shakllanadi",
      "Hisobot o'zi yig'iladi",
      "Hech kim vazifani unutmaydi",
      "Mavjud dasturlar bir-biriga bog'lanadi",
      "Natija 3–8 haftada ko'rinadi",
      "Katta tizimdan arzonroq",
      "Xodim sonini oshirmasdan hajm ko'tariladi",
      "Keyinchalik CRM/ERP'ga o'sadi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz avtomatlashtirgan jarayonlar",
    sub: "Har bir yechim noldan: jarayon tahlili, dizayn va texnik qismi biz tomonimizdan tayyorlangan.",
    cta: "Barcha loyihalar",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "Avtomatlashtirish biznesga nima beradi?",
    sub: "Bu — xodimni almashtirish emas, uni takrorlanuvchi ishdan ozod qilish.",
    items: [
      {
        t: "Vaqt qaytadi",
        d: "Kuniga bir soatlik qo'l mehnati — oyiga 20 soatdan ortiq. Bu vaqt mijoz bilan ishlashga yoki sotuvga yo'naltiriladi.",
      },
      {
        t: "Xato kamayadi",
        d: "Qo'lda ko'chirishda raqam adashadi, ustun surilib ketadi. Dastur esa har safar bir xil bajaradi va tekshiradi.",
      },
      {
        t: "Hech narsa unutilmaydi",
        d: "Muddat yaqinlashganda eslatma o'zi ketadi, javob berilmagan ariza ko'rinib turadi. «Esdan chiqibdi» degan sabab yo'qoladi.",
      },
      {
        t: "Mavjud dasturlar bog'lanadi",
        d: "1C, Excel, Google Sheets, sayt, Telegram va telefoniya bir-biriga ulanadi. Hech narsani tashlab yubormaysiz.",
      },
      {
        t: "Tez natija",
        d: "To'liq CRM yoki ERP oylar oladi. Bitta aniq jarayonni avtomatlashtirish esa ko'pincha 3–8 haftada ishga tushadi.",
      },
      {
        t: "O'sishga tayyorgarlik",
        d: "Buyurtma ikki barobar oshsa, avtomatlashtirilgan jarayon ko'taradi. Qo'l mehnati esa ko'tarolmaydi — yangi xodim kerak bo'ladi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlar qiladi",
    h: "Qanaqa jarayonlar avtomatlashtiriladi",
    sub: "Eng ko'p uchraydigan va eng tez o'zini oqlaydigan yo'nalishlar.",
    items: [
      {
        t: "Ariza va lidlarni yig'ish",
        d: "Sayt, Instagram, Telegram va telefondan kelgan murojaatlar bitta ro'yxatga tushadi va mas'ulga o'zi taqsimlanadi.",
      },
      {
        t: "Hujjat aylanmasi",
        d: "Shartnoma, hisob-faktura, akt va ariza shakli avtomatik to'ldiriladi va tasdiqlash zanjiridan o'tadi.",
      },
      {
        t: "Hisobotlar",
        d: "Har oy qo'lda yig'iladigan hisobot bir necha manbadan o'zi shakllanadi va belgilangan vaqtda yuboriladi.",
      },
      {
        t: "Ombor va qoldiq",
        d: "Sotuv, kirim va chiqim bitta joyda hisoblanadi; qoldiq kamayganda ogohlantirish keladi.",
      },
      {
        t: "Xodimlar bilan ishlash",
        d: "Ta'til va ish vaqti arizalari, davomat, vazifa taqsimoti va eslatmalar — Telegram bot orqali ham.",
      },
      {
        t: "Mijozga xabar berish",
        d: "Buyurtma holati, to'lov eslatmasi va takroriy tashrif haqida SMS yoki Telegram xabari o'zi yuboriladi.",
      },
    ],
  },
  pricing: {
    eyebrow: "Narxlar",
    h: "Avtomatlashtirish narxi — 3 ta tarif",
    sub: "Narxlar oshkora va bir martalik. Har bir tarifga jarayon tahlili, o'qitish va qo'llab-quvvatlash kiradi.",
    note:
      "Narxlar 2026-yil uchun ko'rsatilgan; yakuniy hisob-kitob bepul jarayon tahlilidan keyin, avtomatlashtiriladigan jarayonlar soniga qarab tasdiqlanadi. Uchinchi tomon xizmatlari (SMS shlyuz, telefoniya, bulut) alohida to'lanadi.",
    tiers: [
      {
        name: "Fokus",
        tagline: "1–2 ta jarayon",
        price: "15 000 000",
        priceNote: "so'mdan",
        term: "3–5 hafta",
        best: "Eng ko'p vaqt yeyayotgan bitta jarayonni tez hal qilish",
        cta: "Fokus'ni tanlash",
        features: [
          "Jarayon tahlili va vaqt o'lchovi (qayerda qancha vaqt ketayapti)",
          "1–2 ta jarayonni to'liq avtomatlashtirish",
          "Arizalarni bitta joyga yig'ish (sayt, Telegram, telefon)",
          "Hujjat yoki hisobotni avtomatik shakllantirish",
          "Telegram orqali bildirishnoma va eslatmalar",
          "Google Sheets yoki Excel bilan bog'lanish",
          "Oddiy boshqaruv paneli",
          "Xodimlarni o'qitish va qo'llanma",
          "6 oylik texnik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Tizim",
        tagline: "Bo'lim jarayonlari to'liq",
        price: "35 000 000",
        priceNote: "so'm",
        term: "6–10 hafta",
        best: "Butun bo'lim ishini (sotuv, ombor yoki hujjat aylanmasi) tartibga solish",
        cta: "Tizim'ni tanlash",
        featured: true,
        features: [
          "Barcha Fokus imkoniyatlari",
          "4–8 ta bog'liq jarayonni avtomatlashtirish",
          "Tasdiqlash zanjiri (kim ko'radi, kim tasdiqlaydi)",
          "Rollar va kirish huquqlari",
          "1C yoki buxgalteriya tizimi bilan integratsiya",
          "IP-telefoniya yoki SMS shlyuz ulash",
          "Shartlarga asoslangan avtomatik qoidalar (agar... unda...)",
          "Boshqaruv paneli: ko'rsatkichlar va yuklama",
          "Mobil qurilmaga moslashuv",
          "Texnik hujjatlar va kodni topshirish",
          "Bo'limlar bo'yicha o'qitish va 6 oylik qo'llab-quvvatlash",
        ],
      },
      {
        name: "Individual",
        tagline: "Kompaniya bo'ylab",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Loyihaga qarab",
        best: "Bir nechta bo'lim, murakkab integratsiya va ko'p filial",
        cta: "Taklif so'rash",
        features: [
          "Kompaniya bo'ylab jarayonlar auditi va yo'l xaritasi",
          "Bir nechta bo'lim va filial bo'ylab avtomatlashtirish",
          "ERP yoki CRM tizimiga o'sish rejasi",
          "Murakkab integratsiyalar (bank, davlat portallari, marketpleyslar)",
          "Sun'iy intellekt: hujjatdan ma'lumot o'qish, matn tahlili",
          "Xavfsizlik auditi va kirish huquqlari siyosati",
          "Kelishilgan SLA bo'yicha qo'llab-quvvatlash",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Nimalar kiradi",
    h: "Har bir tarifga standart tarzda kiradi",
    sub: "Bular alohida to'lanadigan «qo'shimcha» emas — bazaviy tarifda ham bor.",
    items: [
      "Bepul konsultatsiya va jarayon auditi",
      "Vaqt o'lchovi: qaysi ish qancha vaqt olayotgani raqamda",
      "Avtomatlashtirish yo'l xaritasi va prioritetlar",
      "Mavjud dasturlaringizni saqlab qolgan holda bog'lash",
      "Ma'lumotlarni ko'chirish (Excel, Google Sheets, eski dastur)",
      "Rollar va kirish huquqlari sozlamasi",
      "Xavfsiz ulanish (HTTPS) va zaxira nusxa",
      "Xodimlar uchun o'qitish va video-qo'llanma",
      "Git repozitoriysi va kodning to'liq mulkchiligi sizda",
      "Ishga tushgandan keyin 6 oylik texnik qo'llab-quvvatlash",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "Avtomatlashtirish qanday amalga oshiriladi",
    sub: "Beshta bosqich. Birinchisi eng muhimi: nimani avtomatlashtirish kerakligini raqam ko'rsatadi.",
    steps: [
      {
        t: "Jarayon auditi",
        time: "3–7 kun",
        d: "Xodimlar bilan birga kunlik ishni ko'rib chiqamiz va qaysi vazifa qancha vaqt olayotganini o'lchaymiz.",
      },
      {
        t: "Prioritetlash",
        time: "2–3 kun",
        d: "Eng ko'p vaqt yeyayotgan va eng oson avtomatlashtiriladigan jarayon tanlanadi. Kutilayotgan tejamkorlik hisoblanadi.",
      },
      {
        t: "Yechimni loyihalash",
        time: "1 hafta",
        d: "Jarayonning yangi ko'rinishi chiziladi: nima o'zi bajariladi, nima odam qo'lida qoladi, qanday integratsiya kerak.",
      },
      {
        t: "Dasturlash va ulash",
        time: "2–8 hafta",
        d: "Yechim quriladi va mavjud tizimlaringizga (1C, sayt, Telegram, Excel) ulanadi. Har bosqichda sinab ko'rasiz.",
      },
      {
        t: "Ishga tushirish va o'lchash",
        time: "1–2 hafta",
        d: "Xodimlar o'qitiladi, jarayon yangi tartibda ishlaydi. Bir oydan keyin tejamkorlikni raqamda solishtiramiz.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "Biznes avtomatlashtirish bo'yicha eng ko'p so'raladigan savollarga qisqa javoblar.",
    items: [
      {
        q: "Avtomatlashtirish qancha turadi?",
        a: "Bizda narxlar 15 000 000 so'mdan boshlanadi — bu 1–2 ta aniq jarayonni to'liq avtomatlashtirish. Butun bo'lim jarayonlari (4–8 ta bog'liq jarayon, tasdiqlash zanjiri, 1C integratsiyasi) 35 000 000 so'm turadi. Kompaniya bo'ylab audit va bir nechta bo'lim kerak bo'lsa, narx loyihaga qarab kelishuv asosida belgilanadi.",
      },
      {
        q: "Bizga CRM kerakmi yoki avtomatlashtirish?",
        a: "Agar muammo aniq bir-ikki jarayonda bo'lsa (masalan, arizalar yo'qolayapti yoki hisobot qo'lda yig'ilayapti), avtomatlashtirish arzonroq va tezroq. Agar butun savdo bo'limi tartibsiz bo'lsa — CRM to'g'ri yechim. Bepul auditda qaysi biri sizga kerakligini ochiq aytamiz.",
      },
      {
        q: "Mavjud dasturlarimizni tashlab yuborish kerakmi?",
        a: "Yo'q. Aksincha — biz ularni bir-biriga bog'laymiz. 1C, Excel, Google Sheets, sayt, Telegram va telefoniya o'z joyida qoladi, faqat ular orasidagi qo'l mehnati yo'qoladi.",
      },
      {
        q: "Natija qachon ko'rinadi?",
        a: "Fokus tarifi 3–5 haftada ishga tushadi, ya'ni birinchi oydayoq tejamkorlikni sezasiz. Tizim tarifi 6–10 hafta oladi, lekin u ham bosqichma-bosqich ishga tushiriladi.",
      },
      {
        q: "Bu xodimlarni ishdan bo'shatish demakmi?",
        a: "Odatda yo'q. Ko'p mijozimizda avtomatlashtirishdan keyin xodim soni o'zgarmaydi, lekin ular bir xil jamoada ikki barobar ko'p ish hajmini ko'taradi. Takrorlanuvchi ish dasturga o'tadi, odam esa mijoz va qaror talab qiladigan ishga o'tadi.",
      },
      {
        q: "Xodimlar qarshilik qilmaydimi?",
        a: "Shuning uchun auditni ularning o'zi bilan birga o'tkazamiz: qaysi ish charchatayotganini ular aytadi. Odam odatda o'zi yoqtirmaydigan ishning avtomatlashtirilishiga qarshi bo'lmaydi.",
      },
      {
        q: "Keyinchalik CRM yoki ERP'ga o'tsak bo'ladimi?",
        a: "Ha, va bu tabiiy yo'l. Avtomatlashtirilgan jarayonlar keyinchalik yagona tizimga yig'iladi — ishlangan mantiq va integratsiyalar qayta ishlatiladi, noldan boshlanmaydi.",
      },
      {
        q: "Kod kimga tegishli bo'ladi?",
        a: "Sizga. Loyiha sizning Git repozitoriyingizda olib boriladi, topshirishda barcha kod, hujjat va kirish huquqlari to'liq sizga o'tadi.",
      },
    ],
  },
  cta: {
    h: "Qaysi ish eng ko'p vaqtingizni olayapti?",
    p: "Bepul auditda jarayonlaringizni o'lchaymiz, nimani avtomatlashtirish eng ko'p foyda berishini aytamiz va aniq narx bilan muddatni belgilaymiz. Majburiyat yo'q.",
    button: "Bepul konsultatsiya olish",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "Автоматизация бизнес-процессов — от 15 млн сум",
    description:
      "Автоматизация ручной работы от 15 млн сум. Excel, Telegram, сайт и 1С связываются в одну систему; документы и отчёты формируются сами. Полное решение — 35 млн сум.",
  },
  hero: {
    eyebrow: "Автоматизация бизнеса",
    h1: "Автоматизация бизнес-процессов — от 15 млн сум",
    lead:
      "Сотрудники тратят половину времени на перенос данных из одного места в другое? Мы передаём эту повторяющуюся работу программе: заявка фиксируется сама, документ формируется сам, отчёт собирается сам.",
    ctaPrimary: "Получить бесплатную консультацию",
    ctaSecondary: "Посмотреть цены",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Результат за 3–8 недель",
      "Связываем с вашими текущими программами",
    ],
  },
  intro: {
    h: "Что такое автоматизация бизнеса и с чего она начинается?",
    p: [
      "Автоматизация — это не перевод всего бизнеса в программу за одну ночь. Это поиск ежедневных, затратных по времени и склонных к ошибкам операций и передача их программе. Например: вручную переносить заявку с сайта в Excel, вручную заполнять счёт-фактуру, каждый месяц собирать отчёт из нескольких файлов, вручную напоминать сотруднику о задаче.",
      "Многие компании начинают со слов «нам нужна CRM или ERP», хотя проблема сидит в двух-трёх конкретных процессах. Автоматизировать их до постройки большой системы заметно дешевле и быстрее — иногда результат появляется за пару недель.",
      "Innosoft Systems сначала измеряет процесс: сколько времени занимает та или иная работа и где возникают ошибки. Затем начинает с того, что съедает больше всего времени. Ваши текущие программы (1С, Excel, Google Sheets, сайт, Telegram) мы не выбрасываем — мы их связываем.",
    ],
  },
  definition: {
    term: "Что такое автоматизация бизнеса?",
    text:
      "Автоматизация бизнеса — передача повторяющейся ручной работы (ввод данных, подготовка документов, сбор отчётов, напоминания) программе, чтобы сократить время и ошибки.",
  },
  quickWins: {
    eyebrow: "Коротко",
    h: "Что даёт автоматизация",
    sub: "Почему автоматизацию делают раньше большой системы:",
    items: [
      "Ручной перенос данных прекращается",
      "Человеческие ошибки резко сокращаются",
      "Документ формируется за секунду",
      "Отчёт собирается сам",
      "Никто не забывает о задаче",
      "Текущие программы связываются между собой",
      "Результат виден за 3–8 недель",
      "Дешевле большой системы",
      "Объём растёт без роста штата",
      "Позже вырастает в CRM или ERP",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Процессы, которые мы автоматизировали",
    sub: "Каждое решение с нуля: анализ процессов, дизайн и разработка — наши.",
    cta: "Все проекты",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Зачем нужна",
    h: "Что автоматизация даёт бизнесу",
    sub: "Это не замена сотрудника, а освобождение его от рутины.",
    items: [
      {
        t: "Возвращается время",
        d: "Час ручной работы в день — больше 20 часов в месяц. Это время уходит на клиентов и продажи.",
      },
      {
        t: "Меньше ошибок",
        d: "При ручном переносе путается цифра, съезжает столбец. Программа выполняет одно и то же одинаково и проверяет себя.",
      },
      {
        t: "Ничего не забывается",
        d: "Напоминание уходит само при приближении срока, необработанная заявка видна. Причина «забыли» исчезает.",
      },
      {
        t: "Программы связываются",
        d: "1С, Excel, Google Sheets, сайт, Telegram и телефония соединяются между собой. Ничего выбрасывать не нужно.",
      },
      {
        t: "Быстрый результат",
        d: "Полноценные CRM или ERP занимают месяцы. Автоматизация одного процесса чаще всего запускается за 3–8 недель.",
      },
      {
        t: "Готовность к росту",
        d: "Если заказов станет вдвое больше, автоматизированный процесс выдержит. Ручной — нет, потребуется новый сотрудник.",
      },
    ],
  },
  audience: {
    eyebrow: "Что автоматизируют",
    h: "Какие процессы автоматизируются чаще всего",
    sub: "Направления, которые встречаются чаще других и окупаются быстрее всего.",
    items: [
      {
        t: "Сбор заявок и лидов",
        d: "Обращения с сайта, из Instagram, Telegram и по телефону попадают в один список и распределяются по ответственным.",
      },
      {
        t: "Документооборот",
        d: "Договор, счёт-фактура, акт и заявление заполняются автоматически и проходят цепочку согласования.",
      },
      {
        t: "Отчётность",
        d: "Ежемесячный отчёт, который собирали вручную, формируется из нескольких источников и уходит по расписанию.",
      },
      {
        t: "Склад и остатки",
        d: "Продажи, приход и расход считаются в одном месте; при снижении остатка приходит предупреждение.",
      },
      {
        t: "Работа с сотрудниками",
        d: "Заявления на отпуск и график, посещаемость, распределение задач и напоминания — в том числе через Telegram-бота.",
      },
      {
        t: "Уведомление клиентов",
        d: "Статус заказа, напоминание об оплате и о повторном визите отправляются сами по SMS или в Telegram.",
      },
    ],
  },
  pricing: {
    eyebrow: "Цены",
    h: "Стоимость автоматизации — 3 тарифа",
    sub: "Цены открытые и разовые. В каждый тариф входят анализ процессов, обучение и поддержка.",
    note:
      "Цены указаны на 2026 год; итоговая смета подтверждается после бесплатного анализа процессов и зависит от их количества. Услуги третьих сторон (SMS-шлюз, телефония, облако) оплачиваются отдельно.",
    tiers: [
      {
        name: "Фокус",
        tagline: "1–2 процесса",
        price: "15 000 000",
        priceNote: "сум",
        term: "3–5 недель",
        best: "Быстро закрыть один процесс, который съедает больше всего времени",
        cta: "Выбрать Фокус",
        features: [
          "Анализ процессов и замер времени (где сколько уходит)",
          "Полная автоматизация 1–2 процессов",
          "Сбор заявок в одно место (сайт, Telegram, телефон)",
          "Автоматическое формирование документа или отчёта",
          "Уведомления и напоминания через Telegram",
          "Связка с Google Sheets или Excel",
          "Простая панель управления",
          "Обучение сотрудников и инструкция",
          "6 месяцев технической поддержки",
        ],
      },
      {
        name: "Система",
        tagline: "Процессы отдела целиком",
        price: "35 000 000",
        priceNote: "сум",
        term: "6–10 недель",
        best: "Навести порядок в работе целого отдела (продажи, склад, документооборот)",
        cta: "Выбрать Систему",
        featured: true,
        features: [
          "Все возможности Фокуса",
          "Автоматизация 4–8 связанных процессов",
          "Цепочка согласования (кто видит, кто утверждает)",
          "Роли и права доступа",
          "Интеграция с 1С или бухгалтерской системой",
          "Подключение IP-телефонии или SMS-шлюза",
          "Автоматические правила по условиям (если... то...)",
          "Панель управления: показатели и загрузка",
          "Адаптация под мобильные",
          "Техническая документация и передача кода",
          "Обучение по отделам и 6 месяцев поддержки",
        ],
      },
      {
        name: "Индивидуально",
        tagline: "По всей компании",
        price: "По договору",
        priceNote: "",
        term: "По проекту",
        best: "Нескольким отделам, сложным интеграциям и сетям филиалов",
        cta: "Запросить предложение",
        features: [
          "Аудит процессов по всей компании и дорожная карта",
          "Автоматизация по нескольким отделам и филиалам",
          "План перехода к CRM или ERP",
          "Сложные интеграции (банк, государственные порталы, маркетплейсы)",
          "Искусственный интеллект: распознавание документов, анализ текста",
          "Аудит безопасности и политика прав доступа",
          "Поддержка по согласованному SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Что входит",
    h: "Входит в каждый тариф по умолчанию",
    sub: "Это не платные «допы» — всё есть даже в базовом тарифе.",
    items: [
      "Бесплатная консультация и аудит процессов",
      "Замер времени: сколько занимает каждая операция, в цифрах",
      "Дорожная карта автоматизации и приоритеты",
      "Связка с вашими текущими программами без их замены",
      "Перенос данных (Excel, Google Sheets, старая программа)",
      "Настройка ролей и прав доступа",
      "Защищённое подключение (HTTPS) и резервное копирование",
      "Обучение сотрудников и видеоинструкция",
      "Git-репозиторий и полное владение кодом на вашей стороне",
      "6 месяцев технической поддержки после запуска",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как проходит автоматизация",
    sub: "Пять этапов. Первый — главный: что автоматизировать, показывают цифры.",
    steps: [
      {
        t: "Аудит процессов",
        time: "3–7 дней",
        d: "Вместе с сотрудниками разбираем ежедневную работу и замеряем, сколько времени занимает каждая задача.",
      },
      {
        t: "Приоритизация",
        time: "2–3 дня",
        d: "Выбираем процесс, который съедает больше всего времени и автоматизируется проще всего. Считаем ожидаемую экономию.",
      },
      {
        t: "Проектирование решения",
        time: "1 неделя",
        d: "Рисуем новый вид процесса: что делается автоматически, что остаётся за человеком, какие нужны интеграции.",
      },
      {
        t: "Разработка и подключение",
        time: "2–8 недель",
        d: "Решение собирается и подключается к вашим системам (1С, сайт, Telegram, Excel). Вы пробуете на каждом этапе.",
      },
      {
        t: "Запуск и замер",
        time: "1–2 недели",
        d: "Обучаем сотрудников, процесс работает по-новому. Через месяц сравниваем экономию в цифрах.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Короткие ответы на самые частые вопросы об автоматизации бизнеса.",
    items: [
      {
        q: "Сколько стоит автоматизация?",
        a: "У нас цены начинаются от 15 000 000 сум — это полная автоматизация 1–2 конкретных процессов. Процессы целого отдела (4–8 связанных процессов, цепочка согласования, интеграция с 1С) стоят 35 000 000 сум. Для аудита по всей компании и нескольких отделов цена определяется по договору.",
      },
      {
        q: "Нам нужна CRM или автоматизация?",
        a: "Если проблема в одном-двух конкретных процессах (например, теряются заявки или отчёт собирается вручную), автоматизация дешевле и быстрее. Если беспорядок во всём отделе продаж — правильное решение CRM. На бесплатном аудите честно скажем, что нужно именно вам.",
      },
      {
        q: "Нужно ли отказываться от текущих программ?",
        a: "Нет, наоборот — мы их связываем. 1С, Excel, Google Sheets, сайт, Telegram и телефония остаются на месте, исчезает только ручная работа между ними.",
      },
      {
        q: "Когда будет виден результат?",
        a: "Тариф Фокус запускается за 3–5 недель, то есть экономию вы почувствуете уже в первый месяц. Тариф Система занимает 6–10 недель, но тоже запускается поэтапно.",
      },
      {
        q: "Это значит сокращение сотрудников?",
        a: "Обычно нет. У большинства наших клиентов штат не меняется, но та же команда справляется с вдвое большим объёмом. Рутина уходит программе, а человек переключается на клиентов и решения.",
      },
      {
        q: "Не будет ли сопротивления сотрудников?",
        a: "Поэтому аудит мы проводим вместе с ними: именно они говорят, какая работа утомляет. Люди обычно не против автоматизации того, что им самим не нравится делать.",
      },
      {
        q: "Можно позже перейти на CRM или ERP?",
        a: "Да, и это естественный путь. Автоматизированные процессы позже собираются в единую систему — отработанная логика и интеграции переиспользуются, а не создаются заново.",
      },
      {
        q: "Кому принадлежит код?",
        a: "Вам. Проект ведётся в вашем Git-репозитории, при сдаче весь код, документация и доступы полностью переходят к вам.",
      },
    ],
  },
  cta: {
    h: "Какая работа съедает больше всего вашего времени?",
    p: "На бесплатном аудите замерим ваши процессы, скажем, что автоматизировать выгоднее всего, и зафиксируем точную цену и срок. Без обязательств.",
    button: "Получить бесплатную консультацию",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "Business process automation — from 15M UZS",
    description:
      "Automating manual work from 15M UZS. Excel, Telegram, your website and 1C connected into one system; documents and reports generate themselves. Full solution — 35M UZS.",
  },
  hero: {
    eyebrow: "Business automation",
    h1: "Business process automation — from 15M UZS",
    lead:
      "Are your staff spending half their time copying data from one place to another? We hand that repetitive work to software: enquiries record themselves, documents generate themselves, reports assemble themselves.",
    ctaPrimary: "Get a free consultation",
    ctaSecondary: "See pricing",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Results in 3–8 weeks",
      "Connects to the tools you already use",
    ],
  },
  intro: {
    h: "What is business automation and where does it start?",
    p: [
      "Automation is not moving an entire business into software overnight. It is finding the daily, time-consuming, error-prone tasks and handing them to a program. For instance: copying website enquiries into Excel by hand, filling invoices manually, assembling a monthly report from several files, reminding staff about tasks by hand.",
      "Many companies start by saying 'we need a CRM or an ERP' when the problem actually sits in two or three specific processes. Automating those before building a large system is far cheaper and faster — sometimes results arrive within weeks.",
      "Innosoft Systems measures the process first: how long each task takes and where errors appear. Then we start where the most time is lost. We do not throw away the tools you already use (1C, Excel, Google Sheets, your website, Telegram) — we connect them.",
    ],
  },
  definition: {
    term: "What is business automation?",
    text:
      "Business automation means handing repetitive manual work — data entry, document preparation, report assembly, reminders — to software in order to cut time and errors.",
  },
  quickWins: {
    eyebrow: "In short",
    h: "What automation delivers",
    sub: "Why automation comes before a large system:",
    items: [
      "Manual data copying stops",
      "Human error drops sharply",
      "Documents generate in a second",
      "Reports assemble themselves",
      "Nobody forgets a task",
      "Existing tools get connected",
      "Results visible in 3–8 weeks",
      "Cheaper than a full system",
      "Volume grows without new hires",
      "Grows into a CRM or ERP later",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Processes we have automated",
    sub: "Every solution from scratch: process analysis, design and engineering are all ours.",
    cta: "All projects",
    slugs: ["logistatrans-app", "imtihan", "besh-market-app"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What automation does for your business",
    sub: "This is not replacing staff — it is freeing them from routine.",
    items: [
      {
        t: "Time comes back",
        d: "An hour of manual work a day is over 20 hours a month. That time goes to customers and selling instead.",
      },
      {
        t: "Fewer errors",
        d: "Manual copying mixes up figures and shifts columns. Software does the same thing the same way every time and checks itself.",
      },
      {
        t: "Nothing gets forgotten",
        d: "Reminders fire as deadlines approach and unanswered enquiries stay visible. 'We forgot' stops being an explanation.",
      },
      {
        t: "Your tools get connected",
        d: "1C, Excel, Google Sheets, your website, Telegram and telephony link together. Nothing has to be discarded.",
      },
      {
        t: "Fast results",
        d: "A full CRM or ERP takes months. Automating one process usually goes live in 3–8 weeks.",
      },
      {
        t: "Ready for growth",
        d: "If orders double, an automated process copes. Manual work does not — you would need another hire.",
      },
    ],
  },
  audience: {
    eyebrow: "What gets automated",
    h: "Which processes are automated most often",
    sub: "The areas we see most and that pay for themselves fastest.",
    items: [
      {
        t: "Capturing enquiries and leads",
        d: "Messages from your website, Instagram, Telegram and phone land in one list and route themselves to the right owner.",
      },
      {
        t: "Document workflow",
        d: "Contracts, invoices, certificates and applications are filled automatically and move through an approval chain.",
      },
      {
        t: "Reporting",
        d: "The monthly report that used to be assembled by hand builds itself from several sources and sends on schedule.",
      },
      {
        t: "Stock and inventory",
        d: "Sales, receipts and issues are counted in one place, with alerts when stock runs low.",
      },
      {
        t: "Working with staff",
        d: "Leave and schedule requests, attendance, task assignment and reminders — including through a Telegram bot.",
      },
      {
        t: "Customer notifications",
        d: "Order status, payment reminders and repeat-visit prompts send themselves by SMS or Telegram.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    h: "Automation price — three plans",
    sub: "Pricing is transparent and one-off. Every plan includes process analysis, training and support.",
    note:
      "Prices are for 2026; the final quote is confirmed after a free process analysis and depends on how many processes are involved. Third-party services (SMS gateway, telephony, cloud) are paid separately.",
    tiers: [
      {
        name: "Focus",
        tagline: "One or two processes",
        price: "15,000,000",
        priceNote: "UZS and up",
        term: "3–5 weeks",
        best: "Quickly closing the single process that costs you the most time",
        cta: "Choose Focus",
        features: [
          "Process analysis and time measurement (where the time actually goes)",
          "Full automation of one or two processes",
          "Enquiries collected in one place (website, Telegram, phone)",
          "Automatic document or report generation",
          "Telegram notifications and reminders",
          "Connection to Google Sheets or Excel",
          "A simple control panel",
          "Staff training and a written guide",
          "6 months of technical support",
        ],
      },
      {
        name: "System",
        tagline: "A whole department's processes",
        price: "35,000,000",
        priceNote: "UZS",
        term: "6–10 weeks",
        best: "Bringing order to an entire department (sales, warehouse or document flow)",
        cta: "Choose System",
        featured: true,
        features: [
          "Everything in Focus",
          "Automation of 4–8 connected processes",
          "Approval chains (who sees it, who signs it off)",
          "Roles and access rights",
          "Integration with 1C or your accounting system",
          "IP telephony or SMS gateway connection",
          "Conditional rules (if… then…)",
          "A control panel with metrics and workload",
          "Mobile adaptation",
          "Technical documentation and code handover",
          "Department-level training and 6 months of support",
        ],
      },
      {
        name: "Custom",
        tagline: "Company-wide",
        price: "On request",
        priceNote: "",
        term: "Project-dependent",
        best: "Multiple departments, complex integrations and branch networks",
        cta: "Request a quote",
        features: [
          "Company-wide process audit and roadmap",
          "Automation across several departments and branches",
          "A migration path towards a CRM or ERP",
          "Complex integrations (banking, government portals, marketplaces)",
          "AI: document data extraction and text analysis",
          "Security audit and access-rights policy",
          "Support under an agreed SLA",
        ],
      },
    ],
  },
  included: {
    eyebrow: "What's included",
    h: "Included in every plan by default",
    sub: "These are not paid add-ons — they are in the base plan too.",
    items: [
      "Free consultation and process audit",
      "Time measurement: how long each task takes, in numbers",
      "An automation roadmap with priorities",
      "Connecting the tools you already use rather than replacing them",
      "Data migration (Excel, Google Sheets, legacy software)",
      "Roles and access rights configuration",
      "Secure connections (HTTPS) and backups",
      "Staff training and a video guide",
      "A Git repository with full code ownership on your side",
      "6 months of technical support after launch",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How automation is delivered",
    sub: "Five stages. The first matters most: the numbers show what to automate.",
    steps: [
      {
        t: "Process audit",
        time: "3–7 days",
        d: "Together with your staff we walk through daily work and measure how long each task takes.",
      },
      {
        t: "Prioritisation",
        time: "2–3 days",
        d: "We pick the process that costs the most time and is easiest to automate, and calculate the expected saving.",
      },
      {
        t: "Solution design",
        time: "1 week",
        d: "We map the new shape of the process: what runs automatically, what stays with people, which integrations are needed.",
      },
      {
        t: "Development and connection",
        time: "2–8 weeks",
        d: "The solution is built and connected to your systems (1C, website, Telegram, Excel). You test at every stage.",
      },
      {
        t: "Launch and measurement",
        time: "1–2 weeks",
        d: "Staff are trained and the process runs the new way. After a month we compare the saving in numbers.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Short answers to the questions we hear most about business automation.",
    items: [
      {
        q: "How much does automation cost?",
        a: "Our pricing starts at 15,000,000 UZS — full automation of one or two specific processes. A whole department's processes (4–8 connected processes, approval chains, 1C integration) cost 35,000,000 UZS. For a company-wide audit across several departments the price is agreed per project.",
      },
      {
        q: "Do we need a CRM or automation?",
        a: "If the problem sits in one or two specific processes (enquiries getting lost, reports assembled by hand), automation is cheaper and faster. If the whole sales department is disorganised, a CRM is the right answer. In the free audit we tell you honestly which one you need.",
      },
      {
        q: "Do we have to abandon our current software?",
        a: "No — quite the opposite. We connect it. 1C, Excel, Google Sheets, your website, Telegram and telephony all stay; only the manual work between them disappears.",
      },
      {
        q: "When will we see results?",
        a: "The Focus plan goes live in 3–5 weeks, so you feel the saving in the first month. The System plan takes 6–10 weeks but also launches in stages.",
      },
      {
        q: "Does this mean cutting staff?",
        a: "Usually not. For most of our clients headcount stays the same but the same team handles twice the volume. Routine moves to software and people move to customers and decisions.",
      },
      {
        q: "Will staff resist it?",
        a: "That is why we run the audit with them: they are the ones who tell us which work is draining. People rarely object to automating what they dislike doing.",
      },
      {
        q: "Can we move to a CRM or ERP later?",
        a: "Yes, and it is the natural path. Automated processes are later gathered into one system — the logic and integrations already built are reused rather than recreated.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The project runs in your Git repository, and on delivery all code, documentation and access transfer fully to you.",
      },
    ],
  },
  cta: {
    h: "Which task costs you the most time?",
    p: "In a free audit we measure your processes, tell you what is most profitable to automate and fix an exact price and timeline. No obligation.",
    button: "Get a free consultation",
    secondary: "Message us on Telegram",
  },
};

export const BUSINESS_AUTOMATION: Record<Locale, ServiceContent> = { uz, ru, en };
