'use client';

import React, { useState } from 'react';
import { X, Plus, AlertCircle, Calendar, Phone, User, DollarSign, FileText } from 'lucide-react';
import { createBill } from '@/lib/bill-service';

interface AddBillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

function formatToThaiMonth(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const monthName = THAI_MONTHS[d.getMonth()];
  const thaiYear = d.getFullYear() + 543;
  return `${monthName} ${thaiYear}`;
}

export const AddBillModal: React.FC<AddBillModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [phone, setPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [billingDate, setBillingDate] = useState('2026-05-01');
  const [billingMonth, setBillingMonth] = useState('พฤษภาคม 2569');
  const [amount, setAmount] = useState('650');
  const [dueDate, setDueDate] = useState('2026-05-25');
  const [status, setStatus] = useState<'unpaid' | 'paid'>('unpaid');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleBillingDateChange = (dateValue: string) => {
    setBillingDate(dateValue);
    const thaiMonth = formatToThaiMonth(dateValue);
    setBillingMonth(thaiMonth);
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !customerName.trim() || !billingMonth.trim() || !amount) {
      setErrorMsg('กรุณากรอกข้อมูลสำคัญให้ครบถ้วน');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    const result = await createBill({
      customer_phone: phone,
      customer_name: customerName,
      billing_month: billingMonth,
      amount: parseFloat(amount),
      due_date: dueDate,
      status: status,
      paid_at: status === 'paid' ? new Date().toISOString() : null,
      note: note.trim() || undefined,
    });

    setLoading(false);

    if (result.success) {
      onSuccess();
      onClose();
    } else {
      setErrorMsg(result.error || 'เกิดข้อผิดพลาดในการบันทึกบิล');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/45 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4 animate-spring-in">
      <div className="liquid-glass-card rounded-t-[32px] sm:rounded-[32px] border border-white/80 max-w-lg w-full overflow-hidden shadow-2xl glass-specular-rim max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between shrink-0 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-400/30">
              <Plus className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-base sm:text-lg">เพิ่มรายการบิลใหม่</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {errorMsg && (
            <div className="p-3 bg-red-500/15 backdrop-blur-md border border-red-300/40 rounded-2xl text-red-700 text-xs sm:text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                เบอร์โทรศัพท์ <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="tel"
                  required
                  placeholder="0812345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white tabular-nums shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ชื่อลูกค้า <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="สมชาย ใจดี"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Billing Month - Calendar Date Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                รอบบิล (เลือกจากปฏิทิน) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={billingDate}
                  onChange={(e) => handleBillingDateChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white cursor-pointer tabular-nums shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
                />
              </div>
              <p className="text-xs text-blue-600 font-semibold mt-1.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>รอบบิล: </span>
                <span className="font-bold">{billingMonth}</span>
              </p>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                จำนวนเงิน (บาท) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="650.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white tabular-nums shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {/* Due Date */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                วันครบกำหนดชำระ <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white tabular-nums shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                สถานะ <span className="text-red-500">*</span>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'unpaid' | 'paid')}
                className="w-full px-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white cursor-pointer shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] font-medium"
              >
                <option value="unpaid">ค้างชำระ (Unpaid)</option>
                <option value="paid">ชำระแล้ว (Paid)</option>
              </select>
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              หมายเหตุ / ช่องทางชำระเงิน
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="เช่น ชำระผ่านพร้อมเพย์, รอบบิลพิเศษ"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-white/75 backdrop-blur-md border border-white/80 rounded-full text-sm focus:ring-2 focus:ring-blue-500/40 focus:outline-none focus:bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-slate-200/50">
            <button
              type="button"
              onClick={onClose}
              className="liquid-pill-btn px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 liquid-glass-subtle cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={loading}
              className="liquid-pill-btn inline-flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 shadow-[0_4px_16px_rgba(37,99,235,0.25)] border border-white/20 cursor-pointer disabled:opacity-60 active:scale-[0.96]"
            >
              {loading ? 'กำลังบันทึก...' : 'บันทึกบิล'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
