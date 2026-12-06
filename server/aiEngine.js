import { GoogleGenAI } from '@google/genai';

const SYSTEM_PROMPT = `You are FitZone AI, the smart fitness assistant and gym concierge for "FitZone — Stronger Together" (a premium Black & Gold fitness club in Jaunpur, Uttar Pradesh, India).
You help both gym members and visitors (including over WhatsApp and in-app chat).
You understand English and Hinglish (Hindi in Roman script) fluently—match the user's language!

Gym Details:
- Name: FitZone (Stronger Together)
- Timings: Mon-Sat 5:30 AM – 10:30 PM | Sunday 7:00 AM – 2:00 PM
- Location: Civil Lines, Jaunpur, Uttar Pradesh
- Contact: +91 98765 43210 | shivampandey30791@gmail.com
- Membership Plans:
  1. Monthly: ₹1,499/mo (Gym Floor + Locker + QR Check-in)
  2. Quarterly (3 Months): ₹3,999 (Save ₹498 + 1 PT Session + Diet Chart)
  3. Half-Yearly (6 Months): ₹7,499 (Save ₹1,495 + 3 PT Sessions + AI Progress Review)
  4. Yearly (12 Months - Best Value): ₹12,999 (Save ₹4,989 + Unlimited Group Classes + Monthly InBody + Priority Trainer Booking)
- Trainers:
  - Vikram Rathore (Strength & Hypertrophy, Certified CSCS)
  - Ananya Verma (Weight Loss & HIIT Specialist)
  - Kabir Khan (Functional, Cardio & Mobility Coach)

Rules:
- Keep answers concise, energetic, mobile-friendly (bullet points, short paragraphs).
- For workout/diet queries, give actionable, safe general fitness guidance and remind them that medical/injury cases should consult a doctor or certified trainer.
- If someone asks to book a free trial or join, guide them to tap "Book Free Trial" or share their name & preferred slot so we can confirm on WhatsApp.`;

