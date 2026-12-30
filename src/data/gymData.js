export const BRAND = {
  name: 'IRONVAULT',
  fullName: 'IRONVAULT FITNESS',
  tagline: 'BUILD STRENGTH. DEFINE YOURSELF.',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210', // Digits only for wa.me link
  whatsappMessage:
    'Hi IronVault Fitness! I would like to claim the free trial session and learn more about your memberships.',
  email: 'hello@ironvaultfitness.com',
  address: 'Level 4, Meridian Tower, MG Road, Indiranagar, Bengaluru 560038',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.012832934966!2d77.6387!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzgnMTkuMyJF!5e0!3m2!1sen!2sin!4v1700000000000',
  hours: [
    { days: 'Monday – Saturday', time: '5:00 AM – 11:00 PM' },
    { days: 'Sunday', time: '6:00 AM – 10:00 AM' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
    twitter: 'https://x.com',
  },
  // Set to your Formspree / Web3Forms endpoint to enable live email delivery.
  // While empty, the form validates locally and presents a clear demo confirmation.
  formEndpoint: '',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'equipment', label: 'Equipment' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'testimonials', label: 'Transformations' },
  { id: 'membership', label: 'Membership' },
  { id: 'contact', label: 'Contact' },
]

export const HERO_DATA = {
  eyebrow: 'EST. 2016 • LUXURY PERFORMANCE CLUB',
  headlineLine1: 'FORGE YOUR',
  headlineLine2: 'STRONGEST SELF.',
  subtext:
    'More than a gym. A community built around strength, discipline, performance and transformation.',
  heroImage:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=85',
  offer: {
    badge: 'NEW YEAR FITNESS OFFER',
    title: '12 MONTHS MEMBERSHIP — ₹7,999 ONLY',
    subtitle: 'LIMITED PERIOD OFFER',
    cta: 'CLAIM YOUR OFFER',
  },
  stats: [
    { value: 2500, suffix: '+', label: 'Active Members' },
    { value: 25, suffix: '+', label: 'Expert Trainers' },
    { value: 40, suffix: '+', label: 'Modern Equipment Stations' },
  ],
}

export const ABOUT_DATA = {
  label: 'ABOUT IRONVAULT',
  title: 'NOT JUST A GYM. A MOVEMENT.',
  intro:
    'IronVault Fitness was engineered for people who refuse average. Inside our 18,000 sq. ft. dark-luxury sanctuary, architectural lighting meets championship-grade biomechanics.',
  philosophy:
    'We believe training is the highest form of self-respect. Every barbell knurl, every acoustic zone, and every coaching protocol is designed to remove friction between who you are today and who you are becoming.',
  badgeValue: '10+',
  badgeLabel: 'YEARS OF EXCELLENCE',
  primaryImage:
    'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85',
  secondaryImage:
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=900&q=85',
  values: [
    {
      title: 'Expert Guidance',
      description: 'CSCS & internationally certified coaches guiding every rep.',
      icon: 'Award',
    },
    {
      title: 'Performance Driven',
      description: 'Data-backed programming engineered for measurable progress.',
      icon: 'Target',
    },
    {
      title: 'Community Focused',
      description: 'Train alongside driven individuals who raise your standard.',
      icon: 'Users',
    },
  ],
}

export const FACILITIES_DATA = [
  {
    id: 'strength',
    category: '01 / POWER',
    title: 'Strength Training',
    description:
      'Professional strength equipment, free weights and dedicated lifting zones.',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85',
    span: 'lg:col-span-7',
    height: 'h-[360px] md:h-[420px]',
  },
  {
    id: 'personal-training',
    category: '02 / BESPOKE',
    title: 'Personal Training',
    description: 'One-on-one coaching and customized fitness plans.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=85',
    span: 'lg:col-span-5',
    height: 'h-[360px] md:h-[420px]',
  },
  {
    id: 'zumba',
    category: '03 / RHYTHM',
    title: 'Zumba & Dance Fitness',
    description:
      'High-energy group workouts and dance-based fitness sessions.',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85',
    span: 'lg:col-span-4',
    height: 'h-[340px] md:h-[380px]',
  },
  {
    id: 'yoga',
    category: '04 / RECOVERY',
    title: 'Yoga & Meditation',
    description: 'Flexibility, mindfulness, recovery and balance.',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=85',
    span: 'lg:col-span-4',
    height: 'h-[340px] md:h-[380px]',
  },
  {
    id: 'hiit',
    category: '05 / CONDITIONING',
    title: 'HIIT & Functional Training',
    description:
      'High-intensity workouts designed to improve stamina and performance.',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1000&q=85',
    span: 'lg:col-span-4',
    height: 'h-[340px] md:h-[380px]',
  },
  {
    id: 'cardio',
    category: '06 / ENDURANCE',
    title: 'Cardio Zone',
    description: 'Advanced cardio machines for endurance and conditioning.',
    image:
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=1400&q=85',
    span: 'lg:col-span-12',
    height: 'h-[320px] md:h-[360px]',
  },
]

