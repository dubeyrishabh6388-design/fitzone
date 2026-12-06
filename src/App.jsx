import React, { useState } from 'react';
import { Home, User, Sparkles, LayoutDashboard, MessageCircle, Dumbbell } from 'lucide-react';
import PublicHomeView from './components/PublicHomeView';
import MemberDashboardView from './components/MemberDashboardView';
import AdminDashboardView from './components/AdminDashboardView';
import AIAndWhatsAppView from './components/AIAndWhatsAppView';
import { GYM_INFO } from './data/fitzoneData';
import { buildWhatsAppUrl } from './utils/whatsapp';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  return (
    <div className="min-h-screen bg-[#050507] flex justify-center">
      {/* Mobile App Shell */}
      <div className="relative flex w-full max-w-[430px] flex-col bg-[#0A0A0C] min-h-screen sm:border-x sm:border-white/10 shadow-2xl">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0A0A0C]/90 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="gold-gradient flex h-8 w-8 items-center justify-center rounded-xl text-black shadow-md">
              <Dumbbell className="h-4 w-4 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-wide text-white leading-none">
                FIT<span className="text-[#F5D061]">ZONE</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-widest text-zinc-400">STRONGER TOGETHER</p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(GYM_INFO.whatsapp, 'Hi FitZone! I need assistance.')}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 px-3 py-1 text-[11px] font-bold text-[#25D366] hover:bg-[#25D366]/25 transition"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
          </a>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed top-16 left-1/2 z-50 -translate-x-1/2 w-[90%] max-w-[390px] rounded-2xl border border-[#D4AF37]/50 bg-[#18150C]/95 px-4 py-2.5 text-center text-xs font-semibold text-[#F5D061] shadow-2xl backdrop-blur-md">
            {toast}
          </div>
        )}

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-20">
          {activeTab === 'home' && (
            <PublicHomeView
              onOpenAI={() => setActiveTab('ai')}
              onSwitchMode={(tab) => setActiveTab(tab)}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'member' && (
            <MemberDashboardView
              onOpenAI={() => setActiveTab('ai')}
              onShowToast={showToast}
            />
          )}
          {activeTab === 'ai' && (
            <AIAndWhatsAppView initialTab="ai" onShowToast={showToast} />
          )}
          {activeTab === 'admin' && (
            <AdminDashboardView onShowToast={showToast} />
          )}
          {activeTab === 'whatsapp' && (
            <AIAndWhatsAppView initialTab="whatsapp" onShowToast={showToast} />
          )}
        </main>

        {/* Bottom Mobile Navigation */}
        <nav className="fixed bottom-0 z-30 w-full max-w-[430px] border-t border-white/10 bg-[#0D0D11]/95 px-2 py-2 backdrop-blur-lg">
          <div className="grid grid-cols-5 items-center text-center">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold transition ${
                activeTab === 'home' ? 'text-[#F5D061]' : 'text-zinc-500'
              }`}
            >
              <Home className="h-5 w-5" />
              Home
            </button>

            <button
              onClick={() => setActiveTab('member')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold transition ${
                activeTab === 'member' ? 'text-[#F5D061]' : 'text-zinc-500'
              }`}
            >
              <User className="h-5 w-5" />
              Member
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className="flex flex-col items-center -mt-5"
            >
              <div
                className={`gold-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-black shadow-lg shadow-[#D4AF37]/30 transition ${
                  activeTab === 'ai' ? 'scale-105 ring-2 ring-[#F5D061]/60' : ''
                }`}
              >
                <Sparkles className="h-5 w-5 stroke-[2.5]" />
              </div>
              <span className={`mt-1 text-[10px] font-bold ${activeTab === 'ai' ? 'text-[#F5D061]' : 'text-zinc-400'}`}>
                AI Coach
              </span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold transition ${
                activeTab === 'admin' ? 'text-[#F5D061]' : 'text-zinc-500'
              }`}
            >
              <LayoutDashboard className="h-5 w-5" />
              Admin
            </button>

            <button
              onClick={() => setActiveTab('whatsapp')}
              className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-semibold transition ${
                activeTab === 'whatsapp' ? 'text-[#25D366]' : 'text-zinc-500'
              }`}
            >
              <MessageCircle className="h-5 w-5" />
              WA Bot
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
