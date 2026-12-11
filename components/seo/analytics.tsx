import Script from "next/script";

/**
 * GA4 o'lchov ID'si. Maxfiy emas (sahifa kodida baribir ko'rinadi), shuning
 * uchun kodda turadi: avval faqat .env.local'da edi, Vercel'da o'rnatilmagani
 * sababli jonli saytga teg umuman chiqmagan va GA bo'sh turgan.
 */
const GA_ID_DEFAULT = "G-8NVSX5DQQ3";

/**
 * GA4 va Yandex Metrika. GA doim ulanadi (env bilan almashtirish mumkin),
 * Metrika — faqat NEXT_PUBLIC_YM_ID berilganda.
 */
export function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID || GA_ID_DEFAULT;
  const ym = process.env.NEXT_PUBLIC_YM_ID;
  if (!ga && !ym) return null;

  return (
    <>
      {ga && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      {ym && (
        <Script id="ym" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(${ym},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`}
        </Script>
      )}
    </>
  );
}
