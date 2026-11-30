import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ระบบตรวจสอบบิลและยอดหนี้ชำระ | Bill & Debt Tracking',
  description: 'ตรวจสอบยอดหนี้ค้างชำระ ดูข้อมูลรอบบิลและประวัติการชำระเงินด้วยเบอร์โทรศัพท์ พร้อมระบบจัดการสำหรับแอดมิน',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
