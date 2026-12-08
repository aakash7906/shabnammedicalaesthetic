import { SERVICES } from '@/data/clinicData'
import type { Service } from '@/types/clinic'

export type ConditionSeverity = 'optimal' | 'mild' | 'moderate' | 'focus'

export interface FaceConditionMetric {
  id:
    | 'hydration'
    | 'fineLines'
    | 'texture'
    | 'volume'
    | 'pigmentation'
    | 'jawline'
  labelEn: string
  labelFr: string
  score: number // 0-100 (higher = healthier / better condition)
  severity: ConditionSeverity
  zoneEn: string
  zoneFr: string
  findingEn: string
  findingFr: string
  relatedSlugs: string[]
}

export interface ZoneInsight {
  id: string
  zoneEn: string
  zoneFr: string
  statusEn: string
  statusFr: string
  detailEn: string
  detailFr: string
  score: number
}

export interface CombinationStep {
  stepNumber: number
  service: Service
  roleEn: string
  roleFr: string
  timingEn: string
  timingFr: string
}

export interface CombinationProtocol {
  id: string
  titleEn: string
  titleFr: string
  subtitleEn: string
  subtitleFr: string
  synergySummaryEn: string
  synergySummaryFr: string
  matchScore: number
  steps: CombinationStep[]
}

export interface SingleRecommendation {
  service: Service
  matchScore: number
  reasonEn: string
  reasonFr: string
  targetConditionEn: string
  targetConditionFr: string
}

export interface FaceScanReport {
  overallScore: number
  skinTypeEn: string
  skinTypeFr: string
  summaryEn: string
  summaryFr: string
  capturedImageUrl?: string
  scanMode: 'camera' | 'upload' | 'guided'
  conditions: FaceConditionMetric[]
  zones: ZoneInsight[]
  singleRecommendation: SingleRecommendation
  combinationProtocol: CombinationProtocol
}

export interface GuidedConcernOption {
  id: string
  labelEn: string
  labelFr: string
  metricKey: FaceConditionMetric['id']
}

export const GUIDED_CONCERNS: GuidedConcernOption[] = [
  {
    id: 'dehydration',
    labelEn: 'Dullness & Dehydration',
    labelFr: 'Teint Terne & Déshydratation',
    metricKey: 'hydration',
  },
  {
    id: 'lines',
    labelEn: 'Forehead & Eye Fine Lines',
    labelFr: 'Rides du Front & Contour des Yeux',
    metricKey: 'fineLines',
  },
  {
    id: 'pores',
    labelEn: 'Pores, Scars & Uneven Texture',
    labelFr: 'Pores, Cicatrices & Texture',
    metricKey: 'texture',
  },
  {
    id: 'volume',
    labelEn: 'Cheek, Lip or Under-Eye Volume',
    labelFr: 'Volume Joues, Lèvres ou Cernes',
    metricKey: 'volume',
  },
  {
    id: 'tone',
    labelEn: 'Sun Spots & Uneven Tone',
    labelFr: 'Taches & Teint Irrégulier',
    metricKey: 'pigmentation',
  },
  {
    id: 'contour',
    labelEn: 'Jawline & Submental Contour',
    labelFr: 'Contour Mâchoire & Double Menton',
    metricKey: 'jawline',
  },
]

function getService(slug: string): Service {
  return SERVICES.find((s) => s.slug === slug) ?? SERVICES[0]
}

export function getSeverityFromScore(score: number): ConditionSeverity {
  if (score >= 82) return 'optimal'
  if (score >= 68) return 'mild'
  if (score >= 54) return 'moderate'
  return 'focus'
}

