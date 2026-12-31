import { Roboto, Open_Sans, Oswald, Manrope } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import { headers } from "next/headers";
import { cityByHost } from "@/lib/cities";
import "./globals.css";

const metrikaCounter = `
  (function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
  })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114932391', 'ym');

  ym(114932391, 'init', {ssr:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
`;

export const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-oswald",
});

const roboto = Roboto({
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
});

const openSans = Open_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-open-sans",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const city = cityByHost((await headers()).get("host"));
  return (
    <html lang="ru">
      <head>
        <script dangerouslySetInnerHTML={{ __html: metrikaCounter }} />
      </head>
      <body className={`${roboto.variable} ${openSans.variable} ${oswald.variable} ${manrope.variable}`}>
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- Use the counter pixel URL directly. */}
            <img src="https://mc.yandex.ru/watch/114932391" style={{ position: "absolute", left: -9999 }} alt="" />
          </div>
        </noscript>
        <SiteShell city={city.name}>{children}</SiteShell>
      </body>
    </html>
  );
}
