import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { AD, GA, SITE_URL } from "@/lib/config";

// 폰트는 src/app/fonts에 들어 있다 (Google Fonts 원본에서 앱에 쓰는 글자만 남긴 woff2, OFL).
// 다시 만들려면 README "폰트" 참고.
const display = localFont({
  src: "./fonts/Gaegu-Bold.woff2",
  weight: "700",
  variable: "--font-display",
  display: "swap",
  fallback: ["sans-serif"],
});
const gowun = localFont({
  src: "./fonts/GowunDodum-Regular.woff2",
  weight: "400",
  variable: "--font-gowun",
  display: "swap",
  fallback: ["sans-serif"],
});

const TITLE = "퇴근돌 키우기";
const DESCRIPTION = "퇴근하고 싶을 때마다 문지르는 돌. 오늘 근무 시간만큼 문지르면 동그래져요.";

// 대표 이미지와 아이콘은 이 폴더의 opengraph-image.png, icon.svg, favicon.ico, apple-icon.png를 Next.js가 알아서 넣는다
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "ko_KR", siteName: TITLE, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f2ede3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${display.variable} ${gowun.variable}`}>
      {AD.client && (
        <head>
          {/* AdSense 보상형 광고 (광고 치트키). AD.test면 테스트 광고만 나온다.
              초기화(adBreak/adConfig)는 src/lib/ads.ts에서 한다. 여기에 인라인 <script>를 두면
              AdSense가 <head> 맨 앞에 끼워 넣는 스크립트 때문에 React 하이드레이션이 어긋난다 */}
          <script
            async
            data-ad-client={AD.client}
            data-adbreak-test={AD.test ? "on" : undefined}
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD.client}`}
            crossOrigin="anonymous"
          />
        </head>
      )}
      <body>
        {children}
        {GA.enabled && GA.id && (
          <>
            {/* Google Analytics 4. <head> 인라인 스크립트는 하이드레이션을 깨므로 next/script로 넣는다 */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA.id}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA.id}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
