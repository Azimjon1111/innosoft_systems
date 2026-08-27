import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/** Savdo (retail / e-commerce) uchun raqamli yechimlar — soha sahifasi */
export const RETAIL: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Savdo uchun raqamli yechimlar",
      description:
        "Savdo uchun: internet-do'kon, POS/1C sinxron, loyalty, tashlab ketilgan savat va analitika. 14 ta g'oya — daromad effekti bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Savdo",
      h1: "Savdo uchun raqamli yechimlar",
      lead: "Do'koningizni 24/7 sotadigan tizimga aylantiramiz: internet-do'kon, ombor bilan jonli sinxron, loyalty dasturi, tashlab ketilgan savatni qaytarish va sotuv analitikasi. Quyida 14 ta aniq g'oya — har biri qanday pul keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["Internet-do'kon + mobil ilova", "POS / 1C bilan sinxron", "Payme · Click · Uzum", "Loyalty va referal"],
    },
    why: {
      h: "Nega savdoga raqamli tizim kerak?",
      sub: "Xaridor allaqachon telefonda — do'kon ham o'sha yerda bo'lishi kerak.",
      stats: [
        { v: "70%", l: "Xaridorlar sotib olishdan oldin mahsulotni internetdan qidiradi" },
        { v: "67%", l: "Ko'proq sarflaydigan mijozlar — loyalty dasturidagilar" },
        { v: "×2.5", l: "Onlayn kanal qo'shgan do'konlarda savdo hajmi o'sishi" },
        { v: "12%", l: "Tashlab ketilgan savatlarning qaytishi — eslatma yuborilganda" },
      ],
      source: "Manba: McKinsey Retail Insights · Baymard Institute tadqiqotlari",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday daromad keltiradi",
      sub: "Sayt shunchaki vitrina emas — quyidagi mexanikalarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Daromad effekti",
      items: [
        {
          t: "Internet-do'kon — 24/7 sotuv",
          d: "Do'kon yopilgandan keyin ham savdo davom etadi. Katalog, savat, buyurtma — hammasi onlayn.",
          features: [
            "To'liq katalog: foto, narx, tavsif, mavjudlik",
            "Savat va bir sahifali tez checkout",
            "Kechasi kelgan buyurtma ertalab yig'ishga tayyor",
            "Mahsulot havolasini ijtimoiy tarmoqda ulashish",
            "SEO poydevori — Google'dan bepul xaridorlar",
          ],
          metric: {
            v: "+30%",
            l: "qo'shimcha savdo kanali — ish vaqtidan tashqari buyurtmalar",
            note: "Onlayn buyurtmalarning 40% gacha 21:00–01:00 orasida keladi",
          },
        },
        {
          t: "Ombor bilan jonli sinxron (POS/1C)",
          d: "Saytdagi qoldiq kassadagi bilan bir xil. «Omborda yo'q mahsulot sotildi» degan muammo tugaydi.",
          features: [
            "Qoldiq har savdodan keyin avtomatik yangilanadi",
            "Narx o'zgarsa — saytda ham darhol o'zgaradi",
            "Tugagan mahsulot avtomatik yashiriladi",
            "Filiallar bo'yicha qoldiq ko'rinadi",
            "1C bilan ikki tomonlama almashinuv",
          ],
          metric: {
            v: "−90%",
            l: "qoldiq xatolari — qo'lda yuritish bilan solishtirganda",
            note: "Yo'q mahsulotni sotish = bekor qilingan buyurtma + norozi mijoz",
          },
        },
        {
          t: "Tashlab ketilgan savatni qaytarish",
          d: "Xaridor savatga solib, sotib olmasdan chiqib ketdi — tizim eslatma yuboradi va xaridni yakunlatadi.",
          features: [
            "1 soatdan keyin: «Savatingiz sizni kutmoqda»",
            "24 soatdan keyin kichik chegirma taklifi",
            "Push, SMS yoki Telegram orqali eslatma",
            "Savatdagi mahsulot rasmi bilan xabar",
            "Qaytgan savatlar statistikasi ko'rinadi",
          ],
          metric: {
            v: "+12%",
            l: "qaytarilgan buyurtmalar — savat eslatmalari bilan",
            note: "Savatlarning ~70% tashlab ketiladi — bu eng katta zaxira",
          },
        },
        {
          t: "Loyalty ballari va darajalar",
          d: "Har xariddan ball to'planadi, keyingisida chegirmaga aylanadi. Mijoz raqobatchiga emas, sizga qaytadi.",
          features: [
            "Har 1 000 so'm = 1 ball, ilovada doim ko'rinadi",
            "Darajalar: Bronze → Silver → Gold — imtiyozlar o'sadi",
            "Ball amal qilish muddati — qaytishga turtki",
            "Tug'ilgan kunda ikki barobar ball",
            "Kassada telefon raqami bilan ham ishlaydi",
          ],
          metric: {
            v: "67%",
            l: "ko'proq sarflaydi — loyalty dasturidagi mijozlar",
            note: "Mavjud mijozga sotish yangisini topishdan 5 barobar arzon",
          },
        },
        {
          t: "Segmentlangan push va SMS aksiyalar",
          d: "«Hammaga bir xil» emas: har segment o'ziga mos taklif oladi — ayollarga alohida, ulgurji mijozga alohida.",
          features: [
            "Segmentlar: oxirgi xarid, kategoriya, chek hajmi",
            "«3 oy xarid qilmadingiz — 10% chegirma» xabari",
            "Yangi kolleksiya faqat qiziqqanlarga",
            "Aksiya natijasi kampaniya kesimida o'lchanadi",
            "1 push = 0 so'm, SMS'dan ancha arzon",
          ],
          metric: {
            v: "+18%",
            l: "takroriy xaridlar — segmentlangan kampaniyalar bilan",
            note: "To'g'ri segmentga yuborilgan xabar 4–5 barobar yaxshi ishlaydi",
          },
        },
        {
          t: "Aqlli tavsiyalar — cross-sell",
          d: "«Bu mahsulot bilan birga olinadi» bloki har kartochkada. Amazon'ning eng ko'p pul keltiradigan mexanikasi.",
          features: [
            "Birga sotib olinadigan mahsulotlar avtomatik aniqlanadi",
            "Savatda: «Bunga mos keladi» taklifi",
            "Ko'rilgan mahsulotlar tarixi asosida tavsiya",
            "Chegirmali to'plamlar (bundle) tuzish",
            "Checkout'da oxirgi impuls taklifi",
          ],
          metric: {
            v: "+20%",
            l: "o'rtacha chek o'sishi — tavsiyalar bilan",
            note: "Amazon daromadining 35% tavsiya tizimidan keladi",
          },
        },
        {
          t: "Onlayn to'lov va bo'lib to'lash",
          d: "Payme, Click, Uzum — bir bosishda. Bo'lib to'lash esa qimmat mahsulotni ham sotib beradi.",
          features: [
            "Barcha mashhur to'lov tizimlari bitta oynada",
            "Uzum Nasiya / bo'lib to'lash integratsiyasi",
            "Kartani saqlash — keyingi xarid bir bosishda",
            "To'lov holati buyurtmaga avtomatik yoziladi",
            "Onlayn to'langan buyurtma bekor bo'lmaydi",
          ],
          metric: {
            v: "+25%",
            l: "konversiya o'sishi — bo'lib to'lash qo'shilganda",
            note: "Qimmat tovarlarda bo'lib to'lash konversiyani 2 barobargacha oshiradi",
          },
        },
        {
          t: "Yetkazib berish kuzatuvi",
          d: "Buyurtma holati har bosqichda ko'rinadi: yig'ilmoqda → yo'lda → yetkazildi. «Buyurtmam qayerda?» qo'ng'iroqlari tugaydi.",
          features: [
            "Har bosqichda avtomatik push xabar",
            "Kuryer telefoni va taxminiy vaqt ko'rinadi",
            "Yetkazish xizmatlari bilan integratsiya",
            "Muammoli buyurtma darhol ajralib ko'rinadi",
            "Yetkazish statistikasi: o'rtacha vaqt, kechikishlar",
          ],
          metric: {
            v: "−50%",
            l: "qo'ng'iroqlar kamayishi — holat ko'rinadigan bo'lganda",
            note: "Operator vaqti yangi buyurtmalarga bo'shaydi",
          },
        },
        {
          t: "Sharh va reyting tizimi",
          d: "Haqiqiy xaridor sharhlari — eng kuchli sotuvchi. Yangi mijoz boshqalar fikriga ishonadi.",
          features: [
            "Faqat sotib olganlar sharh qoldira oladi",
            "Foto bilan sharh — ikki barobar ishonchli",
            "Sharh qoldirganga bonus ball",
            "Salbiy sharhga javob berish paneli",
            "Reyting Google natijalarida yulduzcha bo'lib chiqadi",
          ],
          metric: {
            v: "+15%",
            l: "konversiya — sharhlari bor mahsulotlarda",
            note: "Xaridorlarning 93% sharh o'qib qaror qiladi",
          },
        },
        {
          t: "Referal — do'stingga ulash",
          d: "Mijoz do'stiga havola yuboradi, ikkalasi ham chegirma oladi. Eng arzon yangi mijoz kanali.",
          features: [
            "Shaxsiy referal havola ilovada doim ko'rinadi",
            "Taklif qilgan: 20 000 so'm bonus",
            "Yangi kelgan: birinchi xaridga 10% chegirma",
            "Telegram va Instagram'da bir bosishda ulashish",
            "Kim qancha mijoz keltirgani ko'rinadi",
          ],
          metric: {
            v: "5×",
            l: "arzonroq mijoz jalb qilish — reklamaga nisbatan",
            note: "Do'st tavsiyasi bilan kelgan mijoz 2 barobar ko'p qaytadi",
          },
        },
        {
          t: "Aqlli qidiruv va filtrlar",
          d: "Xaridor izlaganini 5 soniyada topmasa — chiqib ketadi. Qidiruv xatoga chidamli va tez bo'lishi kerak.",
          features: [
            "Xato yozilsa ham topadi (krasofka → krossovka)",
            "Yozish davomida jonli natijalar",
            "Filtrlar: narx, o'lcham, rang, brend",
            "«Topilmadi» o'rniga o'xshash mahsulotlar",
            "Qidiruv statistikasi: nima izlanyapti, nima yo'q",
          ],
          metric: {
            v: "+10%",
            l: "konversiya — ishlaydigan qidiruv bilan",
            note: "Qidiruvdan foydalanganlar 2–3 barobar ko'proq sotib oladi",
          },
        },
        {
          t: "Filiallar tarmog'i — yagona baza",
          d: "Bir nechta do'kon bitta tizimda: qoldiq, narx, aksiya markazdan boshqariladi.",
          features: [
            "Har filial qoldig'i alohida va jamlangan holda",
            "Filiallar aro ko'chirish hujjat bilan",
            "Saytda «qaysi do'konda bor» ko'rinadi",
            "Narx va aksiyalar markazdan bir bosishda",
            "Filiallar bo'yicha savdo taqqoslanadi",
          ],
          metric: {
            v: "−30%",
            l: "o'lik qoldiq kamayishi — filiallar aro ko'rinish bilan",
            note: "Bir do'konda chang bosgan tovar boshqasida defitsit bo'lishi mumkin",
          },
        },
        {
          t: "Marketpleys integratsiyasi",
          d: "Uzum va boshqa marketpleyslarga katalog avtomatik yuklanadi — qo'shimcha savdo maydonchasi, qo'lda ishsiz.",
          features: [
            "Katalog va qoldiq marketpleysga avtomatik",
            "Buyurtmalar bitta panelga yig'iladi",
            "Narxlarni maydonchalar bo'yicha boshqarish",
            "Qaysi kanal ko'proq sotayotgani ko'rinadi",
            "Ikki joyda alohida yuritish shart emas",
          ],
          metric: {
            v: "+25%",
            l: "qamrov o'sishi — marketpleys auditoriyasi hisobiga",
            note: "Marketpleys — tayyor trafik; katalogni ulash kifoya",
          },
        },
        {
          t: "Sotuv analitikasi — ABC va marja",
          d: "Qaysi tovar daromad keltiryapti, qaysi biri joy egallab yotibdi — raqamlar bilan ko'rinadi.",
          features: [
            "ABC tahlil: daromadning 80% beradigan 20% tovar",
            "Marja mahsulot va kategoriya kesimida",
            "Aylanmaydigan qoldiq ro'yxati",
            "Mavsumiylik grafigi — xaridni oldindan rejalash",
            "Kunlik svodka rahbar telefoniga",
          ],
          metric: {
            v: "−15%",
            l: "xarajatlar kamayishi — ma'lumotga asoslangan xarid bilan",
            note: "O'lik qoldiqqa muzlagan pul — savdodagi eng katta yashirin zarar",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "+30%", l: "Qo'shimcha onlayn savdo kanali" },
        { v: "+20%", l: "O'rtacha chek (cross-sell)" },
        { v: "+12%", l: "Qaytarilgan savatlar" },
        { v: "67%", l: "Loyalty a'zolari ko'proq sarflaydi" },
        { v: "−50%", l: "«Buyurtmam qayerda?» qo'ng'iroqlari" },
        { v: "−30%", l: "O'lik qoldiq" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["internet-dukonlar", "telegram-botlar", "crm-tizimlar", "seo-xizmatlar"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["atlet", "sts-market", "tamerlan-marketing"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: "Internet-do'kon qancha vaqtda ochiladi?",
          a: "Katalog, savat va to'lov bilan tayyor do'kon odatda 3–4 haftada ishga tushadi. Loyalty va marketpleys integratsiyasi keyin qo'shiladi.",
        },
        {
          q: "1C yoki kassa dasturimiz bilan sinxron bo'ladimi?",
          a: "Ha — qoldiq va narxlar 1C/POS bilan avtomatik sinxronlanadi, saytda hech qachon «yo'q mahsulot» sotilmaydi.",
        },
        {
          q: "To'lov va yetkazish qanday ulanadi?",
          a: "Payme, Click, Uzum to'g'ridan integratsiya qilinadi; yetkazish uchun Express24, Yandex Delivery yoki o'z kuryeringiz moduli sozlanadi.",
        },
      ],
    },
    cta: {
      h: "Do'koningiz uchun tizim yarataylik",
      p: "Bepul konsultatsiyada savdongiz uchun qaysi mexanikalar eng ko'p daromad berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Цифровые решения для торговли",
      description:
        "Для торговли: интернет-магазин, синхронизация с POS/1С, лояльность, брошенные корзины и аналитика. 14 идей с эффектом на доход.",
    },
    hero: {
      eyebrow: "Отрасли · Торговля",
      h1: "Цифровые решения для торговли",
      lead: "Превращаем магазин в систему, которая продаёт 24/7: интернет-магазин, живая синхронизация со складом, программа лояльности, возврат брошенных корзин и аналитика продаж. Ниже — 14 конкретных идей с расчётом, как каждая приносит деньги.",
      ctaPrimary: "Смотреть идеи",
      proof: ["Интернет-магазин + приложение", "Синхронизация POS / 1С", "Payme · Click · Uzum", "Лояльность и рефералы"],
    },
    why: {
      h: "Зачем торговле цифровая система?",
      sub: "Покупатель уже в телефоне — магазин должен быть там же.",
      stats: [
        { v: "70%", l: "покупателей ищут товар в интернете перед покупкой" },
        { v: "67%", l: "тратят больше — участники программ лояльности" },
        { v: "×2.5", l: "рост оборота у магазинов, добавивших онлайн-канал" },
        { v: "12%", l: "брошенных корзин возвращается — при отправке напоминаний" },
      ],
      source: "Источник: McKinsey Retail Insights · исследования Baymard Institute",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Как каждая идея приносит доход",
      sub: "Сайт — не просто витрина: каждая из механик даёт измеримый результат.",
      effectLabel: "Эффект на доход",
      items: [
        {
          t: "Интернет-магазин — продажи 24/7",
          d: "Торговля продолжается и после закрытия магазина. Каталог, корзина, заказ — всё онлайн.",
          features: [
            "Полный каталог: фото, цена, описание, наличие",
            "Корзина и быстрый одностраничный checkout",
            "Ночной заказ готов к сборке утром",
            "Шеринг ссылки на товар в соцсетях",
            "SEO-фундамент — бесплатные покупатели из Google",
          ],
          metric: {
            v: "+30%",
            l: "дополнительный канал продаж — заказы вне рабочих часов",
            note: "До 40% онлайн-заказов приходит с 21:00 до 01:00",
          },
        },
        {
          t: "Живая синхронизация со складом (POS/1С)",
          d: "Остаток на сайте совпадает с кассой. Проблема «продали то, чего нет» исчезает.",
          features: [
            "Остаток обновляется после каждой продажи",
            "Изменилась цена — на сайте тоже мгновенно",
            "Закончившийся товар скрывается автоматически",
            "Остатки видны по филиалам",
            "Двусторонний обмен с 1С",
          ],
          metric: {
            v: "−90%",
            l: "ошибок остатков — по сравнению с ручным ведением",
            note: "Продажа отсутствующего товара = отменённый заказ + недовольный клиент",
          },
        },
        {
          t: "Возврат брошенных корзин",
          d: "Покупатель положил в корзину и ушёл — система напоминает и доводит покупку до конца.",
          features: [
            "Через 1 час: «Ваша корзина ждёт вас»",
            "Через 24 часа — предложение небольшой скидки",
            "Напоминание через push, SMS или Telegram",
            "Сообщение с фото товара из корзины",
            "Статистика возвращённых корзин",
          ],
          metric: {
            v: "+12%",
            l: "возвращённых заказов — с напоминаниями о корзине",
            note: "~70% корзин бросают — это самый большой резерв",
          },
        },
        {
          t: "Баллы лояльности и уровни",
          d: "С каждой покупки копятся баллы, которые превращаются в скидку. Клиент возвращается к вам, а не к конкуренту.",
          features: [
            "Каждые 1 000 сум = 1 балл, всегда виден в приложении",
            "Уровни: Bronze → Silver → Gold — привилегии растут",
            "Срок действия баллов — стимул вернуться",
            "Двойные баллы в день рождения",
            "Работает и на кассе по номеру телефона",
          ],
          metric: {
            v: "67%",
            l: "тратят больше — участники программы лояльности",
            note: "Продать существующему клиенту в 5 раз дешевле, чем найти нового",
          },
        },
        {
          t: "Сегментированные push и SMS-акции",
          d: "Не «всем одно и то же»: каждый сегмент получает своё предложение.",
          features: [
            "Сегменты: последняя покупка, категория, размер чека",
            "«Вы не покупали 3 месяца — скидка 10%»",
            "Новая коллекция — только заинтересованным",
            "Результат меряется в разрезе кампаний",
            "1 push = 0 сум, значительно дешевле SMS",
          ],
          metric: {
            v: "+18%",
            l: "повторных покупок — с сегментированными кампаниями",
            note: "Сообщение в правильный сегмент работает в 4–5 раз лучше",
          },
        },
        {
          t: "Умные рекомендации — cross-sell",
          d: "Блок «с этим товаром покупают» в каждой карточке. Самая доходная механика Amazon.",
          features: [
            "Сопутствующие товары определяются автоматически",
            "В корзине: предложение «к этому подойдёт»",
            "Рекомендации по истории просмотров",
            "Комплекты со скидкой (bundle)",
            "Последнее импульсное предложение на checkout",
          ],
          metric: {
            v: "+20%",
            l: "рост среднего чека — с рекомендациями",
            note: "35% выручки Amazon приходит из системы рекомендаций",
          },
        },
        {
          t: "Онлайн-оплата и рассрочка",
          d: "Payme, Click, Uzum — в один клик. А рассрочка продаёт даже дорогие товары.",
          features: [
            "Все популярные платёжные системы в одном окне",
            "Интеграция Uzum Nasiya / рассрочки",
            "Сохранение карты — следующая покупка в один клик",
            "Статус оплаты пишется в заказ автоматически",
            "Оплаченный онлайн заказ не отменяется",
          ],
          metric: {
            v: "+25%",
            l: "рост конверсии — при добавлении рассрочки",
            note: "На дорогих товарах рассрочка удваивает конверсию",
          },
        },
        {
          t: "Отслеживание доставки",
          d: "Статус заказа виден на каждом этапе: собирается → в пути → доставлен. Звонки «где мой заказ?» исчезают.",
          features: [
            "Автоматический push на каждом этапе",
            "Виден телефон курьера и примерное время",
            "Интеграция со службами доставки",
            "Проблемный заказ сразу выделяется",
            "Статистика доставки: среднее время, задержки",
          ],
          metric: {
            v: "−50%",
            l: "меньше звонков — когда статус виден",
            note: "Время операторов освобождается для новых заказов",
          },
        },
        {
          t: "Отзывы и рейтинги",
          d: "Отзывы реальных покупателей — сильнейший продавец. Новый клиент верит мнению других.",
          features: [
            "Отзыв может оставить только купивший",
            "Отзыв с фото — вдвое убедительнее",
            "Бонусные баллы за отзыв",
            "Панель ответов на негативные отзывы",
            "Рейтинг выводится звёздами в выдаче Google",
          ],
          metric: {
            v: "+15%",
            l: "конверсия — на товарах с отзывами",
            note: "93% покупателей читают отзывы перед решением",
          },
        },
        {
          t: "Рефералы — поделись с другом",
          d: "Клиент отправляет другу ссылку — скидку получают оба. Самый дешёвый канал новых клиентов.",
          features: [
            "Персональная реферальная ссылка в приложении",
            "Пригласившему: 20 000 сум бонуса",
            "Новому: 10% на первую покупку",
            "Шеринг в Telegram и Instagram одной кнопкой",
            "Видно, кто сколько клиентов привёл",
          ],
          metric: {
            v: "5×",
            l: "дешевле привлечение — по сравнению с рекламой",
            note: "Клиент по рекомендации возвращается вдвое чаще",
          },
        },
        {
          t: "Умный поиск и фильтры",
          d: "Если покупатель не нашёл нужное за 5 секунд — он уходит. Поиск должен прощать ошибки и быть быстрым.",
          features: [
            "Находит даже с опечаткой (красофки → кроссовки)",
            "Живые результаты по мере ввода",
            "Фильтры: цена, размер, цвет, бренд",
            "Вместо «не найдено» — похожие товары",
            "Статистика поиска: что ищут, чего нет",
          ],
          metric: {
            v: "+10%",
            l: "конверсия — с работающим поиском",
            note: "Пользующиеся поиском покупают в 2–3 раза чаще",
          },
        },
        {
          t: "Сеть филиалов — единая база",
          d: "Несколько магазинов в одной системе: остатки, цены и акции управляются из центра.",
          features: [
            "Остатки каждого филиала отдельно и сводно",
            "Перемещения между филиалами с документом",
            "На сайте видно, в каком магазине есть товар",
            "Цены и акции из центра одной кнопкой",
            "Сравнение продаж по филиалам",
          ],
          metric: {
            v: "−30%",
            l: "меньше мёртвых остатков — с видимостью между филиалами",
            note: "Товар, пылящийся в одном магазине, может быть дефицитом в другом",
          },
        },
        {
          t: "Интеграция с маркетплейсами",
          d: "Каталог автоматически выгружается на Uzum и другие площадки — дополнительная витрина без ручной работы.",
          features: [
            "Каталог и остатки на маркетплейс автоматически",
            "Заказы собираются в одну панель",
            "Управление ценами по площадкам",
            "Видно, какой канал продаёт больше",
            "Не нужно вести две площадки вручную",
          ],
          metric: {
            v: "+25%",
            l: "рост охвата — за счёт аудитории маркетплейсов",
            note: "Маркетплейс — готовый трафик; достаточно подключить каталог",
          },
        },
        {
          t: "Аналитика продаж — ABC и маржа",
          d: "Какой товар приносит доход, а какой просто занимает место — видно в цифрах.",
          features: [
            "ABC-анализ: 20% товаров, дающих 80% дохода",
            "Маржа в разрезе товара и категории",
            "Список неликвидных остатков",
            "График сезонности — закупка планируется заранее",
            "Дневная сводка на телефон руководителя",
          ],
          metric: {
            v: "−15%",
            l: "снижение затрат — закупка на данных",
            note: "Деньги, замороженные в неликвиде, — главный скрытый убыток торговли",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "+30%", l: "Дополнительный онлайн-канал" },
        { v: "+20%", l: "Средний чек (cross-sell)" },
        { v: "+12%", l: "Возвращённые корзины" },
        { v: "67%", l: "Участники лояльности тратят больше" },
        { v: "−50%", l: "Звонков «где мой заказ?»" },
        { v: "−30%", l: "Мёртвые остатки" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["internet-dukonlar", "telegram-botlar", "crm-tizimlar", "seo-xizmatlar"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["atlet", "sts-market", "tamerlan-marketing"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Сколько занимает запуск интернет-магазина?',
          a: 'Готовый магазин с каталогом, корзиной и оплатой обычно запускается за 3–4 недели. Лояльность и маркетплейсы добавляются позже.',
        },
        {
          q: 'Будет ли синхронизация с 1С или кассой?',
          a: 'Да — остатки и цены синхронизируются с 1С/POS автоматически, «отсутствующий товар» на сайте не продаётся.',
        },
        {
          q: 'Как подключаются оплата и доставка?',
          a: 'Payme, Click и Uzum интегрируются напрямую; для доставки настраиваем Express24, Yandex Delivery или вашего курьера.',
        },
      ],
    },
    cta: {
      h: "Создадим систему для вашего магазина",
      p: "На бесплатной консультации определим, какие механики принесут вашей торговле больше всего дохода, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "Digital Solutions for Retail",
      description:
        "For retail: an online store, POS/1C sync, loyalty, abandoned carts and sales analytics. 14 ideas — each with its revenue effect.",
    },
    hero: {
      eyebrow: "Industries · Retail",
      h1: "Digital Solutions for Retail",
      lead: "We turn your shop into a system that sells 24/7: an online store, live stock sync, a loyalty program, abandoned-cart recovery and sales analytics. Below are 14 concrete ideas — each with the math on how it makes money.",
      ctaPrimary: "See the ideas",
      proof: ["Online store + mobile app", "POS / 1C sync", "Payme · Click · Uzum", "Loyalty and referrals"],
    },
    why: {
      h: "Why does retail need a digital system?",
      sub: "Shoppers are already on their phones — the shop has to be there too.",
      stats: [
        { v: "70%", l: "of shoppers research a product online before buying" },
        { v: "67%", l: "spend more — customers enrolled in loyalty programs" },
        { v: "×2.5", l: "revenue growth at shops that added an online channel" },
        { v: "12%", l: "of abandoned carts recovered — when reminders are sent" },
      ],
      source: "Source: McKinsey Retail Insights · Baymard Institute research",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "How each idea generates revenue",
      sub: "The site is not just a storefront — every one of these mechanics delivers a measurable result.",
      effectLabel: "Revenue effect",
      items: [
        {
          t: "An online store — sales 24/7",
          d: "Selling continues after the shop closes. Catalogue, cart and checkout — all online.",
          features: [
            "A full catalogue: photos, prices, descriptions, availability",
            "A cart and a fast one-page checkout",
            "A night order is ready for picking in the morning",
            "Product links shared to social media",
            "An SEO foundation — free shoppers from Google",
          ],
          metric: {
            v: "+30%",
            l: "an extra sales channel — orders outside working hours",
            note: "Up to 40% of online orders arrive between 21:00 and 01:00",
          },
        },
        {
          t: "Live stock sync (POS/1C)",
          d: "The site's stock matches the till. \"We sold something we don't have\" ends here.",
          features: [
            "Stock updates after every sale",
            "Price changes appear on the site instantly",
            "Sold-out items hide automatically",
            "Stock visible per branch",
            "Two-way exchange with 1C",
          ],
          metric: {
            v: "−90%",
            l: "fewer stock errors — versus manual records",
            note: "Selling what's not in stock = a cancelled order and an unhappy customer",
          },
        },
        {
          t: "Abandoned-cart recovery",
          d: "A shopper filled the cart and left — the system reminds them and completes the sale.",
          features: [
            "After 1 hour: \"Your cart is waiting\"",
            "After 24 hours — a small discount offer",
            "Reminders via push, SMS or Telegram",
            "The message shows the product photo",
            "Recovered-cart statistics tracked",
          ],
          metric: {
            v: "+12%",
            l: "orders recovered — with cart reminders",
            note: "~70% of carts are abandoned — the biggest untapped reserve",
          },
        },
        {
          t: "Loyalty points and tiers",
          d: "Points accrue with every purchase and turn into discounts. Customers come back to you, not a competitor.",
          features: [
            "Every 1,000 UZS = 1 point, always visible in the app",
            "Tiers: Bronze → Silver → Gold — growing perks",
            "Point expiry — a nudge to return",
            "Double points on birthdays",
            "Works at the till by phone number too",
          ],
          metric: {
            v: "67%",
            l: "spend more — loyalty program members",
            note: "Selling to an existing customer is 5× cheaper than finding a new one",
          },
        },
        {
          t: "Segmented push and SMS campaigns",
          d: "Not \"the same for everyone\": each segment gets an offer that fits it.",
          features: [
            "Segments: last purchase, category, basket size",
            "\"You haven't shopped in 3 months — 10% off\"",
            "New collections only to those interested",
            "Results measured per campaign",
            "1 push = 0 UZS, far cheaper than SMS",
          ],
          metric: {
            v: "+18%",
            l: "repeat purchases — with segmented campaigns",
            note: "A message to the right segment performs 4–5× better",
          },
        },
        {
          t: "Smart recommendations — cross-sell",
          d: "A \"bought together\" block on every product card. Amazon's most profitable mechanic.",
          features: [
            "Complementary products detected automatically",
            "In the cart: a \"goes well with this\" offer",
            "Recommendations from browsing history",
            "Discounted bundles",
            "A final impulse offer at checkout",
          ],
          metric: {
            v: "+20%",
            l: "average basket growth — with recommendations",
            note: "35% of Amazon's revenue comes from its recommendation engine",
          },
        },
        {
          t: "Online payment and instalments",
          d: "Payme, Click, Uzum — one tap. And instalments sell even the expensive items.",
          features: [
            "All popular payment systems in one window",
            "Uzum Nasiya / instalment integration",
            "Saved cards — the next purchase in one tap",
            "Payment status written to the order automatically",
            "A prepaid order doesn't get cancelled",
          ],
          metric: {
            v: "+25%",
            l: "conversion growth — once instalments are added",
            note: "On expensive goods instalments can double conversion",
          },
        },
        {
          t: "Delivery tracking",
          d: "Order status visible at every step: picking → on the way → delivered. \"Where is my order?\" calls end.",
          features: [
            "An automatic push at every stage",
            "Courier phone and ETA visible",
            "Integration with delivery services",
            "Problem orders stand out immediately",
            "Delivery statistics: average time, delays",
          ],
          metric: {
            v: "−50%",
            l: "fewer calls — once the status is visible",
            note: "Operator time is freed for new orders",
          },
        },
        {
          t: "Reviews and ratings",
          d: "Real customer reviews are the strongest salesperson. New buyers trust other people's opinions.",
          features: [
            "Only verified buyers can leave reviews",
            "Photo reviews — twice as convincing",
            "Bonus points for leaving a review",
            "A panel for answering negative reviews",
            "Ratings appear as stars in Google results",
          ],
          metric: {
            v: "+15%",
            l: "conversion — on products with reviews",
            note: "93% of shoppers read reviews before deciding",
          },
        },
        {
          t: "Referrals — share with a friend",
          d: "A customer sends a friend a link — both get a discount. The cheapest new-customer channel.",
          features: [
            "A personal referral link in the app",
            "Referrer: a 20,000 UZS bonus",
            "Newcomer: 10% off the first purchase",
            "One-tap sharing to Telegram and Instagram",
            "It's visible who brought how many customers",
          ],
          metric: {
            v: "5×",
            l: "cheaper acquisition — versus advertising",
            note: "A referred customer returns twice as often",
          },
        },
        {
          t: "Smart search and filters",
          d: "If shoppers can't find what they want in 5 seconds, they leave. Search must be fast and typo-tolerant.",
          features: [
            "Finds items even with typos",
            "Live results while typing",
            "Filters: price, size, colour, brand",
            "Similar items instead of \"not found\"",
            "Search statistics: what's wanted, what's missing",
          ],
          metric: {
            v: "+10%",
            l: "conversion — with working search",
            note: "Search users buy 2–3× more often",
          },
        },
        {
          t: "A branch network — one database",
          d: "Several shops in one system: stock, prices and promotions managed centrally.",
          features: [
            "Each branch's stock, separately and combined",
            "Inter-branch transfers with documents",
            "The site shows which shop has the item",
            "Prices and promotions pushed centrally in one click",
            "Sales compared across branches",
          ],
          metric: {
            v: "−30%",
            l: "less dead stock — with cross-branch visibility",
            note: "What gathers dust in one shop may be scarce in another",
          },
        },
        {
          t: "Marketplace integration",
          d: "The catalogue uploads to Uzum and other marketplaces automatically — an extra storefront without manual work.",
          features: [
            "Catalogue and stock pushed to the marketplace automatically",
            "Orders collected into one panel",
            "Price management per platform",
            "It's clear which channel sells more",
            "No need to run two storefronts by hand",
          ],
          metric: {
            v: "+25%",
            l: "wider reach — the marketplace audience",
            note: "A marketplace is ready-made traffic; just connect the catalogue",
          },
        },
        {
          t: "Sales analytics — ABC and margin",
          d: "Which items earn and which just take up space — visible in numbers.",
          features: [
            "ABC analysis: the 20% of items driving 80% of revenue",
            "Margin per product and category",
            "A dead-stock list",
            "Seasonality charts — purchasing planned ahead",
            "A daily summary on the owner's phone",
          ],
          metric: {
            v: "−15%",
            l: "cost reduction — data-driven purchasing",
            note: "Money frozen in dead stock is retail's biggest hidden loss",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "+30%", l: "An extra online channel" },
        { v: "+20%", l: "Average basket (cross-sell)" },
        { v: "+12%", l: "Recovered carts" },
        { v: "67%", l: "Loyalty members spend more" },
        { v: "−50%", l: "\"Where is my order?\" calls" },
        { v: "−30%", l: "Dead stock" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["internet-dukonlar", "telegram-botlar", "crm-tizimlar", "seo-xizmatlar"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["atlet", "sts-market", "tamerlan-marketing"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'How fast can the store launch?',
          a: 'A working store with catalogue, cart and payment usually launches in 3–4 weeks. Loyalty and marketplaces come next.',
        },
        {
          q: 'Will it sync with our 1C or POS?',
          a: "Yes — stock and prices sync automatically, so the site never sells what you don't have.",
        },
        {
          q: 'How are payment and delivery connected?',
          a: 'Payme, Click and Uzum integrate directly; for delivery we configure Express24, Yandex Delivery or your own courier module.',
        },
      ],
    },
    cta: {
      h: "Let's build the system for your shop",
      p: "In a free consultation we'll identify which mechanics will earn your business the most, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
