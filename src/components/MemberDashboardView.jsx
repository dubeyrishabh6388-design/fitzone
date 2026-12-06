import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Crown, QrCode, Dumbbell, CalendarCheck, TrendingDown, CreditCard, Bell,
  CheckCircle2, Circle, MessageCircle, Plus, Sparkles
} from 'lucide-react';
import {
  INITIAL_MEMBER, INITIAL_WORKOUT_PLAN, INITIAL_DIET_PLAN,
  INITIAL_PROGRESS, INITIAL_PAYMENTS, TRAINERS, MEMBERSHIP_PLANS
} from '../data/fitzoneData';
import { triggerWhatsAppAutomation } from '../utils/whatsapp';

const SUB_TABS = [
  { id: 'overview', label: 'Overview', icon: Crown },
  { id: 'qr', label: 'QR Pass', icon: QrCode },
  { id: 'plans', label: 'Workout/Diet', icon: Dumbbell },
  { id: 'book', label: 'Trainers', icon: CalendarCheck },
  { id: 'progress', label: 'Progress', icon: TrendingDown },
  { id: 'payments', label: 'Payments', icon: CreditCard },
];

export default function MemberDashboardView({ onOpenAI, onShowToast }) {
  const [subTab, setSubTab] = useState('overview');
  const [member, setMember] = useState(INITIAL_MEMBER);
  const [workouts, setWorkouts] = useState(INITIAL_WORKOUT_PLAN);
  const [diets, setDiets] = useState(INITIAL_DIET_PLAN);
  const [progressList, setProgressList] = useState(INITIAL_PROGRESS);
  const [newWeight, setNewWeight] = useState('');
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [bookings, setBookings] = useState([
    { id: 'bk-1', trainer: 'Vikram Rathore', slot: '05:30 PM', date: 'Tomorrow', status: 'Confirmed' },
  ]);
  const [attendanceHistory, setAttendanceHistory] = useState([
    { date: 'Today, 06:45 AM', method: 'QR Check-in', status: 'Verified' },
    { date: 'Yesterday, 06:50 AM', method: 'QR Check-in', status: 'Verified' },
    { date: '04 Dec, 07:10 AM', method: 'QR Check-in', status: 'Verified' },
  ]);

  const toggleWorkout = (id) => {
    setWorkouts((prev) => prev.map((w) => (w.id === id ? { ...w, done: !w.done } : w)));
  };

  const toggleDiet = (id) => {
    setDiets((prev) => prev.map((d) => (d.id === id ? { ...d, done: !d.done } : d)));
  };

  const handleQRCheckIn = () => {
    setMember((m) => ({ ...m, checkIns: m.checkIns + 1 }));
    setAttendanceHistory((prev) => [
      { date: `Just now (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`, method: 'QR Check-in', status: 'Verified' },
      ...prev,
    ]);
    onShowToast('QR Attendance Marked! Total Check-ins updated.');
  };

  const handleBookTrainer = async (trainer, slot) => {
    const newBooking = {
      id: `bk-${Date.now()}`,
      trainer: trainer.name,
      slot,
      date: 'Tomorrow',
      status: 'Confirmed',
    };
    setBookings((prev) => [newBooking, ...prev]);

    const msg = `🏋️‍♂️ *FitZone Trainer Session Confirmed!*\n\nMember: ${member.name} (${member.id})\nTrainer: ${trainer.name}\nSlot: Tomorrow at ${slot}\n\nSee you on the floor!`;
    await triggerWhatsAppAutomation({
      to: member.phone,
      name: member.name,
      type: 'Trainer Booking',
      message: msg,
    });
    onShowToast(`Booked ${trainer.name} at ${slot}! WhatsApp alert sent.`);
  };

  const handleLogWeight = (e) => {
    e.preventDefault();
    const w = parseFloat(newWeight);
    if (!w || w < 30 || w > 250) {
      onShowToast('Enter a valid weight (30 - 250 kg)');
      return;
    }
    const lost = (member.startWeight - w).toFixed(1);
    setProgressList((prev) => [...prev, { month: 'Now', weight: w, bodyFat: 16.5 }]);
    setMember((m) => ({ ...m, currentWeight: w, progressKg: `${lost} kg` }));
    setNewWeight('');
    onShowToast('Weight logged & progress chart updated!');
  };

  const handleRenewPlan = async (plan) => {
    const inv = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
    setPayments((prev) => [
      { id: inv, date: 'Today', plan: `${plan.name} Renewal`, amount: `₹${plan.price.toLocaleString('en-IN')}`, method: 'UPI / Online', status: 'Paid' },
      ...prev,
    ]);
    await triggerWhatsAppAutomation({
      to: member.phone,
      name: member.name,
      type: 'Payment Receipt',
      message: `✅ *FitZone Payment Receipt (${inv})*\n\nHi ${member.name}, we received ₹${plan.price.toLocaleString('en-IN')} for *${plan.name}*. Thank you for staying Stronger Together!`,
    });
    onShowToast(`Renewed ${plan.name}! Receipt ${inv} sent on WhatsApp.`);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Member Identity Card */}
      <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#1C1709] via-[#111115] to-[#09090B] p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="gold-gradient flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-black text-black">
              RS
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-extrabold text-white">{member.name}</h2>
                <Crown className="h-3.5 w-3.5 text-[#F5D061]" />
              </div>
              <p className="text-[11px] text-[#F5D061]">{member.tier} • {member.id}</p>
            </div>
          </div>
          <button
            onClick={onOpenAI}
            className="flex items-center gap-1 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#F5D061]"
          >
            <Sparkles className="h-3.5 w-3.5" /> AI Coach
          </button>
        </div>

        <div className="mt-4 rounded-2xl bg-black/50 border border-white/10 p-3 text-center">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">Membership Validity</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#F5D061]">{member.validity}</p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/5 p-2">
            <p className="text-sm font-extrabold text-white">{member.checkIns}</p>
            <p className="text-[10px] text-zinc-400">Check-ins</p>
          </div>
          <div className="rounded-xl bg-white/5 p-2">
            <p className="text-sm font-extrabold text-emerald-400">{member.progressKg}</p>
            <p className="text-[10px] text-zinc-400">Lost</p>
          </div>
          <div className="rounded-xl bg-white/5 p-2">
            <p className="text-sm font-extrabold text-[#F5D061]">{member.currentWeight} kg</p>
            <p className="text-[10px] text-zinc-400">Current</p>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Sub-Navigation */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {SUB_TABS.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shrink-0 transition ${
                active
                  ? 'gold-gradient text-black shadow-md'
                  : 'glass-card text-zinc-300 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {subTab === 'overview' && (
        <div className="space-y-3">
          {/* Smart Notifications */}
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2.5">
              <Bell className="h-4 w-4 text-[#F5D061]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Smart Notifications</h3>
            </div>
            <div className="space-y-2">
              <div className="rounded-xl bg-white/5 p-2.5 text-xs">
                <p className="font-semibold text-[#F5D061]">Trainer Session Tomorrow</p>
                <p className="text-[11px] text-zinc-400">Vikram Rathore at 05:30 PM • WhatsApp reminder active</p>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5 text-xs">
                <p className="font-semibold text-emerald-400">Streak Milestone: 24 Check-ins!</p>
                <p className="text-[11px] text-zinc-400">6 more check-ins to unlock a free protein shake at FitZone Bar.</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setSubTab('qr')}
              className="glass-card flex flex-col items-start rounded-2xl p-3.5 text-left hover:border-[#D4AF37]/50"
            >
              <QrCode className="h-5 w-5 text-[#F5D061] mb-2" />
              <p className="text-xs font-bold text-white">QR Check-in Pass</p>
              <p className="text-[10px] text-zinc-400">Scan at gym reception</p>
            </button>
            <button
              onClick={() => setSubTab('plans')}
              className="glass-card flex flex-col items-start rounded-2xl p-3.5 text-left hover:border-[#D4AF37]/50"
            >
              <Dumbbell className="h-5 w-5 text-[#F5D061] mb-2" />
              <p className="text-xs font-bold text-white">Today's Workout</p>
              <p className="text-[10px] text-zinc-400">
                {workouts.filter((w) => w.done).length}/{workouts.length} exercises done
              </p>
            </button>
          </div>
        </div>
      )}

      {/* QR PASS & ATTENDANCE */}
      {subTab === 'qr' && (
        <div className="space-y-3">
          <div className="glass-card flex flex-col items-center rounded-3xl p-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F5D061]">FitZone Digital Pass</p>
            <div className="mt-4 rounded-2xl bg-white p-3.5 shadow-xl">
              <QRCodeSVG value={`FITZONE:${member.id}:${member.name}`} size={156} />
            </div>
            <p className="mt-3 text-xs font-semibold text-white">{member.id}</p>
            <p className="text-[11px] text-zinc-400">Show this QR at reception scanner</p>
            <button
              onClick={handleQRCheckIn}
              className="gold-gradient mt-4 w-full rounded-xl py-2.5 text-xs font-extrabold text-black active:scale-95 transition"
            >
              Simulate Staff QR Scan (+1 Check-in)
            </button>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-xs font-bold text-white mb-2.5">Attendance History</h3>
            <div className="space-y-2">
              {attendanceHistory.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs">
                  <div>
                    <p className="font-semibold text-white">{item.date}</p>
                    <p className="text-[10px] text-zinc-400">{item.method}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* WORKOUT & DIET */}
      {subTab === 'plans' && (
        <div className="space-y-3">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-white">Assigned Workout Plan</h3>
              <span className="text-[10px] text-[#F5D061]">By Vikram Rathore</span>
            </div>
            <div className="space-y-2">
              {workouts.map((w) => (
                <button
                  key={w.id}
                  onClick={() => toggleWorkout(w.id)}
                  className="flex w-full items-center justify-between rounded-xl bg-white/5 p-2.5 text-left transition hover:bg-white/10"
                >
                  <div className="flex items-center gap-2.5">
                    {w.done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-zinc-500 shrink-0" />
                    )}
                    <div>
                      <p className={`text-xs font-semibold ${w.done ? 'line-through text-zinc-500' : 'text-white'}`}>
                        {w.title}
                      </p>
                      <p className="text-[10px] text-zinc-400">{w.sets}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-white">Daily Diet Chart</h3>
              <span className="text-[10px] text-emerald-400">1,570 kcal</span>
            </div>
            <div className="space-y-2">
              {diets.map((d) => (
                <button
                  key={d.id}
                  onClick={() => toggleDiet(d.id)}
                  className="flex w-full items-center justify-between rounded-xl bg-white/5 p-2.5 text-left"
                >
                  <div className="flex items-center gap-2.5">
                    {d.done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-zinc-500 shrink-0" />
                    )}
                    <div>
                      <p className="text-[11px] font-bold text-[#F5D061]">{d.meal}</p>
                      <p className="text-xs text-zinc-200">{d.items}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-400 shrink-0">{d.calories}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TRAINER BOOKING */}
      {subTab === 'book' && (
        <div className="space-y-3">
          {bookings.length > 0 && (
            <div className="glass-card rounded-2xl p-3.5">
              <h3 className="text-xs font-bold text-[#F5D061] mb-2">Your Upcoming Sessions</h3>
              {bookings.map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs mb-1.5">
                  <div>
                    <p className="font-semibold text-white">{b.trainer}</p>
                    <p className="text-[10px] text-zinc-400">{b.date} • {b.slot}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {TRAINERS.map((tr) => (
            <div key={tr.id} className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="gold-gradient flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold text-black">
                  {tr.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{tr.name}</h4>
                  <p className="text-[11px] text-[#F5D061]">{tr.role}</p>
                  <p className="text-[10px] text-zinc-400">{tr.cert}</p>
                </div>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-wider text-zinc-400">Tap a slot to book + WhatsApp confirm</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {tr.slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleBookTrainer(tr, slot)}
                    className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 py-1.5 text-[11px] font-semibold text-[#F5D061] hover:bg-[#D4AF37] hover:text-black transition"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PROGRESS TRACKER */}
      {subTab === 'progress' && (
        <div className="space-y-3">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xs font-bold text-white">Weight Progress</h3>
                <p className="text-[11px] text-emerald-400">Down {member.progressKg} since {member.joiningDate}</p>
              </div>
              <span className="text-lg font-extrabold text-[#F5D061]">{member.currentWeight} kg</span>
            </div>

            {/* Clean Bar Visualization */}
            <div className="flex items-end justify-between gap-2 h-32 pt-4 pb-1 px-1">
              {progressList.map((pt, i) => {
                const heightPct = Math.max(25, Math.min(100, ((pt.weight - 65) / 25) * 100));
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[9px] text-zinc-300 font-semibold">{pt.weight}</span>
                    <div
                      className="w-full rounded-t-lg gold-gradient transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[10px] text-zinc-400">{pt.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleLogWeight} className="glass-card flex gap-2 rounded-2xl p-3">
            <input
              type="number"
              step="0.1"
              placeholder="Log today's weight (kg)"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              className="flex-1 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="submit"
              className="gold-gradient flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-bold text-black"
            >
              <Plus className="h-3.5 w-3.5" /> Log
            </button>
          </form>
        </div>
      )}

      {/* PAYMENTS & RECEIPTS */}
      {subTab === 'payments' && (
        <div className="space-y-3">
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-xs font-bold text-white mb-2.5">Payment History & Receipts</h3>
            <div className="space-y-2">
              {payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 text-xs">
                  <div>
                    <p className="font-bold text-white">{p.plan}</p>
                    <p className="text-[10px] text-zinc-400">{p.id} • {p.date} • {p.method}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#F5D061]">{p.amount}</p>
                    <span className="text-[10px] text-emerald-400 font-semibold">{p.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-xs font-bold text-white mb-2">Quick Online Renewal</h3>
            <div className="grid grid-cols-2 gap-2">
              {MEMBERSHIP_PLANS.slice(0, 2).map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => handleRenewPlan(plan)}
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-2.5 text-left hover:bg-[#D4AF37]/20 transition"
                >
                  <p className="text-xs font-bold text-white">{plan.name}</p>
                  <p className="text-xs font-extrabold text-[#F5D061]">₹{plan.price.toLocaleString('en-IN')}</p>
                  <p className="mt-1 flex items-center gap-1 text-[10px] text-[#25D366]">
                    <MessageCircle className="h-3 w-3" /> Pay & Get Receipt
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
