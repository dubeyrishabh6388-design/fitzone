export const GYM_INFO = {
  name: 'FitZone',
  tagline: 'STRONGER TOGETHER',
  slogan: 'Train Hard • Live Better',
  owner: 'Shivam Pandey',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'shivampandey30791@gmail.com',
  location: 'Civil Lines, Jaunpur, Uttar Pradesh, India',
  hours: 'Mon–Sat: 5:30 AM – 10:30 PM • Sun: 7:00 AM – 2:00 PM',
};

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    price: 1499,
    badge: 'Starter',
    features: ['Full Gym Floor Access', 'QR Code Check-in', 'Locker & Shower Access', 'General Trainer Guidance'],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    price: 3999,
    badge: 'Popular',
    features: ['Everything in Monthly', '1 Personal Training Session', 'Custom Diet Chart', 'Progress Tracker Access'],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    duration: '6 Months',
    price: 7499,
    badge: 'Save ₹1,495',
    features: ['Everything in Quarterly', '3 Personal Training Sessions', 'AI Workout & Diet Tuning', 'WhatsApp Expiry Alerts'],
  },
  {
    id: 'yearly',
    name: 'Yearly Elite',
    duration: '12 Months',
    price: 12999,
    badge: 'Best Value',
    popular: true,
    features: ['Unlimited Group & HIIT Classes', 'Monthly InBody Assessment', 'Priority Trainer Booking', '24/7 AI Fitness Coach + WhatsApp'],
  },
];

export const TRAINERS = [
  {
    id: 'tr-1',
    name: 'Vikram Rathore',
    role: 'Strength & Hypertrophy',
    cert: 'CSCS Certified • 7 Yrs Exp',
    rating: '4.9',
    slots: ['06:30 AM', '08:00 AM', '05:30 PM', '07:00 PM'],
    avatar: 'VR',
  },
  {
    id: 'tr-2',
    name: 'Ananya Verma',
    role: 'Weight Loss & HIIT Specialist',
    cert: 'ACE Certified • 5 Yrs Exp',
    rating: '4.8',
    slots: ['07:00 AM', '09:30 AM', '06:00 PM', '07:30 PM'],
    avatar: 'AV',
  },
  {
    id: 'tr-3',
    name: 'Kabir Khan',
    role: 'Functional & Mobility Coach',
    cert: 'CrossFit L2 • 6 Yrs Exp',
    rating: '4.9',
    slots: ['06:00 AM', '10:00 AM', '04:30 PM', '08:00 PM'],
    avatar: 'KK',
  },
];

export const FACILITIES = [
  { title: 'Strength & Free Weights', desc: 'Imported Olympic racks, dumbbells up to 60kg & plate-loaded machines.' },
  { title: 'Cardio & HIIT Zone', desc: 'Commercial treadmills, Assault bikes, rowers & battle ropes.' },
  { title: 'QR Smart Check-In', desc: 'Contactless mobile QR scan at reception with instant attendance log.' },
  { title: 'Locker & Steam Shower', desc: 'Digital lockers, clean changing rooms, showers & protein bar.' },
];

export const INITIAL_MEMBER = {
  id: 'FZ-2026-0842',
  name: 'Rohan Sharma',
  phone: '+91 98765 11223',
  tier: 'Premium Member',
  plan: 'Yearly Elite',
  joiningDate: '01 Jan 2026',
  validity: '31 Dec 2026',
  checkIns: 24,
  progressKg: '8.5 kg',
  goal: 'Lean Muscle & Fat Loss',
  currentWeight: 74.5,
  startWeight: 83.0,
};

export const INITIAL_WORKOUT_PLAN = [
  { id: 'w1', day: 'Today • Push Day', title: 'Incline Dumbbell Press', sets: '4 × 10 reps', done: true },
  { id: 'w2', day: 'Today • Push Day', title: 'Flat Barbell Bench Press', sets: '4 × 8 reps', done: true },
  { id: 'w3', day: 'Today • Push Day', title: 'Overhead Shoulder Press', sets: '3 × 10 reps', done: false },
  { id: 'w4', day: 'Today • Push Day', title: 'Cable Lateral Raises', sets: '4 × 15 reps', done: false },
  { id: 'w5', day: 'Today • Push Day', title: 'Rope Tricep Pushdown', sets: '3 × 12 reps', done: false },
];

export const INITIAL_DIET_PLAN = [
  { id: 'd1', meal: '07:30 AM • Breakfast', items: '60g Oats + 1 Scoop Whey + 10 Almonds', calories: '420 kcal', done: true },
  { id: 'd2', meal: '01:30 PM • Lunch', items: '150g Paneer/Chicken + 2 Multigrain Roti + Salad', calories: '580 kcal', done: true },
  { id: 'd3', meal: '05:30 PM • Pre-Workout', items: '1 Banana + Black Coffee', calories: '110 kcal', done: false },
  { id: 'd4', meal: '08:30 PM • Dinner', items: 'Grilled Tofu/Fish + Sautéed Veggies + Dal', calories: '460 kcal', done: false },
];

export const INITIAL_PROGRESS = [
  { month: 'Jul', weight: 83.0, bodyFat: 24 },
  { month: 'Aug', weight: 81.2, bodyFat: 22.5 },
  { month: 'Sep', weight: 79.4, bodyFat: 21 },
  { month: 'Oct', weight: 77.6, bodyFat: 19.5 },
  { month: 'Nov', weight: 75.8, bodyFat: 18 },
  { month: 'Dec', weight: 74.5, bodyFat: 16.8 },
];

export const INITIAL_PAYMENTS = [
  { id: 'INV-9042', date: '01 Jan 2026', plan: 'Yearly Elite Plan', amount: '₹12,999', method: 'UPI / Razorpay', status: 'Paid' },
  { id: 'INV-8410', date: '15 Nov 2025', plan: 'Personal Training Add-on', amount: '₹2,500', method: 'UPI', status: 'Paid' },
];

export const ADMIN_STATS = {
  totalMembers: 2540,
  membersGrowth: '+12%',
  monthlyRevenue: '₹2,48,000',
  revenueGrowth: '+18%',
  todayAttendance: 432,
  attendanceGrowth: '+8%',
  activeMembershipPct: 68,
  revenueSeries: [
    { month: 'Jan', amount: 185000 },
    { month: 'Feb', amount: 198000 },
    { month: 'Mar', amount: 210000 },
    { month: 'Apr', amount: 222000 },
    { month: 'May', amount: 235000 },
    { month: 'Jun', amount: 248000 },
  ],
};

export const INITIAL_MEMBERS_LIST = [
  { id: 'FZ-2026-0842', name: 'Rohan Sharma', phone: '+91 98765 11223', plan: 'Yearly Elite', expiry: '31 Dec 2026', status: 'Active', dues: 0 },
  { id: 'FZ-2026-0911', name: 'Sneha Gupta', phone: '+91 98334 55667', plan: 'Quarterly', expiry: '12 Dec 2026', status: 'Expiring Soon', dues: 0 },
  { id: 'FZ-2026-0945', name: 'Arjun Patel', phone: '+91 97112 88990', plan: 'Monthly', expiry: '08 Dec 2026', status: 'Expiring Soon', dues: 1499 },
  { id: 'FZ-2026-0988', name: 'Neha Verma', phone: '+91 99556 77881', plan: 'Half-Yearly', expiry: '15 May 2027', status: 'Active', dues: 0 },
];