export function buildFaceScanReport(params: {
  rawScores: Record<FaceConditionMetric['id'], number>
  scanMode: 'camera' | 'upload' | 'guided'
  capturedImageUrl?: string
}): FaceScanReport {
  const { rawScores, scanMode, capturedImageUrl } = params

  const conditions: FaceConditionMetric[] = [
    {
      id: 'hydration',
      labelEn: 'Hydration & Skin Barrier',
      labelFr: 'Hydratation & Barrière Cutanée',
      score: rawScores.hydration,
      severity: getSeverityFromScore(rawScores.hydration),
      zoneEn: 'Cheeks & Perioral',
      zoneFr: 'Joues & Contour Buccal',
      findingEn:
        rawScores.hydration >= 75
          ? 'Balanced surface moisture with healthy lipid radiance.'
          : 'Mild transepidermal dehydration reducing natural light reflection.',
      findingFr:
        rawScores.hydration >= 75
          ? 'Hydratation de surface équilibrée avec un bel éclat naturel.'
          : 'Légère déshydratation réduisant la luminosité naturelle du teint.',
      relatedSlugs: ['skin-booster', 'hydrafacial', 'mesotherapy'],
    },
    {
      id: 'fineLines',
      labelEn: 'Fine Lines & Dynamic Creases',
      labelFr: 'Rides & Ridules d’Expression',
      score: rawScores.fineLines,
      severity: getSeverityFromScore(rawScores.fineLines),
      zoneEn: 'Forehead, Glabella & Crow’s Feet',
      zoneFr: 'Front, Glabelle & Pattes d’Oie',
      findingEn:
        rawScores.fineLines >= 75
          ? 'Minimal static creasing; preventive micro-dosing preserves smoothness.'
          : 'Visible dynamic expression lines in upper-third movement zones.',
      findingFr:
        rawScores.fineLines >= 75
          ? 'Peu de plis statiques ; un entretien préventif préserve la douceur.'
          : 'Rides d’expression visibles dans les zones mobiles du tiers supérieur.',
      relatedSlugs: ['botulinum-toxin', 'skin-booster', 'fraxel-laser'],
    },
    {
      id: 'texture',
      labelEn: 'Pores & Surface Texture',
      labelFr: 'Pores & Grain de Peau',
      score: rawScores.texture,
      severity: getSeverityFromScore(rawScores.texture),
      zoneEn: 'T-Zone & Mid-Cheeks',
      zoneFr: 'Zone T & Centre des Joues',
      findingEn:
        rawScores.texture >= 75
          ? 'Refined pore structure with even epidermal smoothness.'
          : 'Localized pore congestion and micro-texture irregularities detected.',
      findingFr:
        rawScores.texture >= 75
          ? 'Pores resserrés avec un grain de peau globalement lisse.'
          : 'Pores dilatés et irrégularités de texture détectés localement.',
      relatedSlugs: ['microneedling', 'fraxel-laser', 'hydrafacial'],
    },
    {
      id: 'volume',
      labelEn: 'Facial Volume & Support',
      labelFr: 'Volume & Soutien Facial',
      score: rawScores.volume,
      severity: getSeverityFromScore(rawScores.volume),
      zoneEn: 'Mid-Face, Under-Eye & Lips',
      zoneFr: 'Médian du Visage, Cernes & Lèvres',
      findingEn:
        rawScores.volume >= 75
          ? 'Well-supported facial fat pads and balanced mid-face projection.'
          : 'Subtle volume depletion softening cheek and under-eye contours.',
      findingFr:
        rawScores.volume >= 75
          ? 'Bon soutien structurel et projection équilibrée du tiers moyen.'
          : 'Légère perte de volume adoucissant les pommettes et le contour des yeux.',
      relatedSlugs: ['dermal-filler', 'sculptra', 'prp'],
    },
    {
      id: 'pigmentation',
      labelEn: 'Tone & Pigmentation Clarity',
      labelFr: 'Homogénéité & Éclat du Teint',
      score: rawScores.pigmentation,
      severity: getSeverityFromScore(rawScores.pigmentation),
      zoneEn: 'Cheekbones & Forehead',
      zoneFr: 'Pommettes & Front',
      findingEn:
        rawScores.pigmentation >= 75
          ? 'Even melanin distribution with minimal UV-induced discoloration.'
          : 'Mild sun-spot clustering and uneven tone along high points.',
      findingFr:
        rawScores.pigmentation >= 75
          ? 'Répartition uniforme de la mélanine avec peu de taches solaires.'
          : 'Légère concentration pigmentaire et irrégularité sur les zones exposées.',
      relatedSlugs: ['fraxel-laser', 'laser-treatment', 'hydrafacial'],
    },
    {
      id: 'jawline',
      labelEn: 'Jawline & Lower-Face Contour',
      labelFr: 'Contour Mâchoire & Bas du Visage',
      score: rawScores.jawline,
      severity: getSeverityFromScore(rawScores.jawline),
      zoneEn: 'Jawline & Submental Area',
      zoneFr: 'Ligne Mandibulaire & Sous-Menton',
      findingEn:
        rawScores.jawline >= 75
          ? 'Crisp mandibular definition and balanced lower-face proportion.'
          : 'Mild submental fullness or softened jawline transition.',
      findingFr:
        rawScores.jawline >= 75
          ? 'Définition mandibulaire nette et proportions harmonieuses.'
          : 'Légère plénitude sous-mentonnière ou contour mandibulaire adouci.',
      relatedSlugs: ['belkyra', 'dermal-filler', 'sculptra'],
    },
  ]

  const sortedByNeed = [...conditions].sort((a, b) => a.score - b.score)
  const primaryNeed = sortedByNeed[0]
  const secondaryNeed = sortedByNeed[1]

  const overallScore = Math.round(
    conditions.reduce((sum, item) => sum + item.score, 0) / conditions.length,
  )

  const zones: ZoneInsight[] = [
    {
      id: 'upper',
      zoneEn: 'Upper Third (Forehead & Eyes)',
      zoneFr: 'Tiers Supérieur (Front & Yeux)',
      statusEn: rawScores.fineLines >= 72 ? 'Balanced' : 'Needs Smoothing',
      statusFr: rawScores.fineLines >= 72 ? 'Équilibré' : 'À Lisser',
      detailEn:
        rawScores.fineLines >= 72
          ? 'Smooth forehead resting tone with light preventive care.'
          : 'Dynamic muscle activity contributing to fine expression lines.',
      detailFr:
        rawScores.fineLines >= 72
          ? 'Front détendu au repos ; un entretien léger préserve le résultat.'
          : 'Activité musculaire dynamique marquant les ridules d’expression.',
      score: Math.round((rawScores.fineLines + rawScores.pigmentation) / 2),
    },
    {
      id: 'mid',
      zoneEn: 'Mid-Face (Cheeks & Pores)',
      zoneFr: 'Tiers Moyen (Joues & Pores)',
      statusEn: rawScores.texture >= 72 && rawScores.hydration >= 72 ? 'Radiant' : 'Boost Needed',
      statusFr: rawScores.texture >= 72 && rawScores.hydration >= 72 ? 'Lumineux' : 'À Revitaliser',
      detailEn:
        rawScores.hydration < rawScores.texture
          ? 'Dermal hydration boost will immediately restore plumpness and glow.'
          : 'Collagen remodeling will refine pores and elevate cheek radiance.',
      detailFr:
        rawScores.hydration < rawScores.texture
          ? 'Un apport d’hydratation dermique redonnera immédiatement éclat et rebond.'
          : 'La stimulation du collagène affinera le grain de peau et les pores.',
      score: Math.round((rawScores.hydration + rawScores.texture + rawScores.volume) / 3),
    },
    {
      id: 'lower',
      zoneEn: 'Lower Third (Lips & Jawline)',
      zoneFr: 'Tiers Inférieur (Lèvres & Mâchoire)',
      statusEn: rawScores.jawline >= 72 ? 'Defined' : 'Contour Focus',
      statusFr: rawScores.jawline >= 72 ? 'Défini' : 'À Sculpter',
      detailEn:
        rawScores.jawline >= 72
          ? 'Clean lower-face framing with subtle hydration maintenance.'
          : 'Targeted contouring can sharpen jawline definition and balance profile.',
      detailFr:
        rawScores.jawline >= 72
          ? 'Ovale du visage net nécessitant seulement un maintien hydratant.'
          : 'Un remodelage ciblé peut redessiner la mâchoire et affiner le profil.',
      score: Math.round((rawScores.jawline + rawScores.volume) / 2),
    },
  ]

  const singleRecommendation = buildSingleRecommendation(primaryNeed)
  const combinationProtocol = buildCombinationProtocol(primaryNeed, secondaryNeed)

  const skinTypeEn =
    rawScores.hydration < 66
      ? 'Dehydrated / Sensitivity-Prone'
      : rawScores.texture < 68
        ? 'Combination / Pore-Congested'
        : 'Balanced / Early Preventive'

  const skinTypeFr =
    rawScores.hydration < 66
      ? 'Déshydratée / Sensible'
      : rawScores.texture < 68
        ? 'Mixte / Pores Dilatés'
        : 'Équilibrée / Prévention Douce'

  const summaryEn = `Your scan shows an overall skin health index of ${overallScore}/100, with primary opportunity in ${primaryNeed.labelEn.toLowerCase()} and secondary support for ${secondaryNeed.labelEn.toLowerCase()}.`
  const summaryFr = `Votre analyse révèle un indice cutané global de ${overallScore}/100, avec une priorité sur « ${primaryNeed.labelFr.toLowerCase()} » et un soutien secondaire pour « ${secondaryNeed.labelFr.toLowerCase()} ».`

  return {
    overallScore,
    skinTypeEn,
    skinTypeFr,
    summaryEn,
    summaryFr,
    capturedImageUrl,
    scanMode,
    conditions,
    zones,
    singleRecommendation,
    combinationProtocol,
  }
}

