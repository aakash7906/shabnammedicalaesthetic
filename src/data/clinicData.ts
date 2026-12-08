import type {
  GalleryItem,
  Service,
  SkincareBrand,
  Testimonial,
} from '@/types/clinic'

export const CLINIC_INFO = {
  name: 'Shabnam Medical Aesthetic',
  shortName: 'Shabnam Aesthetic',
  tagline: 'Top Medical Aesthetic Clinic in Laval & Montreal',
  heroHeadline: 'Best customized treatments to deliver exceptional, long-lasting results.',
  heroSubheadline:
    'Experience painless, safe, non-surgical aesthetic treatments designed to enhance your natural beauty and confidence.',
  address: '2525 Bd Daniel-Johnson #300, Laval, Quebec H7T 1S9',
  phones: ['(514) 553-7373', '(450) 505-7373'],
  email: 'info@shabnammedicalaesthetic.com',
  hoursPrimary: 'Tuesday – Saturday: 10:00 AM – 5:00 PM',
  hoursExtended: 'Monday – Saturday: 10:00 AM – 6:00 PM (By Appointment)',
  closedDays: 'Sunday & Monday (Walk-ins)',
  website: 'https://shabnammedicalaesthetic.com/en/',
} as const

export const CLINIC_PILLARS = [
  {
    id: 'expert',
    title: 'Expert You Can Trust',
    description:
      'Our clinic is led by certified Canadian aesthetic nursing experts and trained professionals dedicated to safe, natural-looking results.',
    image: '/images/pillar-1.png',
  },
  {
    id: 'precision',
    title: 'No Guesswork. Precise Treatments',
    description:
      'We believe in complete transparency and personalized skin analysis so every treatment plan fits your exact anatomy and goals.',
    image: '/images/pillar-2.png',
  },
  {
    id: 'safety',
    title: 'Adhered to Safety & Comfort',
    description:
      'Every procedure follows strict Health Canada and clinical safety guidelines inside a calm, clean, and welcoming environment.',
    image: '/images/pillar-3.png',
  },
] as const

