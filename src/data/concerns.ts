export interface SkinConcern {
  id: string
  labelEn: string
  labelFr: string
  serviceSlugs: string[]
}

export const SKIN_CONCERNS: SkinConcern[] = [
  {
    id: 'fine-lines',
    labelEn: 'Fine Lines & Wrinkles',
    labelFr: 'Rides & Ridules',
    serviceSlugs: ['botulinum-toxin', 'skin-booster', 'fraxel-laser'],
  },
  {
    id: 'volume-lips',
    labelEn: 'Lip & Facial Volume',
    labelFr: 'Volume & Lèvres',
    serviceSlugs: ['dermal-filler', 'sculptra'],
  },
  {
    id: 'glow-hydration',
    labelEn: 'Glow & Hydration',
    labelFr: 'Éclat & Hydratation',
    serviceSlugs: ['hydrafacial', 'skin-booster', 'mesotherapy'],
  },
  {
    id: 'scars-texture',
    labelEn: 'Acne Scars & Pores',
    labelFr: 'Cicatrices & Pores',
    serviceSlugs: ['microneedling', 'fraxel-laser', 'laser-treatment'],
  },
  {
    id: 'hair-thinning',
    labelEn: 'Hair Thinning',
    labelFr: 'Densité Capillaire',
    serviceSlugs: ['prp', 'mesotherapy'],
  },
  {
    id: 'double-chin',
    labelEn: 'Double Chin',
    labelFr: 'Double Menton',
    serviceSlugs: ['belkyra'],
  },
  {
    id: 'unwanted-hair',
    labelEn: 'Unwanted Hair',
    labelFr: 'Épilation Laser',
    serviceSlugs: ['laser-hair-removal'],
  },
  {
    id: 'skin-checkup',
    labelEn: 'Skin Checkup',
    labelFr: 'Analyse de Peau',
    serviceSlugs: ['skin-analyzing'],
  },
]
