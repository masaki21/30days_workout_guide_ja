import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

export const metadata = {
  title: "30日間自宅筋トレガイド",
  description: "挫折しないための、迷わない30日間自宅トレーニング",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
