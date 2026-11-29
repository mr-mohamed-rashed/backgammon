import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '🎲 لعبة الطاولة (الشيش) | Classic Backgammon',
  description: 'تحدي لعبة الطاولة والشيش الكلاسيكية، رمي النرد وأكل القطع وحبس القشاط',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen bg-[#031020] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
