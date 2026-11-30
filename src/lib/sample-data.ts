import { Bill, Customer } from './types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    phone: '0812345678',
    name: 'สมชาย ใจดี',
    created_at: '2026-01-01T08:00:00Z',
  },
  {
    id: 'cust-2',
    phone: '0898765432',
    name: 'วิภาดา มีสุข',
    created_at: '2026-01-01T08:00:00Z',
  },
];

export const INITIAL_BILLS: Bill[] = [
  // ข้อมูลตัวอย่างที่ 1: คุณสมชาย ใจดี (มีทั้งค้างชำระ และชำระแล้ว)
  {
    id: 'bill-101',
    customer_phone: '0812345678',
    customer_name: 'สมชาย ใจดี',
    billing_month: 'มกราคม 2569',
    amount: 650.0,
    due_date: '2026-01-25',
    status: 'paid',
    paid_at: '2026-01-22 14:15:00',
    note: 'ชำระผ่านพร้อมเพย์',
    created_at: '2026-01-05T09:00:00Z',
  },
  {
    id: 'bill-102',
    customer_phone: '0812345678',
    customer_name: 'สมชาย ใจดี',
    billing_month: 'กุมภาพันธ์ 2569',
    amount: 720.0,
    due_date: '2026-02-25',
    status: 'paid',
    paid_at: '2026-02-20 10:40:00',
    note: 'ชำระผ่านบัตรเครดิต',
    created_at: '2026-02-05T09:00:00Z',
  },
  {
    id: 'bill-103',
    customer_phone: '0812345678',
    customer_name: 'สมชาย ใจดี',
    billing_month: 'มีนาคม 2569',
    amount: 680.0,
    due_date: '2026-03-25',
    status: 'unpaid',
    paid_at: null,
    note: 'เกินกำหนดชำระ',
    created_at: '2026-03-05T09:00:00Z',
  },
  {
    id: 'bill-104',
    customer_phone: '0812345678',
    customer_name: 'สมชาย ใจดี',
    billing_month: 'เมษายน 2569',
    amount: 650.0,
    due_date: '2026-04-25',
    status: 'unpaid',
    paid_at: null,
    note: 'รอบบิลล่าสุด',
    created_at: '2026-04-05T09:00:00Z',
  },

  // ข้อมูลตัวอย่างที่ 2: คุณวิภาดา มีสุข (ไม่มีหนี้ค้างชำระ ชำระครบทุกงวด)
  {
    id: 'bill-201',
    customer_phone: '0898765432',
    customer_name: 'วิภาดา มีสุข',
    billing_month: 'มีนาคม 2569',
    amount: 499.0,
    due_date: '2026-03-20',
    status: 'paid',
    paid_at: '2026-03-18 16:30:00',
    note: 'ชำระผ่าน Mobile Banking',
    created_at: '2026-03-01T09:00:00Z',
  },
  {
    id: 'bill-202',
    customer_phone: '0898765432',
    customer_name: 'วิภาดา มีสุข',
    billing_month: 'เมษายน 2569',
    amount: 499.0,
    due_date: '2026-04-20',
    status: 'paid',
    paid_at: '2026-04-19 11:20:00',
    note: 'ชำระผ่าน Mobile Banking',
    created_at: '2026-04-01T09:00:00Z',
  },
];
