import React, { useState } from 'react';
import { IndianRupee, Plus, Download, MessageCircle, Wallet, Receipt } from 'lucide-react';
import { exportToCSV } from '../../data/gymStore';
import { triggerWhatsAppAutomation } from '../../utils/whatsapp';

export default function BillingModule({ state, setState, onShowToast }) {
  const [payForm, setPayForm] = useState({
    memberId: state.members[0]?.id || '',
    description: 'Membership Fee',
    amount: '',
    method: 'UPI',
  });
  const [expForm, setExpForm] = useState({ title: '', category: 'Utilities', amount: '' });

  const totalRevenue = state.payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalExpenses = state.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;

  const handleRecordPayment = async (e) => {
    e.preventDefault();
    const member = state.members.find((m) => m.id === payForm.memberId);
    const amt = Number(payForm.amount);
    if (!member || !amt) {
      onShowToast('Select member and enter valid amount');
      return;
    }

    const invId = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPay = {
      id: invId,
      memberId: member.id,
      memberName: member.name,
      description: payForm.description,
      amount: amt,
      method: payForm.method,
      date: new Date().toISOString().slice(0, 10),
      status: 'Paid',
    };

    setState((prev) => ({
      ...prev,
      payments: [newPay, ...prev.payments],
      members: prev.members.map((m) =>
        m.id === member.id ? { ...m, dues: Math.max(0, Number(m.dues || 0) - amt) } : m
      ),
    }));

    setPayForm({ ...payForm, amount: '' });

    await triggerWhatsAppAutomation({
      to: member.phone,
      name: member.name,
      type: 'Payment Receipt',
      message: `🧾 *FitZone Payment Receipt (${invId})*\nMember: ${member.name} (${member.id})\nAmount: ₹${amt.toLocaleString('en-IN')} (${payForm.method})\nFor: ${payForm.description}\nThank you!`,
    });
    onShowToast(`Payment ₹${amt} recorded (${invId}) & WhatsApp receipt sent!`);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expForm.title.trim() || !expForm.amount) {
      onShowToast('Enter expense title and amount');
      return;
    }
    const newExp = {
      id: `EXP-${Date.now()}`,
      title: expForm.title.trim(),
      category: expForm.category,
      amount: Number(expForm.amount),
      date: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, expenses: [newExp, ...prev.expenses] }));
    setExpForm({ title: '', category: 'Utilities', amount: '' });
    onShowToast('Expense logged!');
  };

  return (
    <div className="space-y-4">
      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="glass-card rounded-2xl p-3.5">
          <p className="text-[11px] text-zinc-400">Collected</p>
          <p className="mt-1 text-lg font-black text-[#F5D061]">₹{totalRevenue.toLocaleString('en-IN')}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5">
          <p className="text-[11px] text-zinc-400">Expenses</p>
          <p className="mt-1 text-lg font-black text-rose-400">₹{totalExpenses.toLocaleString('en-IN')}</p>
        </div>
        <div className="glass-card rounded-2xl p-3.5">
          <p className="text-[11px] text-zinc-400">Net Profit</p>
          <p className={`mt-1 text-lg font-black ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            ₹{netProfit.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Record Payment + Add Expense */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <form onSubmit={handleRecordPayment} className="glass-card rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5D061] flex items-center gap-1.5">
            <IndianRupee className="h-4 w-4" /> Record Fee / Payment
          </h3>
          <select
            value={payForm.memberId}
            onChange={(e) => setPayForm({ ...payForm, memberId: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          >
            {state.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.id}) {m.dues > 0 ? `- Due ₹${m.dues}` : ''}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Amount (₹)"
              value={payForm.amount}
              onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <select
              value={payForm.method}
              onChange={(e) => setPayForm({ ...payForm, method: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              <option>UPI</option>
              <option>Cash</option>
              <option>Card</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Description (e.g. Monthly Renewal / PT)"
            value={payForm.description}
            onChange={(e) => setPayForm({ ...payForm, description: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <button type="submit" className="gold-gradient w-full rounded-xl py-2 text-xs font-extrabold text-black">
            Save Payment & Send WhatsApp Receipt
          </button>
        </form>

        <form onSubmit={handleAddExpense} className="glass-card rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <Wallet className="h-4 w-4 text-[#F5D061]" /> Log Gym Expense
          </h3>
          <input
            type="text"
            placeholder="Expense Title (e.g. Electricity Bill)"
            value={expForm.title}
            onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={expForm.category}
              onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              <option>Rent</option>
              <option>Utilities</option>
              <option>Maintenance</option>
              <option>Salaries</option>
              <option>Marketing</option>
            </select>
            <input
              type="number"
              placeholder="Amount (₹)"
              value={expForm.amount}
              onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
          </div>
          <button type="submit" className="w-full rounded-xl border border-white/15 bg-white/10 py-2 text-xs font-bold text-white hover:bg-white/15">
            <Plus className="inline h-3.5 w-3.5 mr-1" /> Add Expense
          </button>
        </form>
      </div>

      {/* Transactions List */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Receipt className="h-4 w-4 text-[#F5D061]" /> Recent Invoices & Payments
          </h3>
          <button
            onClick={() => exportToCSV('fitzone-payments.csv', state.payments)}
            className="flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] text-zinc-300"
          >
            <Download className="h-3 w-3" /> Export CSV
          </button>
        </div>
        <div className="space-y-2">
          {state.payments.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 text-xs">
              <div>
                <p className="font-bold text-white">{p.memberName} <span className="text-[10px] text-zinc-400">({p.id})</span></p>
                <p className="text-[10px] text-zinc-400">{p.description} • {p.date} • {p.method}</p>
              </div>
              <div className="text-right flex items-center gap-2.5">
                <div>
                  <p className="font-extrabold text-[#F5D061]">₹{Number(p.amount).toLocaleString('en-IN')}</p>
                  <span className={`text-[10px] font-bold ${p.status === 'Paid' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {p.status}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const member = state.members.find((m) => m.id === p.memberId);
                    triggerWhatsAppAutomation({
                      to: member?.phone || '919876543210',
                      name: p.memberName,
                      type: 'Invoice Copy',
                      message: `🧾 *FitZone Invoice ${p.id}*: ₹${p.amount} (${p.status}) for ${p.description} on ${p.date}.`,
                      openLink: true,
                    });
                  }}
                  className="rounded-lg bg-[#25D366]/15 p-1.5 text-[#25D366]"
                  title="Send Receipt on WhatsApp"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
