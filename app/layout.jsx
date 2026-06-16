import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'ساعت کار',
  description: 'سامانه ثبت ساعت کار و گزارش تایم‌شیت'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body suppressHydrationWarning>
        <Script
          src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  );
}
