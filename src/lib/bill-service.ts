import { Bill, BillSummary } from './types';
import { INITIAL_BILLS } from './sample-data';
import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_STORAGE_KEY = 'bill_system_bills_v1';

export function normalizePhone(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}

export function formatPhone(phone: string): string {
  const clean = normalizePhone(phone);
  if (clean.length === 10) {
    return `${clean.slice(0, 3)}-${clean.slice(3, 6)}-${clean.slice(6)}`;
  } else if (clean.length === 9) {
    return `${clean.slice(0, 2)}-${clean.slice(2, 5)}-${clean.slice(5)}`;
  }
  return clean;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 2,
  }).format(amount);
}

// โหลดข้อมูลจาก LocalStorage หรือข้อมูลตัวอย่างเริ่มต้น
function getLocalBills(): Bill[] {
  if (typeof window === 'undefined') {
    return INITIAL_BILLS;
  }
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_BILLS));
      return INITIAL_BILLS;
    }
    return JSON.parse(saved);
  } catch (err) {
    console.error('Error reading localStorage bills:', err);
    return INITIAL_BILLS;
  }
}

function saveLocalBills(bills: Bill[]): void {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(bills));
    } catch (err) {
      console.error('Error saving to localStorage:', err);
    }
  }
}

// 1. ค้นหาข้อมูลบิลตามเบอร์โทรศัพท์
export async function getBillsByPhone(phone: string): Promise<BillSummary | null> {
  const cleanPhone = normalizePhone(phone);
  if (!cleanPhone) return null;

  let bills: Bill[] = [];

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('bills')
        .select('*')
        .eq('customer_phone', cleanPhone)
        .order('due_date', { ascending: true });

      if (error) {
        console.warn('Supabase query error, fallback to local:', error.message);
        bills = getLocalBills().filter((b) => normalizePhone(b.customer_phone) === cleanPhone);
      } else if (data) {
        bills = data as Bill[];
      }
    } catch (err) {
      console.warn('Supabase connection failed, fallback to local:', err);
      bills = getLocalBills().filter((b) => normalizePhone(b.customer_phone) === cleanPhone);
    }
  } else {
    bills = getLocalBills().filter((b) => normalizePhone(b.customer_phone) === cleanPhone);
  }

  if (bills.length === 0) {
    return null;
  }

  const customerName = bills[0]?.customer_name || 'ลูกค้าทั่วไป';
  const unpaidBills = bills.filter((b) => b.status === 'unpaid');
  const paidBills = bills
    .filter((b) => b.status === 'paid')
    .sort((a, b) => new Date(b.paid_at || b.due_date).getTime() - new Date(a.paid_at || a.due_date).getTime());

  const totalUnpaidAmount = unpaidBills.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  return {
    customerName,
    customerPhone: cleanPhone,
    totalUnpaidAmount,
    unpaidBills,
    paidBills,
    totalBillsCount: bills.length,
  };
}

// 2. ดึงข้อมูลบิลทั้งหมด (สำหรับ Admin)
export async function getAllBills(): Promise<Bill[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('bills')
        .select('*')
        .order('due_date', { ascending: false });

      if (error) {
        console.warn('Supabase query error, fallback to local:', error.message);
        return getLocalBills();
      }
      return (data as Bill[]) || [];
    } catch (err) {
      console.warn('Supabase connection error:', err);
      return getLocalBills();
    }
  }
  return getLocalBills();
}

// 3. เพิ่มบิลใหม่ (Admin)
export async function createBill(
  billData: Omit<Bill, 'id' | 'created_at'>
): Promise<{ success: boolean; data?: Bill; error?: string }> {
  const cleanPhone = normalizePhone(billData.customer_phone);

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('bills')
        .insert([
          {
            customer_phone: cleanPhone,
            customer_name: billData.customer_name,
            billing_month: billData.billing_month,
            amount: Number(billData.amount),
            due_date: billData.due_date,
            status: billData.status,
            paid_at: billData.paid_at || null,
            note: billData.note || null,
          },
        ])
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true, data: data as Bill };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      return { success: false, error: message };
    }
  }

  // Local fallback
  const newBill: Bill = {
    ...billData,
    id: 'local-' + Date.now(),
    customer_phone: cleanPhone,
    amount: Number(billData.amount),
    created_at: new Date().toISOString(),
  };

  const currentBills = getLocalBills();
  saveLocalBills([newBill, ...currentBills]);
  return { success: true, data: newBill };
}

// 4. อัปเดตสถานะบิล (เช่น เปลี่ยนจากค้างจ่ายเป็นชำระแล้ว)
export async function updateBillStatus(
  billId: string,
  status: 'paid' | 'unpaid',
  paidAt?: string | null
): Promise<{ success: boolean; error?: string }> {
  const currentPaidAt = status === 'paid' ? (paidAt || new Date().toISOString()) : null;

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('bills')
        .update({
          status,
          paid_at: currentPaidAt,
        })
        .eq('id', billId);

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      return { success: false, error: message };
    }
  }

  // Local fallback
  const currentBills = getLocalBills();
  const updatedBills = currentBills.map((b) =>
    b.id === billId
      ? {
          ...b,
          status,
          paid_at: currentPaidAt,
        }
      : b
  );
  saveLocalBills(updatedBills);
  return { success: true };
}

// 5. ลบบิล (Admin)
export async function deleteBill(billId: string): Promise<{ success: boolean; error?: string }> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('bills').delete().eq('id', billId);
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      return { success: false, error: message };
    }
  }

  const currentBills = getLocalBills();
  saveLocalBills(currentBills.filter((b) => b.id !== billId));
  return { success: true };
}

// 6. รีเซ็ตข้อมูลเป็นตัวอย่างเริ่มต้น (กรณีทดสอบ)
export function resetSampleData(): void {
  saveLocalBills(INITIAL_BILLS);
}
