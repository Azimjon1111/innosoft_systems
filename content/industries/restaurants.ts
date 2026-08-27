import type { Locale } from "@/i18n/routing";
import type { IndustryContent } from "./types";

/**
 * Restoranlar uchun mobil ilova — soha sahifasi.
 * Tuzilma Taom App taqdimotidan olingan: 14 g'oya + daromad effektlari.
 */
export const RESTAURANTS: Record<Locale, IndustryContent> = {
  uz: {
    meta: {
      title: "Restoranlar uchun mobil ilova",
      description:
        "Restoran uchun mobil ilova: onlayn bron, loyalty, POS (iiko) integratsiyasi, push va QR menyu. 14 ta g'oya — har biri daromad effekti bilan.",
    },
    hero: {
      eyebrow: "Sohalar · Restoranlar",
      h1: "Restoranlar uchun mobil ilova",
      lead: "Mijoz sodiqligini oshiradigan va daromadni ko'paytiradigan ilova: onlayn bron, loyalty darajalari, POS integratsiyasi, aqlli push-bildirishnomalar va stol QR kodi. Quyida 14 ta aniq g'oya — har biri qanday pul keltirishi bilan.",
      ctaPrimary: "G'oyalarni ko'rish",
      proof: ["iOS va Android", "iiko / POS integratsiya", "4 tilda menyu", "Loyalty va referal tizimi"],
    },
    why: {
      h: "Nega restoranga mobil ilova kerak?",
      sub: "Raqamlar o'zi gapiradi — mehmonlar allaqachon smartfonda.",
      stats: [
        { v: "79%", l: "Mehmonlar smartfondan buyurtma berish imkonini kutadi" },
        { v: "67%", l: "Ko'proq sarflaydigan mijozlar — loyalty dasturida bo'lganlar" },
        { v: "3×", l: "Ilova orqali kelgan mijoz oddiy mijozga nisbatan ko'proq qaytadi" },
        { v: "25%", l: "Push-bildirishnoma yuborilganda o'rtacha tushum o'sishi" },
      ],
      source: "Manba: State of the Restaurant Industry 2025 · DoorDash Merchant Report",
    },
    ideas: {
      eyebrow: "14 ta g'oya",
      h: "Har bir g'oya qanday daromad keltiradi",
      sub: "Ilova shunchaki menyu emas — quyidagi mexanikalarning har biri o'lchanadigan natija beradi.",
      effectLabel: "Daromad effekti",
      items: [
        {
          t: "Yangi foydalanuvchiga bepul desert",
          d: "Ilovani yuklab olgan mehmon birinchi tashrifida sovg'a desert oladi. Ro'yxatdan o'tganda avtomatik aktivlanadi.",
          features: [
            "Onboarding ekranida ko'rsatiladi — yuklab olishga sabab",
            "Birinchi tashrif uchun bir martalik sovg'a (desert yoki ichimlik)",
            "Ofitsiant ilovadagi kodni tekshirib tasdiqlaydi",
            "POS tizimiga avtomatik yoziladi — qo'lda hisob yo'q",
            "Ijtimoiy tarmoqda ulashish tugmasi — bepul marketing",
          ],
          metric: {
            v: "+30%",
            l: "ilova yuklab olish o'sishi — desert sovg'asi e'lon qilinganda",
            note: "Desert tannarxi ~15 000 so'm · yangi mijoz LTV 800 000+ so'm",
          },
        },
        {
          t: "Bron qilib kelganlarga bonus",
          d: "Ilova orqali stol band qilgan mehmon maxsus imtiyoz oladi — bron soni oshadi, no-show kamayadi.",
          features: [
            "Bron bilan kelganda avtomatik 5% chegirma kodi hosil bo'ladi",
            "Yoki oshpaz tavsiyasi bo'yicha kichik desert",
            "Ofitsiant stol yonida mijoz profilini ko'radi",
            "Chegirma yo'qolmasligi uchun mehmon kelishga harakat qiladi",
            "Bron ko'paygach oshxona ishni aniqroq rejalashtiradi",
          ],
          metric: {
            v: "−20%",
            l: "no-show kamayishi — bron qilib kelmaganlar ulushi",
            note: "1 ta bo'sh stol = 150–400 ming so'm yo'qotilgan daromad",
          },
        },
        {
          t: "Tug'ilgan kun va muhim sanalar",
          d: "Ro'yxatdan o'tishda tug'ilgan kun va nikoh yilligi so'raladi. Sana yaqinlashganda ilova eslatadi, restoran sovg'a tayyorlaydi.",
          features: [
            "Profilda: tug'ilgan kun, nikoh yilligi, sevimli sana",
            "3 kun oldin push: «Tug'ilgan kuningiz yaqin — stol bandlang!»",
            "Tashrif kuni kichik tort yoki pirojniy — bepul",
            "4+ kishilik guruh bron uchun maxsus paket",
            "Bayram suratlari ijtimoiy tarmoqda — bepul reklama",
          ],
          metric: {
            v: "2.4×",
            l: "tug'ilgan kun kechasida chekning o'rtacha o'sishi",
            note: "Tort tannarxi ~20 ming so'm · kecha cheki 600 ming – 1.5 mln so'm",
          },
        },
        {
          t: "Sevimli taomlar va bir bosishda buyurtma",
          d: "Mijoz yoqtirgan taomlarini saqlaydi va keyingi safar bitta tugma bilan buyurtma qiladi.",
          features: [
            "«Sevimlilar» bo'limi — ilovaning bosh ekranida",
            "Bir bosish bilan buyurtma to'g'ridan POS'ga tushadi",
            "Oxirgi buyurtmani qaytarish opsiyasi",
            "Ofitsiant ekranida «doimiy buyurtma» belgisi",
            "Mijoz vaqti tejaladi — menyu varaqlash shart emas",
          ],
          metric: {
            v: "+15%",
            l: "o'rtacha chek o'sishi — tanish taomga qo'shimcha tavsiya bilan",
            note: "Upsell: «bu taomga mos ichimlik» → +40–80 ming so'm",
          },
        },
        {
          t: "POS (iiko) integratsiyasi — real vaqt",
          d: "Ilova POS tizimi bilan to'g'ridan sinxron: menyu, mavjudlik, mashhur taomlar — hammasi avtomatik yangilanadi.",
          features: [
            "Har taom yonida real vaqtda «Mavjud / Tugagan» belgisi",
            "Har taomning o'rtacha tayyorlanish vaqti ko'rsatiladi",
            "TOP-10 eng ko'p buyurtma qilingan taomlar — alohida bo'lim",
            "Onlayn buyurtma to'g'ridan POS'ga tushadi — qog'oz va qo'ng'iroq yo'q",
            "POS'dagi menyu o'zgarishi ilovada avtomatik aks etadi",
          ],
          metric: {
            v: "+35%",
            l: "oshxona samaradorligi — buyurtmalar raqamli kelganda",
            note: "Noto'g'ri buyurtma yo'qoladi · ofitsiant vaqti xizmatga o'tadi",
          },
        },
        {
          t: "Individual yondashuv va aqlli tavsiyalar",
          d: "Har mijozning buyurtma tarixi saqlanadi — tizim shaxsiy tavsiya beradi va savdoni oshiradi.",
          features: [
            "Profilda: oxirgi 10 buyurtma, sevimli taomlar, o'rtacha chek",
            "Ilovada «Siz yoqtiradigan taomlar» bo'limi",
            "Push: «Shanba kuni yegan taomingizni yana tatib ko'ring?»",
            "Ofitsiant ekranida mijoz tarixi va izohlari",
            "Menejment mijoz qachon kelishini prognoz qiladi",
          ],
          metric: {
            v: "+22%",
            l: "o'rtacha chek o'sishi — shaxsiylashtirilgan tavsiya bilan",
            note: "Amazon effekti: «buni olganlar shuni ham oldi» restoran uchun ham ishlaydi",
          },
        },
        {
          t: "Ofitsiant CRM — mijoz haqidagi izohlar",
          d: "Ofitsiant har mijoz haqida izoh yozadi: «kofeni shakarsiz ichadi», «allergiya bor». Keyingi tashrif — maxsus muomala.",
          features: [
            "Ofitsiant panelida: yoshi, kasbi, odatlari",
            "Maxsus ehtiyojlar: allergiya, spirtsiz, shakarsiz",
            "Birinchi tashrifda «yangi mehmon» belgisi",
            "VIP mijoz kelganda xodimlarga push bildirishnoma",
            "Yaxshi muomala → ijobiy sharh → yangi mijozlar",
          ],
          metric: {
            v: "+40%",
            l: "qaytish ehtimoli — xodim eslasa va maxsus muomala qilsa",
            note: "Starbucks effekti: stakandagi ism → emotsional bog'liqlik",
          },
        },
        {
          t: "Aqlli push-bildirishnomalar",
          d: "To'g'ri vaqtda, to'g'ri odamga yuborilgan xabar — eng arzon marketing. Har biri mijozni qaytaradi yoki chekni oshiradi.",
          features: [
            "«3 oy kelmadingiz — 10% chegirma kutmoqda» → 15–20% qaytadi",
            "Tug'ilgan kunga 3 kun qolganda stol bandlashga undash",
            "Yangi menyu va maxsus kechki taklif e'lonlari",
            "Bron eslatmasi 1 soat oldin",
            "Haftalik «oshpaz tavsiyasi» — faqat ilova foydalanuvchilariga",
          ],
          metric: {
            v: "+18%",
            l: "push yuborilgan oyda tashriflar o'sishi",
            note: "1 push = 0 so'm xarajat · 1 qaytgan mijoz = 200–600 ming so'm",
          },
        },
        {
          t: "Do'stni taklif qilish — referal tizimi",
          d: "Har foydalanuvchi shaxsiy referal kod oladi. Do'stini taklif qilsa — ikkalasi ham bonus oladi.",
          features: [
            "Shaxsiy referal kod ilovada doim ko'rinadi",
            "Taklif qilgan: bonus ball yoki 20 000 so'm kredit",
            "Yangi kelgan: birinchi tashrifda 10% chegirma",
            "Telegram, Instagram, WhatsApp'da bir tugmada ulashish",
            "Restoran ko'radi: kim kimni taklif qildi, qancha daromad keldi",
          ],
          metric: {
            v: "5×",
            l: "arzonroq mijoz jalb qilish — reklama bilan solishtirganda",
            note: "Airbnb va Uber modeli: referal orqali jalb narxi 5 barobar past",
          },
        },
        {
          t: "Ko'p tilli menyu — UZ / RU / EN / AR",
          d: "Ilova tilni avtomatik aniqlaydi. Xorijiy mehmon menyuni o'z tilida ko'radi — premium imij kuchayadi.",
          features: [
            "4 til: o'zbek, rus, ingliz, arab — bir bosishda almashadi",
            "Har taom: foto + tavsif barcha tillarda",
            "Allergen va kaloriya ma'lumoti",
            "Vegetarian / halol filtri",
            "Qoniqqan turist → TripAdvisor va Google'da yaxshi sharh",
          ],
          metric: {
            v: "+20%",
            l: "xorijiy mehmonlar ulushi o'sishi",
            note: "Toshkent turizmi o'smoqda — oldindan tayyor bo'lish kerak",
          },
        },
        {
          t: "Ofitsiantlarni baholash tizimi",
          d: "Tashrif so'ngida mijoz ofitsiantni baholaydi. Yomon baho darhol menejerga boradi — muammo joyida hal bo'ladi.",
          features: [
            "Hisob so'ralganda 5 yulduzli baholash chiqadi",
            "1–2 yulduz → menejerga zudlik bilan push: «4-stol, shikoyat»",
            "Menejer joyida uzr so'raydi va muammoni yechadi",
            "Ofitsiantlar reytingi — kim yaxshi, kim yomon",
            "Yaxshilarga bonus, qolganlarga trening",
          ],
          metric: {
            v: "4.2×",
            l: "ijtimoiy tarmoqdagi shikoyatlar kamayishi",
            note: "1 ta yomon Google sharhi 10 ta yangi mijozni haydaydi",
          },
        },
        {
          t: "Gamifikatsiya — Bronze'dan VIP'gacha",
          d: "Har 1 000 so'm = 1 ball. Ball to'plagan mijoz darajaga ko'tariladi va ekskluziv imtiyoz oladi.",
          features: [
            "Bronze (0–999): tug'ilgan kun pirojniysi, 500 ballga 5% chegirma",
            "Silver (1 000–2 999): bron ustuvorligi, bepul appetizer",
            "Gold (3 000–5 999): maxsus takliflar, bepul asosiy taom",
            "VIP (6 000+): ajratilgan stol, shaxsiy ofitsiant, yillik 20% chegirma",
            "Ball hisobi bosh ekranda — doim ko'z oldida",
          ],
          metric: {
            v: "67%",
            l: "ko'proq sarflaydi — loyalty dasturidagi mijozlar",
            note: "Starbucks: yillik daromadning 40% loyalty a'zolaridan",
          },
        },
        {
          t: "Stol QR kodi va raqamli xizmat",
          d: "Har stolda QR kod: skan — menyu, buyurtma — POS'ga, hisob — ilovadan. Ofitsiant sifatli muomalaga e'tibor beradi.",
          features: [
            "QR skan → menyu va buyurtma ilova orqali",
            "«Ofitsiantni chaqirish» tugmasi — stoldan turmasdan",
            "Buyurtma holati real vaqtda: tayyorlanmoqda → keltirilmoqda",
            "Hisobni ilovadan to'lash — navbat kutish yo'q",
            "Stol tezroq bo'shaydi, mehmon vaqti tejaladi",
          ],
          metric: {
            v: "+12%",
            l: "stol aylanmasi tezlashishi — raqamli buyurtma va to'lov bilan",
            note: "1 stoldan oyiga 12% ko'p daromad = yiliga sezilarli o'sish",
          },
        },
        {
          t: "Menejer analitika paneli",
          d: "Hamma ma'lumot bir joyda: daromad, eng sotilgan taomlar, mijoz qaytishi, band soatlar. Qarorlar ma'lumotga tayanadi.",
          features: [
            "Kunlik / haftalik / oylik daromad grafigi — telefondan",
            "TOP-10 eng ko'p va eng kam sotilgan taomlar",
            "Mijoz qaytish darajasi (retention)",
            "Eng band soatlar — xodim jadvali shunga qarab",
            "Ofitsiant reytingi va buyurtma statistikasi",
          ],
          metric: {
            v: "−15%",
            l: "xarajatlar kamayishi — ma'lumotga asoslangan qarorlar bilan",
            note: "Noto'g'ri jadval va ortiqcha mahsulot — asosiy yashirin chiqimlar",
          },
        },
      ],
    },
    results: {
      h: "Umumiy kutilayotgan natijalar",
      sub: "Xalqaro tadqiqotlar va shunga o'xshash loyihalar amaliyoti asosida.",
      stats: [
        { v: "+25–35%", l: "Onlayn bron soni o'sishi" },
        { v: "+18–22%", l: "Mijoz qaytish darajasi (retention)" },
        { v: "+15–20%", l: "O'rtacha chek o'sishi" },
        { v: "×3", l: "Yangi mijoz jalb qilish narxi kamayishi" },
        { v: "4.2×", l: "Ijtimoiy shikoyatlarning kamayishi" },
        { v: "+67%", l: "Loyalty a'zolarining ko'proq sarflashi" },
      ],
    },
    related: {
      h: "Aloqador xizmatlar",
      keys: ["mobile-ilovlar", "telegram-botlar", "crm-tizimlar", "ux-ui-dizayn"],
    },
    samples: {
      h: "Namuna loyihalar",
      slugs: ["befitpro", "besh-market-app", "bobo-market-app"],
    },
    faq: {
      h: "Ko'p so'raladigan savollar",
      items: [
        {
          q: "Ilova qancha vaqtda tayyor bo'ladi?",
          a: "Asosiy funksiyalar (menyu, bron, loyalty) bilan MVP odatda 2–3 oyda ishga tushadi. Aniq muddat tanlangan g'oyalar soniga bog'liq — konsultatsiyada birga belgilaymiz.",
        },
        {
          q: 'iiko yoki boshqa POS bilan ishlaydimi?',
          a: "Ha, iiko bilan tayyor integratsiyamiz bor; R-Keeper va boshqa POS tizimlariga ham ulanamiz. Menyu, qoldiq va buyurtmalar ikki tomonlama sinxron bo'ladi.",
        },
        {
          q: 'Hammasini birdan qilish shartmi?',
          a: "Yo'q. Ko'pchilik QR menyu va bron bilan boshlaydi, loyalty va push keyingi bosqichda qo'shiladi. Tizim modulli — byudjetga qarab bosqichma-bosqich o'samiz.",
        },
      ],
    },
    cta: {
      h: "Restoraningiz uchun ilova yarataylik",
      p: "Bepul konsultatsiyada restoraningiz uchun qaysi mexanikalar eng ko'p daromad berishini aniqlaymiz, taxminiy narx va muddatni hisoblab beramiz.",
      call: "Qo'ng'iroq qilish",
    },
  },

  ru: {
    meta: {
      title: "Мобильное приложение для ресторанов",
      description:
        "Приложение для ресторана: онлайн-бронь, лояльность, интеграция с iiko, push и QR-меню. 14 идей — каждая с эффектом на доход.",
    },
    hero: {
      eyebrow: "Отрасли · Рестораны",
      h1: "Мобильное приложение для ресторанов",
      lead: "Приложение, которое повышает лояльность гостей и увеличивает доход: онлайн-бронь, уровни лояльности, интеграция с POS, умные push-уведомления и QR-код на столе. Ниже — 14 конкретных идей, каждая с расчётом, как она приносит деньги.",
      ctaPrimary: "Смотреть идеи",
      proof: ["iOS и Android", "Интеграция iiko / POS", "Меню на 4 языках", "Лояльность и рефералы"],
    },
    why: {
      h: "Зачем ресторану мобильное приложение?",
      sub: "Цифры говорят сами за себя — гости уже в смартфоне.",
      stats: [
        { v: "79%", l: "гостей ожидают возможность заказа со смартфона" },
        { v: "67%", l: "тратят больше — участники программ лояльности" },
        { v: "3×", l: "чаще возвращается гость, пришедший через приложение" },
        { v: "25%", l: "средний рост выручки при push-уведомлениях" },
      ],
      source: "Источник: State of the Restaurant Industry 2025 · DoorDash Merchant Report",
    },
    ideas: {
      eyebrow: "14 идей",
      h: "Как каждая идея приносит доход",
      sub: "Приложение — не просто меню: каждая из механик даёт измеримый результат.",
      effectLabel: "Эффект на доход",
      items: [
        {
          t: "Бесплатный десерт новому пользователю",
          d: "Гость, скачавший приложение, получает десерт в первый визит. Активируется автоматически при регистрации.",
          features: [
            "Показывается на онбординге — повод скачать",
            "Разовый подарок за первый визит (десерт или напиток)",
            "Официант подтверждает код из приложения",
            "Автоматически пишется в POS — без ручного учёта",
            "Кнопка «поделиться» в соцсетях — бесплатный маркетинг",
          ],
          metric: {
            v: "+30%",
            l: "рост скачиваний при анонсе десерта в подарок",
            note: "Себестоимость десерта ~15 000 сум · LTV нового гостя 800 000+ сум",
          },
        },
        {
          t: "Бонус за визит по брони",
          d: "Гость, забронировавший стол через приложение, получает привилегию — броней больше, no-show меньше.",
          features: [
            "При визите по брони автоматически создаётся код на 5% скидки",
            "Или небольшой десерт по рекомендации шефа",
            "Официант видит профиль гостя у стола",
            "Гость приходит, чтобы скидка не пропала",
            "Больше броней — кухня планирует точнее",
          ],
          metric: {
            v: "−20%",
            l: "снижение no-show — доли не пришедших по брони",
            note: "1 пустой стол = 150–400 тыс. сум потерянного дохода",
          },
        },
        {
          t: "Дни рождения и важные даты",
          d: "При регистрации указываются день рождения и годовщина. Приложение напоминает, ресторан готовит подарок.",
          features: [
            "В профиле: день рождения, годовщина, любимая дата",
            "Push за 3 дня: «Скоро день рождения — забронируйте стол!»",
            "В день визита — небольшой торт или пирожное бесплатно",
            "Спецпакет для групповой брони (4+ человек)",
            "Праздничные фото в соцсетях — бесплатная реклама",
          ],
          metric: {
            v: "2.4×",
            l: "средний рост чека в праздничный вечер",
            note: "Себестоимость торта ~20 тыс. сум · чек вечера 600 тыс. – 1.5 млн сум",
          },
        },
        {
          t: "Любимые блюда и заказ в один клик",
          d: "Гость сохраняет любимые блюда и в следующий визит заказывает одной кнопкой.",
          features: [
            "Раздел «Избранное» на главном экране",
            "Заказ в один клик уходит прямо в POS",
            "Опция «повторить последний заказ»",
            "У официанта — метка «постоянный заказ»",
            "Гость экономит время — меню можно не листать",
          ],
          metric: {
            v: "+15%",
            l: "рост среднего чека — с рекомендацией к знакомому блюду",
            note: "Апселл: «к этому блюду подходит напиток» → +40–80 тыс. сум",
          },
        },
        {
          t: "Интеграция с POS (iiko) — реальное время",
          d: "Приложение синхронизировано с POS: меню, наличие, популярные блюда обновляются автоматически.",
          features: [
            "У каждого блюда метка «Есть / Закончилось» в реальном времени",
            "Показано среднее время приготовления",
            "ТОП-10 самых заказываемых блюд — отдельный раздел",
            "Онлайн-заказ падает прямо в POS — без бумаги и звонков",
            "Изменение меню в POS автоматически отражается в приложении",
          ],
          metric: {
            v: "+35%",
            l: "эффективность кухни — при цифровых заказах",
            note: "Исчезают ошибочные заказы · время официанта уходит на сервис",
          },
        },
        {
          t: "Индивидуальный подход и умные рекомендации",
          d: "История заказов каждого гостя сохраняется — система даёт персональные рекомендации и растит продажи.",
          features: [
            "В профиле: последние 10 заказов, любимые блюда, средний чек",
            "Раздел «Блюда, которые вам нравятся»",
            "Push: «Повторить блюдо, которое вы ели в субботу?»",
            "У официанта — история гостя и заметки",
            "Менеджмент прогнозирует, когда придёт гость",
          ],
          metric: {
            v: "+22%",
            l: "рост среднего чека с персональными рекомендациями",
            note: "Эффект Amazon: «с этим покупают» работает и в ресторане",
          },
        },
        {
          t: "CRM для официантов — заметки о гостях",
          d: "Официант записывает заметки: «кофе без сахара», «есть аллергия». Следующий визит — особое отношение.",
          features: [
            "В панели официанта: возраст, профессия, привычки",
            "Особые потребности: аллергия, без алкоголя, без сахара",
            "Метка «новый гость» при первом визите",
            "Push всем сотрудникам при визите VIP-гостя",
            "Хороший сервис → положительный отзыв → новые гости",
          ],
          metric: {
            v: "+40%",
            l: "вероятность возврата — когда гостя помнят",
            note: "Эффект Starbucks: имя на стакане → эмоциональная связь",
          },
        },
        {
          t: "Умные push-уведомления",
          d: "Сообщение в нужное время нужному человеку — самый дешёвый маркетинг. Каждое возвращает гостя или растит чек.",
          features: [
            "«Вы не были 3 месяца — ждёт скидка 10%» → возвращаются 15–20%",
            "За 3 дня до дня рождения — приглашение забронировать стол",
            "Анонсы нового меню и специальных вечеров",
            "Напоминание о брони за 1 час",
            "Еженедельная «рекомендация шефа» — только пользователям приложения",
          ],
          metric: {
            v: "+18%",
            l: "рост визитов в месяц отправки push",
            note: "1 push = 0 сум затрат · 1 вернувшийся гость = 200–600 тыс. сум",
          },
        },
        {
          t: "Приведи друга — реферальная система",
          d: "У каждого пользователя персональный реферальный код. Пригласил друга — бонус получают оба.",
          features: [
            "Персональный код всегда виден в приложении",
            "Пригласившему: бонусные баллы или 20 000 сум кредита",
            "Новому гостю: 10% скидка на первый визит",
            "Шеринг в Telegram, Instagram, WhatsApp одной кнопкой",
            "Ресторан видит: кто кого пригласил и сколько принёс",
          ],
          metric: {
            v: "5×",
            l: "дешевле привлечение гостя — по сравнению с рекламой",
            note: "Модель Airbnb и Uber: реферал снижает стоимость привлечения в 5 раз",
          },
        },
        {
          t: "Мультиязычное меню — UZ / RU / EN / AR",
          d: "Приложение определяет язык автоматически. Иностранный гость видит меню на своём языке — имидж премиум-заведения.",
          features: [
            "4 языка: узбекский, русский, английский, арабский",
            "Каждое блюдо: фото + описание на всех языках",
            "Данные об аллергенах и калориях",
            "Фильтр «вегетарианское / халяль» одним нажатием",
            "Довольный турист → отзыв на TripAdvisor и Google",
          ],
          metric: {
            v: "+20%",
            l: "рост доли иностранных гостей",
            note: "Туризм в Ташкенте растёт — готовиться нужно заранее",
          },
        },
        {
          t: "Оценка официантов",
          d: "В конце визита гость оценивает официанта. Плохая оценка мгновенно уходит менеджеру — проблема решается на месте.",
          features: [
            "При запросе счёта появляется оценка в 5 звёзд",
            "1–2 звезды → мгновенный push менеджеру: «стол 4, жалоба»",
            "Менеджер извиняется и решает проблему на месте",
            "Рейтинг официантов — кто работает хорошо, кто нет",
            "Лучшим — бонусы, остальным — тренинг",
          ],
          metric: {
            v: "4.2×",
            l: "меньше жалоб в соцсетях — когда решают на месте",
            note: "1 плохой отзыв в Google отпугивает 10 новых гостей",
          },
        },
        {
          t: "Геймификация — от Bronze до VIP",
          d: "Каждые 1 000 сум = 1 балл. Накапливая баллы, гость растёт в уровне и получает эксклюзивные привилегии.",
          features: [
            "Bronze (0–999): пирожное на день рождения, 5% за 500 баллов",
            "Silver (1 000–2 999): приоритет брони, бесплатный аппетайзер",
            "Gold (3 000–5 999): спецпредложения, бесплатное основное блюдо",
            "VIP (6 000+): закреплённый стол, личный официант, 20% на год",
            "Счёт баллов на главном экране — всегда перед глазами",
          ],
          metric: {
            v: "67%",
            l: "тратят больше — участники программы лояльности",
            note: "Starbucks: 40% годовой выручки — от участников лояльности",
          },
        },
        {
          t: "QR-код на столе и цифровой сервис",
          d: "На каждом столе QR: скан — меню, заказ — в POS, счёт — из приложения. Официант занимается сервисом, а не бумагами.",
          features: [
            "QR-скан → меню и заказ через приложение",
            "Кнопка «позвать официанта» — не вставая из-за стола",
            "Статус заказа в реальном времени: готовится → несут",
            "Оплата счёта из приложения — без ожидания",
            "Стол освобождается быстрее, время гостя экономится",
          ],
          metric: {
            v: "+12%",
            l: "ускорение оборота стола — с цифровым заказом и оплатой",
            note: "На 12% больше дохода со стола в месяц = заметный рост за год",
          },
        },
        {
          t: "Панель аналитики для менеджера",
          d: "Все данные в одном месте: выручка, топ блюд, возврат гостей, загруженные часы. Решения опираются на данные.",
          features: [
            "График выручки день / неделя / месяц — с телефона",
            "ТОП-10 самых и наименее продаваемых блюд",
            "Показатель возврата гостей (retention)",
            "Пиковые часы — график персонала под них",
            "Рейтинг официантов и статистика заказов",
          ],
          metric: {
            v: "−15%",
            l: "снижение расходов — за счёт решений на данных",
            note: "Неверный график и лишние закупки — главные скрытые расходы",
          },
        },
      ],
    },
    results: {
      h: "Ожидаемые результаты в сумме",
      sub: "По международным исследованиям и практике похожих проектов.",
      stats: [
        { v: "+25–35%", l: "Рост числа онлайн-броней" },
        { v: "+18–22%", l: "Возврат гостей (retention)" },
        { v: "+15–20%", l: "Рост среднего чека" },
        { v: "×3", l: "Дешевле привлечение нового гостя" },
        { v: "4.2×", l: "Меньше жалоб в соцсетях" },
        { v: "+67%", l: "Участники лояльности тратят больше" },
      ],
    },
    related: {
      h: "Связанные услуги",
      keys: ["mobile-ilovlar", "telegram-botlar", "crm-tizimlar", "ux-ui-dizayn"],
    },
    samples: {
      h: "Примеры проектов",
      slugs: ["befitpro", "besh-market-app", "bobo-market-app"],
    },
    faq: {
      h: "Частые вопросы",
      items: [
        {
          q: 'Сколько времени займёт разработка приложения?',
          a: 'MVP с ключевыми функциями (меню, бронь, лояльность) обычно запускается за 2–3 месяца. Точный срок зависит от выбранных идей — определим на консультации.',
        },
        {
          q: 'Работает ли это с iiko или другим POS?',
          a: 'Да, у нас готовая интеграция с iiko; подключаем также R-Keeper и другие POS. Меню, остатки и заказы синхронизируются в обе стороны.',
        },
        {
          q: 'Обязательно ли делать всё сразу?',
          a: 'Нет. Большинство начинает с QR-меню и брони, лояльность и push добавляются следующим этапом. Система модульная — растём поэтапно под бюджет.',
        },
      ],
    },
    cta: {
      h: "Создадим приложение для вашего ресторана",
      p: "На бесплатной консультации определим, какие механики принесут вашему ресторану больше всего дохода, и рассчитаем ориентировочную стоимость и сроки.",
      call: "Позвонить",
    },
  },

  en: {
    meta: {
      title: "Mobile App for Restaurants",
      description:
        "A restaurant app: online booking, loyalty, POS (iiko) integration, push and QR menus. 14 ideas — each with its revenue effect.",
    },
    hero: {
      eyebrow: "Industries · Restaurants",
      h1: "A Mobile App for Restaurants",
      lead: "An app that grows guest loyalty and revenue: online booking, loyalty tiers, POS integration, smart push notifications and table QR codes. Below are 14 concrete ideas — each with the math on how it makes money.",
      ctaPrimary: "See the ideas",
      proof: ["iOS and Android", "iiko / POS integration", "Menu in 4 languages", "Loyalty and referrals"],
    },
    why: {
      h: "Why does a restaurant need a mobile app?",
      sub: "The numbers speak for themselves — your guests are already on their phones.",
      stats: [
        { v: "79%", l: "of guests expect to be able to order from a smartphone" },
        { v: "67%", l: "spend more — guests enrolled in loyalty programs" },
        { v: "3×", l: "more often an app-acquired guest returns vs a regular one" },
        { v: "25%", l: "average revenue lift when push notifications are used" },
      ],
      source: "Source: State of the Restaurant Industry 2025 · DoorDash Merchant Report",
    },
    ideas: {
      eyebrow: "14 ideas",
      h: "How each idea generates revenue",
      sub: "The app is not just a menu — every one of these mechanics delivers a measurable result.",
      effectLabel: "Revenue effect",
      items: [
        {
          t: "A free dessert for every new user",
          d: "A guest who downloads the app gets a complimentary dessert on the first visit. Activated automatically at sign-up.",
          features: [
            "Shown on the onboarding screen — a reason to download",
            "A one-time gift for the first visit (dessert or drink)",
            "The waiter validates the code from the app",
            "Written to the POS automatically — no manual tracking",
            "A share button for social media — free marketing",
          ],
          metric: {
            v: "+30%",
            l: "growth in downloads when the free dessert is announced",
            note: "Dessert cost ~15,000 UZS · new-guest LTV 800,000+ UZS",
          },
        },
        {
          t: "A bonus for arriving with a booking",
          d: "A guest who reserves a table through the app gets a perk — bookings rise, no-shows fall.",
          features: [
            "A 5% discount code is generated automatically on arrival",
            "Or a small dessert on the chef's recommendation",
            "The waiter sees the guest profile at the table",
            "Guests show up so the discount isn't lost",
            "More bookings — the kitchen plans more accurately",
          ],
          metric: {
            v: "−20%",
            l: "reduction in no-shows — guests who book but don't come",
            note: "1 empty table = 150–400k UZS of lost revenue",
          },
        },
        {
          t: "Birthdays and special dates",
          d: "Sign-up captures birthdays and anniversaries. As the date nears, the app reminds the guest and the restaurant prepares a gift.",
          features: [
            "Profile fields: birthday, anniversary, favourite date",
            "Push 3 days ahead: \"Your birthday is coming — book a table!\"",
            "A small cake or pastry free on the day of the visit",
            "A special package for group bookings (4+ guests)",
            "Celebration photos on social media — free advertising",
          ],
          metric: {
            v: "2.4×",
            l: "average bill uplift on a birthday evening",
            note: "Cake cost ~20k UZS · evening bill 600k–1.5M UZS",
          },
        },
        {
          t: "Favourite dishes and one-tap ordering",
          d: "Guests save the dishes they love and reorder with a single tap on the next visit.",
          features: [
            "A Favourites section on the app's home screen",
            "One-tap orders go straight to the POS",
            "A repeat-last-order option",
            "A \"regular order\" badge on the waiter's screen",
            "Guests save time — no need to browse the menu",
          ],
          metric: {
            v: "+15%",
            l: "average bill growth — with an add-on suggested to a familiar dish",
            note: "Upsell: \"a drink that pairs with this dish\" → +40–80k UZS",
          },
        },
        {
          t: "POS (iiko) integration — real time",
          d: "The app syncs directly with the POS: menu, availability and best-sellers all update automatically.",
          features: [
            "A live \"Available / Sold out\" badge on every dish",
            "Average preparation time shown per dish",
            "A dedicated TOP-10 most-ordered section",
            "Online orders land straight in the POS — no paper, no calls",
            "Menu changes in the POS appear in the app automatically",
          ],
          metric: {
            v: "+35%",
            l: "kitchen efficiency gain — when orders arrive digitally",
            note: "Wrong orders disappear · waiter time shifts to service",
          },
        },
        {
          t: "Personal touch and smart recommendations",
          d: "Each guest's order history is stored — the system makes personal recommendations that lift sales.",
          features: [
            "Profile: last 10 orders, favourite dishes, average bill",
            "A \"Dishes you'll love\" section in the app",
            "Push: \"Fancy the dish you had on Saturday again?\"",
            "Guest history and notes on the waiter's screen",
            "Management can forecast when a guest will return",
          ],
          metric: {
            v: "+22%",
            l: "average bill growth from personalised recommendations",
            note: "The Amazon effect — \"people also ordered\" works in restaurants too",
          },
        },
        {
          t: "Waiter CRM — notes about guests",
          d: "Waiters record notes per guest: \"coffee without sugar\", \"has an allergy\". Next visit — special treatment.",
          features: [
            "Waiter panel: age, occupation, habits",
            "Special needs: allergies, no alcohol, no sugar",
            "A \"new guest\" badge on the first visit",
            "A push to all staff when a VIP guest arrives",
            "Great service → a positive review → new guests",
          ],
          metric: {
            v: "+40%",
            l: "higher return probability — when staff remember the guest",
            note: "The Starbucks effect: a name on the cup → an emotional bond",
          },
        },
        {
          t: "Smart push notifications",
          d: "The right message at the right time to the right person is the cheapest marketing there is. Each one brings a guest back or grows the bill.",
          features: [
            "\"We've missed you for 3 months — a 10% discount awaits\" → 15–20% return",
            "3 days before a birthday — a nudge to book a table",
            "Announcements of new menus and special evenings",
            "A booking reminder 1 hour ahead",
            "A weekly chef's recommendation — app users only",
          ],
          metric: {
            v: "+18%",
            l: "visit growth in the month a push campaign runs",
            note: "1 push = 0 UZS cost · 1 returning guest = 200–600k UZS",
          },
        },
        {
          t: "Invite a friend — the referral system",
          d: "Every user gets a personal referral code. Invite a friend and both receive a bonus.",
          features: [
            "The personal code is always visible in the app",
            "Referrer: bonus points or 20,000 UZS of credit",
            "New guest: 10% off the first visit",
            "One-tap sharing to Telegram, Instagram, WhatsApp",
            "The restaurant sees who invited whom and the revenue brought",
          ],
          metric: {
            v: "5×",
            l: "cheaper guest acquisition — compared with advertising",
            note: "The Airbnb and Uber model: referrals cut acquisition cost 5-fold",
          },
        },
        {
          t: "A multilingual menu — UZ / RU / EN / AR",
          d: "The app detects the language automatically. Foreign guests see the menu in their own language — a premium image.",
          features: [
            "4 languages: Uzbek, Russian, English, Arabic",
            "Every dish: photo + description in all languages",
            "Allergen and calorie information",
            "A vegetarian / halal filter in one tap",
            "A happy tourist → a great review on TripAdvisor and Google",
          ],
          metric: {
            v: "+20%",
            l: "growth in the share of international guests",
            note: "Tashkent tourism is growing — be ready ahead of the curve",
          },
        },
        {
          t: "Waiter rating system",
          d: "At the end of each visit the guest rates the waiter. A bad rating alerts the manager instantly — the problem is fixed on the spot.",
          features: [
            "A 5-star rating appears when the bill is requested",
            "1–2 stars → an instant push to the manager: \"table 4, complaint\"",
            "The manager apologises and resolves it on the spot",
            "A waiter leaderboard — who performs, who doesn't",
            "Bonuses for the best, training for the rest",
          ],
          metric: {
            v: "4.2×",
            l: "fewer complaints reaching social media — when solved on site",
            note: "1 bad Google review drives away 10 new guests",
          },
        },
        {
          t: "Gamification — Bronze to VIP",
          d: "Every 1,000 UZS = 1 point. Collecting points moves guests up the tiers and unlocks exclusive perks.",
          features: [
            "Bronze (0–999): birthday pastry, 5% off at 500 points",
            "Silver (1,000–2,999): booking priority, a free appetiser",
            "Gold (3,000–5,999): special offers, a free main course",
            "VIP (6,000+): a reserved table, a personal waiter, 20% off for a year",
            "The points balance lives on the home screen — always in sight",
          ],
          metric: {
            v: "67%",
            l: "spend more — guests enrolled in the loyalty program",
            note: "Starbucks: 40% of annual revenue comes from loyalty members",
          },
        },
        {
          t: "Table QR codes and digital service",
          d: "A QR code on every table: scan for the menu, orders go to the POS, the bill is paid in the app. Waiters focus on hospitality.",
          features: [
            "QR scan → menu and ordering through the app",
            "A call-the-waiter button — without leaving the table",
            "Live order status: preparing → on its way",
            "Pay the bill from the app — no waiting",
            "Tables turn over faster, guests save time",
          ],
          metric: {
            v: "+12%",
            l: "faster table turnover — with digital ordering and payment",
            note: "12% more revenue per table per month = real annual growth",
          },
        },
        {
          t: "A manager analytics panel",
          d: "Everything in one place: revenue, best-sellers, guest retention, peak hours. Decisions rest on data.",
          features: [
            "Daily / weekly / monthly revenue charts — from a phone",
            "TOP-10 best and worst selling dishes",
            "Guest retention rate",
            "Peak hours — staff scheduling built around them",
            "Waiter ratings and order statistics",
          ],
          metric: {
            v: "−15%",
            l: "cost reduction — through data-driven decisions",
            note: "Wrong rosters and over-purchasing are the main hidden costs",
          },
        },
      ],
    },
    results: {
      h: "Expected results overall",
      sub: "Based on international research and the practice of similar projects.",
      stats: [
        { v: "+25–35%", l: "Growth in online bookings" },
        { v: "+18–22%", l: "Guest retention rate" },
        { v: "+15–20%", l: "Average bill growth" },
        { v: "×3", l: "Cheaper new-guest acquisition" },
        { v: "4.2×", l: "Fewer public complaints" },
        { v: "+67%", l: "Loyalty members spend more" },
      ],
    },
    related: {
      h: "Related services",
      keys: ["mobile-ilovlar", "telegram-botlar", "crm-tizimlar", "ux-ui-dizayn"],
    },
    samples: {
      h: "Sample projects",
      slugs: ["befitpro", "besh-market-app", "bobo-market-app"],
    },
    faq: {
      h: "Frequently asked questions",
      items: [
        {
          q: 'How long does the app take to build?',
          a: 'An MVP with the core features (menu, booking, loyalty) usually launches in 2–3 months. The exact timeline depends on the ideas you pick — we scope it together in the consultation.',
        },
        {
          q: 'Does it work with iiko or another POS?',
          a: 'Yes — we have a ready iiko integration and also connect R-Keeper and other POS systems. Menu, stock and orders sync both ways.',
        },
        {
          q: 'Do we have to build everything at once?',
          a: 'No. Most restaurants start with the QR menu and booking, adding loyalty and push later. The system is modular — we grow it stage by stage to fit your budget.',
        },
      ],
    },
    cta: {
      h: "Let's build the app for your restaurant",
      p: "In a free consultation we'll identify which mechanics will earn your restaurant the most, and estimate the price and timeline.",
      call: "Call us",
    },
  },
};
