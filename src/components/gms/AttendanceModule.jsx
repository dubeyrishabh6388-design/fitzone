import React, { useState } from 'react';
import { QrCode, CheckCircle2, Search, Clock } from 'lucide-react';

export default function AttendanceModule({ state, setState, onShowToast }) {
  const [query, setQuery] = useState('');

  const markCheckIn = (member, method = 'Reception') => {
    const timeIn = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const entry = {
      id: `ATT-${Date.now()}`,
      memberId: member.id,
      memberName: member.name,
      date: new Date().toISOString().slice(0, 10),
      timeIn,
      method,
    };

    setState((prev) => ({
      ...prev,
      attendance: [entry, ...prev.attendance],
      members: prev.members.map((m) =>
        m.id === member.id ? { ...m, checkIns: (m.checkIns || 0) + 1 } : m
      ),
    }));

    if (member.status === 'Expired' || member.dues > 0) {
      onShowToast(`Checked in ${member.name} — Alert: ${member.status}${member.dues > 0 ? `, Dues ₹${member.dues}` : ''}`);
    } else {
      onShowToast(`Check-in recorded for ${member.name} at ${timeIn}`);
    }
  };

  const handleQuickScan = (e) => {
    e.preventDefault();
    const found = state.members.find(
      (m) =>
        m.id.toLowerCase() === query.trim().toLowerCase() ||
        m.name.toLowerCase().includes(query.trim().toLowerCase()) ||
        m.phone.includes(query.trim())
    );
    if (!found) {
      onShowToast('Member not found! Check ID or name.');
      return;
    }
    markCheckIn(found, 'QR Scan');
    setQuery('');
  };

  return (
    <div className="space-y-4">
      {/* Quick QR / ID Check-In Desk */}
      <form onSubmit={handleQuickScan} className="glass-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <QrCode className="h-4 w-4 text-[#F5D061]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Live Attendance & QR Check-In Desk</h3>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Scan QR or enter Member ID (e.g. FZ-1001) or Name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/60 pl-9 pr-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
          <button type="submit" className="gold-gradient rounded-xl px-4 py-2 text-xs font-extrabold text-black">
            Check In
          </button>
        </div>

        {/* Quick Tap Members */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {state.members.slice(0, 5).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => markCheckIn(m, 'Reception')}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 hover:border-[#D4AF37]/50"
            >
              + {m.name}
            </button>
          ))}
        </div>
      </form>

      {/* Attendance Log */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#F5D061]" /> Today's Attendance Log ({state.attendance.length})
          </h3>
        </div>
        <div className="space-y-2">
          {state.attendance.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <p className="font-bold text-white">{a.memberName} <span className="text-[10px] text-zinc-400">({a.memberId})</span></p>
                  <p className="text-[10px] text-zinc-400">{a.date} • {a.method}</p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-[#F5D061]">{a.timeIn}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
