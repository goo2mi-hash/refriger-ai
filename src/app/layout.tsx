import type { Metadata } from "next";
// import { Inter } from "next/font/google"; // Using system fonts or default Geist for now as discussed
import "./globals.css";

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RefrigerAI - 냉파 고수",
  description: "냉장고 사진 한 장으로 시작하는 미니멀 키친 라이프",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased font-sans bg-background text-foreground">
        <div className="mx-auto max-w-md min-h-screen bg-background shadow-none relative">
          {children}
        </div>
      </body>
    </html>
  );
}