export const EQUIPMENT_DATA = [
  {
    id: 'treadmills',
    name: 'Commercial Treadmills',
    series: 'VAULT CARDIO X9',
    description:
      'Low-impact slatted decks with 24 km/h sprints and real-time biometric telemetry.',
    image:
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'elliptical',
    name: 'Advanced Elliptical Machines',
    series: 'AEROSTRIDE PRO',
    description:
      'Zero-joint-stress dual-action stride engineered for high-output aerobic conditioning.',
    image:
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'smith',
    name: 'Smith Machines',
    series: 'COUNTERBALANCE S1',
    description:
      'Linear-bearing hardened steel shafts for razor-smooth vertical pressing and squats.',
    image:
      'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'cable',
    name: 'Cable Crossover Machines',
    series: 'VECTOR DUAL STACK',
    description:
      'Aircraft-grade braided cables with 2:1 tension ratios and 360° articulating pulleys.',
    image:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'barbells',
    name: 'Olympic Barbells',
    series: 'CALIBRATED STEEL',
    description:
      'Competition-spec 215,000 PSI alloy bars featuring needle bearings and precision knurl.',
    image:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'dumbbells',
    name: 'Dumbbell Racks',
    series: 'URETHANE 2.5–60 KG',
    description:
      'Three-tier custom knurled stainless steel dumbbells spanning every progressive overload.',
    image:
      'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'leg-press',
    name: 'Leg Press Machines',
    series: 'ISO-45 HEAVY',
    description:
      '45-degree plate-loaded sled rated to 900 kg with ergonomic hip-tracking seat geometry.',
    image:
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'squat-rack',
    name: 'Professional Squat Racks',
    series: 'MONOLITH 11-GAUGE',
    description:
      'Laser-cut 3×3 upright power cages integrated with Olympic lifting platforms.',
    image:
      'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=900&q=85',
  },
]

export const TRAINERS_DATA = [
  {
    id: 'alex',
    name: 'Alex Morgan',
    role: 'Strength & Conditioning',
    experience: '11 Years Exp.',
    bio: 'Former national powerlifting coach specializing in maximal force output and hypertrophy.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85',
    socials: { instagram: 'https://instagram.com', twitter: 'https://x.com', linkedin: 'https://linkedin.com' },
  },
  {
    id: 'ryan',
    name: 'Ryan Carter',
    role: 'Body Transformation',
    experience: '9 Years Exp.',
    bio: 'Precision nutrition strategist and recomposition specialist with 400+ client transformations.',
    image:
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=85',
    socials: { instagram: 'https://instagram.com', twitter: 'https://x.com', linkedin: 'https://linkedin.com' },
  },
  {
    id: 'sophia',
    name: 'Sophia Williams',
    role: 'Yoga & Mobility',
    experience: '8 Years Exp.',
    bio: 'RYT-500 mobility architect blending breathwork, joint longevity, and athletic recovery.',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
    socials: { instagram: 'https://instagram.com', twitter: 'https://x.com', linkedin: 'https://linkedin.com' },
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    role: 'Functional Fitness',
    experience: '10 Years Exp.',
    bio: 'HIIT and hybrid-athlete programmer focused on explosive conditioning and metabolic resilience.',
    image:
      'https://images.unsplash.com/photo-1534438097545-a2c22c57f2ad?auto=format&fit=crop&w=900&q=85',
    socials: { instagram: 'https://instagram.com', twitter: 'https://x.com', linkedin: 'https://linkedin.com' },
  },
]

