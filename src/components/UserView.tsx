'use client';

import React, { useState } from 'react';
import {
  Phone,
  Search,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Clock,
  CreditCard,
  User,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BillSummary } from '@/lib/types';
import { getBillsByPhone, formatPhone, formatCurrency } from '@/lib/bill-service';

export const UserView: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<BillSummary | null>(null);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSearch = async (overridePhone?: string) => {
    const targetPhone = overridePhone !== undefined ? overridePhone : phoneNumber;
    if (!targetPhone.trim()) {
      setErrorMsg('กรุณากรอกเบอร์โทรศัพท์');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSearched(true);

    try {
      const result = await getBillsByPhone(targetPhone);
      setSummary(result);
    } catch (err) {
      console.error(err);
      setErrorMsg('เกิดข้อผิดพลาดในการดึงข้อมูล โปรดลองอีกครั้ง');
    } finally {
      setLoading(false);
    }
  };

  const selectSampleNumber = (num: string) => {
    setPhoneNumber(formatPhone(num));
    handleSearch(num);
  };

  const handleReset = () => {
    setPhoneNumber('');
    setSummary(null);
    setSearched(false);
    setErrorMsg(null);
  };

  return (
    <div className="w-full space-y-6 py-5 sm:py-8">
      {/* Search Header Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ตรวจสอบยอดหนี้และประวัติรอบบิล</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          เช็คบิลและยอดค้างชำระ
        </h1>
        <p className="text-slate-500 max-w-md mx-auto text-xs sm:text-sm">
          กรอกเบอร์โทรศัพท์เพื่อตรวจสอบยอดหนี้ที่ต้องชำระ ดูว่าค้างจ่ายเดือนไหน และตรวจสอบประวัติบิลที่ชำระแล้ว
        </p>
      </div>

      {/* Search Box Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-5 h-5" />
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="กรอกเบอร์โทรศัพท์ เช่น 081-234-5678"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] text-white font-medium rounded-xl shadow-sm transition-all disabled:opacity-60 cursor-pointer text-base shrink-0"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>กำลังค้นหา...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>ค้นหาบิล</span>
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1-2 Quick Sample Cards */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <span className="text-xs font-semibold text-slate-500 block">
              กดเลือกข้อมูลตัวอย่างเพื่อทดสอบ:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Sample 1 */}
              <button
                type="button"
                onClick={() => selectSampleNumber('0812345678')}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 transition-all text-left group cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700">คุณสมชาย ใจดี</p>
                    <p className="text-[11px] font-mono text-slate-500">081-234-5678</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200 whitespace-nowrap">
                  ค้าง 2 เดือน
                </span>
              </button>

              {/* Sample 2 */}
              <button
                type="button"
                onClick={() => selectSampleNumber('0898765432')}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 transition-all text-left group cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">คุณวิภาดา มีสุข</p>
                    <p className="text-[11px] font-mono text-slate-500">089-876-5432</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 whitespace-nowrap">
                  จ่ายครบแล้ว
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Search Result Display */}
      {searched && (
        <div className="space-y-5">
          {!summary ? (
            /* Not Found State */
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
              <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  ไม่พบข้อมูลบิลสำหรับเบอร์โทรนี้
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                  เบอร์โทร <span className="font-semibold text-slate-700">{phoneNumber}</span> ยังไม่มีรายการบิลในระบบ
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ค้นหาเบอร์อื่น</span>
                </button>
              </div>
            </div>
          ) : (
            /* Results Found */
            <div className="space-y-5 animate-in fade-in-50 duration-300">
              {/* Customer Profile & Total Debt Header Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-300">ข้อมูลผู้ใช้งาน</p>
                      <h2 className="text-base sm:text-lg font-bold">{summary.customerName}</h2>
                      <p className="text-xs text-slate-300 font-mono">
                        เบอร์: {formatPhone(summary.customerPhone)}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>ค้นหาใหม่</span>
                  </button>
                </div>

                {/* Outstanding Debt Amount Banner */}
                <div className="p-4 sm:p-5">
                  {summary.totalUnpaidAmount > 0 ? (
                    <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-red-50 to-amber-50 border border-red-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                            มียอดหนี้ค้างชำระ
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
                            ยอดค้างชำระทั้งหมด ({summary.unpaidBills.length} เดือน)
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            โปรดชำระเงินตามรอบบิลที่ระบุด้านล่าง
                          </p>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-0 border-red-100 flex items-center justify-between sm:block">
                        <span className="text-xs text-slate-500 sm:block">ยอดรวมทั้งสิ้น:</span>
                        <span className="text-2xl font-extrabold text-red-600 tracking-tight">
                          {formatCurrency(summary.totalUnpaidAmount)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 sm:p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                            สถานะปกติ
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
                            ไม่มีหนี้ค้างชำระ
                          </h3>
                          <p className="text-[11px] text-slate-600">
                            ท่านได้ชำระครบถ้วนทุกรอบบิลแล้ว ขอบคุณครับ
                          </p>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-0 border-emerald-100 flex items-center justify-between sm:block">
                        <span className="text-xs text-slate-500 sm:block">ยอดค้างชำระ:</span>
                        <span className="text-2xl font-extrabold text-emerald-600">
                          ฿0.00
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ส่วนที่ 1: แสดงรายการค้างจ่าย */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      รายการที่ค้างชำระ (เดือนที่ต้องชำระ)
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                    {summary.unpaidBills.length} รายการ
                  </span>
                </div>

                {summary.unpaidBills.length === 0 ? (
                  <div className="py-6 text-center text-slate-500">
                    <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto mb-1.5" />
                    <p className="text-xs sm:text-sm font-medium">ไม่พบรายการค้างชำระ</p>
                    <p className="text-[11px] text-slate-400">คุณชำระครบทุกรอบบิลเรียบร้อยแล้ว</p>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {summary.unpaidBills.map((bill) => (
                      <div
                        key={bill.id}
                        className="p-3.5 rounded-xl border border-red-200 bg-red-50/40 hover:bg-red-50/70 transition-colors flex flex-col justify-between space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-semibold tracking-wide text-red-600 uppercase">
                              รอบบิลค้างชำระ
                            </span>
                            <h4 className="text-base font-bold text-slate-900">
                              {bill.billing_month}
                            </h4>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-red-100 text-red-700 border border-red-200 shrink-0">
                            ค้างชำระ
                          </span>
                        </div>

                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1 text-slate-500">
                              <Calendar className="w-3.5 h-3.5 text-red-500" />
                              วันครบกำหนด:
                            </span>
                            <span className="font-medium text-slate-800">
                              {bill.due_date}
                            </span>
                          </div>
                          {bill.note && (
                            <div className="flex items-center justify-between text-slate-500">
                              <span>หมายเหตุ:</span>
                              <span className="text-amber-700 font-medium">{bill.note}</span>
                            </div>
                          )}
                        </div>

                        <div className="pt-2 border-t border-red-100 flex items-center justify-between">
                          <span className="text-xs text-slate-500">ยอดที่ต้องชำระ:</span>
                          <span className="text-base font-bold text-red-600">
                            {formatCurrency(bill.amount)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* ส่วนที่ 2: ข้อมูลบิลว่าจ่ายเดือนไหนไปบ้าง */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                      ประวัติบิลที่ชำระแล้ว (จ่ายเดือนไหนไปบ้าง)
                    </h3>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {summary.paidBills.length} รายการ
                  </span>
                </div>

                {summary.paidBills.length === 0 ? (
                  <div className="py-6 text-center text-slate-500">
                    <Clock className="w-7 h-7 text-slate-400 mx-auto mb-1.5" />
                    <p className="text-xs sm:text-sm font-medium">ยังไม่มีประวัติการชำระเงินในระบบ</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {summary.paidBills.map((bill) => (
                      <div
                        key={bill.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 text-sm sm:text-base">
                              {bill.billing_month}
                            </span>
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.2 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                              <CheckCircle2 className="w-3 h-3" />
                              ชำระแล้ว
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
                            {bill.paid_at && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-emerald-600" />
                                {bill.paid_at}
                              </span>
                            )}
                            {bill.note && (
                              <span className="flex items-center gap-1">
                                <CreditCard className="w-3 h-3 text-slate-400" />
                                {bill.note}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-bold text-emerald-700">
                            {formatCurrency(bill.amount)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
