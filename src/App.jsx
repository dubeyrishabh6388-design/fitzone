import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Users, Package, QrCode, IndianRupee, Dumbbell,
  UserPlus, Sparkles, MessageCircle, Shield, RotateCcw
} from 'lucide-react';
import { DEFAULT_GYM_STATE, loadGymState, saveGymState } from './data/gymStore';
import OverviewModule from './components/gms/OverviewModule';
import MembersModule from './components/gms/MembersModule';
import PlansModule from './components/gms/PlansModule';
import AttendanceModule from './components/gms/AttendanceModule';
import BillingModule from './components/gms/BillingModule';
import TrainersModule from './components/gms/TrainersModule';
import EnquiriesAndStoreModule from './components/gms/EnquiriesAndStoreModule';
import AIAndWhatsAppView from './components/AIAndWhatsAppView';

const NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'attendance', label: 'Attendance', icon: QrCode },
  { id: 'billing', label: 'Billing & Accounts', icon: IndianRupee },
  { id: 'plans', label: 'Plans & Packages', icon: Package },
  { id: 'trainers', label: 'Trainers & PT', icon: Dumbbell },
  { id: 'enquiries', label: 'Leads & Store', icon: UserPlus },
  { id: 'ai', label: 'AI Assistant', icon: Sparkles },
  { id: 'whatsapp', label: 'WhatsApp AI Bot', icon: MessageCircle },
];

export default function App() {
  const [state, setState] = useState(() => loadGymState());
  const [activeModule, setActiveModule] = useState('overview');
  const [staffRole, setStaffRole] = useState('Owner');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveGymState(state);
  }, [state]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleResetData = () => {
    setState(DEFAULT_GYM_STATE);
    showToast('Gym data reset to default demo state');
  };

  const currentNav = NAV_ITEMS.find((n) => n.id === activeModule) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#060608] text-white flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 border-r border-white/10 bg-[#0A0A0D] p-4">
        <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
          <div className="gold-gradient flex h-9 w-9 items-center justify-center rounded-xl text-black shadow-md">
            <Dumbbell className="h-5 w-5 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-base font-black tracking-wide text-white leading-none">
              FIT<span className="text-[#F5D061]">ZONE</span>
            </h1>
            <p className="text-[10px] font-semibold tracking-widest text-zinc-400">MANAGEMENT OS</p>
          </div>
        </div>

        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  active
                    ? 'gold-gradient text-black font-extrabold shadow-md'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-3 border-t border-white/10 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
            <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5 text-[#F5D061]" /> Role</span>
            <select
              value={staffRole}
              onChange={(e) => setStaffRole(e.target.value)}
              className="rounded-lg border border-white/10 bg-black px-2 py-1 text-[11px] font-semibold text-[#F5D061]"
            >
              <option>Owner</option>
              <option>Manager</option>
              <option>Front-Desk</option>
              <option>Trainer</option>
            </select>
          </div>
          <button
            onClick={handleResetData}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-1.5 text-[11px] text-zinc-400 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" /> Reset Data
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A0A0D]/95 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="md:hidden gold-gradient flex h-8 w-8 items-center justify-center rounded-xl text-black">
                <Dumbbell className="h-4 w-4 stroke-[2.5]" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-white leading-tight">
                  {currentNav.label}
                </h2>
                <p className="text-[10px] text-zinc-400">
                  {state.gymProfile.name} • {state.gymProfile.address} • {staffRole}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={staffRole}
                onChange={(e) => setStaffRole(e.target.value)}
                className="md:hidden rounded-xl border border-[#D4AF37]/30 bg-black px-2 py-1 text-[11px] font-semibold text-[#F5D061]"
              >
                <option>Owner</option>
                <option>Manager</option>
                <option>Front-Desk</option>
                <option>Trainer</option>
              </select>
              <button
                onClick={() => setActiveModule('whatsapp')}
                className="flex items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-3 py-1.5 text-[11px] font-bold text-[#25D366]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WA Bot
              </button>
            </div>
          </div>

          {/* Mobile Horizontal Module Pills */}
          <div className="mt-2.5 flex md:hidden gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold shrink-0 transition ${
                    active ? 'gold-gradient text-black font-bold' : 'bg-white/5 text-zinc-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed top-20 right-4 z-50 max-w-sm rounded-2xl border border-[#D4AF37]/50 bg-[#18150C]/95 px-4 py-2.5 text-xs font-semibold text-[#F5D061] shadow-2xl backdrop-blur-md">
            {toast}
          </div>
        )}

        {/* Active Module Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto pb-20 md:pb-8">
          {activeModule === 'overview' && (
            <OverviewModule state={state} onNavigate={setActiveModule} onShowToast={showToast} />
          )}
          {activeModule === 'members' && (
            <MembersModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'plans' && (
            <PlansModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'attendance' && (
            <AttendanceModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'billing' && (
            <BillingModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'trainers' && (
            <TrainersModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'enquiries' && (
            <EnquiriesAndStoreModule state={state} setState={setState} onShowToast={showToast} />
          )}
          {activeModule === 'ai' && (
            <AIAndWhatsAppView initialTab="ai" onShowToast={showToast} />
          )}
          {activeModule === 'whatsapp' && (
            <AIAndWhatsAppView initialTab="whatsapp" onShowToast={showToast} />
          )}
        </main>
      </div>
    </div>
  );
}
