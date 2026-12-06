import React, { useState } from 'react';
import { Dumbbell, Plus, CalendarCheck, MessageCircle, Check } from 'lucide-react';
import { triggerWhatsAppAutomation } from '../../utils/whatsapp';

export default function TrainersModule({ state, setState, onShowToast }) {
  const [trForm, setTrForm] = useState({ name: '', specialty: '', phone: '', salary: '' });
  const [sesForm, setSesForm] = useState({
    memberName: state.members[0]?.name || '',
    trainerName: state.trainers[0]?.name || '',
    slot: '06:00 PM',
  });

  const handleAddTrainer = (e) => {
    e.preventDefault();
    if (!trForm.name.trim() || !trForm.phone.trim()) {
      onShowToast('Trainer name and phone are required');
      return;
    }
    const newTr = {
      id: `tr-${Date.now()}`,
      name: trForm.name.trim(),
      specialty: trForm.specialty.trim() || 'General Fitness',
      phone: trForm.phone.trim(),
      salary: Number(trForm.salary || 20000),
      status: 'Active',
      slots: ['07:00 AM', '09:00 AM', '05:30 PM', '07:00 PM'],
    };
    setState((prev) => ({ ...prev, trainers: [...prev.trainers, newTr] }));
    setTrForm({ name: '', specialty: '', phone: '', salary: '' });
    onShowToast(`Trainer ${newTr.name} added!`);
  };

  const handleBookSession = async (e) => {
    e.preventDefault();
    const newSes = {
      id: `SES-${Date.now()}`,
      memberName: sesForm.memberName,
      trainerName: sesForm.trainerName,
      slot: sesForm.slot,
      date: new Date().toISOString().slice(0, 10),
      status: 'Confirmed',
    };
    setState((prev) => ({ ...prev, sessions: [newSes, ...prev.sessions] }));
    const member = state.members.find((m) => m.name === sesForm.memberName);
    await triggerWhatsAppAutomation({
      to: member?.phone || '919876543210',
      name: sesForm.memberName,
      type: 'PT Session Confirmed',
      message: `🏋️‍♂️ *FitZone PT Session Confirmed!*\nMember: ${sesForm.memberName}\nTrainer: ${sesForm.trainerName}\nSlot: Today at ${sesForm.slot}`,
    });
    onShowToast(`PT Session scheduled & WhatsApp sent!`);
  };

  const approveSession = (id) => {
    setState((prev) => ({
      ...prev,
      sessions: prev.sessions.map((s) => (s.id === id ? { ...s, status: 'Confirmed' } : s)),
    }));
    onShowToast('Session confirmed!');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Add Trainer */}
        <form onSubmit={handleAddTrainer} className="glass-card rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5D061] flex items-center gap-1.5">
            <Plus className="h-4 w-4" /> Add New Trainer / Staff
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Trainer Name"
              value={trForm.name}
              onChange={(e) => setTrForm({ ...trForm, name: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              placeholder="Specialty (e.g. HIIT)"
              value={trForm.specialty}
              onChange={(e) => setTrForm({ ...trForm, specialty: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={trForm.phone}
              onChange={(e) => setTrForm({ ...trForm, phone: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
            <input
              type="number"
              placeholder="Monthly Salary (₹)"
              value={trForm.salary}
              onChange={(e) => setTrForm({ ...trForm, salary: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
          </div>
          <button type="submit" className="gold-gradient w-full rounded-xl py-2 text-xs font-extrabold text-black">
            Add Trainer
          </button>
        </form>

        {/* Schedule PT Session */}
        <form onSubmit={handleBookSession} className="glass-card rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <CalendarCheck className="h-4 w-4 text-[#F5D061]" /> Schedule PT Session
          </h3>
          <select
            value={sesForm.memberName}
            onChange={(e) => setSesForm({ ...sesForm, memberName: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          >
            {state.members.map((m) => (
              <option key={m.id} value={m.name}>{m.name} ({m.id})</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={sesForm.trainerName}
              onChange={(e) => setSesForm({ ...sesForm, trainerName: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            >
              {state.trainers.map((t) => (
                <option key={t.id} value={t.name}>{t.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Time Slot (e.g. 06:00 PM)"
              value={sesForm.slot}
              onChange={(e) => setSesForm({ ...sesForm, slot: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
            />
          </div>
          <button type="submit" className="w-full rounded-xl bg-[#25D366] py-2 text-xs font-extrabold text-black">
            <MessageCircle className="inline h-3.5 w-3.5 mr-1" /> Book & Confirm on WhatsApp
          </button>
        </form>
      </div>

      {/* Trainers Roster */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {state.trainers.map((t) => (
          <div key={t.id} className="glass-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="gold-gradient flex h-9 w-9 items-center justify-center rounded-xl text-black font-black text-xs">
                <Dumbbell className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{t.name}</h4>
                <p className="text-[11px] text-[#F5D061]">{t.specialty}</p>
              </div>
            </div>
            <p className="text-xs text-zinc-400">{t.phone} • Salary: ₹{Number(t.salary).toLocaleString('en-IN')}/mo</p>
          </div>
        ))}
      </div>

      {/* Scheduled Sessions */}
      <div className="glass-card rounded-2xl p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2.5">PT Sessions & Requests</h3>
        <div className="space-y-2">
          {state.sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 text-xs">
              <div>
                <p className="font-bold text-white">{s.memberName} → {s.trainerName}</p>
                <p className="text-[10px] text-zinc-400">{s.date} • {s.slot}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${s.status === 'Confirmed' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}`}>
                  {s.status}
                </span>
                {s.status !== 'Confirmed' && (
                  <button onClick={() => approveSession(s.id)} className="rounded-lg bg-emerald-500/20 p-1.5 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
