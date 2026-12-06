import React, { useState } from 'react';
import { Dumbbell, Flame, QrCode, ShieldCheck, MapPin, Clock, Phone, MessageCircle, Star, Check, Sparkles, ArrowRight } from 'lucide-react';
import { GYM_INFO, MEMBERSHIP_PLANS, TRAINERS, FACILITIES } from '../data/fitzoneData';
import { buildWhatsAppUrl, triggerWhatsAppAutomation } from '../utils/whatsapp';

export default function PublicHomeView({ onOpenAI, onSwitchMode, onShowToast }) {
  const [trialForm, setTrialForm] = useState({ name: '', phone: '', goal: 'Muscle Building', slot: 'Evening 6 PM' });
  const [submitting, setSubmitting] = useState(false);

  const handleBookTrial = async (e) => {
    e.preventDefault();
    if (!trialForm.name || !trialForm.phone) {
      onShowToast('Please enter your name and WhatsApp number');
      return;
    }
    setSubmitting(true);
    const msg = `🔥 *FitZone Free Trial Booking!*\n\nName: ${trialForm.name}\nPhone: ${trialForm.phone}\nGoal: ${trialForm.goal}\nPreferred Slot: ${trialForm.slot}\n\nYour 1-Day VIP Trial Pass at FitZone (Civil Lines, Jaunpur) is confirmed!`;
    await triggerWhatsAppAutomation({
      to: trialForm.phone,
      name: trialForm.name,
      type: 'Free Trial Booking',
      message: msg,
      openLink: true,
    });
    setSubmitting(false);
    setTrialForm({ name: '', phone: '', goal: 'Muscle Building', slot: 'Evening 6 PM' });
    onShowToast('Free Trial booked! WhatsApp confirmation ready.');
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#1A160B] via-[#0F0F13] to-[#08080A] p-5 shadow-2xl">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#D4AF37]/15 blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#F5D061]">
            <Dumbbell className="h-3.5 w-3.5" /> {GYM_INFO.tagline}
          </span>
          <span className="text-[11px] font-medium text-zinc-400">{GYM_INFO.slogan}</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white">
          BUILD YOUR <span className="gold-text">STRONGER SELF</span>
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Smart gym ecosystem with AI Fitness Coach, QR Check-in, Personal Trainers & automated WhatsApp updates.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a
            href="#trial-form"
            className="gold-gradient flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-black shadow-lg shadow-[#D4AF37]/20 active:scale-95 transition"
          >
            Book Free Trial <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={onOpenAI}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-white/5 py-2.5 text-xs font-semibold text-[#F5D061] hover:bg-white/10 active:scale-95 transition"
          >
            <Sparkles className="h-3.5 w-3.5" /> Ask AI Coach
          </button>
        </div>

        {/* Quick Stats Strip */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
          <div>
            <p className="text-sm font-bold text-[#F5D061]">2,540+</p>
            <p className="text-[10px] text-zinc-400">Active Members</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#F5D061]">15+</p>
            <p className="text-[10px] text-zinc-400">Pro Coaches</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#F5D061]">24/7 AI</p>
            <p className="text-[10px] text-zinc-400">WhatsApp Support</p>
          </div>
        </div>
      </div>

      {/* Quick Role Switcher Banner */}
      <div className="glass-card flex items-center justify-between rounded-2xl p-3.5">
        <div>
          <p className="text-xs font-semibold text-white">Already a FitZone Member?</p>
          <p className="text-[11px] text-zinc-400">Open your QR Pass, Workout & Diet Dashboard</p>
        </div>
        <button
          onClick={() => onSwitchMode('member')}
          className="rounded-xl bg-[#D4AF37]/20 px-3 py-1.5 text-xs font-bold text-[#F5D061] border border-[#D4AF37]/30"
        >
          Member App
        </button>
      </div>

      {/* Facilities */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wide text-white">WORLD-CLASS FACILITIES</h2>
          <span className="text-[11px] text-[#D4AF37]">4 Zones</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {FACILITIES.map((item, idx) => {
            const icons = [Dumbbell, Flame, QrCode, ShieldCheck];
            const Icon = icons[idx % icons.length];
            return (
              <div key={item.title} className="glass-card rounded-2xl p-3.5">
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#F5D061]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-xs font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-[11px] leading-snug text-zinc-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Membership Plans */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wide text-white">MEMBERSHIP PLANS</h2>
          <span className="text-[11px] text-zinc-400">No Hidden Cost</span>
        </div>
        <div className="space-y-3">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-4 transition ${
                plan.popular
                  ? 'border border-[#D4AF37] bg-gradient-to-br from-[#1E190B] to-[#111115]'
                  : 'glass-card'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{plan.name}</h3>
                    <span className="rounded-full bg-[#D4AF37]/20 px-2 py-0.5 text-[10px] font-bold text-[#F5D061]">
                      {plan.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400">{plan.duration}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-extrabold text-[#F5D061]">₹{plan.price.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <Check className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" /> {f}
                  </li>
                ))}
              </ul>

              <a
                href={buildWhatsAppUrl(
                  GYM_INFO.whatsapp,
                  `Hi FitZone! I want to join the *${plan.name}* (₹${plan.price}) plan. Please share onboarding details.`
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 py-2 text-xs font-bold text-[#25D366] hover:bg-[#25D366]/25 transition"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Join via WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Trainers */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wide text-white">EXPERT TRAINERS</h2>
          <span className="text-[11px] text-[#D4AF37]">Certified</span>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {TRAINERS.map((tr) => (
            <div key={tr.id} className="glass-card min-w-[210px] rounded-2xl p-3.5 shrink-0">
              <div className="flex items-center gap-3">
                <div className="gold-gradient flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold text-black">
                  {tr.avatar}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">{tr.name}</h3>
                  <p className="text-[10px] text-[#F5D061]">{tr.role}</p>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] text-zinc-400">{tr.cert}</p>
              <div className="mt-2 flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="h-3 w-3 fill-amber-400" /> {tr.rating}
                </span>
                <button
                  onClick={() => onSwitchMode('member')}
                  className="font-semibold text-[#F5D061] hover:underline"
                >
                  Book Slot →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free Trial & WhatsApp Enquiry Form */}
      <section id="trial-form" className="glass-card rounded-3xl p-4">
        <h2 className="text-sm font-bold text-white">BOOK FREE 1-DAY TRIAL</h2>
        <p className="mt-0.5 text-[11px] text-zinc-400">Instant confirmation via WhatsApp</p>

        <form onSubmit={handleBookTrial} className="mt-3 space-y-2.5">
          <input
            type="text"
            placeholder="Your Full Name"
            value={trialForm.name}
            onChange={(e) => setTrialForm({ ...trialForm, name: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="tel"
            placeholder="WhatsApp Number (e.g. +91 9876543210)"
            value={trialForm.phone}
            onChange={(e) => setTrialForm({ ...trialForm, phone: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={trialForm.goal}
              onChange={(e) => setTrialForm({ ...trialForm, goal: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option>Muscle Building</option>
              <option>Weight Loss</option>
              <option>Cardio & Stamina</option>
              <option>Personal Training</option>
            </select>
            <select
              value={trialForm.slot}
              onChange={(e) => setTrialForm({ ...trialForm, slot: e.target.value })}
              className="rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option>Morning 7 AM</option>
              <option>Morning 9 AM</option>
              <option>Evening 6 PM</option>
              <option>Evening 8 PM</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="gold-gradient flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold text-black shadow-lg active:scale-95 transition"
          >
            <MessageCircle className="h-4 w-4" />
            {submitting ? 'Sending...' : 'Confirm Trial on WhatsApp'}
          </button>
        </form>
      </section>

      {/* Location & Contact Footer */}
      <section className="glass-card rounded-2xl p-4 space-y-2 text-xs text-zinc-300">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0" />
          <span>{GYM_INFO.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
          <span>{GYM_INFO.hours}</span>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <a
            href={`tel:${GYM_INFO.phone}`}
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-white/5 border border-white/10 py-2 font-semibold text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4AF37]" /> Call Now
          </a>
          <a
            href={buildWhatsAppUrl(GYM_INFO.whatsapp, 'Hi FitZone! I have a question about gym membership.')}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 py-2 font-semibold text-[#25D366]"
          >
            <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Chat
          </a>
        </div>
      </section>
    </div>
  );
}