function buildSingleRecommendation(primary: FaceConditionMetric): SingleRecommendation {
  switch (primary.id) {
    case 'hydration':
      return {
        service: getService('skin-booster'),
        matchScore: 96,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Micro-droplet hyaluronic acid deeply rehydrates the dermis from within, restoring luminosity, elasticity, and a glass-skin finish without changing facial volume.',
        reasonFr:
          'L’acide hyaluronique en micro-gouttelettes réhydrate le derme en profondeur, restaurant l’éclat et l’élasticité sans modifier les volumes.',
      }
    case 'fineLines':
      return {
        service: getService('botulinum-toxin'),
        matchScore: 97,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Precision micro-dosing relaxes overactive forehead, frown, and crow’s-feet muscles while preserving natural, expressive facial movement.',
        reasonFr:
          'Un micro-dosage précis détend les muscles responsables des rides du front, du lion et des pattes d’oie tout en préservant des expressions naturelles.',
      }
    case 'texture':
      return {
        service: getService('microneedling'),
        matchScore: 95,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Medical-grade collagen induction stimulates fresh elastin and cellular turnover to visibly refine enlarged pores, acne scars, and rough texture.',
        reasonFr:
          'L’induction de collagène de grade médical stimule le renouvellement cellulaire pour resserrer les pores, atténuer les cicatrices et lisser le grain de peau.',
      }
    case 'volume':
      return {
        service: getService('dermal-filler'),
        matchScore: 95,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Artisanal hyaluronic acid placement restores youthful mid-face support, softens under-eye hollows, and enhances lip proportion immediately.',
        reasonFr:
          'L’acide hyaluronique redonne immédiatement du soutien aux pommettes, atténue les cernes creux et harmonise le contour des lèvres.',
      }
    case 'pigmentation':
      return {
        service: getService('fraxel-laser'),
        matchScore: 94,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Fractional laser resurfacing targets stubborn sun spots and uneven melanin while triggering deep dermal renewal for clearer, brighter skin.',
        reasonFr:
          'Le laser fractionné cible les taches pigmentaires et les irrégularités du teint tout en stimulant un renouvellement cutané profond.',
      }
    case 'jawline':
      return {
        service: getService('belkyra'),
        matchScore: 93,
        targetConditionEn: primary.labelEn,
        targetConditionFr: primary.labelFr,
        reasonEn:
          'Targeted deoxycholic acid permanently reduces stubborn submental fullness to reveal a sharper, cleaner jawline profile without surgery.',
        reasonFr:
          'L’acide désoxycholique ciblé réduit durablement l’amas graisseux sous-mentonnier pour redessiner l’ovale du visage sans chirurgie.',
      }
  }
}