export const SERVICES: Service[] = [
  {
    id: 'dermal-filler',
    slug: 'dermal-filler',
    name: 'Dermal Filler',
    shortName: 'Dermal Fillers',
    category: 'Injectables',
    tagline: 'Restore volume, contour facial features & soften deep lines naturally.',
    description:
      'Expert hyaluronic acid dermal filler treatments in Laval and Montreal to enhance facial harmony and rejuvenate your skin.',
    overview:
      'Our dermal filler treatments use biocompatible, Health Canada-approved hyaluronic acid gels to gently restore lost facial volume, refine lip contours, lift cheeks, and soften nasolabial folds while preserving natural expression.',
    image: '/images/dermal-filler.jpg',
    duration: '30 – 45 min',
    downtime: 'Minimal (24–48 hrs mild swelling)',
    recommendedSessions: '1 session (touch-up at 2 weeks if needed)',
    resultsDuration: '9 – 18 months',
    featured: true,
    benefits: [
      'Immediate, natural-looking volume restoration',
      'Balanced facial symmetry and subtle lip enhancement',
      'Hydrates skin from within with hyaluronic acid',
      'Non-surgical procedure with minimal recovery time',
    ],
    idealFor: [
      'Lip volume & border definition',
      'Cheek & mid-face lifting',
      'Nasolabial folds & marionette lines',
      'Jawline & chin contouring',
    ],
    options: [
      {
        id: 'lips',
        label: 'Lip Enhancement',
        duration: '30 min',
        description: 'Soft hydration and natural shape definition tailored to your facial proportions.',
      },
      {
        id: 'cheeks',
        label: 'Cheeks & Mid-Face',
        duration: '45 min',
        description: 'Restores youthful lift and structural support to the mid-face.',
      },
      {
        id: 'jaw-chin',
        label: 'Jawline & Chin Contour',
        duration: '45 min',
        description: 'Refines profile balance and sharpens lower-face definition.',
      },
    ],
    preCare: [
      'Avoid blood-thinning supplements (fish oil, vitamin E, aspirin) 48 hours prior if medically cleared.',
      'Avoid alcohol 24 hours before your appointment to minimize bruising.',
      'Arrive with a clean face free of makeup when possible.',
    ],
    postCare: [
      'Avoid touching or massaging the treated area for 24 hours.',
      'Skip strenuous exercise, saunas, and excessive heat for 24–48 hours.',
      'Apply a gentle cool compress if mild swelling occurs.',
    ],
    faqs: [
      {
        question: 'Do dermal fillers hurt?',
        answer:
          'We apply a topical numbing cream and use fillers formulated with lidocaine for maximum comfort throughout the session.',
      },
      {
        question: 'When will I see my final results?',
        answer:
          'Volume is visible immediately, with final settled results appearing once any mild swelling subsides within 7 to 14 days.',
      },
    ],
  },
  {
    id: 'skin-booster',
    slug: 'skin-booster',
    name: 'Skin Booster',
    shortName: 'Skin Booster',
    category: 'Skin Rejuvenation',
    tagline: 'Deep micro-hydration for luminous, supple, glass-like skin.',
    description:
      'Boost hydration, improve elasticity, and achieve a radiant glow with micro-droplet skin booster treatments in Laval & Montreal.',
    overview:
      'Unlike traditional volumizing fillers, Skin Boosters deliver micro-droplets of stabilized hyaluronic acid and revitalizing nutrients directly into the dermis to improve skin quality, elasticity, fine lines, and luminosity.',
    image: '/images/skin-booster.png',
    duration: '30 – 45 min',
    downtime: '12 – 24 hours mild redness',
    recommendedSessions: '2 – 3 sessions spaced 4 weeks apart',
    resultsDuration: '6 – 9 months',
    featured: true,
    benefits: [
      'Intense deep dermal hydration that creams cannot reach',
      'Improves fine crepey lines on face, neck, and décolletage',
      'Enhances skin firmness, bounce, and natural glow',
      'Zero change to facial structure or expressions',
    ],
    idealFor: [
      'Dehydrated or dull complexion',
      'Fine lines around cheeks and under-eyes',
      'Neck & hand rejuvenation',
      'Pre-event skin radiance',
    ],
    options: [
      {
        id: 'full-face',
        label: 'Full Face Radiance',
        duration: '40 min',
        description: 'Comprehensive micro-hydration across cheeks, lower face, and forehead.',
      },
      {
        id: 'neck-decollete',
        label: 'Neck & Décolletage',
        duration: '35 min',
        description: 'Targets horizontal neck lines and restores smooth skin texture.',
      },
    ],
    preCare: [
      'Discontinue retinoids or exfoliating acids 48 hours prior.',
      'Stay well hydrated in the 24 hours leading up to your visit.',
    ],
    postCare: [
      'Keep skin clean and avoid makeup for 12 hours.',
      'Use broad-spectrum SPF 30+ daily and gentle moisturizer.',
    ],
    faqs: [
      {
        question: 'How is a Skin Booster different from Dermal Filler?',
        answer:
          'Skin Boosters do not add volume or alter facial contours; they spread smoothly in the dermis to hydrate and improve overall skin quality.',
      },
    ],
  },
  {
    id: 'botulinum-toxin',
    slug: 'botulinum-toxin',
    name: 'Botox (Botulinum Toxin / Dysport)',
    shortName: 'Botulinum Toxin',
    category: 'Injectables',
    tagline: 'Smooth expression lines while keeping your natural facial warmth.',
    description:
      'Precision Botox & Dysport treatments in Laval & Montreal to soften forehead lines, frown lines, and crow’s feet.',
    overview:
      'As a trusted Botox and Dysport clinic in Laval, our approach focuses on micro-precision dosing that relaxes overactive facial muscles responsible for dynamic wrinkles—leaving you looking rested, brighter, and completely natural.',
    image: '/images/botulinum-toxin.jpg',
    duration: '15 – 25 min',
    downtime: 'None (return to daily routine immediately)',
    recommendedSessions: '1 session every 3 – 4 months',
    resultsDuration: '3 – 4 months',
    featured: true,
    benefits: [
      'Softens forehead creases, frown lines, and crow’s feet',
      'Prevents new deep-set expression lines from forming',
      'Quick lunchtime procedure with zero downtime',
      'Customized dosing for natural, non-frozen movement',
    ],
    idealFor: [
      'Forehead & glabella (11s) lines',
      'Crow’s feet around the eyes',
      'Brow lift & gummy smile softening',
      'Masseter / jawline tension relief',
    ],
    options: [
      {
        id: 'upper-face',
        label: 'Upper Face (Forehead, 11s & Eyes)',
        duration: '20 min',
        description: 'Balanced smoothing of the upper third of the face for a refreshed look.',
      },
      {
        id: 'single-area',
        label: 'Targeted Single Area',
        duration: '15 min',
        description: 'Focused treatment for frown lines, crow’s feet, or brow lift.',
      },
      {
        id: 'masseter',
        label: 'Masseter / Jawline Slimming',
        duration: '20 min',
        description: 'Relaxes clenching muscles and softens a square jawline.',
      },
    ],
    preCare: [
      'Avoid alcohol and anti-inflammatory medications 24 hours before treatment.',
      'Inform your specialist of any recent neuromuscular treatments.',
    ],
    postCare: [
      'Remain upright for 4 hours following injections.',
      'Avoid rubbing the treated areas or strenuous workouts for 24 hours.',
    ],
    faqs: [
      {
        question: 'How soon do Botox / Dysport results appear?',
        answer:
          'You will begin noticing muscle relaxation within 3 to 5 days, with full smoothing visible at 14 days.',
      },
    ],
  },
  {
    id: 'microneedling',
    slug: 'microneedling',
    name: 'Microneedling',
    shortName: 'Microneedling',
    category: 'Skin Rejuvenation',
    tagline: 'Stimulate natural collagen to refine texture, pores & scars.',
    description:
      'Medical-grade microneedling in Laval and Montreal to improve skin texture, reduce acne scars, and boost collagen production.',
    overview:
      'Medical microneedling creates controlled micro-channels in the skin to trigger your body’s natural wound-healing cascade, stimulating fresh collagen and elastin for smoother, firmer, and more even-toned skin.',
    image: '/images/treatment-result.png',
    duration: '45 – 60 min',
    downtime: '24 – 48 hours mild redness',
    recommendedSessions: '3 – 4 sessions spaced 4–6 weeks apart',
    resultsDuration: 'Progressive & long-lasting',
    featured: true,
    benefits: [
      'Visibly reduces acne scarring and enlarged pores',
      'Softens fine lines and uneven skin texture',
      'Boosts absorption of medical-grade serums',
      'Safe across a wide range of skin tones',
    ],
    idealFor: [
      'Acne scars & post-blemish marks',
      'Enlarged pores & rough texture',
      'Fine lines & early laxity',
      'Stretch marks',
    ],
    options: [
      {
        id: 'classic-face',
        label: 'Full Face Collagen Induction',
        duration: '45 min',
        description: 'Precision medical microneedling with hyaluronic calming serum.',
      },
      {
        id: 'face-neck',
        label: 'Face & Neck Rejuvenation',
        duration: '60 min',
        description: 'Extended collagen therapy covering both face and neck.',
      },
    ],
    preCare: [
      'Pause retinol, AHA/BHA, and active exfoliants 5 days before treatment.',
      'Avoid direct sun exposure or tanning for 1 week prior.',
    ],
    postCare: [
      'Use only gentle cleanser, hydrating balm, and mineral SPF for 72 hours.',
      'Avoid makeup and intense heat for 24–48 hours.',
    ],
    faqs: [
      {
        question: 'How many sessions are recommended?',
        answer:
          'Most clients see noticeable glow after 1 session, while 3 to 4 sessions spaced a month apart deliver optimal collagen remodeling.',
      },
    ],
  },
  {
    id: 'fraxel-laser',
    slug: 'fraxel-laser',
    name: 'Fraxel Laser',
    shortName: 'Fraxel Laser',
    category: 'Laser & Hair',
    tagline: 'Fractional laser resurfacing for sun damage, scars & deep renewal.',
    description:
      'Advanced Fraxel laser treatment in Laval and Montreal to resurface skin, fade pigmentation, and smooth wrinkles.',
    overview:
      'Fraxel fractional laser targets microscopic zones beneath the skin’s surface while leaving surrounding tissue intact—accelerating rapid healing and replacing damaged skin with fresh, smoother, more even-toned collagen.',
    image: '/images/fraxel-laser.png',
    duration: '45 – 60 min',
    downtime: '3 – 5 days mild redness & bronzing',
    recommendedSessions: '1 – 3 sessions depending on skin goals',
    resultsDuration: 'Long-term skin renewal',
    featured: true,
    benefits: [
      'Targets stubborn sun spots, melasma, and hyperpigmentation',
      'Smooths periorbital wrinkles and surgical/acne scars',
      'Stimulates deep dermal remodeling',
      'Customizable intensity for your schedule',
    ],
    idealFor: [
      'Sun damage & age spots',
      'Deep acne or textural scars',
      'Fine lines & crepey skin',
    ],
    options: [
      {
        id: 'full-face-fraxel',
        label: 'Full Face Resurfacing',
        duration: '60 min',
        description: 'Complete fractional renewal for tone, pigment, and texture.',
      },
      {
        id: 'targeted-scars',
        label: 'Targeted Scar Revision',
        duration: '40 min',
        description: 'Focused fractional laser energy on specific scar zones.',
      },
    ],
    preCare: [
      'Strictly avoid sun exposure and self-tanner for 2 weeks prior.',
      'Stop retinoids 7 days before your laser appointment.',
    ],
    postCare: [
      'Apply soothing barrier cream and SPF 50+ religiously.',
      'Allow natural flaking to shed without picking.',
    ],
    faqs: [
      {
        question: 'What does recovery feel like after Fraxel?',
        answer:
          'Expect a warm, sunburn-like sensation for the first 24 hours followed by 3–4 days of mild redness and light bronzing.',
      },
    ],
  },
  {
    id: 'laser-hair-removal',
    slug: 'laser-hair-removal',
    name: 'Laser Hair Removal',
    shortName: 'Laser Hair Removal',
    category: 'Laser & Hair',
    tagline: 'Safe, comfortable, long-lasting smooth skin with medical lasers.',
    description:
      'Effective medical-grade laser hair removal in Laval and Montreal for silky, hair-free skin year-round.',
    overview:
      'Our next-generation medical laser technology targets hair follicles with precision while integrated cooling protects the surrounding skin, delivering fast, comfortable sessions and lasting hair reduction.',
    image: '/images/clinic-feature.png',
    duration: '15 – 45 min',
    downtime: 'None',
    recommendedSessions: '6 – 8 sessions spaced 4–6 weeks apart',
    resultsDuration: 'Long-term hair reduction',
    featured: true,
    benefits: [
      'Eliminates razor burn, ingrown hairs, and waxing irritation',
      'Built-in skin cooling for maximum comfort',
      'Fast treatment times for small or full-body areas',
      'Safe, calibrated settings for diverse skin tones',
    ],
    idealFor: [
      'Underarms & bikini area',
      'Full legs & arms',
      'Face (upper lip, chin)',
      'Back & chest',
    ],
    options: [
      {
        id: 'small-area',
        label: 'Small Area (Underarms / Upper Lip / Chin)',
        duration: '15 min',
        description: 'Quick, comfortable session for targeted facial or underarm hair.',
      },
      {
        id: 'medium-area',
        label: 'Medium Area (Bikini / Half Legs)',
        duration: '30 min',
        description: 'Smooth, ingrown-free results for medium body zones.',
      },
      {
        id: 'large-area',
        label: 'Large Area (Full Legs / Back)',
        duration: '45 min',
        description: 'Comprehensive coverage with rapid pulse technology.',
      },
    ],
    preCare: [
      'Shave the treatment area 24 hours before your visit (do not wax or pluck).',
      'Avoid sun exposure and self-tanners for 2 weeks prior.',
    ],
    postCare: [
      'Avoid hot baths, saunas, and tight friction for 24 hours.',
      'Apply aloe or calming lotion and SPF on exposed areas.',
    ],
    faqs: [
      {
        question: 'Why are multiple sessions needed?',
        answer:
          'Laser energy targets follicles in their active growth phase; spacing 6–8 sessions ensures every follicle cycle is treated.',
      },
    ],
  },
  {
    id: 'hydrafacial',
    slug: 'hydrafacial',
    name: 'HydraFacial',
    shortName: 'HydraFacial',
    category: 'Skin Rejuvenation',
    tagline: 'Cleanse, extract, and infuse antioxidants for an instant red-carpet glow.',
    description:
      'Refresh and hydrate your skin with HydraFacial treatments in Laval and Montreal. Cleanse, exfoliate, and nourish your complexion.',
    overview:
      'HydraFacial combines gentle vortex-fusion cleansing, painless pore extractions, and intense antioxidant peptide hydration in one relaxing, zero-downtime medical facial suitable for every skin type.',
    image: '/images/hydrafacial.jpg',
    duration: '45 min',
    downtime: 'None (instant glow)',
    recommendedSessions: 'Monthly maintenance',
    resultsDuration: 'Immediate radiance lasting 4+ weeks',
    featured: false,
    benefits: [
      'Deeply clears congested pores without harsh squeezing',
      'Infuses hyaluronic acid, peptides, and antioxidants',
      'Instant hydration and glass-skin luminosity',
      'Zero irritation—ideal right before special events',
    ],
    idealFor: [
      'Congested pores & blackheads',
      'Dull, dehydrated skin',
      'Sensitive skin needing gentle exfoliation',
    ],
    options: [
      {
        id: 'signature-hydrafacial',
        label: 'Signature HydraFacial',
        duration: '45 min',
        description: '3-step cleanse, painless extraction, and antioxidant hydration.',
      },
      {
        id: 'deluxe-hydrafacial',
        label: 'Deluxe Booster HydraFacial',
        duration: '60 min',
        description: 'Includes targeted medical booster serum and LED light therapy.',
      },
    ],
    preCare: ['Avoid strong exfoliants 48 hours before your facial.'],
    postCare: ['Enjoy your immediate glow and apply SPF 30+ daily.'],
    faqs: [
      {
        question: 'Can I wear makeup right after a HydraFacial?',
        answer:
          'Most clients love their natural post-facial glow and go makeup-free, though you may apply clean makeup the next morning.',
      },
    ],
  },
  {
    id: 'sculptra',
    slug: 'sculptra',
    name: 'Sculptra',
    shortName: 'Sculptra',
    category: 'Injectables',
    tagline: 'Biostimulatory collagen renewal for gradual, lasting facial firmness.',
    description:
      'Stimulate your skin’s own collagen production with Sculptra treatments in Laval & Montreal for natural, gradual volume and smoothness.',
    overview:
      'Sculptra is an FDA- and Health Canada-approved poly-L-lactic acid biostimulator that works deep within the dermis to rebuild your natural collagen framework, restoring firmness and structure over time.',
    image: '/images/dermal-filler.jpg',
    duration: '45 min',
    downtime: '24 – 48 hours mild swelling',
    recommendedSessions: '2 – 3 sessions spaced 4–6 weeks apart',
    resultsDuration: 'Up to 2+ years',
    featured: false,
    benefits: [
      'Rebuilds your own natural Type I collagen',
      'Gradual, undetectable transformation over weeks',
      'Long-lasting structural support for up to 24+ months',
      'Improves skin thickness and firmness',
    ],
    idealFor: [
      'Global facial volume loss',
      'Hollow temples & lower cheeks',
      'Skin laxity & loss of elasticity',
    ],
    options: [
      {
        id: 'single-vial',
        label: '1 Vial Collagen Stimulation',
        duration: '45 min',
        description: 'Targeted collagen renewal tailored during your consultation.',
      },
      {
        id: 'two-vial-protocol',
        label: 'Full Face Restoration (2 Vials)',
        duration: '60 min',
        description: 'Comprehensive biostimulatory protocol for balanced firmness.',
      },
    ],
    preCare: ['Avoid blood-thinning supplements 48 hours prior if cleared by your doctor.'],
    postCare: [
      'Follow the 5-5-5 rule: gently massage treated areas for 5 minutes, 5 times a day, for 5 days.',
    ],
    faqs: [
      {
        question: 'When do Sculptra results appear?',
        answer:
          'Unlike traditional fillers, Sculptra works gradually as your body produces new collagen—typically becoming noticeable at 6 to 12 weeks.',
      },
    ],
  },
  {
    id: 'belkyra',
    slug: 'belkyra',
    name: 'Belkyra',
    shortName: 'Belkyra',
    category: 'Injectables',
    tagline: 'Non-surgical submental contouring to refine your chin profile.',
    description:
      'Transform your profile with Belkyra, a non-surgical chin fat reduction treatment at Shabnam Medical Aesthetic.',
    overview:
      'Belkyra uses synthesized deoxycholic acid—a naturally occurring molecule in the body—to permanently break down targeted fat cells beneath the chin, sculpting a sharper, more defined jawline without surgery.',
    image: '/images/belkyra.png',
    duration: '30 min',
    downtime: '3 – 5 days localized swelling',
    recommendedSessions: '2 – 4 sessions spaced 6 weeks apart',
    resultsDuration: 'Permanent fat cell reduction',
    featured: false,
    benefits: [
      'Non-surgical alternative to submental liposuction',
      'Permanently destroys targeted under-chin fat cells',
      'Enhances jawline definition and side profile',
    ],
    idealFor: ['Mild to moderate submental fullness ("double chin")', 'Profile refinement'],
    options: [
      {
        id: 'submental-contour',
        label: 'Under-Chin Profile Contouring',
        duration: '30 min',
        description: 'Customized grid mapping and precision micro-injections.',
      },
    ],
    preCare: ['Avoid alcohol and anti-inflammatories 24–48 hours before treatment.'],
    postCare: ['Use a cold pack intermittently for the first 24 hours to ease swelling.'],
    faqs: [
      {
        question: 'Are Belkyra results permanent?',
        answer:
          'Yes. Once treated fat cells are cleared by the body, they cannot store fat again.',
      },
    ],
  },
  {
    id: 'prp',
    slug: 'prp',
    name: 'PRP (Platelet-Rich Plasma)',
    shortName: 'PRP Therapy',
    category: 'Skin Rejuvenation',
    tagline: 'Harness your body’s own growth factors for skin & hair restoration.',
    description:
      'Restore your skin and hair naturally with PRP treatments in Laval & Montreal. Boost collagen and stimulate hair growth.',
    overview:
      'PRP therapy concentrates growth factors from a small sample of your own blood to naturally stimulate tissue repair, brighten under-eyes, boost facial collagen, or revitalize thinning hair follicles.',
    image: '/images/prp.png',
    duration: '45 – 60 min',
    downtime: '24 – 48 hours mild redness',
    recommendedSessions: '3 sessions spaced 4 weeks apart',
    resultsDuration: '6 – 12 months',
    featured: false,
    benefits: [
      '100% natural—uses your own autologous growth factors',
      'Improves under-eye dark circles and fine lines',
      'Stimulates dormant hair follicles for thicker density',
    ],
    idealFor: ['Hair thinning & scalp density', 'Under-eye rejuvenation', 'Overall skin vitality'],
    options: [
      {
        id: 'prp-hair',
        label: 'PRP Hair Restoration',
        duration: '45 min',
        description: 'Targets thinning crown or hairline to strengthen follicles.',
      },
      {
        id: 'prp-skin',
        label: 'PRP Facial / Under-Eye',
        duration: '60 min',
        description: 'Brightens and firms delicate skin using natural growth factors.',
      },
    ],
    preCare: ['Drink plenty of water 24 hours prior to ensure easy blood draw and rich plasma.'],
    postCare: ['Avoid washing hair or applying harsh skincare for 12–24 hours.'],
    faqs: [
      {
        question: 'Is PRP safe?',
        answer:
          'Because PRP uses your own blood plasma, there is virtually zero risk of allergic reaction.',
      },
    ],
  },
  {
    id: 'mesotherapy',
    slug: 'mesotherapy',
    name: 'Mesotherapy',
    shortName: 'Mesotherapy',
    category: 'Skin Rejuvenation',
    tagline: 'Targeted vitamin, peptide & hyaluronic micro-infusions for skin & scalp.',
    description:
      'Mesotherapy treatment for glowing skin and hair restoration at Shabnam Medical Aesthetic.',
    overview:
      'Mesotherapy delivers customized micro-infusions of vitamins, amino acids, peptides, and hyaluronic acid directly into the mesoderm to revitalize dull skin, improve microcirculation, and nourish hair follicles.',
    image: '/images/mesotherapy.png',
    duration: '30 – 45 min',
    downtime: '12 – 24 hours mild redness',
    recommendedSessions: '4 – 6 sessions',
    resultsDuration: 'Seasonal maintenance',
    featured: false,
    benefits: [
      'Customized cocktail of vitamins, peptides, and hydration',
      'Revitalizes tired, stressed skin',
      'Supports scalp nourishment and hair strength',
    ],
    idealFor: ['Dull, fatigued skin', 'Early hair thinning', 'Under-eye brightening'],
    options: [
      {
        id: 'meso-glow',
        label: 'Mesotherapy Skin Glow',
        duration: '35 min',
        description: 'Vitamin-rich dermal infusion for immediate radiance.',
      },
      {
        id: 'meso-hair',
        label: 'Mesotherapy Scalp Boost',
        duration: '35 min',
        description: 'Nutrient-dense scalp treatment to support healthy hair growth.',
      },
    ],
    preCare: ['Arrive with clean skin or freshly washed hair depending on treatment area.'],
    postCare: ['Avoid direct sun and heavy sweating for 24 hours.'],
    faqs: [
      {
        question: 'How does Mesotherapy compare to PRP?',
        answer:
          'Mesotherapy uses targeted vitamin and peptide complexes, while PRP uses your own blood growth factors—they can also be combined.',
      },
    ],
  },
  {
    id: 'laser-treatment',
    slug: 'laser-treatment',
    name: 'Laser Skin Treatment',
    shortName: 'Laser Treatment',
    category: 'Laser & Hair',
    tagline: 'Correct pigmentation, vascular redness & uneven skin tone safely.',
    description:
      'Advanced laser skin treatments in Laval & Montreal to reduce pigmentation, redness, fine lines, and sun damage.',
    overview:
      'Our medical laser protocols address vascular redness, sun spots, uneven tone, and mild skin laxity with calibrated wavelengths customized for your skin type and goals.',
    image: '/images/fraxel-laser.png',
    duration: '30 – 45 min',
    downtime: '24 – 72 hours mild warmth/redness',
    recommendedSessions: '2 – 4 sessions',
    resultsDuration: 'Long-term clarity with SPF maintenance',
    featured: false,
    benefits: [
      'Fades sun spots, redness, and broken capillaries',
      'Improves overall skin clarity and radiance',
      'Non-invasive with rapid recovery',
    ],
    idealFor: ['Rosacea & facial redness', 'Sun spots & uneven tone', 'Mild texture concerns'],
    options: [
      {
        id: 'pigment-vascular',
        label: 'Tone & Redness Correction',
        duration: '35 min',
        description: 'Targets sun spots and diffuse redness for an even complexion.',
      },
    ],
    preCare: ['Avoid sun exposure and self-tanners for 2 weeks prior.'],
    postCare: ['Apply broad-spectrum SPF 50+ daily and avoid hot showers for 24 hours.'],
    faqs: [
      {
        question: 'Is a consultation required before laser treatment?',
        answer:
          'Yes, we assess your skin type and medical history to calibrate safe, effective laser parameters.',
      },
    ],
  },
  {
    id: 'skin-analyzing',
    slug: 'skin-analyzing',
    name: 'Skin Analyzing',
    shortName: 'Skin Analysis',
    category: 'Diagnostics',
    tagline: 'Diagnostic multi-spectral imaging to map your skin beneath the surface.',
    description:
      'Advanced skin analysis services to understand your skin’s health and build a truly personalized treatment plan.',
    overview:
      'Great aesthetic results begin with precision diagnostics. Our Skin Analyzing consultation evaluates hydration, UV damage, pore congestion, vascularity, and collagen density beneath the surface so there is zero guesswork in your skincare plan.',
    image: '/images/skin-booster.png',
    duration: '30 min',
    downtime: 'None',
    recommendedSessions: 'Initial baseline + every 6 months',
    resultsDuration: 'Actionable custom roadmap',
    featured: false,
    benefits: [
      'Reveals subsurface UV damage, pigment, and dehydration',
      'Objective baseline to track your treatment progress',
      'Eliminates guesswork from skincare & procedure choices',
    ],
    idealFor: ['First-time aesthetic clients', 'Building a medical-grade skincare routine'],
    options: [
      {
        id: 'diagnostic-consult',
        label: 'Full Diagnostic Skin Scan & Plan',
        duration: '30 min',
        description: 'Comprehensive scan plus a personalized clinic and home-care roadmap.',
      },
    ],
    preCare: ['Arrive with bare skin if possible, or we will cleanse gently before scanning.'],
    postCare: ['Receive your personalized treatment & skincare recommendations immediately.'],
    faqs: [
      {
        question: 'Can I combine Skin Analyzing with a treatment on the same day?',
        answer:
          'Yes! Many clients start with a Skin Analysis and proceed directly to a HydraFacial or customized treatment.',
      },
    ],
  },
]

