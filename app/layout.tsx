import type { Metadata } from "next";
import "./globals.css";
// 👇 1. 明朝体を読み込む（Zen Maru Gothicはさようならや…）
import { Zen_Old_Mincho } from "next/font/google";
import Header from "@/components/Header";
import { GoogleAnalytics } from '@next/third-parties/google'

// 👇 2. 明朝体の設定
const zenMincho = Zen_Old_Mincho({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"], // 小説なら太さのバリエーション大事
  variable: '--font-zen-mincho', // Tailwindで使えるように変数を定義
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ishiko-daily.com'),
  title: {
    template: '%s | いしこの短編録', // タイトルも文学的に
    default: "いしこの短編録 | 日々の欠片を綴る",
  },
  description: "日々の生活で拾い集めた言葉の記録。",
  // ... (アイコンなどはそのままでOK)
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      {/* 👇 3. 背景色を「bg-stone-50」(石っぽい落ち着いた白) に変更。フォントも適用 */}
      <body className={`bg-[#fcfbf9] text-[#2b2b2b] min-h-screen flex flex-col ${zenMincho.className} antialiased`}>
        
        {/* ヘッダーは一旦そのまま置いとくけど、後でデザイン変えたくなるかもな */}
        <Header />

        <main className="flex-grow w-full">
          {children}
        </main>

        <footer className="bg-[#fcfbf9] text-stone-500 py-10 text-center text-sm border-t border-stone-200 mt-auto">
           {/* ... Footerの中身 ... */}
           <p className="opacity-70 font-serif">© 2025 いしこの短編録.</p>
        </footer>

        <GoogleAnalytics gaId="G-VBQH368MR9" />
      </body>
    </html>
  );
}