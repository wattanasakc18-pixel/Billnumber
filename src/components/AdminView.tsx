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
      setActionSuccess(`อัปเดตสถานะบิลรอบ ${bill.billing_month} เป็น "${nextStatus === 'paid' ? 'ชำระแล้ว' : 'ค้างชำระ'}" เรียบร้อย`);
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
      <div className="max-w-sm mx-auto py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 text-center space-y-5">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-6 h-6" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              เข้าสู่ระบบผู้ดูแลระบบ (Admin)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              ส่วนสำหรับเพิ่ม แก้ไข ลบ และเปลี่ยนสถานะบิล
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="text-left">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                รหัสผ่าน Admin PIN (ค่าเริ่มต้น: <span className="font-mono text-indigo-600">1234</span>)
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="password"
                  placeholder="กรอก PIN เช่น 1234"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setPinError(false);
                  }}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              {pinError && (
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  รหัสผ่านไม่ถูกต้อง (ลอง 1234 หรือคลิกปุ่มด้านล่าง)
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm shadow-sm transition-colors cursor-pointer"
            >
              เข้าสู่ระบบ Admin
            </button>

            <button
              type="button"
              onClick={handleQuickLogin}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              🚀 ทดลองเข้าสู่ระบบด่วน (Bypass)
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 sm:space-y-5 py-4 sm:py-8">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-3 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[11px] sm:text-xs font-semibold mb-1">
            <ShieldCheck className="w-3 h-3" />
            <span>ระบบจัดการหลังบ้าน</span>
          </div>
          <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            จัดการบิลและสถานะหนี้
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetData}
            title="รีเซ็ตกลับเป็นข้อมูลตัวอย่างเริ่มต้น 1-2 รายการ"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" />
            <span>รีเซ็ต</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>เพิ่มบิลใหม่</span>
          </button>
        </div>
      </div>

      {/* Action Notification Alert */}
      {actionSuccess && (
        <div className="p-2.5 sm:p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] sm:text-sm rounded-xl flex items-center gap-2 animate-in fade-in-50">
          <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-emerald-600" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="bg-white p-2.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-medium text-slate-500">ทั้งหมด</p>
            <h3 className="text-base sm:text-xl font-bold text-slate-900">{totalBills}</h3>
          </div>
        </div>

        <div className="bg-white p-2.5 sm:p-4 rounded-xl border border-red-200 shadow-xs flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs font-medium text-red-600">ค้าง ({unpaidBills.length})</p>
            <h3 className="text-sm sm:text-xl font-bold text-red-600 truncate">
              {formatCurrency(totalUnpaidAmount)}
            </h3>
          </div>
        </div>

        <div className="bg-white p-2.5 sm:p-4 rounded-xl border border-emerald-200 shadow-xs flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs font-medium text-emerald-600">ชำระ ({paidBills.length})</p>
            <h3 className="text-sm sm:text-xl font-bold text-emerald-700 truncate">
              {formatCurrency(totalPaidAmount)}
            </h3>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาเบอร์โทร, ชื่อ, รอบบิล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg sm:w-auto w-full">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-2.5 py-1 text-center rounded text-xs transition-all ${
              filterStatus === 'all'
                ? 'bg-white text-slate-900 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ทั้งหมด
          </button>
          <button
            onClick={() => setFilterStatus('unpaid')}
            className={`px-2.5 py-1 text-center rounded text-xs transition-all ${
              filterStatus === 'unpaid'
                ? 'bg-red-50 text-red-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ค้างชำระ
          </button>
          <button
            onClick={() => setFilterStatus('paid')}
            className={`px-2.5 py-1 text-center rounded text-xs transition-all ${
              filterStatus === 'paid'
                ? 'bg-emerald-50 text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ชำระแล้ว
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-slate-500">
            <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-xs">กำลังโหลดข้อมูลบิล...</p>
          </div>
        ) : filteredBills.length === 0 ? (
          <div className="py-12 text-center text-slate-500">
            <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium">ไม่พบรายการบิลตามเงื่อนไข</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-3">เบอร์โทรศัพท์</th>
                  <th className="py-3 px-3">ชื่อลูกค้า</th>
                  <th className="py-3 px-3">รอบบิล (เดือน)</th>
                  <th className="py-3 px-3 text-right">จำนวนเงิน</th>
                  <th className="py-3 px-3">วันครบกำหนด</th>
                  <th className="py-3 px-3">สถานะ</th>
                  <th className="py-3 px-3 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBills.map((bill) => (
                  <tr key={bill.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-medium text-slate-900">
                      {formatPhone(bill.customer_phone)}
                    </td>
                    <td className="py-2.5 px-3 text-slate-800 font-medium">
                      {bill.customer_name}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-semibold text-slate-900">
                        {bill.billing_month}
                      </span>
                      {bill.note && (
                        <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                          {bill.note}
                        </p>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold">
                      <span className={bill.status === 'unpaid' ? 'text-red-600' : 'text-slate-800'}>
                        {formatCurrency(bill.amount)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-xs text-slate-600">
                      {bill.due_date}
                    </td>
                    <td className="py-2.5 px-3">
                      {bill.status === 'unpaid' ? (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นชำระแล้ว"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-700 hover:bg-emerald-100 hover:text-emerald-800 transition-colors cursor-pointer"
                        >
                          <AlertTriangle className="w-3 h-3" />
                          <span>ค้างชำระ</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นค้างชำระ"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 hover:bg-red-100 hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>ชำระแล้ว</span>
                        </button>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        onClick={() => handleDelete(bill.id, bill.billing_month)}
                        title="ลบบิลนี้"
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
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
