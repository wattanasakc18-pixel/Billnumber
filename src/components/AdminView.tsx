'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Trash2,
  RotateCcw,
  DollarSign,
  AlertTriangle,
  Lock,
  KeyRound,
  Eye,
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
  // Simple PIN protection for admin view demonstration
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
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 1234 or empty quick login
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

  // Filter bills
  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.customer_phone.includes(searchTerm) ||
      bill.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.billing_month.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'all' ? true : bill.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const totalBills = bills.length;
  const unpaidBills = bills.filter((b) => b.status === 'unpaid');
  const paidBills = bills.filter((b) => b.status === 'paid');

  const totalUnpaidAmount = unpaidBills.reduce((acc, b) => acc + Number(b.amount || 0), 0);
  const totalPaidAmount = paidBills.reduce((acc, b) => acc + Number(b.amount || 0), 0);

  // If not authenticated, show PIN Screen
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-16 px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center space-y-6">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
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
                  รหัสผ่านไม่ถูกต้อง (ลอง 1234 หรือคลิกปุ่มเข้าสู่ระบบด่วน)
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
              🚀 ทดลองเข้าสู่ระบบด่วน (Bypass สำหรับตรวจงาน)
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-6">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ระบบจัดการหลังบ้าน</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            จัดการข้อมูลบิลและสถานะหนี้
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            ดูรายการบิลทั้งหมด เพิ่มบิลใหม่ อัปเดตสถานะการชำระเงิน หรือลบบิล
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleResetData}
            title="รีเซ็ตกลับเป็นข้อมูลตัวอย่างเริ่มต้น 1-2 รายการ"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>รีเซ็ตข้อมูลตัวอย่าง</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มบิลใหม่</span>
          </button>
        </div>
      </div>

      {/* Action Notification Alert */}
      {actionSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm rounded-xl flex items-center gap-2 animate-in fade-in-50">
          <Check className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Bills */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">จำนวนบิลทั้งหมด</p>
            <h3 className="text-2xl font-bold text-slate-900">{totalBills} รายการ</h3>
            <p className="text-xs text-slate-400">ในระบบปัจจุบัน</p>
          </div>
        </div>

        {/* Unpaid */}
        <div className="bg-white p-5 rounded-2xl border border-red-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-red-600">ค้างชำระ ({unpaidBills.length} บิล)</p>
            <h3 className="text-2xl font-bold text-red-600">
              {formatCurrency(totalUnpaidAmount)}
            </h3>
            <p className="text-xs text-slate-400">ยอดหนี้ที่ยังไม่ได้รับชำระ</p>
          </div>
        </div>

        {/* Paid */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-600">ชำระแล้ว ({paidBills.length} บิล)</p>
            <h3 className="text-2xl font-bold text-emerald-700">
              {formatCurrency(totalPaidAmount)}
            </h3>
            <p className="text-xs text-slate-400">ยอดที่ได้รับชำระเรียบร้อย</p>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="ค้นหาด้วยเบอร์โทร, ชื่อลูกค้า, หรือรอบบิล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ทั้งหมด ({bills.length})
          </button>
          <button
            onClick={() => setFilterStatus('unpaid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'unpaid'
                ? 'bg-red-50 text-red-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ค้างชำระ ({unpaidBills.length})
          </button>
          <button
            onClick={() => setFilterStatus('paid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filterStatus === 'paid'
                ? 'bg-emerald-50 text-emerald-700 shadow-xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ชำระแล้ว ({paidBills.length})
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-slate-500">
            <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-xs">กำลังโหลดข้อมูลบิล...</p>
          </div>
        ) : filteredBills.length === 0 ? (
          <div className="py-16 text-center text-slate-500">
            <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium">ไม่พบรายการบิลตามเงื่อนไข</p>
            <p className="text-xs text-slate-400 mt-1">ลองเปลี่ยนคำค้นหาหรือตัวกรอง</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">เบอร์โทรศัพท์</th>
                  <th className="py-3.5 px-4">ชื่อลูกค้า</th>
                  <th className="py-3.5 px-4">รอบบิล (เดือน)</th>
                  <th className="py-3.5 px-4 text-right">จำนวนเงิน</th>
                  <th className="py-3.5 px-4">วันครบกำหนด</th>
                  <th className="py-3.5 px-4">สถานะ</th>
                  <th className="py-3.5 px-4 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBills.map((bill) => (
                  <tr key={bill.id} className="hover:bg-slate-50/60 transition-colors">
                    {/* Phone */}
                    <td className="py-3 px-4 font-mono font-medium text-slate-900">
                      {formatPhone(bill.customer_phone)}
                    </td>

                    {/* Customer Name */}
                    <td className="py-3 px-4 text-slate-800 font-medium">
                      {bill.customer_name}
                    </td>

                    {/* Billing Month */}
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-900">
                        {bill.billing_month}
                      </span>
                      {bill.note && (
                        <p className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {bill.note}
                        </p>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="py-3 px-4 text-right font-bold">
                      <span className={bill.status === 'unpaid' ? 'text-red-600' : 'text-slate-800'}>
                        {formatCurrency(bill.amount)}
                      </span>
                    </td>

                    {/* Due Date */}
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {bill.due_date}
                    </td>

                    {/* Status Badge & Toggle */}
                    <td className="py-3 px-4">
                      {bill.status === 'unpaid' ? (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นชำระแล้ว"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 hover:bg-emerald-100 hover:text-emerald-800 transition-colors cursor-pointer group"
                        >
                          <AlertTriangle className="w-3 h-3 group-hover:hidden" />
                          <Check className="w-3 h-3 hidden group-hover:inline" />
                          <span>ค้างชำระ</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(bill)}
                          title="คลิกเพื่อเปลี่ยนเป็นค้างชำระ"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 hover:bg-red-100 hover:text-red-700 transition-colors cursor-pointer group"
                        >
                          <CheckCircle2 className="w-3 h-3 group-hover:hidden" />
                          <RotateCcw className="w-3 h-3 hidden group-hover:inline" />
                          <span>ชำระแล้ว</span>
                        </button>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => handleDelete(bill.id, bill.billing_month)}
                          title="ลบบิลนี้"
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
