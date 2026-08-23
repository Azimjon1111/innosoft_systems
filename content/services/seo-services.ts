import type { Locale } from "@/i18n/routing";
import type { ServiceContent } from "./types";

/**
 * "SEO xizmatlar" sahifasi.
 * SEO: "SEO xizmat", "saytni Google'da ko'tarish", "SEO optimizatsiya",
 * "sayt reytingi", "organik trafik", "SEO audit", "SEO narxi".
 *
 * Narx modeli (mijoz qarori): INDIVIDUAL — kelishuv asosida.
 */

const uz: ServiceContent = {
  meta: {
    title: "SEO xizmatlar — saytni Google'da ko'tarish",
    description:
      "SEO optimizatsiya: texnik audit, kalit so'zlar, kontent va havolalar. Google'dan doimiy va bepul mijoz oqimi. Narx individual — omillar va jarayon sahifada batafsil.",
  },
  hero: {
    eyebrow: "SEO / Qidiruv optimizatsiyasi",
    h1: "SEO xizmatlar — Google'dan doimiy mijoz",
    lead:
      "Reklama to'xtasa — trafik ham to'xtaydi. SEO esa boshqacha ishlaydi: bir marta qilingan ish oylar davomida mijoz keltirib turadi. Biz saytingizni odamlar haqiqatda qidirayotgan so'rovlar bo'yicha yuqoriga olib chiqamiz.",
    ctaPrimary: "Bepul SEO audit so'rash",
    ctaSecondary: "Jarayonni ko'rish",
    proof: [
      "200+ topshirilgan loyiha",
      "IT Park rezidenti",
      "O'zbek va rus tilidagi so'rovlar",
      "Har oy hisobot va raqamlar",
    ],
  },
  intro: {
    h: "SEO nima va u qanday ishlaydi?",
    p: [
      "SEO (Search Engine Optimization) — saytni Google va Yandex qidiruv natijalarida yuqoriga chiqarish bo'yicha ishlar majmuasi. Reklamadan farqi: bosish uchun to'lamaysiz. Sayt bir marta yuqoriga chiqsa, u oylar, ba'zan yillar davomida bepul mijoz keltirib turadi.",
      "SEO — bu «kalit so'zlarni matnga tiqishtirish» emas. Bugun u uchta ustunga tayanadi: texnik holat (sayt tez, xatosiz va Google uchun tushunarli bo'lishi), kontent (foydalanuvchi savoliga haqiqatda javob berishi) va nufuz (boshqa saytlar sizga havola berishi). Uchalasi birga ishlaganda natija chiqadi.",
      "Muhim ogohlantirish: SEO tez natija bermaydi. Birinchi o'zgarishlar odatda 2–3 oydan keyin, sezilarli o'sish esa 4–8 oydan keyin ko'rinadi. Kim «bir oyda birinchi o'ringa chiqaramiz» desa — bu yo yolg'on, yo sayt uchun xavfli usullar. Biz ishni ochiq raqamlar bilan olib boramiz.",
    ],
  },
  definition: {
    term: "SEO nima?",
    text:
      "SEO — saytning texnik holati, kontenti va tashqi nufuzini yaxshilash orqali uni qidiruv natijalarida yuqoriga chiqarish va bepul (organik) mijoz oqimini yaratish.",
  },
  quickWins: {
    eyebrow: "Nimalar kiradi",
    h: "SEO ishlariga nimalar kiradi",
    sub: "Ro'yxatdan sizga keraklilarini tanlaymiz — reja individual tuziladi:",
    items: [
      "Texnik audit va xatolarni tuzatish",
      "Kalit so'zlar tahlili (o'zbek va rus tilida)",
      "Raqobatchilar tahlili",
      "Sahifalar tuzilmasi va ichki bog'lanish",
      "Meta teglar va sarlavhalarni optimallashtirish",
      "Kontent yozish va mavjudini yaxshilash",
      "Tezlik va Core Web Vitals ustida ishlash",
      "Schema.org belgilash va boy natijalar",
      "Mahalliy SEO va Google Biznes profili",
      "Har oylik hisobot va pozitsiyalar kuzatuvi",
    ],
  },
  samples: {
    eyebrow: "Namunalar",
    h: "Biz olib borayotgan saytlar",
    sub: "Qidiruvga tayyor holda qurilgan va SEO ishlari davom etayotgan loyihalar.",
    cta: "Barcha loyihalar",
    slugs: ["mountain-and-sea", "global-building-group", "ipsum-pathology"],
  },
  benefits: {
    eyebrow: "Nega kerak",
    h: "SEO biznesga nima beradi?",
    sub: "Reklama — ijara, SEO — o'z uyingiz. Quyida farqi nimada.",
    items: [
      {
        t: "Trafik to'xtamaydi",
        d: "Reklama byudjeti tugasa, mijoz oqimi ham darhol to'xtaydi. SEO orqali kelgan pozitsiya esa ish to'xtatilgandan keyin ham bir muddat ishlab turadi.",
      },
      {
        t: "Bosish uchun to'lamaysiz",
        d: "Har bir tashrif uchun to'lov yo'q. Aylanma o'sgan sari mijoz jalb qilish narxi pasayadi — reklamada esa aksincha bo'ladi.",
      },
      {
        t: "Ishonch yuqori",
        d: "Foydalanuvchilarning katta qismi reklama belgisiga ega natijalardan ko'ra oddiy natijalarni tanlaydi. Organik pozitsiya obro' beradi.",
      },
      {
        t: "Sotib olishga tayyor mijoz",
        d: "«Toshkentda CRM narxi» deb qidirayotgan odam allaqachon tanlash bosqichida. Bunday so'rovlardan kelgan mijoz reklamadan kelganidan issiqroq.",
      },
      {
        t: "Har bir sahifa ishlaydi",
        d: "Xizmatlar, kategoriyalar va blog maqolalari alohida so'rovlar bo'yicha chiqadi. Sayt qanchalik katta bo'lsa, kirish nuqtalari shuncha ko'p.",
      },
      {
        t: "Uzoq muddatli aktiv",
        d: "SEO'ga sarflangan pul saytda qoladi: yozilgan kontent, tuzatilgan texnik xatolar va olingan havolalar sizniki bo'lib qoladi.",
      },
    ],
  },
  audience: {
    eyebrow: "Kimlarga mos",
    h: "SEO kimlar uchun samarali",
    sub: "Mahsuloti yoki xizmati Google'da qidiriladigan bizneslar.",
    items: [
      {
        t: "Xizmat ko'rsatuvchi kompaniyalar",
        d: "Klinika, yuridik xizmat, qurilish, ta'mirlash — odamlar bu xizmatlarni aynan qidiruvdan izlaydi.",
      },
      {
        t: "Internet-do'konlar",
        d: "Har bir mahsulot va kategoriya alohida so'rov. Katalog qanchalik katta bo'lsa, SEO shuncha foydali.",
      },
      {
        t: "B2B va sanoat",
        d: "Uzoq qaror sikli bor sohalarda mijoz avval qidiradi, o'qiydi, taqqoslaydi — kontent aynan shu bosqichda ishlaydi.",
      },
      {
        t: "Reklama qimmatlashganlar",
        d: "Kontekst reklamada bosish narxi o'sib ketgan. SEO uzoq muddatda mijoz narxini tushiradi.",
      },
      {
        t: "Mahalliy bizneslar",
        d: "Salon, kafe, avtoservis: «yaqin atrofda» so'rovlari va Google xaritalari orqali mijoz keladi.",
      },
      {
        t: "Yangi sayt egalari",
        d: "Sayt endi qurilgan bo'lsa, SEO'ni boshidan to'g'ri yo'lga qo'yish keyinchalik tuzatishdan arzonroq.",
      },
    ],
  },
  pricing: {
    eyebrow: "Ish formatlari",
    h: "SEO ishlarining uch formati",
    sub: "Narx har bir sayt uchun alohida hisoblanadi — quyida formatlar bir-biridan nimasi bilan farq qilishi ko'rsatilgan.",
    note:
      "Aniq narx bepul SEO auditdan keyin beriladi. Auditda saytning texnik holati, mavjud pozitsiyalari, raqobat darajasi va kontent hajmi baholanadi — shundan keyin oylik reja va summa kelishiladi. SEO odatda kamida 6 oylik ish sifatida rejalashtiriladi, chunki qisqa muddatda natija chiqmaydi.",
    tiers: [
      {
        name: "Audit",
        tagline: "Bir martalik tahlil va reja",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "1–2 hafta",
        best: "Saytda nima noto'g'ri ekanini bilish va o'z jamoangiz bilan tuzatish",
        cta: "Audit so'rash",
        features: [
          "To'liq texnik audit: indeksatsiya, tezlik, xatolar, mobil moslashuv",
          "Kalit so'zlar tahlili va guruhlash (o'zbek va rus tilida)",
          "Raqobatchilar tahlili: ular qaysi so'rovlardan mijoz olayapti",
          "Sahifalar tuzilmasi bo'yicha tavsiyalar",
          "Kontent bo'yicha texnik topshiriq",
          "Ustuvorlik bo'yicha tartiblangan vazifalar ro'yxati",
          "Hisobotni tushuntirish uchrashuvi",
        ],
      },
      {
        name: "Doimiy SEO",
        tagline: "Oylik ish va o'sish",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart (kamida 6 oy)",
        best: "Qidiruvdan doimiy mijoz oqimini yo'lga qo'yish",
        cta: "Hisob-kitob so'rash",
        featured: true,
        features: [
          "Barcha Audit ishlari",
          "Texnik xatolarni bosqichma-bosqich tuzatish",
          "Meta teglar, sarlavhalar va ichki bog'lanish ustida ish",
          "Oyiga kelishilgan miqdorda kontent yozish yoki yaxshilash",
          "Tezlik va Core Web Vitals optimizatsiyasi",
          "Schema.org belgilash",
          "Mahalliy SEO va Google Biznes profili",
          "Pozitsiyalarni kuzatish va oylik hisobot",
          "Har oy natijalar bo'yicha uchrashuv",
        ],
      },
      {
        name: "Kompleks",
        tagline: "SEO + kontent + havolalar",
        price: "Kelishuv",
        priceNote: "asosida",
        term: "Oylik shart",
        best: "Raqobati yuqori sohalar va katta kataloglar",
        cta: "Taklif so'rash",
        features: [
          "Barcha Doimiy SEO ishlari",
          "Kengaytirilgan kontent strategiyasi va blog rejasi",
          "Tashqi havolalar bilan ishlash (link building)",
          "Katta kataloglar uchun sahifalarni ommaviy optimallashtirish",
          "Ko'p tilli SEO (uz / ru / en) va hreflang",
          "Konversiya tahlili: trafik arizaga aylanyaptimi",
          "Raqobatchilarni doimiy kuzatish",
          "Shaxsiy SEO menejeri",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Narx omillari",
    h: "Narxga qanday omillar ta'sir qiladi",
    sub: "Reja va summa quyidagi omillar asosida tuziladi.",
    items: [
      "Soha va raqobat darajasi: qancha kompaniya bir xil so'rovlar uchun kurashmoqda",
      "Saytning hozirgi holati: yangi saytmi yoki mavjud pozitsiyalari bormi",
      "Texnik muammolar hajmi: qancha xato tuzatish kerak",
      "Sahifalar soni: 10 sahifali sayt yoki 5000 mahsulotli katalog",
      "Kontent hajmi: qancha matn yozish yoki qayta ishlash kerak",
      "Tillar soni: faqat o'zbek yoki uz/ru/en birga",
      "Geografiya: bitta shahar yoki butun O'zbekiston bo'ylab",
      "Havolalar bilan ishlash kerakmi (raqobati yuqori sohalarda zarur)",
      "Sizning jamoangiz qancha ishni o'zi bajara oladi",
      "Maqsad: pozitsiya, trafik yoki ariza soni",
    ],
  },
  process: {
    eyebrow: "Jarayon",
    h: "SEO qanday olib boriladi",
    sub: "Birinchi natijalar 2–3 oyda, sezilarli o'sish 4–8 oyda ko'rinadi.",
    steps: [
      {
        t: "Bepul audit",
        time: "1 hafta",
        d: "Saytning texnik holati, mavjud pozitsiyalari va raqobatchilar tahlil qilinadi. Muammolar ro'yxati va reja beriladi.",
      },
      {
        t: "Semantik yadro",
        time: "1–2 hafta",
        d: "Odamlar haqiqatda nima deb qidirayotganini yig'amiz va so'rovlarni sahifalarga taqsimlaymiz.",
      },
      {
        t: "Texnik tuzatishlar",
        time: "2–6 hafta",
        d: "Indeksatsiya, tezlik, mobil moslashuv, xatolar va belgilash — bularsiz keyingi ishlar samara bermaydi.",
      },
      {
        t: "Kontent va sahifalar",
        time: "davomiy",
        d: "Mavjud sahifalar yaxshilanadi, yangi sahifalar va maqolalar yoziladi. Har biri o'z so'rovi ostida.",
      },
      {
        t: "Nufuz va havolalar",
        time: "davomiy",
        d: "Sifatli saytlardan havolalar olinadi va kompaniya haqidagi eslatmalar kuchaytiriladi.",
      },
      {
        t: "O'lchash va tuzatish",
        time: "har oy",
        d: "Pozitsiya, trafik va ariza raqamlari tahlil qilinadi; keyingi oy rejasi shunga qarab tuziladi.",
      },
    ],
  },
  faq: {
    eyebrow: "Savol-javob",
    h: "Ko'p beriladigan savollar",
    sub: "SEO bo'yicha eng ko'p so'raladigan savollarga ochiq javoblar.",
    items: [
      {
        q: "SEO qancha turadi?",
        a: "Narx individual, chunki har bir sayt va soha har xil: yangi vizitka saytni ko'tarish bilan 5000 mahsulotli do'konni raqobatli sohada ko'tarish o'rtasida mehnat hajmi o'nlab barobar farq qiladi. Aniq summa bepul auditdan keyin, reja kelishilganda beriladi.",
      },
      {
        q: "Narxga qanday omillar ta'sir qiladi?",
        a: "Asosiylari: soha va raqobat darajasi; saytning hozirgi holati; texnik muammolar hajmi; sahifalar soni; qancha kontent kerakligi; tillar soni; geografiya; havolalar bilan ishlash zarurmi; sizning jamoangiz qancha ishni o'zi bajaradi; va maqsad (pozitsiya, trafik yoki ariza).",
      },
      {
        q: "Natija qachon ko'rinadi?",
        a: "Birinchi o'zgarishlar odatda 2–3 oyda (past raqobatli so'rovlar bo'yicha pozitsiyalar va texnik yaxshilanish), sezilarli o'sish esa 4–8 oyda. Raqobati yuqori sohalarda bu muddat uzayadi. Har oy hisobot beramiz, shuning uchun jarayon ko'rinib turadi.",
      },
      {
        q: "Birinchi o'ringa chiqishni kafolatlaysizmi?",
        a: "Yo'q — va kafolat bergan har qanday kompaniyadan ehtiyot bo'ling. Google reyting algoritmini hech kim boshqara olmaydi. Biz kafolatlaydigan narsa — ishning hajmi va sifati, hamda har oy ochiq raqamlar. Amalda esa aniq maqsadlar (masalan, «shu 20 so'rov bo'yicha birinchi 10 talikka chiqish») qo'yiladi.",
      },
      {
        q: "Reklama qilsam, SEO kerak emasmi?",
        a: "Ular bir-birini to'ldiradi. Reklama darhol natija beradi, lekin byudjet tugashi bilan to'xtaydi. SEO sekin boshlanadi, lekin uzoq muddatda mijoz narxini tushiradi. Ko'p mijozimiz avval reklama bilan boshlab, parallel SEO olib boradi.",
      },
      {
        q: "Saytim yangi — SEO qilsa bo'ladimi?",
        a: "Ha, va bu eng to'g'ri vaqt. Yangi saytda texnik asos va tuzilmani boshidan to'g'ri qurish keyinchalik tuzatishdan ancha arzon. Faqat natija biroz kechroq chiqadi, chunki yangi domenga Google ishonchi vaqt talab qiladi.",
      },
      {
        q: "Kontentni kim yozadi?",
        a: "Shartga qarab: biz yozamiz, siz yozasiz yoki birgalikda. Odatda eng yaxshi natija — mavzuni siz beryapsiz (soha bilimi sizda), matnni esa biz SEO talablariga moslab yozamiz.",
      },
      {
        q: "Shartnomani to'xtatsam, pozitsiyalar yo'qoladimi?",
        a: "Darhol emas. Bajarilgan ish saytda qoladi: kontent, texnik tuzatishlar va havolalar sizniki. Lekin raqobatchilar ishlashda davom etadi, shuning uchun vaqt o'tishi bilan pozitsiyalar asta-sekin pasayishi mumkin.",
      },
      {
        q: "Bepul audit haqiqatan bepulmi?",
        a: "Ha. Audit natijasi — muammolar ro'yxati, kalit so'zlar va tavsiyalar — sizga majburiyatsiz beriladi. Uni o'z jamoangiz bilan bajarishingiz ham mumkin.",
      },
    ],
  },
  cta: {
    h: "Saytingiz Google'da qayerda turibdi?",
    p: "Bepul auditda hozirgi holatni ko'rsatamiz, qaysi so'rovlar bo'yicha chiqish mumkinligini aytamiz va aniq reja bilan hisob-kitob beramiz. Majburiyat yo'q.",
    button: "Bepul SEO audit so'rash",
    secondary: "Telegram orqali yozish",
  },
};

const ru: ServiceContent = {
  meta: {
    title: "SEO-услуги — продвижение сайта в Google",
    description:
      "SEO-оптимизация: технический аудит, ключевые слова, контент и ссылки. Постоянный бесплатный поток клиентов из Google. Цена индивидуальная — факторы и процесс на странице.",
  },
  hero: {
    eyebrow: "SEO / Поисковая оптимизация",
    h1: "SEO-услуги — постоянные клиенты из Google",
    lead:
      "Останавливается реклама — останавливается и трафик. SEO работает иначе: сделанная один раз работа приводит клиентов месяцами. Мы выводим ваш сайт по тем запросам, которые люди действительно набирают.",
    ctaPrimary: "Запросить бесплатный SEO-аудит",
    ctaSecondary: "Посмотреть процесс",
    proof: [
      "200+ сданных проектов",
      "Резидент IT Park",
      "Запросы на узбекском и русском",
      "Ежемесячный отчёт с цифрами",
    ],
  },
  intro: {
    h: "Что такое SEO и как оно работает?",
    p: [
      "SEO (Search Engine Optimization) — комплекс работ по выводу сайта на верхние позиции в Google и Яндексе. Отличие от рекламы: вы не платите за клики. Если сайт вышел наверх, он приводит бесплатных клиентов месяцами, а иногда и годами.",
      "SEO — это не «набивание текста ключевыми словами». Сегодня оно держится на трёх опорах: техническое состояние (сайт быстрый, без ошибок и понятный поисковику), контент (реально отвечающий на вопрос пользователя) и авторитет (другие сайты ссылаются на вас). Результат появляется, когда работают все три.",
      "Важное предупреждение: SEO не даёт быстрых результатов. Первые изменения обычно видны через 2–3 месяца, заметный рост — через 4–8. Если кто-то обещает «первое место за месяц», это либо неправда, либо опасные для сайта методы. Мы ведём работу открыто, с цифрами.",
    ],
  },
  definition: {
    term: "Что такое SEO?",
    text:
      "SEO — улучшение технического состояния, контента и внешнего авторитета сайта ради роста позиций в поиске и получения бесплатного (органического) потока клиентов.",
  },
  quickWins: {
    eyebrow: "Что входит",
    h: "Что входит в работы по SEO",
    sub: "Из этого списка выбираем нужное — план составляется индивидуально:",
    items: [
      "Технический аудит и исправление ошибок",
      "Анализ ключевых слов (узбекский и русский)",
      "Анализ конкурентов",
      "Структура страниц и перелинковка",
      "Оптимизация мета-тегов и заголовков",
      "Написание контента и улучшение имеющегося",
      "Работа над скоростью и Core Web Vitals",
      "Разметка Schema.org и расширенные сниппеты",
      "Локальное SEO и бизнес-профиль Google",
      "Ежемесячный отчёт и отслеживание позиций",
    ],
  },
  samples: {
    eyebrow: "Примеры",
    h: "Сайты, которые мы ведём",
    sub: "Проекты, построенные готовыми к поиску, где SEO-работы продолжаются.",
    cta: "Все проекты",
    slugs: ["mountain-and-sea", "global-building-group", "ipsum-pathology"],
  },
  benefits: {
    eyebrow: "Зачем нужно",
    h: "Что SEO даёт бизнесу",
    sub: "Реклама — аренда, SEO — собственный дом. Ниже в чём разница.",
    items: [
      {
        t: "Трафик не прекращается",
        d: "Закончился рекламный бюджет — поток клиентов мгновенно останавливается. Позиции, полученные через SEO, продолжают работать какое-то время и после паузы.",
      },
      {
        t: "Вы не платите за клики",
        d: "Нет оплаты за каждый визит. С ростом оборота стоимость привлечения снижается — в рекламе происходит обратное.",
      },
      {
        t: "Больше доверия",
        d: "Значительная часть пользователей выбирает обычные результаты, а не помеченные как реклама. Органическая позиция даёт репутацию.",
      },
      {
        t: "Клиент готов покупать",
        d: "Человек, ищущий «цена CRM в Ташкенте», уже на стадии выбора. Такой клиент теплее пришедшего с рекламы.",
      },
      {
        t: "Работает каждая страница",
        d: "Услуги, категории и статьи блога выходят по своим запросам. Чем больше сайт, тем больше точек входа.",
      },
      {
        t: "Долгосрочный актив",
        d: "Вложенное в SEO остаётся на сайте: написанный контент, исправленные ошибки и полученные ссылки принадлежат вам.",
      },
    ],
  },
  audience: {
    eyebrow: "Кому подходит",
    h: "Кому SEO приносит результат",
    sub: "Бизнесу, чей продукт или услугу ищут в Google.",
    items: [
      {
        t: "Сервисным компаниям",
        d: "Клиники, юридические услуги, строительство, ремонт — эти услуги ищут именно в поиске.",
      },
      {
        t: "Интернет-магазинам",
        d: "Каждый товар и категория — отдельный запрос. Чем больше каталог, тем выгоднее SEO.",
      },
      {
        t: "B2B и промышленности",
        d: "В сферах с долгим циклом решения клиент сначала ищет, читает и сравнивает — именно здесь работает контент.",
      },
      {
        t: "Тем, у кого дорожает реклама",
        d: "Стоимость клика в контексте выросла. SEO в долгую снижает стоимость клиента.",
      },
      {
        t: "Локальному бизнесу",
        d: "Салон, кафе, автосервис: клиенты приходят по запросам «рядом со мной» и через карты Google.",
      },
      {
        t: "Владельцам новых сайтов",
        d: "Если сайт только создан, заложить SEO правильно с самого начала дешевле, чем исправлять потом.",
      },
    ],
  },
  pricing: {
    eyebrow: "Форматы работы",
    h: "Три формата SEO-работ",
    sub: "Цена считается для каждого сайта отдельно — ниже показано, чем форматы отличаются друг от друга.",
    note:
      "Точная цена называется после бесплатного SEO-аудита. В аудите оцениваются техническое состояние сайта, текущие позиции, уровень конкуренции и объём контента — после этого согласуются ежемесячный план и сумма. SEO обычно планируется минимум на 6 месяцев, так как в короткий срок результата не бывает.",
    tiers: [
      {
        name: "Аудит",
        tagline: "Разовый анализ и план",
        price: "По договору",
        priceNote: "",
        term: "1–2 недели",
        best: "Понять, что не так с сайтом, и исправить силами своей команды",
        cta: "Запросить аудит",
        features: [
          "Полный технический аудит: индексация, скорость, ошибки, мобильная адаптация",
          "Анализ и группировка ключевых слов (узбекский и русский)",
          "Анализ конкурентов: по каким запросам они получают клиентов",
          "Рекомендации по структуре страниц",
          "Техническое задание на контент",
          "Список задач в порядке приоритета",
          "Встреча с разбором отчёта",
        ],
      },
      {
        name: "Постоянное SEO",
        tagline: "Ежемесячная работа и рост",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячно (минимум 6 месяцев)",
        best: "Наладить постоянный поток клиентов из поиска",
        cta: "Запросить расчёт",
        featured: true,
        features: [
          "Все работы тарифа «Аудит»",
          "Поэтапное исправление технических ошибок",
          "Работа над мета-тегами, заголовками и перелинковкой",
          "Согласованный объём контента в месяц: написание или доработка",
          "Оптимизация скорости и Core Web Vitals",
          "Разметка Schema.org",
          "Локальное SEO и бизнес-профиль Google",
          "Отслеживание позиций и ежемесячный отчёт",
          "Ежемесячная встреча по результатам",
        ],
      },
      {
        name: "Комплекс",
        tagline: "SEO + контент + ссылки",
        price: "По договору",
        priceNote: "",
        term: "Ежемесячные условия",
        best: "Высококонкурентным нишам и большим каталогам",
        cta: "Запросить предложение",
        features: [
          "Все работы «Постоянного SEO»",
          "Расширенная контент-стратегия и план блога",
          "Работа с внешними ссылками (link building)",
          "Массовая оптимизация страниц для больших каталогов",
          "Многоязычное SEO (uz / ru / en) и hreflang",
          "Анализ конверсии: превращается ли трафик в заявки",
          "Постоянный мониторинг конкурентов",
          "Персональный SEO-менеджер",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Факторы цены",
    h: "Какие факторы влияют на цену",
    sub: "План и сумма формируются на основе этих факторов.",
    items: [
      "Ниша и уровень конкуренции: сколько компаний борется за те же запросы",
      "Текущее состояние сайта: новый он или у него уже есть позиции",
      "Объём технических проблем: сколько ошибок предстоит исправить",
      "Количество страниц: сайт на 10 страниц или каталог на 5000 товаров",
      "Объём контента: сколько текста нужно написать или переработать",
      "Количество языков: только узбекский или uz/ru/en вместе",
      "География: один город или вся территория Узбекистана",
      "Нужна ли работа со ссылками (обязательна в конкурентных нишах)",
      "Сколько работ ваша команда может выполнять самостоятельно",
      "Цель: позиции, трафик или количество заявок",
    ],
  },
  process: {
    eyebrow: "Процесс",
    h: "Как ведётся SEO",
    sub: "Первые результаты — через 2–3 месяца, заметный рост — через 4–8.",
    steps: [
      {
        t: "Бесплатный аудит",
        time: "1 неделя",
        d: "Анализируем техническое состояние сайта, текущие позиции и конкурентов. Выдаём список проблем и план.",
      },
      {
        t: "Семантическое ядро",
        time: "1–2 недели",
        d: "Собираем, что люди действительно ищут, и распределяем запросы по страницам.",
      },
      {
        t: "Технические исправления",
        time: "2–6 недель",
        d: "Индексация, скорость, мобильная адаптация, ошибки и разметка — без этого дальнейшие работы не дают эффекта.",
      },
      {
        t: "Контент и страницы",
        time: "постоянно",
        d: "Дорабатываем существующие страницы, пишем новые и статьи. Каждая — под свой запрос.",
      },
      {
        t: "Авторитет и ссылки",
        time: "постоянно",
        d: "Получаем ссылки с качественных сайтов и усиливаем упоминания компании.",
      },
      {
        t: "Замер и корректировка",
        time: "ежемесячно",
        d: "Анализируем позиции, трафик и заявки; план на следующий месяц строится по этим данным.",
      },
    ],
  },
  faq: {
    eyebrow: "Вопросы и ответы",
    h: "Частые вопросы",
    sub: "Открытые ответы на самые частые вопросы об SEO.",
    items: [
      {
        q: "Сколько стоит SEO?",
        a: "Цена индивидуальная, потому что каждый сайт и ниша разные: продвижение нового сайта-визитки и магазина на 5000 товаров в конкурентной нише отличаются по объёму работ в десятки раз. Точная сумма называется после бесплатного аудита, когда согласован план.",
      },
      {
        q: "Какие факторы влияют на цену?",
        a: "Основные: ниша и уровень конкуренции; текущее состояние сайта; объём технических проблем; количество страниц; сколько нужно контента; количество языков; география; нужна ли работа со ссылками; сколько работ выполняет ваша команда; и цель (позиции, трафик или заявки).",
      },
      {
        q: "Когда будет результат?",
        a: "Первые изменения обычно через 2–3 месяца (позиции по низкоконкурентным запросам и техническое улучшение), заметный рост — через 4–8 месяцев. В конкурентных нишах срок больше. Отчёт даём ежемесячно, поэтому процесс виден.",
      },
      {
        q: "Гарантируете ли вы первое место?",
        a: "Нет — и остерегайтесь любой компании, которая это гарантирует. Алгоритмом ранжирования Google никто не управляет. Мы гарантируем объём и качество работ и открытые цифры каждый месяц. На практике ставятся конкретные цели, например «выйти в топ-10 по этим 20 запросам».",
      },
      {
        q: "Если я даю рекламу, SEO не нужно?",
        a: "Они дополняют друг друга. Реклама даёт результат сразу, но останавливается вместе с бюджетом. SEO стартует медленно, но в долгую снижает стоимость клиента. Многие наши клиенты начинают с рекламы и параллельно ведут SEO.",
      },
      {
        q: "Мой сайт новый — можно делать SEO?",
        a: "Да, и это самый подходящий момент. На новом сайте правильно заложить техническую базу и структуру дешевле, чем исправлять потом. Просто результат появится чуть позже: доверие Google к новому домену растёт постепенно.",
      },
      {
        q: "Кто пишет контент?",
        a: "По договорённости: пишем мы, пишете вы или совместно. Обычно лучший результат такой: тему и экспертизу даёте вы, а текст под требования SEO пишем мы.",
      },
      {
        q: "Если прекратить договор, позиции потеряются?",
        a: "Не сразу. Выполненная работа остаётся на сайте: контент, технические исправления и ссылки принадлежат вам. Но конкуренты продолжают работать, поэтому со временем позиции могут постепенно снижаться.",
      },
      {
        q: "Аудит действительно бесплатный?",
        a: "Да. Результат аудита — список проблем, ключевые слова и рекомендации — передаётся без обязательств. Вы можете реализовать его силами своей команды.",
      },
    ],
  },
  cta: {
    h: "Где ваш сайт в Google сейчас?",
    p: "На бесплатном аудите покажем текущее состояние, скажем, по каким запросам реально выйти, и дадим точный план с расчётом. Без обязательств.",
    button: "Запросить бесплатный SEO-аудит",
    secondary: "Написать в Telegram",
  },
};

const en: ServiceContent = {
  meta: {
    title: "SEO services — ranking your website in Google",
    description:
      "SEO optimisation: technical audit, keywords, content and links. A steady stream of free customers from Google. Pricing is individual — the factors and process are on this page.",
  },
  hero: {
    eyebrow: "SEO / Search optimisation",
    h1: "SEO services — steady customers from Google",
    lead:
      "When advertising stops, so does the traffic. SEO works differently: work done once keeps bringing customers for months. We rank your site for the queries people actually type.",
    ctaPrimary: "Request a free SEO audit",
    ctaSecondary: "See the process",
    proof: [
      "200+ delivered projects",
      "IT Park resident",
      "Uzbek and Russian queries",
      "Monthly reporting with real numbers",
    ],
  },
  intro: {
    h: "What is SEO and how does it work?",
    p: [
      "SEO (Search Engine Optimization) is the body of work that lifts a website up the results in Google and Yandex. Unlike advertising, you do not pay per click. Once a site ranks, it brings in free customers for months and sometimes years.",
      "SEO is not 'stuffing keywords into text'. Today it rests on three pillars: technical condition (fast, error-free and legible to search engines), content (genuinely answering the user's question) and authority (other sites linking to you). Results come when all three work together.",
      "An important caveat: SEO is not fast. First changes usually appear after two to three months and meaningful growth after four to eight. Anyone promising 'first place in a month' is either lying or using methods that endanger your site. We run the work openly, with numbers.",
    ],
  },
  definition: {
    term: "What is SEO?",
    text:
      "SEO is improving a site's technical condition, content and external authority in order to raise its search rankings and generate free (organic) customer traffic.",
  },
  quickWins: {
    eyebrow: "What's involved",
    h: "What SEO work includes",
    sub: "We select what you need from this list — the plan is built individually:",
    items: [
      "Technical audit and error fixing",
      "Keyword research (Uzbek and Russian)",
      "Competitor analysis",
      "Page structure and internal linking",
      "Meta tag and heading optimisation",
      "Writing content and improving what exists",
      "Speed and Core Web Vitals work",
      "Schema.org markup and rich results",
      "Local SEO and Google Business Profile",
      "Monthly reporting and rank tracking",
    ],
  },
  samples: {
    eyebrow: "Examples",
    h: "Sites we work on",
    sub: "Projects built search-ready where SEO work continues.",
    cta: "All projects",
    slugs: ["mountain-and-sea", "global-building-group", "ipsum-pathology"],
  },
  benefits: {
    eyebrow: "Why you need it",
    h: "What SEO does for your business",
    sub: "Advertising is renting; SEO is owning. Here is the difference.",
    items: [
      {
        t: "Traffic does not stop",
        d: "When the ad budget runs out, the flow of customers stops instantly. Rankings earned through SEO keep working for a time even after work pauses.",
      },
      {
        t: "You do not pay per click",
        d: "There is no charge per visit. As volume grows, acquisition cost falls — in advertising it does the opposite.",
      },
      {
        t: "Higher trust",
        d: "A large share of users choose organic results over those marked as ads. An organic position carries reputation.",
      },
      {
        t: "Ready-to-buy customers",
        d: "Someone searching 'CRM price in Tashkent' is already choosing. That traffic is warmer than most advertising traffic.",
      },
      {
        t: "Every page works",
        d: "Services, categories and blog articles each rank for their own queries. The bigger the site, the more entry points.",
      },
      {
        t: "A long-term asset",
        d: "Money spent on SEO stays on the site: the content written, the technical fixes made and the links earned all remain yours.",
      },
    ],
  },
  audience: {
    eyebrow: "Who it suits",
    h: "Who SEO works for",
    sub: "Businesses whose product or service people search for in Google.",
    items: [
      {
        t: "Service companies",
        d: "Clinics, legal services, construction, repairs — these are exactly the services people look up in search.",
      },
      {
        t: "Online stores",
        d: "Every product and category is its own query. The larger the catalogue, the more SEO pays off.",
      },
      {
        t: "B2B and industry",
        d: "In long decision cycles buyers search, read and compare first — content does its work at exactly that stage.",
      },
      {
        t: "Those facing rising ad costs",
        d: "Cost per click has climbed. SEO lowers customer acquisition cost over the long run.",
      },
      {
        t: "Local businesses",
        d: "Salons, cafés, car services: customers arrive through 'near me' queries and Google Maps.",
      },
      {
        t: "Owners of new sites",
        d: "If the site is new, getting SEO right from the start is far cheaper than fixing it later.",
      },
    ],
  },
  pricing: {
    eyebrow: "Ways of working",
    h: "Three formats of SEO work",
    sub: "Pricing is calculated per site — below is how the formats differ from one another.",
    note:
      "An exact price is given after a free SEO audit. The audit assesses your site's technical condition, current rankings, competitive level and content volume — and the monthly plan and figure follow from that. SEO is normally planned over at least six months, because short timeframes do not produce results.",
    tiers: [
      {
        name: "Audit",
        tagline: "One-off analysis and plan",
        price: "On request",
        priceNote: "",
        term: "1–2 weeks",
        best: "Finding out what is wrong and fixing it with your own team",
        cta: "Request an audit",
        features: [
          "Full technical audit: indexing, speed, errors, mobile",
          "Keyword research and grouping (Uzbek and Russian)",
          "Competitor analysis: which queries bring them customers",
          "Page structure recommendations",
          "A content brief",
          "A prioritised task list",
          "A session walking through the report",
        ],
      },
      {
        name: "Ongoing SEO",
        tagline: "Monthly work and growth",
        price: "On request",
        priceNote: "",
        term: "Monthly (minimum 6 months)",
        best: "Building a steady flow of customers from search",
        cta: "Request a quote",
        featured: true,
        features: [
          "Everything in Audit",
          "Staged fixing of technical issues",
          "Work on meta tags, headings and internal linking",
          "An agreed monthly volume of content written or improved",
          "Speed and Core Web Vitals optimisation",
          "Schema.org markup",
          "Local SEO and Google Business Profile",
          "Rank tracking and a monthly report",
          "A monthly review meeting",
        ],
      },
      {
        name: "Comprehensive",
        tagline: "SEO + content + links",
        price: "On request",
        priceNote: "",
        term: "Monthly terms",
        best: "Highly competitive niches and large catalogues",
        cta: "Request a quote",
        features: [
          "Everything in Ongoing SEO",
          "An extended content strategy and blog plan",
          "External link building",
          "Bulk page optimisation for large catalogues",
          "Multilingual SEO (uz / ru / en) with hreflang",
          "Conversion analysis: is the traffic turning into enquiries",
          "Continuous competitor monitoring",
          "A dedicated SEO manager",
        ],
      },
    ],
  },
  included: {
    eyebrow: "Pricing factors",
    h: "What affects the price",
    sub: "The plan and figure are built from these factors.",
    items: [
      "Niche and competitive level: how many companies compete for the same queries",
      "The site's current state: brand new or already ranking",
      "Volume of technical issues: how much needs fixing",
      "Number of pages: a ten-page site or a 5,000-product catalogue",
      "Content volume: how much has to be written or reworked",
      "Number of languages: Uzbek only or uz/ru/en together",
      "Geography: one city or all of Uzbekistan",
      "Whether link building is required (essential in competitive niches)",
      "How much of the work your own team can carry",
      "The goal: rankings, traffic or number of enquiries",
    ],
  },
  process: {
    eyebrow: "Process",
    h: "How SEO is run",
    sub: "First results in 2–3 months, meaningful growth in 4–8.",
    steps: [
      {
        t: "Free audit",
        time: "1 week",
        d: "We analyse technical condition, current rankings and competitors, and deliver a list of issues and a plan.",
      },
      {
        t: "Keyword map",
        time: "1–2 weeks",
        d: "We gather what people actually search for and map those queries onto pages.",
      },
      {
        t: "Technical fixes",
        time: "2–6 weeks",
        d: "Indexing, speed, mobile, errors and markup — without these, later work delivers nothing.",
      },
      {
        t: "Content and pages",
        time: "ongoing",
        d: "Existing pages are improved and new pages and articles written, each targeting its own query.",
      },
      {
        t: "Authority and links",
        time: "ongoing",
        d: "Links are earned from quality sites and mentions of the company are strengthened.",
      },
      {
        t: "Measure and adjust",
        time: "monthly",
        d: "Rankings, traffic and enquiries are analysed, and next month's plan is built from that data.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h: "Frequently asked questions",
    sub: "Straight answers to the questions we hear most about SEO.",
    items: [
      {
        q: "How much does SEO cost?",
        a: "Pricing is individual because every site and niche differs: ranking a new business-card site and ranking a 5,000-product store in a competitive niche differ by an order of magnitude in effort. The exact figure is given after a free audit, once the plan is agreed.",
      },
      {
        q: "What affects the price?",
        a: "The main factors: niche and competitive level; the site's current state; volume of technical issues; number of pages; how much content is needed; number of languages; geography; whether link building is required; how much your own team can do; and the goal (rankings, traffic or enquiries).",
      },
      {
        q: "When will we see results?",
        a: "First changes usually appear in two to three months (rankings on lower-competition queries and technical improvement), with meaningful growth in four to eight. Competitive niches take longer. We report monthly, so progress stays visible.",
      },
      {
        q: "Do you guarantee first place?",
        a: "No — and be wary of any company that does. Nobody controls Google's ranking algorithm. What we guarantee is the volume and quality of work and open numbers every month. In practice we set concrete goals, such as 'reach the top 10 for these 20 queries'.",
      },
      {
        q: "If I run ads, do I still need SEO?",
        a: "They complement each other. Advertising delivers immediately but stops with the budget. SEO starts slowly but lowers customer cost over time. Many clients start with ads and run SEO in parallel.",
      },
      {
        q: "My site is new — can we do SEO?",
        a: "Yes, and it is the ideal moment. Laying the technical base and structure correctly on a new site is far cheaper than fixing it later. Results simply arrive a little later, since Google's trust in a new domain builds gradually.",
      },
      {
        q: "Who writes the content?",
        a: "As agreed: we write it, you write it, or we work together. Usually the best result comes when you supply the topic and expertise and we write the text to SEO requirements.",
      },
      {
        q: "If I end the agreement, do rankings disappear?",
        a: "Not immediately. The work done stays on the site: content, technical fixes and links are yours. But competitors keep working, so rankings may gradually decline over time.",
      },
      {
        q: "Is the audit genuinely free?",
        a: "Yes. The audit output — a list of issues, keywords and recommendations — is delivered with no obligation. You are free to implement it with your own team.",
      },
    ],
  },
  cta: {
    h: "Where does your site stand in Google?",
    p: "In a free audit we show your current position, tell you which queries are realistically winnable and give a concrete plan with a quote. No obligation.",
    button: "Request a free SEO audit",
    secondary: "Message us on Telegram",
  },
};

export const SEO_SERVICES: Record<Locale, ServiceContent> = { uz, ru, en };
