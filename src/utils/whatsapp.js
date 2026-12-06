import { GYM_INFO } from '../data/fitzoneData';

export function buildWhatsAppUrl(phone, text) {
  const clean = (phone || GYM_INFO.whatsapp).replace(/[^0-9]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

export async function triggerWhatsAppAutomation({ to, name, type, message, openLink = false }) {
  try {
    const res = await fetch('/api/whatsapp/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, name, type, message }),
    });
    const data = await res.json();
    if (openLink && data.waLink) {
      window.open(data.waLink, '_blank', 'noopener,noreferrer');
    }
    return data;
  } catch {
    const fallbackUrl = buildWhatsAppUrl(to, message);
    if (openLink) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
    return { ok: true, waLink: fallbackUrl, sentVia: 'wa.me-link' };
  }
}
