import React, { useState } from 'react';
import {
  Users, IndianRupee, UserCheck, Search, Plus, MessageCircle, Shield, TrendingUp, CheckCircle
} from 'lucide-react';
import { ADMIN_STATS, INITIAL_MEMBERS_LIST } from '../data/fitzoneData';
import { triggerWhatsAppAutomation } from '../utils/whatsapp';

const ROLES = ['Owner', 'Manager', 'Trainer', 'Front-Desk'];

export default function AdminDashboardView({ onShowToast }) {
  const [role, setRole] = useState('Owner');
  const [members, setMembers] = useState(INITIAL_MEMBERS_LIST);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', phone: '', plan: 'Monthly' });
  const [todayCheckins, setTodayCheckins] = useState(ADMIN_STATS.todayAttendance);

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.phone.includes(search)
  );

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.phone) {
      onShowToast('Name and phone are required');
      return;
    }
    const id = `FZ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const entry = {
      id,
      name: newMember.name,
      phone: newMember.phone,
      plan: newMember.plan,
      expiry: '06 Jan 2027',
      status: 'Active',
      dues: 0,
    };
    setMembers((prev) => [entry, ...prev]);
    setShowAdd(false);
    setNewMember({ name: '', phone: '', plan: 'Monthly' });

    await triggerWhatsAppAutomation({
      to: entry.phone,
      name: entry.name,
      type: 'Welcome Message',
      message: `🎉 Welcome to *FitZone*, ${entry.name}!\nYour Member ID is *${entry.id}* (${entry.plan}).\nOpen your FitZone app for QR Check-in & AI Coach!`,
    });
    onShowToast(`Added ${entry.name} & sent WhatsApp welcome!`);
  };

  const handleSendWhatsAppReminder = async (m) => {
    const msg =
      m.dues > 0
        ? `Hi ${m.name}, friendly reminder from *FitZone*: Your ${m.plan} plan has pending dues of ₹${m.dues}. Renew today to keep your streak alive! 💪`
        : `Hi ${m.name}, your *FitZone* ${m.plan} membership expires on ${m.expiry}. Reply RENEW to extend with exclusive member discount! 🔥`;

    await triggerWhatsAppAutomation({
      to: m.phone,
      name: m.name,
      type: m.dues > 0 ? 'Dues Reminder' : 'Expiry Reminder',
      message: msg,
      openLink: true,
    });
    onShowToast(`WhatsApp reminder sent to ${m.name}`);
  };

  const handleMarkAttendance = (m) => {
    setTodayCheckins((c) => c + 1);
    onShowToast(`Marked present: ${m.name} (${m.id})`);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Role Header */}
      <div className="glass-card flex items-center justify-between rounded-2xl p-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-[#F5D061]" />
          <div>
            <p className="text-xs font-bold text-white">Admin Control Panel</p>
            <p className="text-[10px] text-zinc-400">Role-based access active</p>
          </div>
        </div>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="rounded-xl border border-[#D4AF37]/40 bg-black px-2.5 py-1 text-xs font-semibold text-[#F5D061] focus:outline-none"
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="glass-card rounded-2xl p-3">
          <div className="flex items-center justify-between text-zinc-400">
            <Users className="h-3.5 w-3.5 text-[#F5D061]" />
            <span className="text-[10px] font-bold text-emerald-400">{ADMIN_STATS.membersGrowth}</span>
          </div>
          <p className="mt-2 text-base font-extrabold text-white">{ADMIN_STATS.totalMembers.toLocaleString('en-IN')}</p>
          <p className="text-[10px] text-zinc-400">Total Members</p>
        </div>

        <div className="glass-card rounded-2xl p-3">
          <div className="flex items-center justify-between text-zinc-400">
            <IndianRupee className="h-3.5 w-3.5 text-[#F5D061]" />
            <span className="text-[10px] font-bold text-emerald-400">{ADMIN_STATS.revenueGrowth}</span>
          </div>
          <p className="mt-2 text-base font-extrabold text-white">
            {role === 'Trainer' || role === 'Front-Desk' ? 'Restricted' : ADMIN_STATS.monthlyRevenue}
          </p>
          <p className="text-[10px] text-zinc-400">Monthly Rev</p>
        </div>

        <div className="glass-card rounded-2xl p-3">
          <div className="flex items-center justify-between text-zinc-400">
            <UserCheck className="h-3.5 w-3.5 text-[#F5D061]" />
            <span className="text-[10px] font-bold text-emerald-400">{ADMIN_STATS.attendanceGrowth}</span>
          </div>
          <p className="mt-2 text-base font-extrabold text-white">{todayCheckins}</p>
          <p className="text-[10px] text-zinc-400">Today Check-in</p>
        </div>
      </div>

      {/* Revenue & Membership Donut */}
      {role === 'Owner' || role === 'Manager' ? (
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-[#F5D061]" />
              <h3 className="text-xs font-bold text-white">Revenue Overview (Jan – Jun)</h3>
            </div>
            <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold text-[#F5D061]">
              {ADMIN_STATS.activeMembershipPct}% Active
            </span>
          </div>
          <div className="flex items-end gap-2 h-24 pt-2">
            {ADMIN_STATS.revenueSeries.map((item) => {
              const pct = Math.round((item.amount / 260000) * 100);
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-md gold-gradient" style={{ height: `${pct}%` }} />
                  <span className="text-[10px] text-zinc-400">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Member Management */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white">Member Management</h3>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="gold-gradient flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-bold text-black"
          >
            <Plus className="h-3.5 w-3.5" /> Add Member
          </button>
        </div>

        {showAdd && (
          <form onSubmit={handleAddMember} className="space-y-2 rounded-xl bg-black/50 p-3 border border-[#D4AF37]/30">
            <input
              type="text"
              placeholder="Member Name"
              value={newMember.name}
              onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-xs text-white"
            />
            <input
              type="tel"
              placeholder="WhatsApp Phone"
              value={newMember.phone}
              onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-xs text-white"
            />
            <select
              value={newMember.plan}
              onChange={(e) => setNewMember({ ...newMember, plan: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-2 text-xs text-white"
            >
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Half-Yearly</option>
              <option>Yearly Elite</option>
            </select>
            <button type="submit" className="gold-gradient w-full rounded-lg py-2 text-xs font-bold text-black">
              Save & Send WhatsApp Welcome
            </button>
          </form>
        )}

        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search by name, ID, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-black/50 pl-8 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          {filteredMembers.map((m) => (
            <div key={m.id} className="rounded-xl bg-white/5 p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{m.name}</p>
                  <p className="text-[10px] text-zinc-400">{m.id} • {m.plan} • Exp: {m.expiry}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    m.status === 'Active'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {m.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleMarkAttendance(m)}
                  className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-white/10 py-1.5 text-[11px] font-semibold text-white hover:bg-white/15"
                >
                  <CheckCircle className="h-3 w-3 text-emerald-400" /> Check-in
                </button>
                <button
                  onClick={() => handleSendWhatsAppReminder(m)}
                  className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 py-1.5 text-[11px] font-semibold text-[#25D366] hover:bg-[#25D366]/25"
                >
                  <MessageCircle className="h-3 w-3" /> {m.dues > 0 ? `Remind ₹${m.dues}` : 'WhatsApp Alert'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
