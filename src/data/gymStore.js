const STORAGE_KEY = 'fitzone_gms_v2';

export const DEFAULT_GYM_STATE = {
  gymProfile: {
    name: 'FitZone',
    tagline: 'Gym Management Software',
    owner: 'Shivam Pandey',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    address: 'Civil Lines, Jaunpur, UP',
  },
  plans: [
    { id: 'pl-1', name: 'Monthly', months: 1, price: 1499, description: 'Full Gym Floor + QR Check-in + Locker' },
    { id: 'pl-2', name: 'Quarterly', months: 3, price: 3999, description: 'Gym + 1 PT Session + Diet Chart' },
    { id: 'pl-3', name: 'Half-Yearly', months: 6, price: 7499, description: 'Gym + 3 PT Sessions + AI Progress Review' },
    { id: 'pl-4', name: 'Yearly Elite', months: 12, price: 12999, description: 'All Access + Monthly InBody + Priority PT' },
  ],
  trainers: [
    { id: 'tr-1', name: 'Vikram Rathore', specialty: 'Strength & Hypertrophy', phone: '+91 98100 11223', salary: 28000, status: 'Active', slots: ['06:30 AM', '08:00 AM', '05:30 PM', '07:00 PM'] },
    { id: 'tr-2', name: 'Ananya Verma', specialty: 'Weight Loss & HIIT', phone: '+91 98100 44556', salary: 25000, status: 'Active', slots: ['07:00 AM', '09:30 AM', '06:00 PM', '07:30 PM'] },
    { id: 'tr-3', name: 'Kabir Khan', specialty: 'Functional & Mobility', phone: '+91 98100 77889', salary: 24000, status: 'Active', slots: ['06:00 AM', '10:00 AM', '04:30 PM', '08:00 PM'] },
  ],
  members: [
    { id: 'FZ-1001', name: 'Rohan Sharma', phone: '+91 98765 11223', gender: 'Male', planId: 'pl-4', planName: 'Yearly Elite', joinDate: '2026-01-01', expiryDate: '2026-12-31', status: 'Active', trainer: 'Vikram Rathore', goal: 'Lean Muscle', dues: 0, checkIns: 24 },
    { id: 'FZ-1002', name: 'Sneha Gupta', phone: '+91 98334 55667', gender: 'Female', planId: 'pl-2', planName: 'Quarterly', joinDate: '2026-09-12', expiryDate: '2026-12-12', status: 'Expiring Soon', trainer: 'Ananya Verma', goal: 'Weight Loss', dues: 0, checkIns: 18 },
    { id: 'FZ-1003', name: 'Arjun Patel', phone: '+91 97112 88990', gender: 'Male', planId: 'pl-1', planName: 'Monthly', joinDate: '2026-11-08', expiryDate: '2026-12-08', status: 'Expiring Soon', trainer: 'Vikram Rathore', goal: 'Strength', dues: 1499, checkIns: 9 },
    { id: 'FZ-1004', name: 'Neha Verma', phone: '+91 99556 77881', gender: 'Female', planId: 'pl-3', planName: 'Half-Yearly', joinDate: '2026-11-15', expiryDate: '2027-05-15', status: 'Active', trainer: 'Ananya Verma', goal: 'Toning & Core', dues: 0, checkIns: 14 },
    { id: 'FZ-1005', name: 'Karan Yadav', phone: '+91 96543 22110', gender: 'Male', planId: 'pl-1', planName: 'Monthly', joinDate: '2026-10-20', expiryDate: '2026-11-20', status: 'Expired', trainer: 'Kabir Khan', goal: 'Cardio', dues: 1499, checkIns: 6 },
  ],
  payments: [
    { id: 'INV-9042', memberId: 'FZ-1001', memberName: 'Rohan Sharma', description: 'Yearly Elite Plan', amount: 12999, method: 'UPI', date: '2026-12-01', status: 'Paid' },
    { id: 'INV-9043', memberId: 'FZ-1004', memberName: 'Neha Verma', description: 'Half-Yearly Plan', amount: 7499, method: 'Card', date: '2026-12-02', status: 'Paid' },
    { id: 'INV-9044', memberId: 'FZ-1002', memberName: 'Sneha Gupta', description: 'PT Add-on (4 Sessions)', amount: 2500, method: 'UPI', date: '2026-12-04', status: 'Paid' },
    { id: 'INV-9045', memberId: 'FZ-1003', memberName: 'Arjun Patel', description: 'Monthly Renewal', amount: 1499, method: 'Pending', date: '2026-12-06', status: 'Due' },
  ],
  expenses: [
    { id: 'EXP-101', title: 'Gym Floor Rent', category: 'Rent', amount: 45000, date: '2026-12-01' },
    { id: 'EXP-102', title: 'Electricity & AC Bill', category: 'Utilities', amount: 14500, date: '2026-12-03' },
    { id: 'EXP-103', title: 'Treadmill Belt Servicing', category: 'Maintenance', amount: 3200, date: '2026-12-05' },
  ],
  attendance: [
    { id: 'ATT-1', memberId: 'FZ-1001', memberName: 'Rohan Sharma', date: '2026-12-06', timeIn: '06:42 AM', method: 'QR Scan' },
    { id: 'ATT-2', memberId: 'FZ-1004', memberName: 'Neha Verma', date: '2026-12-06', timeIn: '07:15 AM', method: 'Reception' },
    { id: 'ATT-3', memberId: 'FZ-1002', memberName: 'Sneha Gupta', date: '2026-12-06', timeIn: '08:05 AM', method: 'QR Scan' },
  ],
  sessions: [
    { id: 'SES-1', memberName: 'Rohan Sharma', trainerName: 'Vikram Rathore', slot: '05:30 PM', date: '2026-12-06', status: 'Confirmed' },
    { id: 'SES-2', memberName: 'Sneha Gupta', trainerName: 'Ananya Verma', slot: '06:00 PM', date: '2026-12-06', status: 'Pending' },
  ],
  enquiries: [
    { id: 'ENQ-1', name: 'Aarav Singh', phone: '+91 99112 33445', goal: 'Muscle Building', slot: 'Evening 6 PM', source: 'WhatsApp', status: 'Trial Scheduled' },
    { id: 'ENQ-2', name: 'Priya Mishra', phone: '+91 98223 44556', goal: 'Weight Loss', slot: 'Morning 7 AM', source: 'Walk-in', status: 'New' },
    { id: 'ENQ-3', name: 'Vikash Tiwari', phone: '+91 97334 55661', goal: 'Fitness', slot: 'Evening 7 PM', source: 'Instagram', status: 'Follow-up' },
  ],
  inventory: [
    { id: 'INV-P1', name: 'Whey Protein Isolate (2kg)', category: 'Supplement', stock: 14, price: 4800 },
    { id: 'INV-P2', name: 'Creatine Monohydrate (250g)', category: 'Supplement', stock: 22, price: 899 },
    { id: 'INV-P3', name: 'Pre-Workout (30 Servings)', category: 'Supplement', stock: 9, price: 1650 },
    { id: 'INV-E1', name: 'Commercial Treadmill #1', category: 'Equipment', stock: 1, price: 0, condition: 'Good' },
    { id: 'INV-E2', name: 'Cable Crossover Machine', category: 'Equipment', stock: 1, price: 0, condition: 'Needs Oiling' },
  ],
};

export function loadGymState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GYM_STATE;
    return { ...DEFAULT_GYM_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_GYM_STATE;
  }
}

export function saveGymState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function exportToCSV(filename, rows) {
  if (!rows || !rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