function buildCombinationProtocol(
  primary: FaceConditionMetric,
  secondary: FaceConditionMetric,
): CombinationProtocol {
  const pair = new Set([primary.id, secondary.id])

  if (pair.has('fineLines') && (pair.has('hydration') || pair.has('pigmentation'))) {
    return {
      id: 'glass-skin-smooth',
      titleEn: 'Glass Skin & Smooth Expression Protocol',
      titleFr: 'Protocole Éclat & Expression Lisse',
      subtitleEn: '3-in-1 Synergy: HydraFacial + Botulinum Toxin + Skin Booster',
      subtitleFr: 'Synergie 3-en-1 : HydraFacial + Toxine Botulique + Skin Booster',
      synergySummaryEn:
        'Clears surface congestion first, relaxes dynamic expression lines, and locks in deep dermal hydration for a luminous, rested look.',
      synergySummaryFr:
        'Nettoie d’abord les pores en profondeur, détend les rides d’expression et scelle l’hydratation dermique pour un teint reposé et lumineux.',
      matchScore: 98,
      steps: [
        {
          stepNumber: 1,
          service: getService('hydrafacial'),
          roleEn: 'Prepares & detoxifies pores for optimal active absorption',
          roleFr: 'Prépare et purifie les pores pour une absorption optimale',
          timingEn: 'Day 1',
          timingFr: 'Jour 1',
        },
        {
          stepNumber: 2,
          service: getService('botulinum-toxin'),
          roleEn: 'Softens forehead & periorbital expression creases',
          roleFr: 'Adoucit les rides du front et du contour des yeux',
          timingEn: 'Day 1 (Same Visit)',
          timingFr: 'Jour 1 (Même Visite)',
        },
        {
          stepNumber: 3,
          service: getService('skin-booster'),
          roleEn: 'Deep hyaluronic hydration & long-lasting glow',
          roleFr: 'Hydratation profonde et éclat durable',
          timingEn: 'Week 2',
          timingFr: 'Semaine 2',
        },
      ],
    }
  }

  if (pair.has('texture') || pair.has('pigmentation')) {
    return {
      id: 'collagen-resurface',
      titleEn: 'Collagen & Texture Renewal Protocol',
      titleFr: 'Protocole Collagène & Rénovation Cutanée',
      subtitleEn: '3-in-1 Synergy: HydraFacial + Microneedling + PRP Therapy',
      subtitleFr: 'Synergie 3-en-1 : HydraFacial + Microneedling + Thérapie PRP',
      synergySummaryEn:
        'Combines gentle medical exfoliation with collagen-inducing microneedling and growth-factor PRP to accelerate healing and double texture refinement.',
      synergySummaryFr:
        'Associe l’exfoliation médicale au microneedling et aux facteurs de croissance PRP pour accélérer la régénération et affiner le grain de peau.',
      matchScore: 97,
      steps: [
        {
          stepNumber: 1,
          service: getService('hydrafacial'),
          roleEn: 'Clears congestion & balances surface hydration pre-treatment',
          roleFr: 'Purifie et équilibre la peau avant la stimulation',
          timingEn: 'Week 1',
          timingFr: 'Semaine 1',
        },
        {
          stepNumber: 2,
          service: getService('microneedling'),
          roleEn: 'Triggers fresh collagen & refines pores / scars',
          roleFr: 'Stimule le collagène et resserre les pores',
          timingEn: 'Week 2',
          timingFr: 'Semaine 2',
        },
        {
          stepNumber: 3,
          service: getService('prp'),
          roleEn: 'Concentrated growth factors amplify cellular repair',
          roleFr: 'Facteurs de croissance pour amplifier la réparation',
          timingEn: 'Paired with Step 2',
          timingFr: 'Combiné à l’étape 2',
        },
      ],
    }
  }

  if (pair.has('volume') || pair.has('jawline')) {
    return {
      id: 'sculpt-and-glow',
      titleEn: 'Sculpted Contour & Bio-Lift Protocol',
      titleFr: 'Protocole Contour Sculpté & Bio-Lifting',
      subtitleEn: '3-in-1 Synergy: Sculptra + Dermal Fillers + Skin Booster',
      subtitleFr: 'Synergie 3-en-1 : Sculptra + Agents de Comblement + Skin Booster',
      synergySummaryEn:
        'Rebuilds deep structural collagen with Sculptra, refines precision contours with Dermal Fillers, and finishes with Skin Booster luminosity.',
      synergySummaryFr:
        'Reconstruit le collagène structurel avec Sculptra, affine les contours avec les agents de comblement et illumine la peau avec Skin Booster.',
      matchScore: 97,
      steps: [
        {
          stepNumber: 1,
          service: getService('sculptra'),
          roleEn: 'Gradual bio-stimulation for firm mid-face & jawline support',
          roleFr: 'Bio-stimulation progressive pour raffermir l’ovale',
          timingEn: 'Session 1',
          timingFr: 'Séance 1',
        },
        {
          stepNumber: 2,
          service: getService('dermal-filler'),
          roleEn: 'Immediate precision balancing for cheeks, lips, or chin',
          roleFr: 'Équilibrage immédiat des pommettes, lèvres ou menton',
          timingEn: 'Week 3',
          timingFr: 'Semaine 3',
        },
        {
          stepNumber: 3,
          service: getService('skin-booster'),
          roleEn: 'Seals surface smoothness & dewy dermal hydration',
          roleFr: 'Finition lumineuse et hydratation dermique profonde',
          timingEn: 'Week 4',
          timingFr: 'Semaine 4',
        },
      ],
    }
  }

  return {
    id: 'complete-rejuvenation',
    titleEn: 'Complete Clinical Rejuvenation Protocol',
    titleFr: 'Protocole Rajeunissement Clinique Complet',
    subtitleEn: '3-in-1 Synergy: Skin Analysis + HydraFacial + Skin Booster',
    subtitleFr: 'Synergie 3-en-1 : Analyse Cutanée + HydraFacial + Skin Booster',
    synergySummaryEn:
      'Pairs clinical diagnostic imaging with deep cleansing and hyaluronic micro-infusion for balanced, natural-looking radiance.',
    synergySummaryFr:
      'Associe l’imagerie diagnostique clinique au nettoyage profond et à la micro-infusion hyaluronique pour un éclat naturel.',
    matchScore: 96,
    steps: [
      {
        stepNumber: 1,
        service: getService('skin-analyzing'),
        roleEn: 'In-clinic UV & subsurface skin mapping confirmation',
        roleFr: 'Cartographie UV et sous-cutanée en clinique',
        timingEn: 'Day 1',
        timingFr: 'Jour 1',
      },
      {
        stepNumber: 2,
        service: getService('hydrafacial'),
        roleEn: 'Exfoliates, extracts & infuses antioxidant serums',
        roleFr: 'Exfolie, purifie et infuse des sérums antioxydants',
        timingEn: 'Day 1',
        timingFr: 'Jour 1',
      },
      {
        stepNumber: 3,
        service: getService('skin-booster'),
        roleEn: 'Long-term dermal hydration & fine-line prevention',
        roleFr: 'Hydratation dermique durable et prévention',
        timingEn: 'Week 2',
        timingFr: 'Semaine 2',
      },
    ],
  }
}
