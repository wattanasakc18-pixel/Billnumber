'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  Plus,
  Search,
  CheckCircle2,
  Trash2,
  RotateCcw,
  DollarSign,
  AlertTriangle,
  Lock,
  KeyRound,
  Check,
} from 'lucide-react';
import { Bill } from '@/lib/types';
import {
  getAllBills,
  updateBillStatus,
  deleteBill,
  resetSampleData,
  formatPhone,
  formatCurrency,
} from '@/lib/bill-service';
import { AddBillModal } from './AddBillModal';

export const AdminView: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'unpaid' | 'paid'>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllBills();
      setBills(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    let isMounted = true;
    (async () => {
      try {
        const data = await getAllBills();
        if (isMounted) {
          setBills(data);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) setLoading(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === 'admin') {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleQuickLogin = () => {
    setIsAuthenticated(true);
  };

  const handleToggleStatus = async (bill: Bill) => {
    const nextStatus = bill.status === 'unpaid' ? 'paid' : 'unpaid';
    const result = await updateBillStatus(bill.id, nextStatus);
    if (result.success) {
      setActionSuccess(`อัปเดตสถานะบิลรอบ ${bill.billing_month} เรียบร้อย`);
      setTimeout(() => setActionSuccess(null), 3000);
      loadData();
    }
  };

  const handleDelete = async (billId: string, month: string) => {
    if (confirm(`คุณต้องการลบบิลรอบ ${month} หรือไม่?`)) {
      const result = await deleteBill(billId);
      if (result.success) {
        setActionSuccess(`ลบบิลรอบ ${month} สำเร็จ`);
        setTimeout(() => setActionSuccess(null), 3000);
        loadData();
      }
    }
  };

  const handleResetData = () => {
    if (confirm('คุณต้องการรีเซ็ตข้อมูลบิลกลับเป็นข้อมูลตัวอย่างเริ่มต้น (1-2 ตัวอย่าง) หรือไม่?')) {
      resetSampleData();
      loadData();
      setActionSuccess('รีเซ็ตข้อมูลตัวอย่างเรียบร้อยแล้ว');
      setTimeout(() => setActionSuccess(null), 3000);
    }
  };

  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.customer_phone.includes(searchTerm) ||
      bill.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.billing_month.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' ? true : bill.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalBills = bills.length;
  const unpaidBills = bills.filter((b) => b.status === 'unpaid');
  const paidBills = bills.filter((b) => b.status === 'paid');

  const totalUnpaidAmount = unpaidBills.reduce((acc, b) => acc + Number(b.amount || 0), 0);
  const totalPaidAmount = paidBills.reduce((acc, b) => acc + Number(b.amount || 0), 0);

  if (!isAuthenticated) {
    return (
      <div className="max-w-sm mx-auto py-8 sm:py-12 animate-spring-in">
        <div className="liquid-glass-card rounded-[32px] p-6 sm:p-8 text-center space-y-6 glass-specular-rim shadow-xl">
          <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto border border-white/60 shadow-inner">
            <Lock className="w-6 h-6" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              เข้าสู่ระบบผู้ดูแลระบบ
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              ส่วนสำหรับเพิ่ม แก้ไข ลบ และจัดการสถานะบิล
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-left space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                รหัสผ่าน PIN (ค่าเริ่มต้น: <span className="font-mono text-indigo-600 font-bold">1234</span>)
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
                <input
                  type="password"
                  placeholder="กรอก PIN เช่น 1234"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setPinError(false);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/70 backdrop-blur-md border border-white/80 rounded-full text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500/40 focus:outline-none focus:bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] tabular-nums"
                />
              </div>
              {pinError && (
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  รหัสผ่านไม่ถูกต้อง (ลอง 1234 หรือคลิกปุ่มด้านล่าง)
                </p>
              )}
            </div>

            <button
              type="submit"
              className="liquid-pill-btn w-full py-2.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:opacity-95 text-white font-semibold text-sm shadow-[0_6px_20px_rgba(79,70,229,0.25)] border border-white/30 cursor-pointer active:scale-[0.96]"
            >
              เข้าสู่ระบบ Admin
            </button>

            <button
              type="button"
              onClick={handleQuickLogin}
              className="liquid-pill-btn w-full py-2 liquid-glass-subtle hover:bg-white/80 text-slate-700 text-xs font-semibold cursor-pointer shadow-xs border border-slate-200/50"
            >
              🚀 ทดลองเข้าสู่ระบบด่วน (Bypass)
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-5 py-4 sm:py-8 animate-spring-in">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/60">
        <div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full liquid-glass-subtle text-indigo-700 text-[11px] font-semibold mb-1 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ระบบจัดการหลังบ้าน</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            จัดการบิลและสถานะหนี้
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetData}
            title="รีเซ็ตกลับเป็นข้อมูลตัวอย่างเริ่มต้น 1-2 รายการ"
            className="liquid-pill-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 liquid-glass-subtle hover:bg-white/90 border border-slate-200/60 cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>รีเซ็ต</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="liquid-pill-btn inline-flex items-center gap-1.5 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:opacity-95 shadow-[0_4px_16px_rgba(79,70,229,0.25)] border border-white/25 cursor-pointer active:scale-[0.96]"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มบิลใหม่</span>
          </button>
        </div>
      </div>

      {/* Action Notification Alert */}
      {actionSuccess && (
        <div className="p-3 bg-emerald-500/15 backdrop-blur-md border border-emerald-300/40 text-emerald-800 text-xs sm:text-sm rounded-2xl flex items-center gap-2 animate-spring-in">
          <Check className="w-4 h-4 shrink-0 text-emerald-600" />
          <span className="font-medium">{actionSuccess}</span>
        </div>
      )}

      {/* Stats Cards in Liquid Glass */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {/* Total Bills */}
        <div className="liquid-glass-card rounded-[24px] p-3 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3.5 text-center sm:text-left glass-specular-rim">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-blue-500/15 text-blue-600 flex items-center justify-center shrink-0 border border-blue-300/30">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500">ทั้งหมด</p>
            <h3 className="text-base sm:text-2xl font-extrabold text-slate-900 tabular-nums">{totalBills}</h3>
          </div>
        </div>

        {/* Unpaid Bills */}
        <div className="liquid-glass-card rounded-[24px] p-3 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3.5 text-center sm:text-left border-red-200/50 glass-specular-rim">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-red-500/15 text-red-600 flex items-center justify-center shrink-0 border border-red-300/30">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs font-semibold text-red-600">ค้าง ({unpaidBills.length})</p>
            <h3 className="text-sm sm:text-2xl font-extrabold text-red-600 tabular-nums truncate">
              {formatCurrency(totalUnpaidAmount)}
            </h3>
          </div>
        </div>

        {/* Paid Bills */}
        <div className="liquid-glass-card rounded-[24px] p-3 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3.5 text-center sm:text-left border-emerald-200/50 glass-specular-rim">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-300/30">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs font-semibold text-emerald-600">ชำระ ({paidBills.length})</p>
            <h3 className="text-sm sm:text-2xl font-extrabold text-emerald-700 tabular-nums truncate">
              {formatCurrency(totalPaidAmount)}
            </h3>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="liquid-glass-card rounded-[24px] p-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 glass-specular-rim">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาเบอร์โทร, ชื่อ, รอบบิล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white/70 backdrop-blur-md border border-white/80 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)] transition-all tabular-nums"
          />
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-200/50 backdrop-blur-md rounded-full border border-white/60 sm:w-auto w-full">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1 text-center rounded-full text-xs font-semibold transition-all cursor-pointer ${
              filterStatus === 'all'
                ? 'bg-white text-slate-900 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-white/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ทั้งหมด
          </button>
          <button
            onClick={() => setFilterStatus('unpaid')}
            className={`px-3 py-1 text-center rounded-full text-xs font-semibold transition-all cursor-pointer ${
              filterStatus === 'unpaid'
                ? 'bg-red-50 text-red-700 shadow-[0_2px_8px_rgba(239,68,68,0.15)] border border-red-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ค้างชำระ
          </button>
          <button
            onClick={() => setFilterStatus('paid')}
            className={`px-3 py-1 text-center rounded-full text-xs font-semibold transition-all cursor-pointer ${
              filterStatus === 'paid'
                ? 'bg-emerald-50 text-emerald-700 shadow-[0_2px_8px_rgba(16,185,129,0.15)] border border-emerald-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ชำระแล้ว
          </button>
        </div>
      </div>

      {/* Bills Table with Liquid Glass */}
      <div className="liquid-glass-card rounded-[28px] overflow-hidden glass-specular-rim">
        {loading ? (
          <div className="py-12 text-center text-slate-500">
            <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-xs font-medium">กำลังโหลดข้อมูลบิล...</p>
          </div>
        ) : filteredBills.length === 0 ? (
          <div className="py-12 text-center text-slate-500">
            <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold">ไม่พบรายการบิลตามเงื่อนไข</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
              <thead>
                <tr className="bg-white/50 backdrop-blur-md border-b border-slate-200/60 text-xs font-bold text-slate-600">
                  <th className="py-3.5 px-4">เบอร์โทรศัพท์</th>
                  <th className="py-3.5 px-4">ชื่อลูกค้า</th>
                  <th className="py-3.5 px-4">รอบบิล (เดือน)</th>
                  <th className="py-3.5 px-4 text-right">จำนวนเงิน</th>
                  <th className="py-3.5 px-4">วันครบกำหนด</th>
                  <th className="py-3.5 px-4">สถานะ</th>
                  <th className="py-3.5 px-4 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100/80">
                {filteredBills.map((bill) => (
                  <tr key={bill.id} className="hover:bg-white/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900 tabular-nums">
                      {formatPhone(bill.customer_phone)}
                    </td>
                    <td className="py-3 px-4 text-slate-800 font-medium">
                      {bill.customer_name}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900">
                        {bill.billing_month}
                      </span>
                      {bill.note && (
                        <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                          {bill.note}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-bold tabular-nums">
                      <span className={bill.status === 'unpaid' ? 'text-red-600' : 'text-slate-800'}>
                        {formatCurrency(bill.amount)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 tabular-nums">
                      {bill.due_date}
                    </td>
                    <td className="py-3 px-4">
                      {bill.status === 'unpaid' ? (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นชำระแล้ว"
                          className="liquid-pill-btn inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-red-100 text-red-700 hover:bg-emerald-100 hover:text-emerald-800 transition-colors cursor-pointer border border-red-200/60 shadow-xs"
                        >
                          <AlertTriangle className="w-3 h-3" />
                          <span>ค้างชำระ</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นค้างชำระ"
                          className="liquid-pill-btn inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-emerald-100 text-emerald-800 hover:bg-red-100 hover:text-red-700 transition-colors cursor-pointer border border-emerald-200/60 shadow-xs"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>ชำระแล้ว</span>
                        </button>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDelete(bill.id, bill.billing_month)}
                        title="ลบบิลนี้"
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50/80 rounded-full transition-colors cursor-pointer active:scale-[0.92]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddBillModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={() => {
          loadData();
          setActionSuccess('เพิ่มรายการบิลใหม่สำเร็จแล้ว');
          setTimeout(() => setActionSuccess(null), 3000);
        }}
      />
    </div>
  );
};
