import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ระบบตรวจสอบบิลและยอดหนี้ชำระ | BillCheck',
  description: 'ตรวจสอบยอดหนี้ค้างชำระ ดูข้อมูลรอบบิลและประวัติการชำระเงินด้วยเบอร์โทรศัพท์ พร้อมระบบจัดการสำหรับแอดมิน',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col text-slate-900 antialiased selection:bg-blue-600 selection:text-white relative">
        {/* iOS 26 Ambient Liquid Mesh Backdrop */}
        <div className="ios-mesh-backdrop" aria-hidden="true">
          <div className="ios-mesh-orb w-96 h-96 -top-20 -left-20 bg-blue-200/50" />
          <div className="ios-mesh-orb w-[420px] h-[420px] top-1/4 -right-20 bg-indigo-200/45" style={{ animationDelay: '-6s' }} />
          <div className="ios-mesh-orb w-96 h-96 -bottom-10 left-1/4 bg-sky-200/50" style={{ animationDelay: '-12s' }} />
        </div>
        {children}
      </body>
    </html>
  );
}