export const SKINCARE_BRANDS: SkincareBrand[] = [
  {
    id: 'zoskinhealth',
    name: 'ZO Skin Health',
    specialty: 'Clinical Barrier & Pigment Correction',
    description:
      'Physician-dispensed protocols engineered to restore skin barrier health, correct hyperpigmentation, and maintain post-procedure results.',
    keyProducts: ['Exfoliating Polish', 'Daily Power Defense', '10% Vitamin C Self-Activating'],
  },
  {
    id: 'skinceuticals',
    name: 'SkinCeuticals',
    specialty: 'Antioxidant & Anti-Aging Science',
    description:
      'Backed by decades of clinical research, renowned for stabilized Vitamin C serums and targeted corrective formulations.',
    keyProducts: ['C E Ferulic', 'H.A. Intensifier', 'Triple Lipid Restore 2:4:2'],
  },
  {
    id: 'skinmedica',
    name: 'SkinMedica',
    specialty: 'Growth Factor Rejuvenation',
    description:
      'Advanced growth-factor and peptide complexes designed to visibly firm skin and complement in-clinic laser or microneedling sessions.',
    keyProducts: ['TNS Advanced+ Serum', 'HA5 Rejuvenating Hydrator', 'Lytera 2.0'],
  },
  {
    id: 'alastin',
    name: 'Alastin Skincare',
    specialty: 'Pre- & Post-Procedure Recovery',
    description:
      'TriHex Technology formulations that clear damaged elastin and support new collagen synthesis before and after aesthetic treatments.',
    keyProducts: ['Regenerating Skin Nectar', 'Restorative Skin Complex', 'HydraTint Pro Mineral SPF'],
  },
  {
    id: 'eltamd',
    name: 'EltaMD',
    specialty: 'Medical-Grade Broad-Spectrum UV Protection',
    description:
      'Dermatologist-recommended transparent zinc oxide sunscreens suitable for sensitive, acne-prone, and post-procedure skin.',
    keyProducts: ['UV Clear Broad-Spectrum SPF 46', 'UV Daily Tinted SPF 40', 'UV Restore SPF 40'],
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Elnaz Manifar',
    treatment: 'Botox & Facial Rejuvenation',
    quote:
      'I had such a wonderful experience with Shabnam for my Botox treatment! She’s not only incredibly professional but also very kind, smiley, caring, and detail-oriented. My forehead is smoother, my eyes look brighter, and I couldn’t be happier.',
    rating: 5,
  },
  {
    id: 't2',
    author: 'Sim Bb',
    treatment: 'Personalized Aesthetic Care',
    quote:
      'Shabnam is the most talented, professional and sympathetic beauty adviser and aesthetician I have ever met. None of the most reputed beauty surgeons or specialists were as detailed and dedicated as Shabnam.',
    rating: 5,
  },
  {
    id: 't3',
    author: 'Nadia K.',
    treatment: 'HydraFacial & Skin Booster',
    quote:
      'From the skin analysis to my Skin Booster session, everything was explained with complete clarity. The clinic in Laval feels calm, spotless, and luxurious, and my skin has never looked more hydrated.',
    rating: 5,
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Natural Lip Contour & Hydration',
    category: 'Injectables',
    serviceSlug: 'dermal-filler',
    image: '/images/dermal-filler.jpg',
    summary: 'Subtle hyaluronic acid enhancement preserving natural lip proportions and soft movement.',
    sessions: '1 Session (30 min)',
    area: 'Lips & Perioral',
  },
  {
    id: 'g2',
    title: 'Upper Face Expression Smoothing',
    category: 'Injectables',
    serviceSlug: 'botulinum-toxin',
    image: '/images/botulinum-toxin.jpg',
    summary: 'Precision micro-dosing for smoother forehead lines and brighter, rested eyes.',
    sessions: '1 Session (20 min)',
    area: 'Forehead & Crow’s Feet',
  },
  {
    id: 'g3',
    title: 'Skin Texture & Collagen Renewal',
    category: 'Skin Rejuvenation',
    serviceSlug: 'microneedling',
    image: '/images/treatment-result.png',
    summary: 'Visible improvement in surface smoothness, pore refinement, and post-acne texture.',
    sessions: '3 Sessions',
    area: 'Full Face',
  },
  {
    id: 'g4',
    title: 'Fraxel Resurfacing & Tone Clarity',
    category: 'Laser & Hair',
    serviceSlug: 'fraxel-laser',
    image: '/images/fraxel-laser.png',
    summary: 'Targeted fractional laser protocol reducing sun damage and uneven pigmentation.',
    sessions: '2 Sessions',
    area: 'Cheeks & Full Face',
  },
  {
    id: 'g5',
    title: 'Deep Dermal Glow & Elasticity',
    category: 'Skin Rejuvenation',
    serviceSlug: 'skin-booster',
    image: '/images/skin-booster.png',
    summary: 'Micro-droplet hyaluronic infusion restoring supple hydration and glass-skin luminosity.',
    sessions: '2 Sessions',
    area: 'Face & Neck',
  },
  {
    id: 'g6',
    title: 'Submental Profile Definition',
    category: 'Injectables',
    serviceSlug: 'belkyra',
    image: '/images/belkyra.png',
    summary: 'Non-surgical jawline and under-chin contouring for a cleaner side profile.',
    sessions: '2 Sessions',
    area: 'Submental / Jawline',
  },
]

export const TIME_SLOTS = [
  '10:00 AM',
  '10:45 AM',
  '11:30 AM',
  '12:30 PM',
  '01:30 PM',
  '02:30 PM',
  '03:30 PM',
  '04:15 PM',
]

export const PRACTITIONERS = [
  {
    id: 'shabnam',
    name: 'Shabnam — Lead Aesthetic Nurse Specialist',
    specialty: 'Injectables, Facial Harmonization & Custom Plans',
  },
  {
    id: 'any',
    name: 'First Available Certified Specialist',
    specialty: 'Fastest appointment availability',
  },
]
