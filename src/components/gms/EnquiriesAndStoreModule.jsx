import React, { useState } from 'react';
import { UserPlus, MessageCircle, ArrowRightCircle, PackageCheck, ShoppingBag, Plus } from 'lucide-react';
import { triggerWhatsAppAutomation } from '../../utils/whatsapp';

export default function EnquiriesAndStoreModule({ state, setState, onShowToast }) {
  const [enqForm, setEnqForm] = useState({ name: '', phone: '', goal: 'Muscle Building', slot: 'Evening 6 PM', source: 'Walk-in' });
  const [itemForm, setItemForm] = useState({ name: '', category: 'Supplement', stock: 10, price: '' });

  const handleAddEnquiry = (e) => {
    e.preventDefault();
    if (!enqForm.name.trim() || !enqForm.phone.trim()) {
      onShowToast('Lead name and phone are required');
      return;
    }
    const newEnq = {
      id: `ENQ-${Date.now()}`,
      ...enqForm,
      status: 'New',
    };
    setState((prev) => ({ ...prev, enquiries: [newEnq, ...prev.enquiries] }));
    setEnqForm({ name: '', phone: '', goal: 'Muscle Building', slot: 'Evening 6 PM', source: 'Walk-in' });
    onShowToast(`Lead "${newEnq.name}" added!`);
  };

  const handleConvertToMember = async (enq) => {
    const plan = state.plans[0];
    const id = `FZ-${Math.floor(1006 + Math.random() * 8990)}`;
    const today = new Date();
    const exp = new Date(today);
    exp.setMonth(exp.getMonth() + (plan?.months || 1));

    const newMember = {
      id,
      name: enq.name,
      phone: enq.phone,
      gender: 'Male',
      planId: plan.id,
      planName: plan.name,
      joinDate: today.toISOString().slice(0, 10),
      expiryDate: exp.toISOString().slice(0, 10),
      status: 'Active',
      trainer: state.trainers[0]?.name || 'Vikram Rathore',
      goal: enq.goal,
      dues: 0,
      checkIns: 0,
    };

    setState((prev) => ({
      ...prev,
      members: [newMember, ...prev.members],
      enquiries: prev.enquiries.map((item) => (item.id === enq.id ? { ...item, status: 'Converted' } : item)),
      payments: [
        {
          id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
          memberId: id,
          memberName: enq.name,
          description: `${plan.name} (Lead Converted)`,
          amount: plan.price,
          method: 'UPI',
          date: today.toISOString().slice(0, 10),
          status: 'Paid',
        },
        ...prev.payments,
      ],
    }));

    await triggerWhatsAppAutomation({
      to: enq.phone,
      name: enq.name,
      type: 'Lead Converted',
      message: `🎉 Welcome to *FitZone*, ${enq.name}! Your membership (${id}) is now ACTIVE. Let's crush your ${enq.goal} goal! 💪`,
    });
    onShowToast(`Converted ${enq.name} to Member ${id}!`);
  };

  const handleSellSupplement = (item) => {
    if (item.stock <= 0) {
      onShowToast('Out of stock!');
      return;
    }
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) => (i.id === item.id ? { ...i, stock: i.stock - 1 } : i)),
      payments: [
        {
          id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
          memberId: 'POS',
          memberName: 'Walk-in / Counter Sale',
          description: item.name,
          amount: item.price,
          method: 'UPI/Cash',
          date: new Date().toISOString().slice(0, 10),
          status: 'Paid',
        },
        ...prev.payments,
      ],
    }));
    onShowToast(`Sold 1× ${item.name} (₹${item.price}) — Revenue updated!`);
  };

  const handleAddInventory = (e) => {
    e.preventDefault();
    if (!itemForm.name.trim()) return;
    setState((prev) => ({
      ...prev,
      inventory: [
        {
          id: `INV-${Date.now()}`,
          name: itemForm.name.trim(),
          category: itemForm.category,
          stock: Number(itemForm.stock || 1),
          price: Number(itemForm.price || 0),
          condition: itemForm.category === 'Equipment' ? 'Good' : undefined,
        },
        ...prev.inventory,
      ],
    }));
    setItemForm({ name: '', category: 'Supplement', stock: 10, price: '' });
    onShowToast('Inventory item added!');
  };

  return (
    <div className="space-y-5">
      {/* Add Lead */}
      <form onSubmit={handleAddEnquiry} className="glass-card rounded-2xl p-4 space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5D061] flex items-center gap-1.5">
          <UserPlus className="h-4 w-4" /> Add Walk-in / Phone Lead
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
          <input
            type="text"
            placeholder="Lead Name"
            value={enqForm.name}
            onChange={(e) => setEnqForm({ ...enqForm, name: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <input
            type="tel"
            placeholder="WhatsApp Number"
            value={enqForm.phone}
            onChange={(e) => setEnqForm({ ...enqForm, phone: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <input
            type="text"
            placeholder="Goal"
            value={enqForm.goal}
            onChange={(e) => setEnqForm({ ...enqForm, goal: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          />
          <select
            value={enqForm.source}
            onChange={(e) => setEnqForm({ ...enqForm, source: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white"
          >
            <option>Walk-in</option>
            <option>WhatsApp</option>
            <option>Instagram</option>
            <option>Referral</option>
          </select>
        </div>
        <button type="submit" className="gold-gradient rounded-xl px-5 py-2 text-xs font-extrabold text-black">
          Save Lead
        </button>
      </form>

      {/* Leads List */}
      <div className="glass-card rounded-2xl p-4 space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-white">Enquiries & Trial Pipeline</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {state.enquiries.map((enq) => (
            <div key={enq.id} className="rounded-xl bg-white/5 p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{enq.name}</p>
                  <p className="text-[10px] text-zinc-400">{enq.phone} • {enq.goal} • {enq.source}</p>
                </div>
                <span className="rounded-full bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#F5D061]">
                  {enq.status}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    triggerWhatsAppAutomation({
                      to: enq.phone,
                      name: enq.name,
                      type: 'Lead Follow-up',
                      message: `Hi ${enq.name}! Following up from *FitZone*. Ready for your ${enq.goal} trial session (${enq.slot})?`,
                      openLink: true,
                    })
                  }
                  className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-[#25D366]/15 py-1.5 text-[11px] font-bold text-[#25D366]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Follow-up
                </button>
                {enq.status !== 'Converted' && (
                  <button
                    onClick={() => handleConvertToMember(enq)}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-[#D4AF37]/20 py-1.5 text-[11px] font-bold text-[#F5D061]"
                  >
                    <ArrowRightCircle className="h-3.5 w-3.5" /> Convert to Member
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inventory & Supplement POS */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
            <PackageCheck className="h-4 w-4 text-[#F5D061]" /> Supplements POS & Equipment Inventory
          </h3>
        </div>

        <form onSubmit={handleAddInventory} className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <input
            type="text"
            placeholder="Item Name"
            value={itemForm.name}
            onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })}
            className="col-span-2 sm:col-span-2 rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white"
          />
          <select
            value={itemForm.category}
            onChange={(e) => setItemForm({ ...itemForm, category: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white"
          >
            <option>Supplement</option>
            <option>Equipment</option>
          </select>
          <input
            type="number"
            placeholder="Price (₹)"
            value={itemForm.price}
            onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
            className="rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 text-xs text-white"
          />
          <button type="submit" className="gold-gradient rounded-xl px-3 py-1.5 text-xs font-bold text-black flex items-center justify-center gap-1">
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {state.inventory.map((item) => (
            <div key={item.id} className="rounded-xl bg-white/5 p-3 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-[10px] text-zinc-400">
                  {item.category} • {item.category === 'Supplement' ? `Stock: ${item.stock} • ₹${item.price}` : `Status: ${item.condition || 'Good'}`}
                </p>
              </div>
              {item.category === 'Supplement' && (
                <button
                  onClick={() => handleSellSupplement(item)}
                  className="flex items-center gap-1 rounded-lg bg-[#D4AF37]/20 px-2.5 py-1.5 text-[11px] font-bold text-[#F5D061]"
                >
                  <ShoppingBag className="h-3 w-3" /> Sell
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
