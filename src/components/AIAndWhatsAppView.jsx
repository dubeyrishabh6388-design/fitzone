import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, MessageCircle, Bot, Zap, CheckCheck, Share2 } from 'lucide-react';
import { INITIAL_MEMBER } from '../data/fitzoneData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const QUICK_PROMPTS = [
  'Muscle building workout split batao',
  'Indian high-protein diet chart',
  'Fat loss ke liye best routine?',
  'Membership plans aur fees kitni hai?',
];

export default function AIAndWhatsAppView({ initialTab = 'ai', onShowToast }) {
  const [tab, setTab] = useState(initialTab);
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: `Hey ${INITIAL_MEMBER.name}! 💪 Main *FitZone AI* hoon.\nWorkout, Indian diet, fat loss ya membership plans — kuch bhi puchiye!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // WhatsApp Automation state
  const [aiAutoReply, setAiAutoReply] = useState(true);
  const [waLogs, setWaLogs] = useState([]);
  const [simPhone, setSimPhone] = useState('+91 98111 22334');
  const [simName, setSimName] = useState('Rahul Verma');
  const [simMessage, setSimMessage] = useState('Bhai monthly plan ka fees kitna hai aur free trial milega?');
  const [simLoading, setSimLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchWaLogs = async () => {
    try {
      const res = await fetch('/api/whatsapp/logs');
      const data = await res.json();
      setAiAutoReply(data.aiAutoReplyEnabled);
      setWaLogs(data.logs || []);
    } catch {
      // ignore if server offline
    }
  };

  useEffect(() => {
    fetchWaLogs();
  }, [tab]);

  const sendAIMessage = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          context: {
            memberName: INITIAL_MEMBER.name,
            plan: INITIAL_MEMBER.plan,
            goal: INITIAL_MEMBER.goal,
            validity: INITIAL_MEMBER.validity,
          },
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'ai',
          text: data.reply || 'Sorry, please try again!',
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'ai',
          text: '⚠️ AI server connect nahi ho paaya. Make sure `npm run server` is running on port 3001.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAutoReply = async () => {
    const next = !aiAutoReply;
    setAiAutoReply(next);
    try {
      await fetch('/api/whatsapp/toggle-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: next }),
      });
      onShowToast(`WhatsApp AI Auto-Reply ${next ? 'Enabled' : 'Paused'}`);
    } catch {
      onShowToast('Updated locally');
    }
  };

  const handleSimulateWhatsApp = async (e) => {
    e.preventDefault();
    if (!simMessage.trim()) return;
    setSimLoading(true);
    try {
      const res = await fetch('/api/whatsapp/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: simPhone, name: simName, message: simMessage }),
      });
      const data = await res.json();
      if (data.log) {
        setWaLogs((prev) => [data.log, ...prev]);
        onShowToast('AI generated & sent WhatsApp auto-reply!');
      }
    } catch {
      onShowToast('Start backend server (`npm run server`) to test live AI webhook');
    } finally {
      setSimLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-175px)] min-h-[480px]">
      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 mb-3 shrink-0">
        <button
          onClick={() => setTab('ai')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
            tab === 'ai' ? 'gold-gradient text-black' : 'glass-card text-zinc-300'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" /> AI Fitness Coach
        </button>
        <button
          onClick={() => setTab('whatsapp')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
            tab === 'whatsapp'
              ? 'bg-[#25D366] text-black'
              : 'glass-card text-[#25D366]'
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" /> WhatsApp AI Bot
        </button>
      </div>

      {tab === 'ai' ? (
        <>
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'gold-gradient text-black font-semibold rounded-br-sm'
                      : 'glass-card text-zinc-100 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
                {m.sender === 'ai' && (
                  <div className="mt-1 flex items-center gap-3 px-1">
                    {m.provider && (
                      <span className="text-[9px] text-zinc-500">via {m.provider}</span>
                    )}
                    <a
                      href={buildWhatsAppUrl(INITIAL_MEMBER.phone, m.text)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-[10px] font-semibold text-[#25D366] hover:underline"
                    >
                      <Share2 className="h-2.5 w-2.5" /> Save to WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="glass-card inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs text-[#F5D061]">
                <Bot className="h-3.5 w-3.5 animate-pulse" /> FitZone AI is thinking...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-2 shrink-0">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                onClick={() => sendAIMessage(q)}
                className="shrink-0 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold text-[#F5D061] hover:bg-[#D4AF37]/20"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendAIMessage();
            }}
            className="flex gap-2 pt-1 shrink-0"
          >
            <input
              type="text"
              placeholder="Ask workout, diet, or gym query..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 rounded-xl border border-white/15 bg-black/70 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="gold-gradient flex h-10 w-10 items-center justify-center rounded-xl text-black shadow-lg active:scale-95 transition"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pb-4">
          {/* AI Auto-Responder Toggle */}
          <div className="glass-card flex items-center justify-between rounded-2xl p-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">AI WhatsApp Auto-Reply</p>
                <p className="text-[10px] text-zinc-400">24/7 instant replies to enquiries</p>
              </div>
            </div>
            <button
              onClick={handleToggleAutoReply}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                aiAutoReply ? 'bg-[#25D366] text-black' : 'bg-zinc-800 text-zinc-400'
              }`}
            >
              {aiAutoReply ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Test Incoming WhatsApp AI Reply */}
          <form onSubmit={handleSimulateWhatsApp} className="glass-card rounded-2xl p-3.5 space-y-2.5">
            <p className="text-xs font-bold text-white">Test AI-Based WhatsApp Response</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={simName}
                onChange={(e) => setSimName(e.target.value)}
                placeholder="Lead Name"
                className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                value={simPhone}
                onChange={(e) => setSimPhone(e.target.value)}
                placeholder="WhatsApp No."
                className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <textarea
              rows={2}
              value={simMessage}
              onChange={(e) => setSimMessage(e.target.value)}
              placeholder="Incoming WhatsApp message..."
              className="w-full rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white"
            />
            <button
              type="submit"
              disabled={simLoading}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2 text-xs font-extrabold text-black active:scale-95 transition"
            >
              <Bot className="h-4 w-4" />
              {simLoading ? 'Generating AI Reply...' : 'Simulate Incoming WhatsApp & AI Reply'}
            </button>
          </form>

          {/* Automation Logs */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-zinc-300 px-1">Recent WhatsApp AI & Alert Logs</h3>
            {waLogs.map((log) => (
              <div key={log.id} className="glass-card rounded-2xl p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">
                    {log.name} <span className="text-[10px] font-normal text-zinc-400">({log.from || log.to})</span>
                  </span>
                  <span className="rounded-full bg-[#25D366]/15 px-2 py-0.5 text-[10px] font-semibold text-[#25D366]">
                    {log.type}
                  </span>
                </div>
                {log.incomingMessage && (
                  <p className="rounded-lg bg-black/40 p-2 text-[11px] text-zinc-300">
                    <span className="font-semibold text-zinc-400">User: </span>
                    {log.incomingMessage}
                  </p>
                )}
                <p className="rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 p-2 text-[11px] text-zinc-100 whitespace-pre-line">
                  <span className="font-semibold text-[#25D366]">AI / Bot: </span>
                  {log.message}
                </p>
                <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-0.5">
                  <span>{log.timestamp}</span>
                  <span className="flex items-center gap-1 text-[#25D366]">
                    <CheckCheck className="h-3 w-3" /> {log.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