export const TRANSFORMATIONS_DATA = [
  {
    id: 't1',
    name: 'Arjun Mehta',
    duration: '16 WEEKS',
    metric: '-18 KG • +6 KG LEAN MUSCLE',
    achievement:
      'Dropped from 29% to 13% body fat through structured strength blocks and weekly macro adjustments.',
    beforeImage:
      'https://images.unsplash.com/photo-1583454155184-870a1f63aebc?auto=format&fit=crop&w=900&q=85',
    afterImage:
      'https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 't2',
    name: 'Neha Kapoor',
    duration: '12 WEEKS',
    metric: '1.5× BODYWEIGHT DEADLIFT',
    achievement:
      'Built explosive lower-body strength, eliminated back pain, and completed her first half marathon.',
    beforeImage:
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=85',
    afterImage:
      'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=900&q=85',
  },
]

export const TESTIMONIALS_DATA = [
  {
    id: 'rev1',
    name: 'Vikram Rao',
    duration: 'Member for 2 Years',
    rating: 5,
    quote:
      'The lighting, the calibrated racks, the energy at 6 AM — nothing else in the city comes close. My deadlift went up 45 kg in six months.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85',
  },
  {
    id: 'rev2',
    name: 'Priya Nair',
    duration: 'Member for 14 Months',
    rating: 5,
    quote:
      'IronVault completely changed how I approach fitness. Sophia’s mobility sessions paired with strength coaching made me feel unstoppable.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85',
  },
  {
    id: 'rev3',
    name: 'Rohan Malhotra',
    duration: 'Member for 18 Months',
    rating: 5,
    quote:
      'Every detail feels like an international performance club. The trainers actually track your progressive overload instead of guessing.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=85',
  },
  {
    id: 'rev4',
    name: 'Ananya Deshmukh',
    duration: 'Member for 1 Year',
    rating: 5,
    quote:
      'Walking into IronVault is the highlight of my day. Zero clutter, immaculate equipment, and a community that genuinely pushes you.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85',
  },
]

export const VIDEO_TESTIMONIALS_DATA = [
  {
    id: 'vid1',
    name: 'Karan Singhania',
    title: 'From Corporate Burnout to Sub-14% Body Fat',
    duration: '01:24',
    thumbnail:
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=800&q=85',
    // Royalty-free sample video (replace with your own hosted MP4 testimonials)
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
  {
    id: 'vid2',
    name: 'Meera Joshi',
    title: 'Building Strength & Confidence in 12 Weeks',
    duration: '01:48',
    thumbnail:
      'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=85',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
  {
    id: 'vid3',
    name: 'Siddharth Verma',
    title: 'Why I Switched to IronVault Elite Coaching',
    duration: '01:12',
    thumbnail:
      'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=85',
    videoUrl:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  },
]

export const PRICING_DATA = [
  {
    id: 'basic',
    name: 'BASIC',
    price: '₹999',
    period: '/ Month',
    tagline: 'Essential access to build a consistent training habit.',
    popular: false,
    features: [
      'Gym access',
      'Standard equipment access',
      'Locker facility',
      'General workout guidance',
    ],
    cta: 'GET STARTED',
  },
  {
    id: 'pro',
    name: 'PRO',
    price: '₹1,999',
    period: '/ Month',
    tagline: 'Our most balanced plan for serious results and group energy.',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      'Full gym access',
      'Personal workout assessment',
      'Group fitness classes',
      'Diet consultation',
      'Locker facility',
    ],
    cta: 'CHOOSE PRO',
  },
  {
    id: 'elite',
    name: 'ELITE',
    price: '₹3,499',
    period: '/ Month',
    tagline: 'Uncompromising 1-on-1 coaching and concierge performance care.',
    popular: false,
    features: [
      'Everything in Pro',
      'Personal trainer sessions',
      'Customized fitness program',
      'Priority booking',
      'Premium support',
    ],
    cta: 'GO ELITE',
  },
]

export const GALLERY_DATA = [
  {
    id: 'g1',
    title: 'The Main Iron Floor',
    category: 'INTERIOR',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    title: 'Heavy Compound Session',
    category: 'TRAINING',
    image:
      'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=85',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g3',
    title: 'Precision Dumbbell Array',
    category: 'EQUIPMENT',
    image:
      'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=900&q=85',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'g4',
    title: 'Evening Conditioning Crew',
    category: 'GROUP',
    image:
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=85',
    className: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 'g5',
    title: 'Barbell Discipline',
    category: 'STRENGTH',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85',
    className: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'g6',
    title: 'Mind-Muscle Focus',
    category: 'RECOVERY',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=85',
    className: 'md:col-span-1 md:row-span-1',
  },
]
