import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Внедрение ИИ в бизнес — Экономьте 50-150 тыс ₽/мес | ИИ вместо сотрудников",
  description: "Искусственный интеллект выполняет рутинную работу ваших сотрудников. Экономия 50-150 тыс ₽ в месяц. Окупается за 2-3 месяца. Внедрение от 50 000 ₽. Малый бизнес в РФ.",
  keywords: "внедрение ии в бизнес, искусственный интеллект для бизнеса, автоматизация с помощью ии, ai для малого бизнеса, экономия на сотрудниках, ai агенты, роботизация процессов",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
