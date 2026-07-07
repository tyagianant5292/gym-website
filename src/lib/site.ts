// ─────────────────────────────────────────────────────────────
//  Tiger Gym — central site data.
//  Yahan sab kuch ek jagah hai. Prices / phone / address change
//  karne ke liye bas is file ko edit karo — pura site update ho jayega.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Tiger Gym",
  tagline: "No Pain No Gain",
  city: "Abu Dhabi",
  description:
    "Abu Dhabi's hardcore strength & bodybuilding gym. 24/7 access, heavy iron, expert coaching. Walk in a beginner, walk out a beast.",
  rating: 4.1,
  reviewCount: 168,
  primaryPhone: "+971 2 553 7882",
  primaryPhoneHref: "tel:+97125537882",
  whatsapp: "+971 52 689 1869",
  whatsappHref: "https://wa.me/971526891869",
  // Jahan contact form ki inquiries email honi chahiye (gym owner ka inbox):
  notifyEmail: "tigergym_uae@gmail.com",
  socials: {
    instagram: "https://instagram.com/tigergym_uae",
    facebook: "https://facebook.com/people/Tiger-Gym-Tourist-Club",
    googleMaps: "https://www.google.com/maps/search/?api=1&query=Tiger+Gym+Al+Hisn+Abu+Dhabi",
    googleReviews: "https://www.google.com/maps/search/?api=1&query=Tiger+Gym+Abu+Dhabi",
  },
} as const;

export const branches = [
  {
    name: "Al Hisn (Main)",
    area: "Al Hisn - W4, Abu Dhabi",
    hours: "Open 24 Hours",
    phone: "+971 2 553 7882",
    phoneHref: "tel:+97125537882",
    maps: "https://www.google.com/maps/search/?api=1&query=Tiger+Gym+Al+Hisn+W4+Abu+Dhabi",
    highlight: true,
  },
  {
    name: "Tourist Club",
    area: "Tourist Club Area, Abu Dhabi",
    hours: "11:00 AM – 12:00 AM",
    phone: "+971 52 689 1869",
    phoneHref: "tel:+971526891869",
    maps: "https://www.google.com/maps/search/?api=1&query=Tiger+Gym+Tourist+Club+Abu+Dhabi",
    highlight: false,
  },
  {
    name: "Mussafah",
    area: "Mussafah, Abu Dhabi",
    hours: "6:00 AM – 12:00 AM",
    phone: "+971 52 689 1869",
    phoneHref: "tel:+971526891869",
    maps: "https://www.google.com/maps/search/?api=1&query=Tiger+Gym+Mussafah+Abu+Dhabi",
    highlight: false,
  },
] as const;

export const facilities = [
  {
    icon: "dumbbell",
    title: "Free Weights Zone",
    desc: "Full range of dumbbells up to 60kg, Olympic barbells, power racks and platforms for serious lifting.",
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
    price: "50",
    period: "per day",
    tagline: "Just passing through",
    features: ["Full gym access", "All equipment", "No commitment"],
    featured: false,
  },
  {
    name: "Monthly",
    price: "250",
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
    name: "Quarterly",
    price: "600",
    period: "3 months",
    tagline: "Best value",
    features: [
      "Everything in Monthly",
      "1 free PT session / month",
      "Diet consultation",
      "Save AED 150",
    ],
    featured: false,
  },
  {
    name: "Annual",
    price: "2,000",
    period: "per year",
    tagline: "All in",
    features: [
      "Everything in Quarterly",
      "4 free PT sessions",
      "Priority booking",
      "2 months free",
    ],
    featured: false,
  },
] as const;

export const trainers = [
  {
    name: "Coach Ahmed",
    role: "Head Strength Coach",
    specialty: "Powerlifting · Mass Gain",
    initials: "AH",
  },
  {
    name: "Coach Rizwan",
    role: "Bodybuilding Specialist",
    specialty: "Contest Prep · Hypertrophy",
    initials: "RZ",
  },
  {
    name: "Coach Sara",
    role: "Fat Loss & Conditioning",
    specialty: "HIIT · Nutrition",
    initials: "SR",
  },
] as const;

export const reviews = [
  {
    name: "Mohammed A.",
    rating: 5,
    text: "Best hardcore gym in Abu Dhabi. Heavy weights, real atmosphere, and the coaches actually know their stuff. Been training here 2 years.",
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
