import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Search, Plus, Download, QrCode, MessageCircle, Trash2, RefreshCw, Snowflake, X
} from 'lucide-react';
import { exportToCSV } from '../../data/gymStore';
import { triggerWhatsAppAutomation } from '../../utils/whatsapp';

export default function MembersModule({ state, setState, onShowToast }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [qrMember, setQrMember] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    gender: 'Male',
    planId: state.plans[0]?.id || 'pl-1',
    trainer: state.trainers[0]?.name || 'Vikram Rathore',
    goal: 'Fitness & Strength',
    paidAmount: state.plans[0]?.price || 1499,
  });

  const filtered = state.members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search);
    if (!matchesSearch) return false;
    if (filter === 'All') return true;
    if (filter === 'With Dues') return Number(m.dues) > 0;
    return m.status === filter;
  });

  const handlePlanSelect = (planId) => {
    const plan = state.plans.find((p) => p.id === planId);
    setForm((prev) => ({
      ...prev,
      planId,
      paidAmount: plan ? plan.price : prev.paidAmount,
    }));
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      onShowToast('Name and WhatsApp phone are required');
      return;
    }
    const plan = state.plans.find((p) => p.id === form.planId) || state.plans[0];
    const id = `FZ-${Math.floor(1006 + Math.random() * 8990)}`;
    const today = new Date();
    const exp = new Date(today);
    exp.setMonth(exp.getMonth() + (plan?.months || 1));

    const paid = Number(form.paidAmount || 0);
    const dues = Math.max(0, (plan?.price || 0) - paid);

    const newMember = {
      id,
      name: form.name.trim(),
      phone: form.phone.trim(),
      gender: form.gender,
      planId: plan.id,
      planName: plan.name,
      joinDate: today.toISOString().slice(0, 10),
      expiryDate: exp.toISOString().slice(0, 10),
      status: 'Active',
      trainer: form.trainer,
      goal: form.goal,
      dues,
      checkIns: 0,
    };

    const newPayment = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      memberId: id,
      memberName: newMember.name,
      description: `${plan.name} Joining`,
      amount: paid,
      method: 'Cash/UPI',
      date: today.toISOString().slice(0, 10),
      status: paid > 0 ? 'Paid' : 'Due',
    };

    setState((prev) => ({
      ...prev,
      members: [newMember, ...prev.members],
      payments: [newPayment, ...prev.payments],
    }));

    setShowAdd(false);
    setForm({ ...form, name: '', phone: '' });

    await triggerWhatsAppAutomation({
      to: newMember.phone,
      name: newMember.name,
      type: 'Member Onboarding',
      message: `🎉 Welcome to *FitZone*, ${newMember.name}!\nMember ID: *${newMember.id}*\nPlan: *${plan.name}* (Valid till ${newMember.expiryDate})\nTrainer: ${newMember.trainer}`,
    });
    onShowToast(`Member ${newMember.name} (${id}) added!`);
  };

  const handleRenew = async (m) => {
    const plan = state.plans.find((p) => p.id === m.planId) || state.plans[0];
    const exp = new Date();
    exp.setMonth(exp.getMonth() + (plan?.months || 1));
    const newExp = exp.toISOString().slice(0, 10);

    setState((prev) => ({
      ...prev,
      members: prev.members.map((item) =>
        item.id === m.id ? { ...item, status: 'Active', expiryDate: newExp, dues: 0 } : item
      ),
      payments: [
        {
          id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
          memberId: m.id,
          memberName: m.name,
          description: `${plan.name} Renewal`,
          amount: plan.price,
          method: 'UPI',
          date: new Date().toISOString().slice(0, 10),
          status: 'Paid',
        },
        ...prev.payments,
      ],
    }));

    await triggerWhatsAppAutomation({
      to: m.phone,
      name: m.name,
      type: 'Renewal Receipt',
      message: `✅ *FitZone Renewal Confirmed!*\n${m.name} (${m.id}) renewed *${plan.name}* for ₹${plan.price}. Valid till ${newExp}.`,
    });
    onShowToast(`Renewed ${m.name} till ${newExp}!`);
  };

  const toggleFreeze = (m) => {
    const nextStatus = m.status === 'Frozen' ? 'Active' : 'Frozen';
    setState((prev) => ({
      ...prev,
      members: prev.members.map((item) => (item.id === m.id ? { ...item, status: nextStatus } : item)),
    }));
    onShowToast(`${m.name} marked as ${nextStatus}`);
  };

  const deleteMember = (id) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id),
    }));
    onShowToast('Member removed');
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Active', 'Expiring Soon', 'Expired', 'With Dues'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filter === f ? 'gold-gradient text-black' : 'glass-card text-zinc-300 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCSV('fitzone-members.csv', state.members)}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </button>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="gold-gradient flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-black"
          >
            <Plus className="h-4 w-4" /> Add Member
          </button>
        </div>
      </div>

      {/* Add Member Form */}
      {showAdd && (
        <form onSubmit={handleAddMember} className="glass-card rounded-2xl p-4 space-y-3 border border-[#D4AF37]/40">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#F5D061]">New Member Registration</h3>
            <button type="button" onClick={() => setShowAdd(false)} className="text-zinc-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            <input
              type="text"
              placeholder="Full Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <input
              type="tel"
              placeholder="WhatsApp Phone *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <select
              value={form.planId}
              onChange={(e) => handlePlanSelect(e.target.value)}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {state.plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — ₹{p.price}
                </option>
              ))}
            </select>
            <select
              value={form.trainer}
              onChange={(e) => setForm({ ...form, trainer: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {state.trainers.map((t) => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Amount Paid (₹)"
              value={form.paidAmount}
              onChange={(e) => setForm({ ...form, paidAmount: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
          </div>
          <button type="submit" className="gold-gradient w-full sm:w-auto rounded-xl px-6 py-2.5 text-xs font-extrabold text-black">
            Register Member & Send WhatsApp Welcome
          </button>
        </form>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Search member by name, ID (e.g. FZ-1001), or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black/50 pl-10 pr-4 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      {/* Members List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((m) => (
          <div key={m.id} className="glass-card rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{m.name}</h4>
                  <span className="text-[10px] font-mono text-zinc-400">{m.id}</span>
                </div>
                <p className="text-xs text-zinc-400">{m.phone} • Trainer: {m.trainer}</p>
                <p className="mt-1 text-[11px] text-[#F5D061]">
                  {m.planName} • Exp: {m.expiryDate} {m.dues > 0 ? `• Due: ₹${m.dues}` : ''}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  m.status === 'Active'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : m.status === 'Frozen'
                    ? 'bg-sky-500/15 text-sky-400'
                    : m.status === 'Expiring Soon'
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'bg-rose-500/15 text-rose-400'
                }`}
              >
                {m.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
              <button
                onClick={() => setQrMember(m)}
                className="flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-white/10"
              >
                <QrCode className="h-3.5 w-3.5 text-[#F5D061]" /> QR Pass
              </button>
              <button
                onClick={() => handleRenew(m)}
                className="flex items-center gap-1 rounded-lg bg-[#D4AF37]/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#F5D061] hover:bg-[#D4AF37]/25"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Renew
              </button>
              <button
                onClick={() => toggleFreeze(m)}
                className="flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:bg-white/10"
              >
                <Snowflake className="h-3.5 w-3.5 text-sky-400" /> {m.status === 'Frozen' ? 'Unfreeze' : 'Freeze'}
              </button>
              <button
                onClick={async () => {
                  await triggerWhatsAppAutomation({
                    to: m.phone,
                    name: m.name,
                    type: 'Member Alert',
                    message: `Hi ${m.name} (${m.id}), FitZone update: Your ${m.planName} plan is valid till ${m.expiryDate}. Keep training hard! 💪`,
                    openLink: true,
                  });
                  onShowToast(`WhatsApp opened for ${m.name}`);
                }}
                className="flex items-center gap-1 rounded-lg bg-[#25D366]/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#25D366]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </button>
              <button
                onClick={() => deleteMember(m.id)}
                className="ml-auto flex items-center gap-1 rounded-lg bg-rose-500/10 px-2 py-1.5 text-[11px] text-rose-400 hover:bg-rose-500/20"
                title="Delete Member"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* QR Pass Modal */}
      {qrMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-xs rounded-3xl p-5 text-center border border-[#D4AF37]/40">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-[#F5D061]">MEMBER DIGITAL PASS</span>
              <button onClick={() => setQrMember(null)} className="text-zinc-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="inline-block rounded-2xl bg-white p-3">
              <QRCodeSVG value={`FITZONE:${qrMember.id}:${qrMember.name}`} size={160} />
            </div>
            <h4 className="mt-3 text-base font-extrabold text-white">{qrMember.name}</h4>
            <p className="text-xs text-[#F5D061]">{qrMember.id} • {qrMember.planName}</p>
            <p className="text-[11px] text-zinc-400 mt-1">Valid till: {qrMember.expiryDate}</p>
          </div>
        </div>
      )}
    </div>
  );
}
