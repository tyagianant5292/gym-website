// ─────────────────────────────────────────────────────────────
//  GYM by infinityagi — central site data.
//  Yahan sab kuch ek jagah hai. Prices / phone / trainers change
//  karne ke liye bas is file ko edit karo — pura site update ho jayega.
// ─────────────────────────────────────────────────────────────

// Canonical site URL — Vercel pe production domain se auto set hota hai,
// local pe localhost. Custom domain add karo to yahan hardcode kar dena.
export const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const site = {
  name: "GYM by infinityagi",
  brandLead: "GYM",
  brandAccent: "by infinityagi",
  tagline: "Train Hard, Get Results",
  city: "Abu Dhabi",
  description:
    "A modern strength & fitness gym in Abu Dhabi. 24/7 access, premium equipment and expert coaching. Come train with us.",
  rating: 4.1,
  reviewCount: 168,
  primaryPhone: "+971 54 710 0000",
  primaryPhoneHref: "tel:+971547100000",
  whatsapp: "+971 54 710 0000",
  whatsappHref: "https://wa.me/971547100000",
  // Jahan contact form ki inquiries email honi chahiye (owner ka inbox):
  notifyEmail: "info@infinityagi.com",
  socials: {
    instagram: "https://instagram.com/fitinfinityagi",
    facebook: "https://facebook.com/fitinfinityagi",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=gym+Abu+Dhabi",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=gym+Abu+Dhabi",
  },
} as const;

export const branches = [
  {
    name: "Main Branch",
    area: "Abu Dhabi, UAE",
    hours: "Open 24 Hours",
    phone: "+971 54 710 0000",
    phoneHref: "tel:+971547100000",
    maps: "https://www.google.com/maps/search/?api=1&query=gym+Abu+Dhabi",
    highlight: true,
  },
  {
    name: "Branch 2",
    area: "Abu Dhabi, UAE",
    hours: "6:00 AM – 12:00 AM",
    phone: "+971 54 710 0000",
    phoneHref: "tel:+971547100000",
    maps: "https://www.google.com/maps/search/?api=1&query=gym+Abu+Dhabi",
    highlight: false,
  },
  {
    name: "Branch 3",
    area: "Abu Dhabi, UAE",
    hours: "11:00 AM – 12:00 AM",
    phone: "+971 54 710 0000",
    phoneHref: "tel:+971547100000",
    maps: "https://www.google.com/maps/search/?api=1&query=gym+Abu+Dhabi",
    highlight: false,
  },
] as const;

export const facilities = [
  {
    icon: "dumbbell",
    title: "Free Weights Zone",
    desc: "Full range of dumbbells, Olympic barbells, power racks and platforms for serious lifting.",
  },
  {
    icon: "machine",
    title: "Strength Machines",
    desc: "Plate-loaded and pin-loaded machines for every muscle group — chest, back, legs, arms and more.",
  },
  {
    icon: "clock",
    title: "24/7 Access",
    desc: "Main branch never closes. Train on your schedule — early morning, midnight, whenever the grind calls.",
  },
  {
    icon: "cardio",
    title: "Cardio Deck",
    desc: "Treadmills, bikes, ellipticals and rowers to torch fat and build conditioning.",
  },
  {
    icon: "coach",
    title: "Personal Training",
    desc: "Certified coaches for mass gain, muscular repair, fat loss and contest prep. Programs built for you.",
  },
  {
    icon: "shake",
    title: "Supplements & Nutrition",
    desc: "Protein, mass gainers and fat-loss support on-site with guidance from the team.",
  },
] as const;

export const plans = [
  {
    name: "Day Pass",
    price: "10",
    period: "per day",
    tagline: "Just passing through",
    features: ["Full gym access", "All equipment", "No commitment"],
    featured: false,
  },
  {
    name: "Monthly",
    price: "100",
    period: "per month",
    tagline: "Get consistent",
    features: [
      "Unlimited 24/7 access",
      "All equipment & zones",
      "Fitness assessment",
      "Locker access",
    ],
    featured: true,
  },
  {
    name: "3 Months",
    price: "280",
    period: "for 3 months",
    tagline: "Best value",
    features: [
      "Everything in Monthly",
      "Save AED 20 vs monthly",
      "Diet consultation",
      "Progress tracking",
    ],
    featured: false,
  },
  {
    name: "6 Months",
    price: "500",
    period: "for 6 months",
    tagline: "Go all in",
    features: [
      "Everything in 3 Months",
      "Save AED 100",
      "1 free PT session / month",
      "Priority support",
    ],
    featured: false,
  },
] as const;

// Personal Training packages (AED 700–1200)
export const ptPlans = [
  {
    name: "PT Starter",
    price: "700",
    period: "per month",
    sessions: "8 sessions",
    features: ["8 PT sessions / month", "Custom workout plan", "Form correction"],
    featured: false,
  },
  {
    name: "PT Pro",
    price: "950",
    period: "per month",
    sessions: "12 sessions",
    features: [
      "12 PT sessions / month",
      "Workout + diet plan",
      "Bi-weekly progress reviews",
    ],
    featured: true,
  },
  {
    name: "PT Elite",
    price: "1,200",
    period: "per month",
    sessions: "16 sessions",
    features: [
      "16 PT sessions / month",
      "Full diet & supplement plan",
      "Weekly check-ins",
      "WhatsApp support",
    ],
    featured: false,
  },
] as const;

export const trainers = [
  {
    name: "Anant Tyagi",
    role: "Founder & Head Coach",
    specialty: "Strength · Programming",
    initials: "AT",
  },
  {
    name: "Maalik",
    role: "Strength Coach",
    specialty: "Powerlifting · Mass Gain",
    initials: "MK",
  },
  {
    name: "Vivek Saini",
    role: "Bodybuilding Coach",
    specialty: "Hypertrophy · Contest Prep",
    initials: "VS",
  },
  {
    name: "Faraz",
    role: "Conditioning Coach",
    specialty: "Fat Loss · HIIT",
    initials: "FZ",
  },
  {
    name: "Aamir",
    role: "Functional Coach",
    specialty: "Mobility · Athletic",
    initials: "AM",
  },
] as const;

export const reviews = [
  {
    name: "Mohammed A.",
    rating: 5,
    text: "Best gym around. Heavy weights, real atmosphere, and the coaches actually know their stuff. Been training here 2 years.",
  },
  {
    name: "Vikram S.",
    rating: 5,
    text: "24 hours is a game changer for my shift work. Equipment is well maintained and the crowd is serious about training. No ego, all grind.",
  },
  {
    name: "Karim H.",
    rating: 4,
    text: "Great value for money and solid free-weights section. Got my nutrition sorted with the team and finally started seeing gains.",
  },
] as const;