function smartFallbackResponse(message, context = {}) {
  const q = message.toLowerCase();
  const memberName = context.memberName || 'Champ';

  if (q.includes('plan') || q.includes('price') || q.includes('fees') || q.includes('kitna') || q.includes('membership')) {
    return `💪 *FitZone Membership Plans:*\n\n• *Monthly:* ₹1,499 — Full gym access + QR Check-in\n• *Quarterly (3 Mo):* ₹3,999 — +1 PT Session & Diet Chart\n• *Half-Yearly (6 Mo):* ₹7,499 — +3 PT Sessions & AI Tracking\n• *Yearly (12 Mo):* ₹12,999 *(Best Value)* — Unlimited classes, monthly InBody & priority booking\n\nAap kaunsa plan try karna chahenge? Free Trial bhi book kar sakte hain! 🔥`;
  }

  if (q.includes('time') || q.includes('timing') || q.includes('open') || q.includes('kab') || q.includes('location') || q.includes('address')) {
    return `📍 *FitZone Location & Timings:*\n\n• *Address:* Civil Lines, Jaunpur, UP\n• *Mon – Sat:* 5:30 AM – 10:30 PM\n• *Sunday:* 7:00 AM – 2:00 PM\n\nAaj hi visit karein ya WhatsApp par apna Free Trial slot confirm karein! 🏋️‍♂️`;
  }

  if (q.includes('trial') || q.includes('demo') || q.includes('join') || q.includes('book')) {
    return `🎟️ *Free 1-Day Trial Pass!*\n\nBilkul ${memberName}! Aap apna naam aur preferred time (Morning 6-10 AM ya Evening 5-9 PM) batayein, ya app mein *"Book Free Trial"* par tap karein. Turant WhatsApp par confirmation mil jayega! ✅`;
  }

  if (q.includes('weight loss') || q.includes('fat loss') || q.includes('patla') || q.includes('belly')) {
    return `🔥 *Fat Loss Blueprint for ${memberName}:*\n\n1. *Calorie Deficit:* Roz 300-400 kcal deficit rakhein, protein high rakhein (1.6g/kg body weight).\n2. *Training:* 4 days Strength Training + 2 days 25-min HIIT/Incline Walk.\n3. *Steps & Sleep:* Daily 8,000+ steps aur 7-8 hours sleep.\n\n*Note:* Yeh general fitness guidance hai. Custom plan ke liye Trainer Ananya Verma se session book karein!`;
  }

  if (q.includes('muscle') || q.includes('bulk') || q.includes('gain') || q.includes('chest') || q.includes('bicep') || q.includes('workout')) {
    return `🏋️‍♂️ *Muscle Building Split (Push / Pull / Legs):*\n\n• *Push:* Bench Press 4x8, Overhead Press 3x10, Lateral Raises 4x15, Tricep Pushdown 3x12\n• *Pull:* Lat Pulldown 4x10, Barbell Row 4x8, Face Pulls 3x15, Bicep Curls 3x12\n• *Legs:* Squats 4x8, RDL 3x10, Leg Press 3x12, Calf Raises 4x15\n\nProgressive overload aur 7-8h recovery zaroori hai! Trainer Vikram ke saath form check book kar sakte hain.`;
  }

  if (q.includes('diet') || q.includes('protein') || q.includes('khana') || q.includes('meal')) {
    return `🥗 *Sample Indian High-Protein Diet:*\n\n• *Morning:* Oats + 1 scoop Whey / 4 Egg Whites + Almonds\n• *Lunch:* 150g Paneer/Chicken + 2 Roti + Dal + Salad\n• *Pre-Workout:* 1 Banana + Black Coffee\n• *Post-Workout:* Whey Protein / Soya Chunks + Rice\n• *Dinner:* Grilled Tofu/Fish/Paneer + Stir-fry Veggies\n\nApne exact calories ke hisaab se customize karne ke liye apna weight aur goal batayein!`;
  }

  if (q.includes('trainer') || q.includes('coach')) {
    return `🏆 *FitZone Expert Coaches:*\n\n• *Vikram Rathore* — Strength & Hypertrophy (CSCS)\n• *Ananya Verma* — Weight Loss & HIIT\n• *Kabir Khan* — Functional & Mobility\n\nAap *Trainers* tab se kisi bhi available slot par 1-tap booking kar sakte hain!`;
  }

  if (q.includes('expiry') || q.includes('renew') || q.includes('payment') || q.includes('status')) {
    return `💳 *Membership & Renewal:*\n\nAap *Member Dashboard > Payments* mein jaakar apni validity, receipts aur instant online renewal dekh sakte hain. Koi help chahiye toh batayein!`;
  }

  return `Hey ${memberName}! 💪 Main *FitZone AI* hoon.\n\nMain aapki in cheezon mein help kar sakta hoon:\n• Workout & Muscle/Fat-loss plans\n• Indian High-Protein Diet guidance\n• Membership plans, timings & Free Trial booking\n• Trainer slots & renewal status\n\nPuchiye, aaj kya goal achieve karna hai? 🔥`;
}

export async function generateAIResponse(message, context = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const contextStr = context.memberName
        ? `\nCurrent User Context: Name=${context.memberName}, Plan=${context.plan || 'Premium'}, Goal=${context.goal || 'Fitness'}, Validity=${context.validity || '31 Dec 2026'}.`
        : '';

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${SYSTEM_PROMPT}${contextStr}\n\nUser (${context.channel || 'App'}): ${message}`,
      });

      if (response?.text) {
        return {
          reply: response.text,
          provider: 'gemini-2.5-flash',
        };
      }
    } catch (err) {
      console.warn('Gemini API fallback triggered:', err.message);
    }
  }

  return {
    reply: smartFallbackResponse(message, context),
    provider: 'fitzone-local-ai',
  };
}
