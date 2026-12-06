import React, { useState } from 'react';
import { Plus, Trash2, Package, Users } from 'lucide-react';

export default function PlansModule({ state, setState, onShowToast }) {
  const [form, setForm] = useState({ name: '', months: 1, price: '', description: '' });

  const handleAddPlan = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      onShowToast('Plan name and price are required');
      return;
    }
    const newPlan = {
      id: `pl-${Date.now()}`,
      name: form.name.trim(),
      months: Number(form.months || 1),
      price: Number(form.price),
      description: form.description.trim() || 'Full Gym Access + QR Check-in',
    };
    setState((prev) => ({ ...prev, plans: [...prev.plans, newPlan] }));
    setForm({ name: '', months: 1, price: '', description: '' });
    onShowToast(`Plan "${newPlan.name}" created!`);
  };

  const handleDeletePlan = (id) => {
    setState((prev) => ({ ...prev, plans: prev.plans.filter((p) => p.id !== id) }));
    onShowToast('Plan deleted');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAddPlan} className="glass-card rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5D061] flex items-center gap-2">
          <Plus className="h-4 w-4" /> Create Membership Package
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          <input
            type="text"
            placeholder="Package Name (e.g. Couple Plan)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <input
            type="number"
            min="1"
            placeholder="Duration (Months)"
            value={form.months}
            onChange={(e) => setForm({ ...form, months: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <input
            type="number"
            placeholder="Price (₹)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            placeholder="Benefits / Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
        </div>
        <button type="submit" className="gold-gradient rounded-xl px-5 py-2 text-xs font-extrabold text-black">
          Add Package
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {state.plans.map((p) => {
          const subscriberCount = state.members.filter((m) => m.planId === p.id || m.planName === p.name).length;
          return (
            <div key={p.id} className="glass-card rounded-2xl p-4 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-[#F5D061]" />
                    <h4 className="text-sm font-bold text-white">{p.name}</h4>
                  </div>
                  <button onClick={() => handleDeletePlan(p.id)} className="text-rose-400 hover:text-rose-300">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xl font-black text-[#F5D061]">
                  ₹{Number(p.price).toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-normal text-zinc-400">/ {p.months} mo</span>
                </p>
                <p className="mt-1.5 text-xs text-zinc-400">{p.description}</p>
              </div>
              <div className="flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-[11px] text-emerald-400 font-semibold">
                <Users className="h-3.5 w-3.5" /> {subscriberCount} Active Subscribers
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
