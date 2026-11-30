export interface Bill {
  id: string;
  customer_phone: string;
  customer_name: string;
  billing_month: string; // e.g. 'มีนาคม 2569'
  amount: number;
  due_date: string; // YYYY-MM-DD
  status: 'unpaid' | 'paid';
  paid_at?: string | null;
  note?: string;
  created_at?: string;
}

export interface Customer {
  id: string;
  phone: string;
  name: string;
  created_at?: string;
}

export interface BillSummary {
  customerName: string;
  customerPhone: string;
  totalUnpaidAmount: number;
  unpaidBills: Bill[];
  paidBills: Bill[];
  totalBillsCount: number;
}
