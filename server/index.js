import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generateAIResponse } from './aiEngine.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const GYM_WHATSAPP_NUMBER = process.env.GYM_WHATSAPP_NUMBER || '919876543210';

// In-memory store seeded with FitZone proposal data
const db = {
  aiAutoReplyEnabled: true,
  whatsappLogs: [
    {
      id: 'wa-1',
      direction: 'outbound',
      to: '+91 98765 11223',
      name: 'Rohan Sharma',
      type: 'Expiry Reminder',
      message: 'Hi Rohan! Your FitZone Yearly Premium membership is active till 31 Dec 2026. Keep crushing your 24-checkin streak!',
      timestamp: 'Today, 09:15 AM',
      status: 'delivered',
      aiGenerated: true,
    },
    {
      id: 'wa-2',
      direction: 'inbound',
      from: '+91 99112 33445',
      name: 'Aarav Singh',
      type: 'AI Auto-Reply',
      incomingMessage: 'Bhai monthly aur quarterly plan ka fees kitna hai?',
      message: '💪 *FitZone Membership Plans:*\n• *Monthly:* ₹1,499\n• *Quarterly (3 Mo):* ₹3,999 (+1 PT Session & Diet Chart)\nFree Trial bhi book kar sakte hain!',
      timestamp: 'Today, 10:42 AM',
      status: 'replied',
      aiGenerated: true,
    },
  ],
  enquiries: [
    { id: 'enq-1', name: 'Aarav Singh', phone: '+91 99112 33445', goal: 'Muscle Building', slot: 'Evening 6 PM', status: 'AI Replied on WhatsApp' },
    { id: 'enq-2', name: 'Priya Mishra', phone: '+91 98223 44556', goal: 'Weight Loss', slot: 'Morning 7 AM', status: 'Trial Scheduled' },
  ],
};

async function sendWhatsAppCloudMessage(toPhone, text) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneId) {
    return { sentVia: 'wa.me-link', delivered: false };
  }

  const cleanPhone = toPhone.replace(/[^0-9]/g, '');
  const res = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: cleanPhone,
      type: 'text',
      text: { body: text },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`WhatsApp API error: ${errText}`);
  }

  return { sentVia: 'whatsapp-cloud-api', delivered: true };
}

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10),
    whatsappCloudConfigured: Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
    gymWhatsAppNumber: GYM_WHATSAPP_NUMBER,
    aiAutoReplyEnabled: db.aiAutoReplyEnabled,
  });
});

// AI Chat endpoint for Mobile App AI Fitness Assistant
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }
    const result = await generateAIResponse(message, { ...context, channel: 'FitZone Mobile App' });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle AI Auto-Reply on WhatsApp
app.post('/api/whatsapp/toggle-ai', (req, res) => {
  db.aiAutoReplyEnabled = Boolean(req.body.enabled);
  res.json({ aiAutoReplyEnabled: db.aiAutoReplyEnabled });
});

// Get WhatsApp automation logs & enquiries
app.get('/api/whatsapp/logs', (req, res) => {
  res.json({
    aiAutoReplyEnabled: db.aiAutoReplyEnabled,
    logs: db.whatsappLogs,
    enquiries: db.enquiries,
  });
});

// Simulate or test an incoming WhatsApp message -> AI-based automated response
app.post('/api/whatsapp/simulate', async (req, res) => {
  try {
    const { phone = '+91 98111 22334', name = 'Visitor', message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const aiResult = await generateAIResponse(message, {
      memberName: name,
      channel: 'WhatsApp',
    });

    const logEntry = {
      id: `wa-${Date.now()}`,
      direction: 'inbound',
      from: phone,
      name,
      type: 'AI Auto-Reply',
      incomingMessage: message,
      message: aiResult.reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: db.aiAutoReplyEnabled ? 'replied' : 'pending_manual',
      aiGenerated: true,
      provider: aiResult.provider,
    };

    db.whatsappLogs.unshift(logEntry);
    res.json({ log: logEntry, aiReply: aiResult.reply, provider: aiResult.provider });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Send WhatsApp automated notification (Reminder / Receipt / Booking / Trial)
app.post('/api/whatsapp/send', async (req, res) => {
  try {
    const { to = GYM_WHATSAPP_NUMBER, name = 'Member', type = 'Notification', message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    let cloudResult = { sentVia: 'wa.me-link', delivered: false };
    try {
      cloudResult = await sendWhatsAppCloudMessage(to, message);
    } catch (e) {
      cloudResult = { sentVia: 'wa.me-link', delivered: false, warning: e.message };
    }

    const cleanPhone = to.replace(/[^0-9]/g, '') || GYM_WHATSAPP_NUMBER;
    const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    const logEntry = {
      id: `wa-${Date.now()}`,
      direction: 'outbound',
      to,
      name,
      type,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: cloudResult.delivered ? 'delivered' : 'ready_via_link',
      aiGenerated: false,
      waLink,
    };

    db.whatsappLogs.unshift(logEntry);
    res.json({ ok: true, log: logEntry, waLink, ...cloudResult });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Meta WhatsApp Cloud API Webhook Verification
app.get('/api/whatsapp/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === (process.env.WHATSAPP_VERIFY_TOKEN || 'fitzone_verify_token_2026')) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Meta WhatsApp Cloud API Incoming Message Webhook -> AI Auto-Responder
app.post('/api/whatsapp/webhook', async (req, res) => {
  try {
    const entry = req.body?.entry?.[0];
    const change = entry?.changes?.[0]?.value;
    const incomingMsg = change?.messages?.[0];

    if (incomingMsg && incomingMsg.type === 'text') {
      const from = incomingMsg.from;
      const text = incomingMsg.text.body;
      const contactName = change?.contacts?.[0]?.profile?.name || 'Gym Lead';

      if (db.aiAutoReplyEnabled) {
        const aiResult = await generateAIResponse(text, { memberName: contactName, channel: 'WhatsApp' });
        await sendWhatsAppCloudMessage(from, aiResult.reply).catch(() => {});

        db.whatsappLogs.unshift({
          id: `wa-${Date.now()}`,
          direction: 'inbound',
          from,
          name: contactName,
          type: 'Live Webhook AI Reply',
          incomingMessage: text,
          message: aiResult.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'replied',
          aiGenerated: true,
          provider: aiResult.provider,
        });
      }
    }
    res.sendStatus(200);
  } catch (err) {
    console.error('Webhook error:', err);
    res.sendStatus(200);
  }
});

app.listen(PORT, () => {
  console.log(`FitZone AI & WhatsApp Server running on http://localhost:${PORT}`);
});
