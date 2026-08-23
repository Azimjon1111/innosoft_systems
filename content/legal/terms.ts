import type { Locale } from "@/i18n/routing";
import type { LegalDoc } from "./types";

/** Foydalanish shartlari — /uz|ru|en/terms */
export const TERMS: Record<Locale, LegalDoc> = {
  uz: {
    meta: {
      title: "Foydalanish shartlari — Innosoft Systems",
      description:
        "Innosoft Systems saytidan va xizmatlaridan foydalanish shartlari: murojaat tartibi, narxlar, intellektual mulk, javobgarlik chegaralari va nizolarni hal etish.",
    },
    hero: {
      eyebrow: "Huquqiy hujjatlar",
      h1: "Foydalanish shartlari",
      lead: "Ushbu shartlar innosoft-systems.uz saytidan foydalanish, ariza qoldirish va biz bilan hamkorlikni boshlash qoidalarini belgilaydi. Saytdan foydalanishdan oldin ularni o'qib chiqishingizni so'raymiz.",
      updatedLabel: "Oxirgi yangilanish",
      updated: "2026-08-23",
    },
    tocTitle: "Mundarija",
    sections: [
      {
        id: "umumiy",
        h: "Umumiy qoidalar va atamalar",
        p: [
          "Ushbu hujjat Innosoft Systems (keyingi o'rinlarda — «Kompaniya») va innosoft-systems.uz saytidan foydalanuvchi shaxs (keyingi o'rinlarda — «Foydalanuvchi») o'rtasidagi munosabatlarni tartibga soladi.",
          "«Sayt» — innosoft-systems.uz manzilidagi veb-resurs va uning barcha bo'limlari. «Xizmatlar» — Kompaniya taklif qiladigan dasturiy ta'minot ishlab chiqish, joriy etish va qo'llab-quvvatlash ishlari. «Ariza» — sayt formasi, telefon, Telegram yoki elektron pochta orqali yuborilgan murojaat.",
          "Saytdan foydalanish orqali Foydalanuvchi ushbu shartlarni to'liq va so'zsiz qabul qilgan hisoblanadi. Agar shartlarning biror qismiga rozi bo'lmasangiz, saytdan foydalanishni to'xtatishingizni so'raymiz.",
        ],
      },
      {
        id: "sayt",
        h: "Saytdan foydalanish",
        p: [
          "Sayt Kompaniya faoliyati, xizmatlari va bajarilgan loyihalari haqida ma'lumot berish hamda murojaat qabul qilish uchun mo'ljallangan. Sayt materiallaridan shaxsiy va tanishuv maqsadida bemalol foydalanishingiz mumkin.",
          "Sayt «bor holicha» taqdim etiladi. Biz uni uzluksiz ishlashini ta'minlashga harakat qilamiz, ammo texnik ishlar, hosting yoki tashqi xizmatlardagi uzilishlar sababli vaqtincha to'xtashi mumkin.",
        ],
        list: [
          { t: "Taqiqlanadi", d: "Sayt ishiga xalaqit beruvchi avtomatlashtirilgan so'rovlar yuborish, xavfsizlik tizimlarini chetlab o'tishga urinish yoki zararli kod joylash." },
          { t: "Taqiqlanadi", d: "Sayt kontentini Kompaniya yozma roziligisiz tijorat maqsadida nusxalash, tarqatish yoki qayta nashr etish." },
          { t: "Taqiqlanadi", d: "Boshqa shaxs nomidan ariza qoldirish, soxta aloqa ma'lumotlarini kiritish yoki spam yuborish." },
          { t: "Taqiqlanadi", d: "Saytdan qonunga zid, boshqa shaxslarning huquqlarini buzuvchi yoki uchinchi tomonlarga zarar yetkazuvchi maqsadlarda foydalanish." },
        ],
      },
      {
        id: "murojaat",
        h: "Ariza va hamkorlikni boshlash tartibi",
        p: [
          "Saytda qoldirilgan ariza yuridik jihatdan taklif (oferta) hisoblanmaydi va tomonlar uchun majburiyat yuklamaydi. U faqat suhbatni boshlash uchun asos bo'ladi.",
        ],
        list: [
          { t: "1. Murojaat", d: "Siz ariza qoldirasiz yoki bevosita bog'lanasiz; biz odatda bir ish kuni ichida javob beramiz." },
          { t: "2. Muhokama", d: "Vazifani aniqlashtiramiz: maqsad, auditoriya, funksiyalar, integratsiyalar, taxminiy byudjet va muddat." },
          { t: "3. Texnik topshiriq", d: "Kelishilgan hajm asosida texnik topshiriq va bosqichlar rejasi tayyorlanadi." },
          { t: "4. Shartnoma", d: "Narx, muddat, to'lov tartibi va tomonlar majburiyatlari yozma shartnomada belgilanadi." },
          { t: "5. Ishlash va topshirish", d: "Ish bosqichma-bosqich bajariladi, har bir bosqich qabul qilinadi va yakunda tizim topshiriladi." },
        ],
        after: [
          "Huquqiy majburiyatlar faqat imzolangan shartnoma asosida yuzaga keladi. Saytdagi matn, taqdimot yoki yozishmalar shartnoma o'rnini bosmaydi.",
        ],
      },
      {
        id: "narxlar",
        h: "Narxlar va to'lovlar",
        p: [
          "Saytda ko'rsatilgan narxlar odatiy hajmdagi loyihalar uchun boshlang'ich ko'rsatkich bo'lib, taxminiy xarakterga ega. Yakuniy qiymat texnik topshiriq, funksiyalar soni, integratsiyalar murakkabligi va muddatga qarab aniqlanadi.",
          "Narxlar O'zbekiston so'mida ko'rsatiladi. Ayrim xizmatlar (masalan, IT konsalting) uchun narx AQSh dollarida belgilanishi va to'lov kuni Markaziy bank kursi bo'yicha so'mda amalga oshirilishi mumkin.",
          "«Kelishuv asosida» deb belgilangan xizmatlar uchun narx alohida hisob-kitob va muzokaradan keyin shakllantiriladi.",
        ],
        note: "Saytdagi narxlar Fuqarolik kodeksi ma'nosidagi ommaviy oferta emas. Kompaniya narxlarni oldindan ogohlantirmasdan o'zgartirish huquqini saqlab qoladi; imzolangan shartnomadagi narx esa o'zgarmaydi.",
      },
      {
        id: "intellektual",
        h: "Intellektual mulk",
        p: [
          "Saytdagi barcha materiallar — matnlar, dizayn, logotip, illyustratsiyalar, kod va tuzilma — Kompaniyaga tegishli va mualliflik huquqi bilan himoyalangan.",
          "Portfolio bo'limida keltirilgan mijoz brendlari, logotiplari va skrinshotlari tegishli huquq egalariga tegishli bo'lib, faqat bajarilgan ishni ko'rsatish maqsadida joylashtirilgan.",
          "Buyurtma asosida ishlab chiqilgan mahsulotga bo'lgan huquqlar shartnomada aniq belgilanadi. Odatda to'liq to'lov amalga oshirilgandan so'ng mahsulot va uning manba kodi Mijozga o'tadi; Kompaniya esa ishni portfolio sifatida ko'rsatish huquqini saqlab qoladi (agar shartnomada boshqacha shart bo'lmasa).",
        ],
      },
      {
        id: "kafolat",
        h: "Kafolatlar va ularning chegarasi",
        p: [
          "Topshirilgan loyihalarga shartnomada belgilangan kafolat muddati beriladi. Kafolat davrida bizning aybimiz bilan yuzaga kelgan xatoliklar bepul bartaraf etiladi.",
        ],
        list: [
          { t: "Kafolat qamramaydi", d: "Mijoz yoki uchinchi tomon tomonidan kodga kiritilgan o'zgartirishlar oqibatida yuzaga kelgan nosozliklar." },
          { t: "Kafolat qamramaydi", d: "Hosting, domen, tashqi API yoki to'lov tizimlaridagi uzilishlar hamda ularning siyosati o'zgarishi." },
          { t: "Kafolat qamramaydi", d: "Dastlabki texnik topshiriqda bo'lmagan yangi funksiyalar va imkoniyatlar — ular alohida kelishiladi." },
          { t: "Kafolat qamramaydi", d: "Mijoz tomonidan kirish ma'lumotlari (parol, kalit, token) oshkor bo'lishi natijasida yuz bergan hodisalar." },
        ],
        after: [
          "Sayt kontenti — narxlar, muddatlar, texnologiyalar ro'yxati — ma'lumot berish uchun taqdim etiladi va aniq natijaga kafolat sifatida qaralmasligi kerak.",
        ],
      },
      {
        id: "javobgarlik",
        h: "Javobgarlikni cheklash",
        p: [
          "Kompaniya saytdan foydalanish natijasida yuzaga kelishi mumkin bo'lgan bilvosita zararlar — boy berilgan foyda, mijozlar yoki obro' yo'qotilishi — uchun javobgar emas.",
          "Shartnoma doirasidagi javobgarlik, agar shartnomada boshqacha ko'rsatilmagan bo'lsa, tegishli bosqich uchun to'langan summa bilan cheklanadi.",
          "Kompaniya fors-major holatlar — tabiiy ofatlar, elektr yoki internet uzilishlari, davlat organlari qarorlari, provayder yoki tashqi xizmatlar ishidagi jiddiy nosozliklar — sababli majburiyatlarni bajarmaganlik uchun javobgar emas.",
        ],
      },
      {
        id: "maxfiylik",
        h: "Maxfiylik va ma'lumotlar",
        p: [
          "Foydalanuvchi ma'lumotlarini qayta ishlash tartibi alohida hujjat — Maxfiylik siyosatida batafsil bayon etilgan. Cookie fayllardan foydalanish esa Cookie siyosatida tushuntirilgan.",
          "Hamkorlik davomida almashiladigan tijorat sirlari va texnik ma'lumotlar maxfiy hisoblanadi; zarur bo'lganda alohida NDA imzolanadi.",
        ],
      },
      {
        id: "havolalar",
        h: "Uchinchi tomon materiallari va havolalar",
        p: [
          "Saytda boshqa resurslarga havolalar bo'lishi mumkin. Bunday saytlarning kontenti, xizmatlari va siyosati uchun Kompaniya javobgar emas.",
          "Portfolio va blog bo'limlaridagi tashqi manbalarga ishoralar faqat ma'lumot berish maqsadini ko'zlaydi va tavsiya sifatida qaralmaydi.",
        ],
      },
      {
        id: "qonun",
        h: "Amaldagi qonunchilik va nizolar",
        p: [
          "Ushbu shartlarga va ular asosida yuzaga keladigan munosabatlarga O'zbekiston Respublikasi qonunchiligi qo'llaniladi.",
          "Kelib chiqadigan har qanday nizo avval muzokaralar yo'li bilan hal qilinadi. Kelishuvga erishilmasa, nizo O'zbekiston Respublikasining vakolatli sudida ko'rib chiqiladi.",
          "Shartlarning biror bandi haqiqiy emas deb topilsa, qolgan bandlar o'z kuchini saqlab qoladi.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Shartlarga o'zgartirishlar",
        p: [
          "Kompaniya ushbu shartlarni bir tomonlama yangilash huquqiga ega. Yangi tahrir shu sahifada e'lon qilinadi va e'lon qilingan kundan kuchga kiradi.",
          "Sahifadagi «Oxirgi yangilanish» sanasini kuzatib borishingizni tavsiya qilamiz. Saytdan foydalanishda davom etish yangilangan shartlarni qabul qilishni anglatadi.",
        ],
      },
    ],
    contact: {
      h: "Savollaringiz bo'lsa",
      p: "Shartlar, hamkorlik tartibi yoki shartnoma bo'yicha savolingiz bo'lsa, quyidagi manzillar orqali bog'laning.",
      companyLabel: "Kompaniya",
      company: "Innosoft Systems",
      addressLabel: "Manzil",
      emailLabel: "Elektron pochta",
      phoneLabel: "Telefon",
    },
    related: { h: "Boshqa huquqiy hujjatlar" },
  },

  ru: {
    meta: {
      title: "Условия использования — Innosoft Systems",
      description:
        "Условия использования сайта и услуг Innosoft Systems: порядок обращения, цены, интеллектуальная собственность, ограничение ответственности и разрешение споров.",
    },
    hero: {
      eyebrow: "Юридические документы",
      h1: "Условия использования",
      lead: "Эти условия определяют правила пользования сайтом innosoft-systems.uz, отправки заявок и начала сотрудничества с нами. Просим ознакомиться с ними до начала работы с сайтом.",
      updatedLabel: "Последнее обновление",
      updated: "2026-08-23",
    },
    tocTitle: "Содержание",
    sections: [
      {
        id: "umumiy",
        h: "Общие положения и термины",
        p: [
          "Настоящий документ регулирует отношения между Innosoft Systems (далее — «Компания») и лицом, использующим сайт innosoft-systems.uz (далее — «Пользователь»).",
          "«Сайт» — веб-ресурс по адресу innosoft-systems.uz и все его разделы. «Услуги» — работы по разработке, внедрению и поддержке программного обеспечения, предлагаемые Компанией. «Заявка» — обращение, отправленное через форму на сайте, по телефону, в Telegram или по электронной почте.",
          "Пользуясь сайтом, Пользователь считается полностью и безоговорочно принявшим настоящие условия. Если вы не согласны с какой-либо их частью, просим прекратить использование сайта.",
        ],
      },
      {
        id: "sayt",
        h: "Использование сайта",
        p: [
          "Сайт предназначен для информирования о деятельности, услугах и выполненных проектах Компании, а также для приёма обращений. Материалами сайта можно свободно пользоваться в личных и ознакомительных целях.",
          "Сайт предоставляется «как есть». Мы стремимся обеспечить его непрерывную работу, однако возможны временные перерывы из-за технических работ, хостинга или сбоев внешних сервисов.",
        ],
        list: [
          { t: "Запрещается", d: "Отправлять автоматизированные запросы, мешающие работе сайта, пытаться обойти системы безопасности или размещать вредоносный код." },
          { t: "Запрещается", d: "Копировать, распространять или переиздавать контент сайта в коммерческих целях без письменного согласия Компании." },
          { t: "Запрещается", d: "Оставлять заявки от имени других лиц, указывать ложные контактные данные или рассылать спам." },
          { t: "Запрещается", d: "Использовать сайт в противоправных целях, нарушающих права других лиц или причиняющих вред третьим сторонам." },
        ],
      },
      {
        id: "murojaat",
        h: "Порядок заявки и начала сотрудничества",
        p: [
          "Заявка, оставленная на сайте, не является офертой в юридическом смысле и не создаёт обязательств для сторон. Она лишь служит основанием для начала диалога.",
        ],
        list: [
          { t: "1. Обращение", d: "Вы оставляете заявку или связываетесь напрямую; как правило, мы отвечаем в течение одного рабочего дня." },
          { t: "2. Обсуждение", d: "Уточняем задачу: цель, аудиторию, функции, интеграции, ориентировочный бюджет и сроки." },
          { t: "3. Техническое задание", d: "На основе согласованного объёма готовится техническое задание и план этапов." },
          { t: "4. Договор", d: "Цена, сроки, порядок оплаты и обязательства сторон фиксируются в письменном договоре." },
          { t: "5. Работа и сдача", d: "Работы выполняются поэтапно, каждый этап принимается, а по завершении система передаётся заказчику." },
        ],
        after: [
          "Юридические обязательства возникают только на основании подписанного договора. Тексты на сайте, презентации и переписка договор не заменяют.",
        ],
      },
      {
        id: "narxlar",
        h: "Цены и оплата",
        p: [
          "Указанные на сайте цены — стартовый ориентир для проектов обычного объёма и носят приблизительный характер. Итоговая стоимость определяется техническим заданием, количеством функций, сложностью интеграций и сроками.",
          "Цены указываются в узбекских сумах. Для отдельных услуг (например, ИТ-консалтинга) стоимость может устанавливаться в долларах США и оплачиваться в сумах по курсу Центрального банка на день платежа.",
          "Для услуг с пометкой «по договорённости» цена формируется после отдельного расчёта и переговоров.",
        ],
        note: "Цены на сайте не являются публичной офертой в смысле Гражданского кодекса. Компания вправе изменять цены без предварительного уведомления; цена, зафиксированная в подписанном договоре, не меняется.",
      },
      {
        id: "intellektual",
        h: "Интеллектуальная собственность",
        p: [
          "Все материалы сайта — тексты, дизайн, логотип, иллюстрации, код и структура — принадлежат Компании и защищены авторским правом.",
          "Бренды, логотипы и скриншоты клиентов в разделе портфолио принадлежат соответствующим правообладателям и размещены исключительно для демонстрации выполненных работ.",
          "Права на разработанный по заказу продукт определяются договором. Как правило, после полной оплаты продукт и его исходный код переходят Заказчику; Компания сохраняет право показывать работу в портфолио, если договором не предусмотрено иное.",
        ],
      },
      {
        id: "kafolat",
        h: "Гарантии и их пределы",
        p: [
          "На сданные проекты распространяется гарантийный срок, установленный договором. В течение гарантии ошибки, возникшие по нашей вине, устраняются бесплатно.",
        ],
        list: [
          { t: "Гарантия не покрывает", d: "Сбои, возникшие из-за изменений в коде, внесённых Заказчиком или третьими лицами." },
          { t: "Гарантия не покрывает", d: "Перебои в работе хостинга, домена, внешних API или платёжных систем, а также изменения их политик." },
          { t: "Гарантия не покрывает", d: "Новые функции и возможности, отсутствовавшие в исходном техническом задании, — они согласуются отдельно." },
          { t: "Гарантия не покрывает", d: "Инциденты, вызванные раскрытием доступов Заказчика (пароль, ключ, токен)." },
        ],
        after: [
          "Контент сайта — цены, сроки, перечень технологий — носит информационный характер и не должен восприниматься как гарантия конкретного результата.",
        ],
      },
      {
        id: "javobgarlik",
        h: "Ограничение ответственности",
        p: [
          "Компания не несёт ответственности за косвенные убытки, которые могут возникнуть в связи с использованием сайта, — упущенную выгоду, потерю клиентов или репутации.",
          "Ответственность в рамках договора, если в нём не указано иное, ограничивается суммой, оплаченной за соответствующий этап.",
          "Компания не отвечает за неисполнение обязательств вследствие обстоятельств непреодолимой силы — стихийных бедствий, перебоев с электричеством или интернетом, решений государственных органов, серьёзных сбоев у провайдеров или внешних сервисов.",
        ],
      },
      {
        id: "maxfiylik",
        h: "Конфиденциальность и данные",
        p: [
          "Порядок обработки данных Пользователя подробно изложен в отдельном документе — Политике конфиденциальности. Использование файлов cookie объясняется в Политике cookie.",
          "Коммерческая тайна и техническая информация, которыми стороны обмениваются в ходе сотрудничества, считаются конфиденциальными; при необходимости подписывается отдельное соглашение о неразглашении.",
        ],
      },
      {
        id: "havolalar",
        h: "Сторонние материалы и ссылки",
        p: [
          "На сайте могут быть ссылки на другие ресурсы. Компания не отвечает за содержание, услуги и политики таких сайтов.",
          "Упоминания внешних источников в разделах портфолио и блога носят исключительно информационный характер и не являются рекомендацией.",
        ],
      },
      {
        id: "qonun",
        h: "Применимое право и споры",
        p: [
          "К настоящим условиям и отношениям, возникающим на их основе, применяется законодательство Республики Узбекистан.",
          "Любые споры сначала разрешаются путём переговоров. При недостижении согласия спор рассматривается в компетентном суде Республики Узбекистан.",
          "Если какое-либо положение будет признано недействительным, остальные положения сохраняют силу.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Изменение условий",
        p: [
          "Компания вправе в одностороннем порядке обновлять настоящие условия. Новая редакция публикуется на этой странице и вступает в силу со дня публикации.",
          "Рекомендуем следить за датой «Последнее обновление». Продолжение использования сайта означает принятие обновлённых условий.",
        ],
      },
    ],
    contact: {
      h: "Остались вопросы",
      p: "Если у вас есть вопросы об условиях, порядке сотрудничества или договоре — свяжитесь с нами по указанным контактам.",
      companyLabel: "Компания",
      company: "Innosoft Systems",
      addressLabel: "Адрес",
      emailLabel: "Электронная почта",
      phoneLabel: "Телефон",
    },
    related: { h: "Другие юридические документы" },
  },

  en: {
    meta: {
      title: "Terms of Service — Innosoft Systems",
      description:
        "Terms for using the Innosoft Systems website and services: how enquiries work, pricing, intellectual property, limitation of liability and dispute resolution.",
    },
    hero: {
      eyebrow: "Legal",
      h1: "Terms of Service",
      lead: "These terms set out the rules for using innosoft-systems.uz, submitting an enquiry and starting work with us. Please read them before using the site.",
      updatedLabel: "Last updated",
      updated: "2026-08-23",
    },
    tocTitle: "Contents",
    sections: [
      {
        id: "umumiy",
        h: "General provisions and definitions",
        p: [
          "This document governs the relationship between Innosoft Systems (the \"Company\") and anyone using innosoft-systems.uz (the \"User\").",
          "\"Site\" means the web resource at innosoft-systems.uz and all of its sections. \"Services\" means the software development, implementation and support work offered by the Company. \"Enquiry\" means a message sent through the site form, by phone, on Telegram or by email.",
          "By using the site, the User is deemed to accept these terms fully and unconditionally. If you disagree with any part of them, please stop using the site.",
        ],
      },
      {
        id: "sayt",
        h: "Using the site",
        p: [
          "The site exists to present the Company's work, services and completed projects, and to receive enquiries. You may freely use the site's materials for personal and informational purposes.",
          "The site is provided \"as is\". We aim to keep it continuously available, but temporary interruptions are possible due to maintenance, hosting or outages in external services.",
        ],
        list: [
          { t: "Not permitted", d: "Sending automated requests that disrupt the site, attempting to bypass security controls, or placing malicious code." },
          { t: "Not permitted", d: "Copying, distributing or republishing site content for commercial purposes without the Company's written consent." },
          { t: "Not permitted", d: "Submitting enquiries on behalf of other people, entering false contact details, or sending spam." },
          { t: "Not permitted", d: "Using the site for unlawful purposes, in breach of others' rights, or in ways that harm third parties." },
        ],
      },
      {
        id: "murojaat",
        h: "Enquiries and how work begins",
        p: [
          "An enquiry submitted through the site is not a legal offer and creates no obligation for either side. It is simply the starting point of a conversation.",
        ],
        list: [
          { t: "1. Enquiry", d: "You submit a request or contact us directly; we normally reply within one working day." },
          { t: "2. Discussion", d: "We clarify the task: goal, audience, features, integrations, indicative budget and timeline." },
          { t: "3. Specification", d: "Based on the agreed scope we prepare a technical specification and a stage plan." },
          { t: "4. Contract", d: "Price, deadlines, payment schedule and each party's obligations are fixed in a written contract." },
          { t: "5. Delivery", d: "Work runs stage by stage, each stage is accepted, and the system is handed over at the end." },
        ],
        after: [
          "Legal obligations arise only from a signed contract. Text on the site, presentations and correspondence do not replace one.",
        ],
      },
      {
        id: "narxlar",
        h: "Pricing and payment",
        p: [
          "Prices shown on the site are a starting reference for projects of typical scope and are indicative. The final figure depends on the specification, the number of features, the complexity of integrations and the timeline.",
          "Prices are stated in Uzbek soum. For some services (IT consulting, for example) the price may be set in US dollars and paid in soum at the Central Bank rate on the day of payment.",
          "For services marked \"on request\", the price is set after a separate estimate and discussion.",
        ],
        note: "Prices on the site are not a public offer within the meaning of the Civil Code. The Company may change prices without prior notice; a price fixed in a signed contract does not change.",
      },
      {
        id: "intellektual",
        h: "Intellectual property",
        p: [
          "All site materials — text, design, logo, illustrations, code and structure — belong to the Company and are protected by copyright.",
          "Client brands, logos and screenshots in the portfolio section belong to their respective owners and are shown solely to present completed work.",
          "Rights to a product built to order are defined in the contract. As a rule, once payment is complete the product and its source code pass to the Client, while the Company keeps the right to show the work in its portfolio unless the contract says otherwise.",
        ],
      },
      {
        id: "kafolat",
        h: "Warranties and their limits",
        p: [
          "Delivered projects carry the warranty period set out in the contract. During that period, defects caused by us are fixed free of charge.",
        ],
        list: [
          { t: "Not covered", d: "Failures caused by changes made to the code by the Client or third parties." },
          { t: "Not covered", d: "Outages in hosting, domains, external APIs or payment systems, and changes to their policies." },
          { t: "Not covered", d: "New features not present in the original specification — those are agreed separately." },
          { t: "Not covered", d: "Incidents caused by disclosure of the Client's credentials (passwords, keys, tokens)." },
        ],
        after: [
          "Site content — prices, timelines, technology lists — is informational and should not be read as a guarantee of a specific outcome.",
        ],
      },
      {
        id: "javobgarlik",
        h: "Limitation of liability",
        p: [
          "The Company is not liable for indirect losses arising from use of the site — lost profit, lost clients or reputational damage.",
          "Liability under a contract is limited to the amount paid for the relevant stage, unless the contract states otherwise.",
          "The Company is not liable for failure to perform due to force majeure — natural disasters, power or internet outages, decisions of state authorities, or major failures at providers or external services.",
        ],
      },
      {
        id: "maxfiylik",
        h: "Confidentiality and data",
        p: [
          "How User data is processed is set out in a separate document, the Privacy Policy. The use of cookies is explained in the Cookie Policy.",
          "Trade secrets and technical information exchanged during an engagement are treated as confidential; where needed, a separate NDA is signed.",
        ],
      },
      {
        id: "havolalar",
        h: "Third-party material and links",
        p: [
          "The site may link to other resources. The Company is not responsible for the content, services or policies of those sites.",
          "References to external sources in the portfolio and blog sections are informational only and are not endorsements.",
        ],
      },
      {
        id: "qonun",
        h: "Governing law and disputes",
        p: [
          "These terms, and any relationship arising from them, are governed by the law of the Republic of Uzbekistan.",
          "Any dispute is first addressed through negotiation. If no agreement is reached, the dispute is heard by the competent court of the Republic of Uzbekistan.",
          "If any provision is found invalid, the remaining provisions stay in force.",
        ],
      },
      {
        id: "ozgarishlar",
        h: "Changes to these terms",
        p: [
          "The Company may update these terms unilaterally. A new version is published on this page and takes effect from the date of publication.",
          "We recommend checking the \"Last updated\" date. Continued use of the site means you accept the updated terms.",
        ],
      },
    ],
    contact: {
      h: "Questions",
      p: "If you have questions about these terms, how we work together or the contract, get in touch using the details below.",
      companyLabel: "Company",
      company: "Innosoft Systems",
      addressLabel: "Address",
      emailLabel: "Email",
      phoneLabel: "Phone",
    },
    related: { h: "Other legal documents" },
  },
};
