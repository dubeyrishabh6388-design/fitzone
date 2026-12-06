import React from 'react';
import {
  Users, IndianRupee, UserCheck, AlertTriangle, TrendingUp,
  UserPlus, QrCode, CreditCard, MessageCircle, Wallet
} from 'lucide-react';
import { triggerWhatsAppAutomation } from '../../utils/whatsapp';

export default function OverviewModule({ state, onNavigate, onShowToast }) {
  const totalMembers = state.members.length;
  const activeMembers = state.members.filter((m) => m.status === 'Active').length;
  const expiringMembers = state.members.filter((m) => m.status === 'Expiring Soon' || m.status === 'Expired');
  const paidRevenue = state.payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingDues = state.members.reduce((sum, m) => sum + Number(m.dues || 0), 0);
  const totalExpenses = state.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const netProfit = paidRevenue - totalExpenses;
  const todayCheckIns = state.attendance.length;

  const handleBulkExpiryAlert = async () => {
    if (expiringMembers.length === 0) {
      onShowToast('No expiring or expired members right now!');
      return;
    }
    const first = expiringMembers[0];
    await triggerWhatsAppAutomation({
      to: first.phone,
      name: first.name,
      type: 'Bulk Expiry Reminder',
      message: `Hi ${first.name}, your FitZone ${first.planName} membership (${first.expiryDate}) needs renewal. Reply RENEW to continue your fitness streak! 💪`,
      openLink: true,
    });
    onShowToast(`WhatsApp reminder triggered for ${expiringMembers.length} expiring/expired members!`);
  };

  return (
    <div className="space-y-4">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Total Members</span>
            <Users className="h-4 w-4 text-[#F5D061]" />
          </div>
          <p className="mt-2 text-2xl font-black text-white">{totalMembers}</p>
          <p className="mt-1 text-[11px] text-emerald-400">{activeMembers} Active • {expiringMembers.length} Attention</p>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Revenue Collected</span>
            <IndianRupee className="h-4 w-4 text-[#F5D061]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#F5D061]">₹{paidRevenue.toLocaleString('en-IN')}</p>
          <p className="mt-1 text-[11px] text-amber-400">₹{pendingDues.toLocaleString('en-IN')} Pending Dues</p>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Today Check-ins</span>
            <UserCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-black text-white">{todayCheckIns}</p>
          <p className="mt-1 text-[11px] text-zinc-400">QR & Reception Logs</p>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="text-xs font-medium">Net Balance</span>
            <Wallet className="h-4 w-4 text-[#F5D061]" />
          </div>
          <p className={`mt-2 text-2xl font-black ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            ₹{netProfit.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-[11px] text-zinc-400">Expenses: ₹{totalExpenses.toLocaleString('en-IN')}</p>
        </div>
      </div>

      {/* Quick Management Actions */}
      <div className="glass-card rounded-2xl p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            onClick={() => onNavigate('members')}
            className="gold-gradient flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs font-extrabold text-black active:scale-95 transition"
          >
            <UserPlus className="h-4 w-4" /> Manage Members
          </button>
          <button
            onClick={() => onNavigate('attendance')}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 py-2.5 px-3 text-xs font-bold text-[#F5D061] hover:bg-[#D4AF37]/20"
          >
            <QrCode className="h-4 w-4" /> Mark Attendance
          </button>
          <button
            onClick={() => onNavigate('billing')}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-xs font-bold text-white hover:bg-white/10"
          >
            <CreditCard className="h-4 w-4 text-[#F5D061]" /> Collect Fee / Bill
          </button>
          <button
            onClick={handleBulkExpiryAlert}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 py-2.5 px-3 text-xs font-bold text-[#25D366] hover:bg-[#25D366]/25"
          >
            <MessageCircle className="h-4 w-4" /> WA Expiry Alerts
          </button>
        </div>
      </div>

      {/* Two-Column Operational Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Expiring / Dues Attention */}
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Renewals & Dues Attention</h3>
            </div>
            <button onClick={() => onNavigate('members')} className="text-[11px] font-semibold text-[#F5D061] hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-2">
            {expiringMembers.length === 0 ? (
              <p className="text-xs text-zinc-400">All memberships are up to date!</p>
            ) : (
              expiringMembers.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3">
                  <div>
                    <p className="text-xs font-bold text-white">{m.name} <span className="text-[10px] text-zinc-400">({m.id})</span></p>
                    <p className="text-[11px] text-zinc-400">
                      {m.planName} • Exp: {m.expiryDate} {m.dues > 0 ? `• Due: ₹${m.dues}` : ''}
                    </p>
                  </div>
                  <button
                    onClick={async () => {
                      await triggerWhatsAppAutomation({
                        to: m.phone,
                        name: m.name,
                        type: 'Renewal Reminder',
                        message: `Hi ${m.name}, your FitZone ${m.planName} plan expires on ${m.expiryDate}. ${m.dues > 0 ? `Pending dues: ₹${m.dues}. ` : ''}Renew today! 💪`,
                        openLink: true,
                      });
                      onShowToast(`WhatsApp sent to ${m.name}`);
                    }}
                    className="rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#25D366]"
                  >
                    Remind
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Enquiries & Activity */}
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#F5D061]" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Active Leads & Enquiries</h3>
            </div>
            <button onClick={() => onNavigate('enquiries')} className="text-[11px] font-semibold text-[#F5D061] hover:underline">
              Open Pipeline
            </button>
          </div>
          <div className="space-y-2">
            {state.enquiries.slice(0, 4).map((enq) => (
              <div key={enq.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3">
                <div>
                  <p className="text-xs font-bold text-white">{enq.name}</p>
                  <p className="text-[11px] text-zinc-400">{enq.goal} • {enq.slot} • via {enq.source}</p>
                </div>
                <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#F5D061]">
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
