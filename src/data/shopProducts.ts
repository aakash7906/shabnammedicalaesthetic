export interface ShopProduct {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  categories: string[]
  price: number
  regularPrice: number
  onSale: boolean
  inStock: boolean
  image: string
  shortDescription: string
  permalink: string
}

export const SHOP_PRODUCTS: ShopProduct[] = [
    {
        "id":  6566,
        "slug":  "uv-physical-tinted-spf-41-85g",
        "name":  "EltaMD UV Physical Tinted SPF 41",
        "brand":  "EltaMD",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  50,
        "regularPrice":  50,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/02578_1_1_ca6558da-6020-4a69-80d0-0200bbd30c80.webp",
        "shortDescription":  "EltaMD UV Physical SPF 41 is an all mineral sunscreen formulated for sensitive \u0026 oily to normal skin. It is lightly tinted to even skin tone and provide excellent protection aga...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/uv-physical-tinted-spf-41-85g/"
    },
    {
        "id":  6565,
        "slug":  "uv-daily-tinted-spf-40-48g",
        "name":  "EltaMD UV Daily Tinted SPF 40",
        "brand":  "EltaMD",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  44,
        "regularPrice":  44,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/UVDailyTinted1.7oz.webp",
        "shortDescription":  "EltaMD UV Daily Broad Spectrum SPF 40 is a lightweight moisturizing sunscreen with a sheer tint to help even skin tone. Formulated with hyaluronic acid to help reduce the appear...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/uv-daily-tinted-spf-40-48g/"
    },
    {
        "id":  6563,
        "slug":  "uv-clear-tinted-spf-46-48g",
        "name":  "EltaMD UV Clear Tinted SPF 46",
        "brand":  "EltaMD",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  48,
        "regularPrice":  48,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/UVClearTinted1.7oz_1ad8d2a6-816b-48f2-a6f6-00bb48b3a087.webp",
        "shortDescription":  "EltaMD UV Clear Tinted Broad Spectrum SPF 46 is a lightweight sunscreen with a sheer tint to help even skin tone. Formulated with 5% Niacinamide (Vitamin B3) to help reduce the...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/uv-clear-tinted-spf-46-48g/"
    },
    {
        "id":  6562,
        "slug":  "uv-clear-spf-46-48g",
        "name":  "EltaMD UV Clear Broad Spectrum SPF 46",
        "brand":  "EltaMD",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  46,
        "regularPrice":  46,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/EltaMD_VirtualBundles_052026_1.webp",
        "shortDescription":  "EltaMD UV Clear Broad Spectrum SPF 46 is formulated with 5% Niacinamide (Vitamin B3) to help reduce the appearance of blemishes and discoloration on your skin. This broad spectr...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/uv-clear-spf-46-48g/"
    },
    {
        "id":  6556,
        "slug":  "soothing-cleanser",
        "name":  "SkinCeuticals Soothing Cleanser",
        "brand":  "SkinCeuticals",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkC_Cleanse_SoothingCleanser_50ml_Harmonized.webp",
        "shortDescription":  "Soothing Cleanser is a potent cleansing foam formulated with a rich amilite surfactant and a 22% concentration combining sorbitol, glycerin, orchid extract, and cucumber extract...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/soothing-cleanser/"
    },
    {
        "id":  6555,
        "slug":  "simply-clean",
        "name":  "SkinCeuticals Simply Clean: Best Cleanser for Oily Skin",
        "brand":  "SkinCeuticals",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkC_Cleanse_SimplyClean_200ml.webp",
        "shortDescription":  "Simply Clean is a powerful makeup-removing cleansing gel for oily skin formulated with an amino acid surfactant system and a 6% concentration combining sulfonic acid (HEPES), gl...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/simply-clean/"
    },
    {
        "id":  6554,
        "slug":  "silymarin-cf",
        "name":  "SkinCeuticals Silymarin CF",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  225,
        "regularPrice":  225,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Silymarin-CF-SkinCeuticals_Award_Seals.webp",
        "shortDescription":  "Silymarin CF is a breakthrough vitamin C serum for oily and blemish-prone skin that combines 0.5% silymarin (milk thistle extract), 15% l-ascorbic acid, 0.5% ferulic acid, and 0...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/silymarin-cf/"
    },
    {
        "id":  6552,
        "slug":  "serum-10-aox",
        "name":  "SkinCeuticals Serum 10 Vitamin C Antioxidant",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  130,
        "regularPrice":  130,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SKC_Prevent_Serum10_30ml.webp",
        "shortDescription":  "Ideal for sensitive skin types or those new to vitamin C antioxidant serum, Serum 10 AOX+ utilizes 10% pure vitamin C (l-ascorbic acid) and 0.2% ferulic acid to help neutralize...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/serum-10-aox/"
    },
    {
        "id":  6551,
        "slug":  "retinol-1-0",
        "name":  "SkinCeuticals Retinol 1.0",
        "brand":  "SkinCeuticals",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  102,
        "regularPrice":  102,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Retinol-1.0-883140024712-SkinCeuticals.webp",
        "shortDescription":  "Retinol 1.0 is ideal for problematic and sun-damaged skin that has been preconditioned with the use of Retinol 0.5. Formulated with the highest concentration of 1.0% pure retino...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/retinol-1-0/"
    },
    {
        "id":  6550,
        "slug":  "retinol-0-5",
        "name":  "SkinCeuticals Retinol 0.5",
        "brand":  "SkinCeuticals",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  115,
        "regularPrice":  115,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Retinol-0.5-883140024705-SkinCeuticals.webp",
        "shortDescription":  "Retinol 0.5 contains 0.5% pure retinol and is enhanced with the latest stabilization and delivery technologies to ensure a steady, even release. Designed to help diminish the ap...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/retinol-0-5/"
    },
    {
        "id":  6549,
        "slug":  "retinol-0-3",
        "name":  "SkinCeuticals Retinol 0.3",
        "brand":  "SkinCeuticals",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  105,
        "regularPrice":  105,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Retinol-0.3-3606000507142-SkinCeuticals.webp",
        "shortDescription":  "Retinol 0.3 is recommended for first-time retinol users. This potent nighttime treatment features 0.3% pure retinol enhanced with the latest stabilization and delivery technolog...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/retinol-0-3/"
    },
    {
        "id":  6547,
        "slug":  "resveratrol-b-e",
        "name":  "SkinCeuticals Resveratrol B E Serum",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  225,
        "regularPrice":  225,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/resveratrol-b-e-3606000498747-skinceuticals-main.webp",
        "shortDescription":  "Resveratrol B E is a first-of-its-kind gel-like oil-like night face serum that combines a maximized concentration of 1% pure, stable resveratrol, synergistically enhanced with 0...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/resveratrol-b-e/"
    },
    {
        "id":  6546,
        "slug":  "replenishing-cleanser",
        "name":  "SkinCeuticals Replenishing Cleanser",
        "brand":  "SkinCeuticals",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  39,
        "regularPrice":  39,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkC_Cleanse_ReplenishingCleanser_150ml.webp",
        "shortDescription":  "Replenishing Cleanser is a face wash for combination skin formulated with a rich amino acid based surfactant system and a 15% concentration of key ingredients combining ceramide...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/replenishing-cleanser/"
    },
    {
        "id":  6545,
        "slug":  "phyto-corrective-masque",
        "name":  "SkinCeuticals Phyto Corrective Masque",
        "brand":  "SkinCeuticals",
        "category":  "Peels + Masques",
        "categories":  [
                           "Peels + Masques"
                       ],
        "price":  95,
        "regularPrice":  95,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/phyto-corrective-mask-3606000436640-skinceuticals-main.webp",
        "shortDescription":  "Phyto Corrective Mask contains highly-concentrated botanical extracts, a calming dipeptide, and hyaluronic acid to intensively soothe and replenish temporary skin reactivity. Th...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/phyto-corrective-masque/"
    },
    {
        "id":  6544,
        "slug":  "phyto-corrective-gel",
        "name":  "SkinCeuticals Phyto Corrective Gel",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  110,
        "regularPrice":  110,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/phyto-corrective-gel-635494114003-skinceuticals-main.webp",
        "shortDescription":  "Formulated with hyaluronic acid plus a blend of botanical extracts including cucumber, olive, thyme, mulberry, and eucalyptus, Phyto Corrective Gel cools, soothes, and helps str...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/phyto-corrective-gel/"
    },
    {
        "id":  6543,
        "slug":  "phyto-a-brightening-treatment",
        "name":  "SkinCeuticals Phyto A+ Brightening Treatment Moisturizer",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  150,
        "regularPrice":  150,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/21_0820_NGLORA_Correct_PhytoABrightening_30ml_Alt_GLOBAL_940x940.webp",
        "shortDescription":  "Phyto A+ Brightening Treatment is an oil-free, lightweight moisturizer formulated with 2% alpha arbutin, 3% azelaic acid, and a 5.75% Phyto botanical blend that work together to...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/phyto-a-brightening-treatment/"
    },
    {
        "id":  6542,
        "slug":  "physical-fusion-uv-defense-spf-50",
        "name":  "SkinCeuticals Physical Fusion UV Defense SPF 50",
        "brand":  "SkinCeuticals",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  63,
        "regularPrice":  63,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PhysicalFusion.webp",
        "shortDescription":  "Physical Fusion UV Defense SPF 50 is a weightless sunscreen fluid that combines 100% mineral filters with translucent color spheres for effective, broad-spectrum UVA/UVB protect...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/physical-fusion-uv-defense-spf-50/"
    },
    {
        "id":  6540,
        "slug":  "phloretin-cf",
        "name":  "SkinCeuticals Phloretin CF",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  225,
        "regularPrice":  225,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Phloretin-CF-with-Ferulic-Acid-SkinCeuticals_Award_Seals.webp",
        "shortDescription":  "Phloretin CF features a patented synergistic combination of 2% phloretin, 10% pure vitamin C (l-ascorbic acid), and 0.5% ferulic acid for enhanced protection against atmospheric...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/phloretin-cf/"
    },
    {
        "id":  6449,
        "slug":  "p-tiox-anti-wrinkle-cream",
        "name":  "SkinCeuticals P-TIOX Anti-Wrinkle Cream",
        "brand":  "SkinCeuticals",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  220,
        "regularPrice":  220,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/26_0513_SKC_PTIOXCream_PDP.webp",
        "shortDescription":  "P-TIOX Cream is a potent wrinkle and texture-correcting moisturizer formulated to visibly smooth deep-set lines and reduce pore visibility. This anti-wrinkle cream is powered by...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/p-tiox-anti-wrinkle-cream/"
    },
    {
        "id":  6448,
        "slug":  "micro-exfoliating-scrub",
        "name":  "SkinCeuticals Micro-Exfoliating Scrub",
        "brand":  "SkinCeuticals",
        "category":  "Exfoliators",
        "categories":  [
                           "Exfoliators"
                       ],
        "price":  57,
        "regularPrice":  57,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/micro-exfoliating-scrub-3606000468665-skinceuticals-main.webp",
        "shortDescription":  "Smoothing face exfoliating scrub with hydrated silica effectively cleanses pores and exfoliates to hydrate, soften, and improve skin texture. Micro-Exfoliating Scrub features a...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/micro-exfoliating-scrub/"
    },
    {
        "id":  6447,
        "slug":  "metacell-renewal-b3",
        "name":  "SkinCeuticals Metacell Renewal B3",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  155,
        "regularPrice":  155,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Metacell-Renewal-B3-3606000400429-skinceuticals-main.webp",
        "shortDescription":  "Lightweight anti-aging face cream with niacinamide (vitamin B3) Quantity: 50 ml",
        "permalink":  "https://shabnammedicalaesthetic.com/product/metacell-renewal-b3/"
    },
    {
        "id":  6446,
        "slug":  "lip-repair",
        "name":  "SkinCeuticals Antioxidant Lip Repair",
        "brand":  "SkinCeuticals",
        "category":  "Lip Care",
        "categories":  [
                           "Lip Care"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/antioxidant-lip-repair-883140025610-skinceuticals-main.webp",
        "shortDescription":  "Emollient lip treatment helps improve environmental damage, while smoothing and refining the lips surface. Quantity- 10 ml",
        "permalink":  "https://shabnammedicalaesthetic.com/product/lip-repair/"
    },
    {
        "id":  6445,
        "slug":  "lha-toner",
        "name":  "SkinCeuticals LHA Toner",
        "brand":  "SkinCeuticals",
        "category":  "Toners",
        "categories":  [
                           "Toners"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/25_0214_Toner_LHA_Toner_200ml_2000x2000.webp",
        "shortDescription":  "LHA Toner is a targeted glycolic acid toner ideal for combination oily skin. Formulated with a triple combination of exfoliating agents, including lipo-hydroxy acid, glycolic ac...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/lha-toner/"
    },
    {
        "id":  6444,
        "slug":  "lha-cleansing-gel",
        "name":  "SkinCeuticals LHA Cleansing Gel",
        "brand":  "SkinCeuticals",
        "category":  "Exfoliators",
        "categories":  [
                           "Exfoliators",
                           "Serums"
                       ],
        "price":  63,
        "regularPrice":  63,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/25_0214_Cleanse_LHA_Cleanser_240ml_2000x2000.webp",
        "shortDescription":  "LHA Cleansing Gel is a targeted exfoliating LHA/AHA/BHA cleanser featuring a conditioning surfactant and a 12% concentration of key ingredients combining lipo-hydroxy acid, glyc...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/lha-cleansing-gel/"
    },
    {
        "id":  6443,
        "slug":  "hydrating-b5-gel",
        "name":  "SkinCeuticals Hydrating B5 Gel",
        "brand":  "SkinCeuticals",
        "category":  "Hydrators",
        "categories":  [
                           "Hydrators"
                       ],
        "price":  120,
        "regularPrice":  120,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/hydrating-b5-gel-635494117004-skinceuticals-main.webp",
        "shortDescription":  "Hydrating B5 Gel replenishes the skin for a smoother feel and younger appearance. This oil-free moisturizer combines vitamin B5 with hyaluronic acid, the body’s natural hydrator...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/hydrating-b5-gel/"
    },
    {
        "id":  6442,
        "slug":  "hydra-balm",
        "name":  "SkinCeuticals Hydra Balm",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  25,
        "regularPrice":  25,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/hydra-balm-883140501015-skinceuticals-alt-1.webp",
        "shortDescription":  "Hydra Balm is a multi-functional, moisturizing balm ointment targeting severely dry and sensitive skin. Uniquely formulated to help lock in moisture, Hydra Balm maintains skin’s...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/hydra-balm/"
    },
    {
        "id":  6441,
        "slug":  "ha-intensifier-multi-glycan",
        "name":  "SkinCeuticals HA Intensifier Multi-Glycan",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  170,
        "regularPrice":  170,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/HAI_MultiGlycan_2000x2000v2.webp",
        "shortDescription":  "HA Intensifier Multi-Glycan is a next-generation corrective serum proven to amplify the skin’s own hyaluronic acid levels by 30%. This advanced formula contains a high concentra...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/ha-intensifier-multi-glycan/"
    },
    {
        "id":  6440,
        "slug":  "glycolic-renewal-cleanser",
        "name":  "SkinCeuticals Glycolic Renewal Cleanser",
        "brand":  "SkinCeuticals",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  42,
        "regularPrice":  42,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkC_Cleanse_GlycolicRenewalCleanser_150ml.webp",
        "shortDescription":  "Glycolic Renewal Cleanser is a high-concentration, soft-foaming gel face wash designed to effectively exfoliate skin. Formulated with a free acid value of 8% glycolic acid, comb...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/glycolic-renewal-cleanser/"
    },
    {
        "id":  6439,
        "slug":  "gentle-cleanser-2",
        "name":  "SkinCeuticals Gentle Cleanser",
        "brand":  "SkinCeuticals",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Gentle-Cleanser-Packshot-Resize-SkinCeuticals.webp",
        "shortDescription":  "Gentle Cleanser is a creamy, mild face cleanser for sensitive skin formulated with an emollient-rich surfactant and a 3% concentration of key ingredients combining allantoin, gl...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/gentle-cleanser-2/"
    },
    {
        "id":  6438,
        "slug":  "eye-balm",
        "name":  "SkinCeuticals Eye Balm",
        "brand":  "SkinCeuticals",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  110,
        "regularPrice":  110,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/eye-balm-635494169003-skinceuticals-alt-1.webp",
        "shortDescription":  "Eye Balm is formulated for dry aging skin and features a synergistic combination of powerful, yet gentle plant-based ingredients to nourish and smooth skin around the eye. This...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/eye-balm/"
    },
    {
        "id":  6437,
        "slug":  "equalizing-toner",
        "name":  "SkinCeuticals Equalizing Toner",
        "brand":  "SkinCeuticals",
        "category":  "Toners",
        "categories":  [
                           "Toners"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkC_Toner_EqualizingToner_200ml.webp",
        "shortDescription":  "Equalizing Toner is a targeted exfoliating facial toner that helps refresh and restore skin, while removing excess residue. This toner for pH balance combines hydroxy acids to g...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/equalizing-toner/"
    },
    {
        "id":  6436,
        "slug":  "epidermal-repair",
        "name":  "SkinCeuticals Epidermal Repair",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  100,
        "regularPrice":  100,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/epidermal-repair-883140021674-skinceuticals-main.webp",
        "shortDescription":  "Therapeutic skin barrier repair cream that protects and soothes compromised skin. Epidermal Repair is specifically formulated to support barrier skin repair. This gentle treatme...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/epidermal-repair/"
    },
    {
        "id":  6435,
        "slug":  "emollience",
        "name":  "SkinCeuticals Emollience",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  105,
        "regularPrice":  105,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/emollience-635494133004-skinceuticals-main.webp",
        "shortDescription":  "Emollience face moisturizer is formulated with an exclusive combination of natural extracts and essential oils making it a rich, restorative face moisturizer for dry skin and se...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/emollience/"
    },
    {
        "id":  6434,
        "slug":  "discoloration-defense",
        "name":  "SkinCeuticals Discoloration Defense",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  155,
        "regularPrice":  155,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Discoloration-Defense-3606000481244-Main-SkinCeuticals.webp",
        "shortDescription":  "Discoloration Defense is a layerable, daily-use dark spot corrector clinically proven to reduce the appearance of key types of skin discoloration in all skin tones, including ha...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/discoloration-defense/"
    },
    {
        "id":  6433,
        "slug":  "daily-moisture",
        "name":  "SkinCeuticals Daily Moisture",
        "brand":  "SkinCeuticals",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  105,
        "regularPrice":  105,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/daily-moisture-635494134001-skinceuticals-main.webp",
        "shortDescription":  "Daily Moisture is a lightweight face moisturizer for normal to oily skin that hydrates, nourishes, and helps reduce the appearance of pore size. Formulated with an exclusive com...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/daily-moisture/"
    },
    {
        "id":  6432,
        "slug":  "clarifying-clay-mask",
        "name":  "SkinCeuticals Clarifying Clay Mask",
        "brand":  "SkinCeuticals",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  85,
        "regularPrice":  85,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/clarifying-clay-mask-for-acne-prone-skin-635494130003-skinceuticals-main.webp",
        "shortDescription":  "Reduce the appearance of blemishes by incorporating a weekly face mask into your routine. The Clarifying Clay Mask is made with aloe, chamomile, and other fruit extracts to effe...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/clarifying-clay-mask/"
    },
    {
        "id":  6431,
        "slug":  "cell-cycle-catalyst",
        "name":  "SkinCeuticals Cell Cycle Catalyst",
        "brand":  "SkinCeuticals",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  140,
        "regularPrice":  140,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Cell_Cycle_Catalyst-SkinCeuticals_Award_Seals_2000x2000.webp",
        "shortDescription":  "Cell Cycle Catalyst is a daily use, layerable serum clinically proven to boost anti-aging results. Powered in part by a 7.7% multi-acid complex (alpha hydroxy and beta hydroxy a...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/cell-cycle-catalyst/"
    },
    {
        "id":  6429,
        "slug":  "body-retexturing-treatment",
        "name":  "SkinCeuticals Retexturing Activator Serum",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  120,
        "regularPrice":  120,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/retexturing-activator-635494327007-skinceuticals-main.webp",
        "shortDescription":  "Retexturing Activator is a revolutionary exfoliating, replenishing, and resurfacing serum that helps reinforce the skin’s barrier for more radiant, healthy-looking skin. Formula...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/body-retexturing-treatment/"
    },
    {
        "id":  6428,
        "slug":  "blemish-age-defense",
        "name":  "SkinCeuticals Blemish + Age Defense",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  115,
        "regularPrice":  115,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/blemish-plus-age-defense-883140500971-skinceuticals-main.webp",
        "shortDescription":  "Blemish + Age Defense is a targeted, oil-free approach for aging skin prone to acne breakouts. This first-to-market acid blend combines 2% dioic acid with an optimal alpha- and...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/blemish-age-defense/"
    },
    {
        "id":  6427,
        "slug":  "aox-eye-gel",
        "name":  "SkinCeuticals AOX+ Eye Gel",
        "brand":  "SkinCeuticals",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  130,
        "regularPrice":  130,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/aoxplus-eye-gel-883140004356-skinceuticals-main.webp",
        "shortDescription":  "AOX+ Eye Gel is a groundbreaking eye serum-in-a-gel for dark circles that contains a synergistic combination of 5% pure vitamin C (l-ascorbic acid), 1% phloretin, and 0.5% ferul...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/aox-eye-gel/"
    },
    {
        "id":  6426,
        "slug":  "advanced-brightening-uv-defense-spf-50",
        "name":  "SkinCeuticals Future Mineral UV Defense Sunscreen SPF 50",
        "brand":  "SkinCeuticals",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/250909_skc_future_mineral_spf50_26_pdp_alt_01_2000x2000_primary_pack_us.webp",
        "shortDescription":  "A lightweight mineral anti-aging* sunscreen tested on all skin tones, Future Mineral UV Defense Sunscreen SPF 50 is powered by a breakthrough mineral technology, delivering adva...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/advanced-brightening-uv-defense-spf-50/"
    },
    {
        "id":  6425,
        "slug":  "a-g-e-advanced-eye",
        "name":  "SkinCeuticals A.G.E. Advanced Eye for Dark Circles",
        "brand":  "SkinCeuticals",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  150,
        "regularPrice":  150,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/23_1013_SKC_AGE_ADV_EYE_PDP_ALT_AllureAward_2023.webp",
        "shortDescription":  "A.G.E. Advanced Eye is an advanced next-generation eye cream for wrinkles that fights the appearance of dark circles, crow’s feet lines, and puffiness, caused by advanced glycat...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/a-g-e-advanced-eye/"
    },
    {
        "id":  6324,
        "slug":  "wrinkle-texture",
        "name":  "ZO Skin Health Wrinkle + Texture",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  150,
        "regularPrice":  150,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/WrinkleTexture_PDP_Product_2201x3000.webp",
        "shortDescription":  "Featuring a microemulsion delivery system, Wrinkle + Texture is a high-potency retinol that restores natural hydration, visibly improving the appearance of wrinkles and refining...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/wrinkle-texture/"
    },
    {
        "id":  6323,
        "slug":  "sunscreen-powder-broad-spectrum-refill-spf-45",
        "name":  "ZO Skin Health Sunscreen + Powder Broad-Spectrum Refill SPF 45",
        "brand":  "ZO Skin Health",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  59,
        "regularPrice":  59,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/sunpowrefill.med_.lt_.dp_.full_.plp_.us_.webp",
        "shortDescription":  "Sunscreen + Powder SPF 45 is powered by Triple-Spectrum Protection and exclusive ZO antioxidant technology to deliver superior skin defense with a hint of advanced color pigments.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/sunscreen-powder-broad-spectrum-refill-spf-45/"
    },
    {
        "id":  6322,
        "slug":  "skin-tone-evening-brightening-program",
        "name":  "ZO Skin Health Skin Tone Evening + Brightening Program",
        "brand":  "ZO Skin Health",
        "category":  "Programs + Kits",
        "categories":  [
                           "Programs + Kits"
                       ],
        "price":  295,
        "regularPrice":  295,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkinToneEveningBrighteningProgram-1.webp",
        "shortDescription":  "This Skin Tone Evening + Brightening Program features a non-retinol skin brightener that works to brighten skin tone and lessen the appearance of discoloration",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skin-tone-evening-brightening-program/"
    },
    {
        "id":  6321,
        "slug":  "skin-brightening-evening-brightening-high-potency-retinol-program",
        "name":  "ZO Skin Health Skin Brightening Evening + Brightening High Potency Retinol Program",
        "brand":  "ZO Skin Health",
        "category":  "Programs + Kits",
        "categories":  [
                           "Programs + Kits"
                       ],
        "price":  290,
        "regularPrice":  290,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SkinToneEveningBrighteningHighPotencyRetinolProgram-1.webp",
        "shortDescription":  "The Skin Tone Evening + Brightening High Potency Retinol Program features a multi-product assortment designed to brighten skin tone, lessen the appearance of discoloration, and...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skin-brightening-evening-brightening-high-potency-retinol-program/"
    },
    {
        "id":  6320,
        "slug":  "sheer-fluid-tint-broad-spectrum-spf-45",
        "name":  "ZO Skin Health Sheer Fluid Tint Broad Spectrum SPF 45",
        "brand":  "ZO Skin Health",
        "category":  "Sun Protection",
        "categories":  [
                           "Sun Protection"
                       ],
        "price":  75,
        "regularPrice":  75,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/SheerTint-Light_PDP_Product_2201x3000.webp",
        "shortDescription":  "Sheer Fluid Tint SPF is ultra-lightweight, comprehensive skin defense with an adaptive tint. Sheer, natural, and like wearing almost nothing. Just skin that looks like itself —...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/sheer-fluid-tint-broad-spectrum-spf-45/"
    },
    {
        "id":  6319,
        "slug":  "retinol-skin-brightener-0-5",
        "name":  "ZO Skin Health Retinol Skin Brightener 0.5%",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  190,
        "regularPrice":  190,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/rsb5.full_.plp_.gbl_.webp",
        "shortDescription":  "A retinol-based solution that rapidly improves the appearance of uneven skin tone for a brighter, clearer and smoother complexion. 50 mL / 1.7 Fl. Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/retinol-skin-brightener-0-5/"
    },
    {
        "id":  6318,
        "slug":  "retinol-skin-brightener-0-3",
        "name":  "ZO Skin Health Retinol Skin Brightener 0.3",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  230,
        "regularPrice":  230,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/New_SkinBrightner_PDP_Hero_2201x3000.webp",
        "shortDescription":  "Visibly brightens and evens skin tone for smoother, more radiant-looking skin. Retinol Skin Brightener is powered by ZO-RDS encapsulated retinol providing controlled, targeted d...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/retinol-skin-brightener-0-3/"
    },
    {
        "id":  6317,
        "slug":  "renewal-creme",
        "name":  "ZO Skin Health Renewal Crème",
        "brand":  "ZO Skin Health",
        "category":  "Hydrators",
        "categories":  [
                           "Hydrators"
                       ],
        "price":  155,
        "regularPrice":  155,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/renewalcr.full_.plp_.gbl_.webp",
        "shortDescription":  "A lightweight, fast-absorbing hydrator for mild dryness + redness, clinically proven to revitalize the appearance of stressed skin",
        "permalink":  "https://shabnammedicalaesthetic.com/product/renewal-creme/"
    },
    {
        "id":  6316,
        "slug":  "redness-relief-barrier-defense-program",
        "name":  "ZO Skin Health Redness Relief + Barrier Defense Program",
        "brand":  "ZO Skin Health",
        "category":  "Programs + Kits",
        "categories":  [
                           "Programs + Kits"
                       ],
        "price":  310,
        "regularPrice":  310,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Redness-Kit_PLP.webp",
        "shortDescription":  "Product Regimen: Gentle Cleanser – 60 mL / 2 Fl. Oz. Exfoliating Polish – 16.2 g / 0.57 Oz. Calming Toner – 50 mL / 1.6 Fl. Oz. Daily Power Defense – 30mL / 1 Fl. Oz. Rozatrol –...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/redness-relief-barrier-defense-program/"
    },
    {
        "id":  6314,
        "slug":  "radical-night-retinol",
        "name":  "ZO Skin Health Radical Night Retinol",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  275,
        "regularPrice":  275,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/2026-WEB-Radical-Night-Retinol-PDP-Images_2201x3000.webp",
        "shortDescription":  "Formulated with 1% retinol to help improve the appearance of skin texture, uneven pigmentation and fine lines and wrinkles. 60 mL / 2 Fl. Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/radical-night-retinol/"
    },
    {
        "id":  6313,
        "slug":  "peptide-facial-refining-concentrate",
        "name":  "ZO Skin Health Peptide Facial Refining Concentrate",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  350,
        "regularPrice":  350,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Peptide-Refining-Concentrate-01.webp",
        "shortDescription":  "Visibly lifted, sculpted, more defined in 12 weeks. This concentrated peptide serum visibly smooths expression lines and restores the look of lost volume, visibly lifting and re...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/peptide-facial-refining-concentrate/"
    },
    {
        "id":  6312,
        "slug":  "oil-control-pads",
        "name":  "ZO Skin Health Oil Control Pads",
        "brand":  "ZO Skin Health",
        "category":  "Toners",
        "categories":  [
                           "Toners"
                       ],
        "price":  75,
        "regularPrice":  75,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Oil-Control-Pads-Acne-Treatment-01.webp",
        "shortDescription":  "Clearer skin, fewer breakouts, less shine. Made for oily, acne-prone skin, these triple-acid, 100% plant-based pads clear away excess oil and buildup to reduce breakouts, fade p...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/oil-control-pads/"
    },
    {
        "id":  6311,
        "slug":  "neck-complex-anti-aging-brightening-serum",
        "name":  "ZO Skin Health Neck Complex Anti-Aging + Brightening Serum",
        "brand":  "ZO Skin Health",
        "category":  "Body Care",
        "categories":  [
                           "Body Care"
                       ],
        "price":  210,
        "regularPrice":  210,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Neck-Complex-01.webp",
        "shortDescription":  "Give your neck the care your face gets. This dual-action serum is made for the neck and décolleté, visibly smoothing crepey skin and deep horizontal lines, firming for a more li...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/neck-complex-anti-aging-brightening-serum/"
    },
    {
        "id":  6310,
        "slug":  "intense-eye-creme",
        "name":  "ZO Skin Health Intense Eye Crème",
        "brand":  "ZO Skin Health",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  165,
        "regularPrice":  165,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/inteye.full_.plp_.gbl_.webp",
        "shortDescription":  "Targeted retinol eye crème to reduce visible wrinkles and fine lines while improving overall complexion and skin texture. Optical diffusers reduce look of dark circles and puffi...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/intense-eye-creme/"
    },
    {
        "id":  6309,
        "slug":  "instant-pore-refiner",
        "name":  "ZO Skin Health Instant Pore Refiner",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  81,
        "regularPrice":  81,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/ipr.full_.plp_.gbl_.webp",
        "shortDescription":  "This lightweight serum minimizes the appearance of pores. It features a dual-action formula which works to eliminate surface shine for an instantly matte finish. 29 g / 1 Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/instant-pore-refiner/"
    },
    {
        "id":  6308,
        "slug":  "illuminating-aox-serum",
        "name":  "ZO Skin Health Illuminating AOX Serum",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  230,
        "regularPrice":  230,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/iaoxs.full_.plp_.gbl_.webp",
        "shortDescription":  "A concentrated antioxidant serum that provides protection against pollution + premature signs of aging while visibly brightening the skin with a subtly luminous, soft-focus fini...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/illuminating-aox-serum/"
    },
    {
        "id":  6307,
        "slug":  "hydrating-creme",
        "name":  "ZO Skin Health Hydrating Crème",
        "brand":  "ZO Skin Health",
        "category":  "Hydrators",
        "categories":  [
                           "Hydrators"
                       ],
        "price":  75,
        "regularPrice":  75,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Hydrating-Creme-01.webp",
        "shortDescription":  "Soothing hydrator for dry, eczema-prone, and post-treatment skin. This lightweight skin protectant is clinically shown to soothe visible irritation, reduce the appearance of red...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/hydrating-creme/"
    },
    {
        "id":  6306,
        "slug":  "hydrating-cleanser",
        "name":  "ZO Skin Health Hydrating Cleanser",
        "brand":  "ZO Skin Health",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  20,
        "regularPrice":  20,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Hydrating-Cleanser-01.webp",
        "shortDescription":  "Rich, foaming hydration made for dry skin. This cushiony cleanser lathers into a soft foam that lifts away oil, makeup, and impurities while replenishing moisture, so skin feels...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/hydrating-cleanser/"
    },
    {
        "id":  6305,
        "slug":  "growth-factor-serum",
        "name":  "ZO Skin Health Growth Factor Serum",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  240,
        "regularPrice":  240,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Growth-Factor-Serum-01.webp",
        "shortDescription":  "Skin looks 6 years younger in 8 weeks. This advanced serum is clinically shown to improve the appearance of skin density, elasticity, firmness, and smoothness. Formulated with s...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/growth-factor-serum/"
    },
    {
        "id":  6304,
        "slug":  "growth-factor-eye-serum",
        "name":  "ZO Skin Health Growth Factor Eye Serum",
        "brand":  "ZO Skin Health",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  165,
        "regularPrice":  165,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Growth-Factor-Eye-01.webp",
        "shortDescription":  "Smoother, plumper, more awake-looking eyes. This growth factor eye serum targets the toughest signs of eye aging – fine lines, creasing, and hollowness, for skin that looks smoo...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/growth-factor-eye-serum/"
    },
    {
        "id":  6303,
        "slug":  "gentle-cleanser",
        "name":  "ZO Skin Health Gentle Cleanser",
        "brand":  "ZO Skin Health",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  20,
        "regularPrice":  20,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Gentle-Cleanser-01.webp",
        "shortDescription":  "Gentle on skin. Serious about clean. This gel-to-foam cleanser deeply lifts oil, makeup, and impurities while replenishing hydration. Skin feels clean, soft, and refreshed, and...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/gentle-cleanser/"
    },
    {
        "id":  6302,
        "slug":  "gel-sunscreen-broad-spectrum-spf-50",
        "name":  "ZO Skin Health Gel Sunscreen Broad-Spectrum SPF 50",
        "brand":  "ZO Skin Health",
        "category":  "Sun Protection",
        "categories":  [
                           "Sun Protection"
                       ],
        "price":  80,
        "regularPrice":  80,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/zo-gel-sunscreen-spf-50-front.webp",
        "shortDescription":  "Gel Sunscreen is transparent, water-resistant protection for face and body. Triple Spectrum Protection® and ZOX12 provides defense — in a lightweight, complexion-smoothing formu...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/gel-sunscreen-broad-spectrum-spf-50/"
    },
    {
        "id":  6197,
        "slug":  "firming-serum",
        "name":  "ZO Skin Health Firming Serum",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  343,
        "regularPrice":  343,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Firming-Serum-01.webp",
        "shortDescription":  "Firmer, more lifted skin in 12 weeks. This anti-aging breakthrough visibly tightens and firms skin, softening the look of sagging and laxity for a more sculpted, defined contour...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/firming-serum/"
    },
    {
        "id":  6196,
        "slug":  "eye-brightening-creme",
        "name":  "ZO Skin Health Eye Brightening Crème",
        "brand":  "ZO Skin Health",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  165,
        "regularPrice":  165,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/eyebright.full_.plp_.gbl_.webp",
        "shortDescription":  "Specially designed for the delicate eye area. Helps minimize the multiple signs of aging, including puffiness, dark circles and fine lines. 15 mL / 0.5 Fl. Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/eye-brightening-creme/"
    },
    {
        "id":  6195,
        "slug":  "exfoliation-accelerator",
        "name":  "ZO Skin Health Exfoliation Accelerator",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  70,
        "regularPrice":  70,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/exfacc.tr_.plp_.gbl_-1.webp",
        "shortDescription":  "Glycolic and lactic acid complex that aids in the removal of dead skin cells while providing calming and soothing benefits with an aloe, green tea and chamomile blend.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/exfoliation-accelerator/"
    },
    {
        "id":  6194,
        "slug":  "exfoliating-polish",
        "name":  "ZO Skin Health Exfoliating Polish",
        "brand":  "ZO Skin Health",
        "category":  "Exfoliators",
        "categories":  [
                           "Exfoliators"
                       ],
        "price":  89,
        "regularPrice":  89,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Exfoliating-Polish-01.webp",
        "shortDescription":  "Smoother, brighter skin after one use. This cult-favorite polish uses ultra-fine magnesium crystals and vitamin C to gently buff away dull, dead skin and lift excess oil, instan...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/exfoliating-polish/"
    },
    {
        "id":  6193,
        "slug":  "exfoliating-cleanser",
        "name":  "ZO Skin Health Exfoliating Cleanser",
        "brand":  "ZO Skin Health",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  59,
        "regularPrice":  59,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Exfoliating-Cleanser-01.webp",
        "shortDescription":  "Cleanse and exfoliate in one step. This purifying gel cleanser uses both physical and chemical exfoliation to even skin tone and texture, brighten, and minimize breakouts. Formu...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/exfoliating-cleanser/"
    },
    {
        "id":  6192,
        "slug":  "enzymatic-peel",
        "name":  "ZO Skin Health Enzymatic Peel",
        "brand":  "ZO Skin Health",
        "category":  "Peels + Masques",
        "categories":  [
                           "Peels + Masques"
                       ],
        "price":  110,
        "regularPrice":  110,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/enzpeel.full_.plp_.gbl_.new_.webp",
        "shortDescription":  "At-home peel formulated to create a softer, brighter skin appearance.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/enzymatic-peel/"
    },
    {
        "id":  6191,
        "slug":  "dual-action-scrub",
        "name":  "ZO Skin Health Dual Action Scrub",
        "brand":  "ZO Skin Health",
        "category":  "Exfoliators",
        "categories":  [
                           "Exfoliators"
                       ],
        "price":  62,
        "regularPrice":  62,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Dual-Action-Scrub-01.webp",
        "shortDescription":  "Dual-action exfoliation for oily, blemish-prone skin. This scrub pairs physical and chemical exfoliants to clear away dead cells and pore-clogging oil, helping stop breakouts be...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/dual-action-scrub/"
    },
    {
        "id":  6190,
        "slug":  "daily-mineral-sunshade-broad-spectrum-spf-45",
        "name":  "ZO Skin Health Daily Mineral Sunshade Broad Spectrum SPF 45",
        "brand":  "ZO Skin Health",
        "category":  "Sun Protection",
        "categories":  [
                           "Sun Protection"
                       ],
        "price":  56,
        "regularPrice":  56,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Fair.webp",
        "shortDescription":  "Daily Mineral SunShade SPF is your everyday skin protection essential. All-mineral defense in six buildable shades that blend seamlessly for a second-skin finish that looks as g...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/daily-mineral-sunshade-broad-spectrum-spf-45/"
    },
    {
        "id":  6189,
        "slug":  "daily-gsr-skin-barrier-defense-program",
        "name":  "ZO Skin Health Daily GSR + Skin Barrier Defense Program",
        "brand":  "ZO Skin Health",
        "category":  "Programs + Kits",
        "categories":  [
                           "Programs + Kits"
                       ],
        "price":  135,
        "regularPrice":  135,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/Daily-GSR-Kit-1.webp",
        "shortDescription":  "Product Regimen: Gentle Cleanser – 60 mL / 2 Fl. Oz. (Travel Size) Exfoliating Polish – 16.2 g / 0.57 Oz. (Travel Size) Complexion Renewal Pads- 30 Pads (Travel Size) Daily Powe...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/daily-gsr-skin-barrier-defense-program/"
    },
    {
        "id":  6188,
        "slug":  "complexion-smoothing-clarifying-program",
        "name":  "ZO Skin Health Complexion Smoothing + Clarifying Program",
        "brand":  "ZO Skin Health",
        "category":  "Programs + Kits",
        "categories":  [
                           "Programs + Kits"
                       ],
        "price":  430,
        "regularPrice":  430,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/ComplexionSmoothingClarifyingProgram-1.webp",
        "shortDescription":  "A comprehensive program designed to minimize excess surface oil, unclog and cleanse pores, and eliminate future breakouts. Product Regimen: Exfoliating Cleanser – 200 mL / 6.7 F...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/complexion-smoothing-clarifying-program/"
    },
    {
        "id":  6187,
        "slug":  "complexion-renewal-pads",
        "name":  "ZO Skin Health Complexion Renewal Pads",
        "brand":  "ZO Skin Health",
        "category":  "Toners",
        "categories":  [
                           "Toners"
                       ],
        "price":  40,
        "regularPrice":  40,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/60.webp",
        "shortDescription":  "Clearer, smoother, brighter skin, every day. Gentle enough for all skin types, these 100% plant-based toner pads minimize surface oil and gently refine skin while replenishing h...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/complexion-renewal-pads/"
    },
    {
        "id":  6186,
        "slug":  "complexion-clearing-masque",
        "name":  "ZO Skin Health Complexion Clearing Masque",
        "brand":  "ZO Skin Health",
        "category":  "Peels + Masques",
        "categories":  [
                           "Peels + Masques"
                       ],
        "price":  63,
        "regularPrice":  63,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/ccmask.full_.plp_.gbl_.webp",
        "shortDescription":  "Natural, clay-based masque that cleanses pores and absorbs excess oil that can lead to future breakouts, while hydrating the skin to combat dryness. 85 g / 3 Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/complexion-clearing-masque/"
    },
    {
        "id":  6185,
        "slug":  "calming-toner",
        "name":  "ZO Skin Health Calming Toner",
        "brand":  "ZO Skin Health",
        "category":  "Toners",
        "categories":  [
                           "Toners"
                       ],
        "price":  20,
        "regularPrice":  20,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Calming-Toner-01.webp",
        "shortDescription":  "A toner that hydrates instead of strips. Made for dry, sensitized skin, this lightweight toner refines the look of pores and gently sweeps away dullness while hydrating, soothin...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/calming-toner/"
    },
    {
        "id":  6184,
        "slug":  "brightalive-skin-brightener",
        "name":  "ZO Skin Health Brightalive Skin Brightener",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  120,
        "regularPrice":  120,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Brightalive-01.webp",
        "shortDescription":  "Noticeably brighter skin in just 2 weeks. This technologically advanced skin brightener fades the look of dark spots and evens skin tone for a luminous, more even complexion. Wi...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/brightalive-skin-brightener/"
    },
    {
        "id":  6183,
        "slug":  "body-emulsion",
        "name":  "ZO Skin Health Body Emulsion",
        "brand":  "ZO Skin Health",
        "category":  "Body Care",
        "categories":  [
                           "Body Care"
                       ],
        "price":  135,
        "regularPrice":  135,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/bodyem.full_.plp_.gbl_.webp",
        "shortDescription":  "Multi-action body crème that improves quality, smoothness and overall appearance of healthy skin. 240 mL / 8 Fl. Oz.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/body-emulsion/"
    },
    {
        "id":  6182,
        "slug":  "balancing-cleansing-emulsion",
        "name":  "ZO Skin Health Balancing Cleansing Emulsion",
        "brand":  "ZO Skin Health",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  61,
        "regularPrice":  61,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/PDP-Balancing-Cleansing-Emulsion-01.webp",
        "shortDescription":  "Skin is left clean, soft, and soothed. This gel-to-milk cleanser melts away makeup, sunscreen, and impurities without stripping, calming visible redness and reactivity while sup...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/balancing-cleansing-emulsion/"
    },
    {
        "id":  6181,
        "slug":  "10-percent-vitamin-c-self-activating",
        "name":  "ZO Skin Health 10 Percent Vitamin C Self-Activating",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  60,
        "regularPrice":  60,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/vitc.full_.plp_.gbl_.webp",
        "shortDescription":  "10% vitamin C that brightens skin, promoting a more even skin tone and minimizing the appearance of fine lines and wrinkles.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/10-percent-vitamin-c-self-activating/"
    },
    {
        "id":  6180,
        "slug":  "anti-aging-high-potency-retinol-program",
        "name":  "ZO Skin Health Anti Aging High Potency Retinol Program",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  360,
        "regularPrice":  360,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/10/AntiAgingPotencyRetinolProgram-1.webp",
        "shortDescription":  "Product Regimen: Gentle Cleanser – 60 mL / 2 Fl. Oz. (Travel Size) Exfoliating Polish – 16.2 g / 0.57 Oz. (Travel Size) Complexion Renewal Pads – 30 Pads (Travel Size) Daily Pow...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/anti-aging-high-potency-retinol-program/"
    },
    {
        "id":  6112,
        "slug":  "ultra-nourishing-moisturizer-with-trihex-technology",
        "name":  "Alastin Ultra Nourishing Moisturizer with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  110,
        "regularPrice":  110,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Ultra_Nourishing_Moisturizer_Shadow.webp",
        "shortDescription":  "Helps to hydrate, nourish, and soothe skin with Linoleic Acid, Oat Kernel, Silver Mushroom and TriHex Technology. Size: 2.0 Fl. Oz. 59.1 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/ultra-nourishing-moisturizer-with-trihex-technology/"
    },
    {
        "id":  6111,
        "slug":  "ultra-light-moisturizer-with-trihex-technology",
        "name":  "Alastin Ultra Light Moisturizer with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Moisturizers",
        "categories":  [
                           "Moisturizers"
                       ],
        "price":  110,
        "regularPrice":  110,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Ultra_Light_Moisturizer_Shadow.webp",
        "shortDescription":  "Calm, Soothe, and Hydrate Skin. Provides lightweight hydration while encouraging the production of elastin and collagen to help improve overall skin health. Size: 2.0 Fl. Oz. 59...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/ultra-light-moisturizer-with-trihex-technology/"
    },
    {
        "id":  6110,
        "slug":  "ultra-calm-cleansing-cream",
        "name":  "Alastin Ultra Calm Cleansing Cream",
        "brand":  "Alastin",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  66,
        "regularPrice":  66,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Ultra_Calm_Cleansing_Cream_Shadow.webp",
        "shortDescription":  "This calming cleansing cream is formulated to help balance and purify, leaving the skin softer, more nourished, and thoroughly clean. Size: 5.0 Fl. Oz. 148 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/ultra-calm-cleansing-cream/"
    },
    {
        "id":  6109,
        "slug":  "transform-body-treatment-with-trihex-technology",
        "name":  "Alastin TransFORM Body Treatment with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Body Care",
        "categories":  [
                           "Body Care"
                       ],
        "price":  290,
        "regularPrice":  290,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/TransFORMShadow.webp",
        "shortDescription":  "Use daily for the appearance of tighter, more youthful-looking skin on your body; apply after body-sculpting treatments to help speed up/improve results. Size: 6.0 Oz. 170 g",
        "permalink":  "https://shabnammedicalaesthetic.com/product/transform-body-treatment-with-trihex-technology/"
    },
    {
        "id":  6108,
        "slug":  "soothe-protect-recovery-balm",
        "name":  "Alastin Soothe + Protect Recovery Balm",
        "brand":  "Alastin",
        "category":  "Treatment Enhancing",
        "categories":  [
                           "Treatment Enhancing"
                       ],
        "price":  65,
        "regularPrice":  65,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Soothe_and_Protect_Shadow.webp",
        "shortDescription":  "A thick moisturizing balm that was developed for use and application following skin-rejuvenating treatments to help hydrate, soothe, and strengthen compromised skin. Softens, ca...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/soothe-protect-recovery-balm/"
    },
    {
        "id":  6107,
        "slug":  "resurface-skin-polish",
        "name":  "Alastin ReSURFACE Skin Polish",
        "brand":  "Alastin",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  78,
        "regularPrice":  78,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/ReSurface_Shdow.webp",
        "shortDescription":  "Uncover instantly smoother, visibly glowing skin with dual-action exfoliation powered by volcanic minerals and glycolic acid to sweep away dead skin cells. Size: 2.3 Fl. Oz. 68 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/resurface-skin-polish/"
    },
    {
        "id":  6106,
        "slug":  "restorative-neck-complex-with-trihex-technology",
        "name":  "Alastin Restorative Neck Complex with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  177,
        "regularPrice":  177,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Restoratie_Neck_Complex_Shadow.webp",
        "shortDescription":  "A next-generation skin-tightener, clinically proven to improve the appearance of skin texture, pigmentation and wrinkles on the neck/décolleté area Size: 1.7 Fl. Oz. 50 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/restorative-neck-complex-with-trihex-technology/"
    },
    {
        "id":  6105,
        "slug":  "renewal-retinol",
        "name":  "Alastin Renewal Retinol",
        "brand":  "Alastin",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  81,
        "regularPrice":  81,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Retinol_.5.webp",
        "shortDescription":  "A lipid encapsulated retinol serum that supports smoother skin texture, improves skin tone, and reduces the appearance of fine lines and wrinkles. Size: 1.0 Fl Oz. 29.6 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/renewal-retinol/"
    },
    {
        "id":  6104,
        "slug":  "reform-repair-complex-with-trihex-technology",
        "name":  "Alastin ReFORM \u0026 RePAIR COMPLEX with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Treatment Enhancing",
        "categories":  [
                           "Treatment Enhancing"
                       ],
        "price":  323,
        "regularPrice":  323,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Reform_and_Repair_Shadow.webp",
        "shortDescription":  "Complements Surgical and Invasive Procedures A cutting-edge topical formulation designed to assist with recovery from surgical and invasive body procedures Size: 5.0 Fl. Oz. 148 mL",
        "permalink":  "https://shabnammedicalaesthetic.com/product/reform-repair-complex-with-trihex-technology/"
    },
    {
        "id":  6103,
        "slug":  "procedure-enhancement-system-with-trihex-technology",
        "name":  "Alastin Procedure Enhancement System with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers",
                           "Moisturizers",
                           "Procedure Care",
                           "Sunscreens"
                       ],
        "price":  345,
        "regularPrice":  345,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/PESKit_collection_PDP_1.webp",
        "shortDescription":  "An all-in-one procedure enhancement system is designed to help prepare skin and accelerate results when used before and after cosmetic treatments.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/procedure-enhancement-system-with-trihex-technology/"
    },
    {
        "id":  6102,
        "slug":  "alastin-new-regenerating-skin-nectar-with-trihex",
        "name":  "Alastin NEW Regenerating Skin Nectar with TriHex+",
        "brand":  "Alastin",
        "category":  "Procedure Care",
        "categories":  [
                           "Procedure Care"
                       ],
        "price":  265,
        "regularPrice":  265,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/NEW_NECTAR_PDP_-_IMAGE_1.webp",
        "shortDescription":  "Designed to precondition skin and visibly optimize skin-rejuvenating treatments. This formula amplifies skin’s natural regenerative abilities to deliver visible results. Size: 1...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-new-regenerating-skin-nectar-with-trihex/"
    },
    {
        "id":  6101,
        "slug":  "alastin-inhance-post-injection-serum-with-trihex-technology",
        "name":  "Alastin INhance Post-Injection Serum with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  84,
        "regularPrice":  84,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/INhance_Shadow.webp",
        "shortDescription":  "Designed to complement injectable treatments like dermal fillers; formulated with ChromaFADE Technology™ to help improve the appearance of skin post-injection. Size: 0.33 Fl Oz....",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-inhance-post-injection-serum-with-trihex-technology/"
    },
    {
        "id":  6100,
        "slug":  "alastin-hydratint-pro-mineral-broad-spectrum-sunscreen-spf-36",
        "name":  "Alastin HydraTint Pro Mineral Broad Spectrum Sunscreen SPF 36",
        "brand":  "Alastin",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  92,
        "regularPrice":  92,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Hydratint_Shadow.webp",
        "shortDescription":  "A lightweight, mineral, broad-spectrum tinted sunscreen for your face that hydrates and protects skin from harmful UVA/ UVB rays while providing a soft, glowing appearance. Size...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-hydratint-pro-mineral-broad-spectrum-sunscreen-spf-36/"
    },
    {
        "id":  6098,
        "slug":  "alastin-daily-beauty-regimen",
        "name":  "Alastin Daily Beauty Regimen",
        "brand":  "Alastin",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  0,
        "regularPrice":  0,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/Daily_beauty_Regimen_Hero_main_1.webp",
        "shortDescription":  "This anti-aging regimen set contains 4 bestselling products, designed to support the skin’s natural ability to produce new healthy elastin and collagen. Gentle Cleanser (travel...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-daily-beauty-regimen/"
    },
    {
        "id":  6097,
        "slug":  "alastin-c-radical-defense-antioxidant-serum",
        "name":  "Alastin C-RADICAL Defense Antioxidant Serum",
        "brand":  "Alastin",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  218,
        "regularPrice":  218,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/C-RADICAL_Shadow.webp",
        "shortDescription":  "A clinically-proven antioxidant serum formulated with a novel form of Vitamin C plus 14 vital antioxidants that help protect against environmental stressors while helping to con...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-c-radical-defense-antioxidant-serum/"
    },
    {
        "id":  6096,
        "slug":  "alastin-a-luminate-brightening-serum",
        "name":  "Alastin A-LUMINATE Brightening Serum",
        "brand":  "Alastin",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  235,
        "regularPrice":  235,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2026/09/AL_c7e16d17-3647-40b6-b728-191b5d09e0d9.webp",
        "shortDescription":  "Helps reduce the appearance of surface pigmentation, minimize recurrence and protect against future damage – through a clinically proven, non-irritating formula. Size: 1.7 Fl. O...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-a-luminate-brightening-serum/"
    },
    {
        "id":  1507,
        "slug":  "skinmedica-tns-advanced-serum",
        "name":  "Skinmedica TNS® Advanced+ Serum",
        "brand":  "SkinMedica",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  325,
        "regularPrice":  325,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/20086513-TNS-Adv-1x1-1.jpg",
        "shortDescription":  "This next-generation, skin rejuvenating formula improves the appearance of coarse wrinkles, fine lines, skin tone, and texture. It’s the only growth factor product proven to add...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinmedica-tns-advanced-serum/"
    },
    {
        "id":  1504,
        "slug":  "skinmedica-acne-clarifying-treatment",
        "name":  "Skinmedica Acne Clarifying Treatment",
        "brand":  "SkinMedica",
        "category":  "SkinCare",
        "categories":  [
                           "SkinCare"
                       ],
        "price":  88,
        "regularPrice":  88,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/AcneClarifying.jpg",
        "shortDescription":  "Introducing our newest treatment to fight acne, reduce post-acne marks, and reinforce the skin barrier for clear, healthy-looking skin. Clinically proven to reduce acne, visible...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinmedica-acne-clarifying-treatment/"
    },
    {
        "id":  1499,
        "slug":  "skinmedica-ha%e2%81%b5-hydra-collagen-hydrating-foaming-cleanser",
        "name":  "Skinmedica HA⁵® Hydra Collagen Hydrating Foaming Cleanser",
        "brand":  "SkinMedica",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers",
                           "Hydrators"
                       ],
        "price":  48,
        "regularPrice":  48,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/20084480_Hydra_Foaming.jpg",
        "shortDescription":  "This elegantly formulated exfoliating cleanser gently scrubs away dead skin, improving the appearance of skin tone and texture. Store at room temperature.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinmedica-ha%e2%81%b5-hydra-collagen-hydrating-foaming-cleanser/"
    },
    {
        "id":  1496,
        "slug":  "skinmedica-even-correct-advanced-brightening-treatment",
        "name":  "Skinmedica Even \u0026 Correct Advanced Brightening Treatment",
        "brand":  "SkinMedica",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  178,
        "regularPrice":  178,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/20086722-EC-Adv-Brightening-1x1-1.jpg",
        "shortDescription":  "Even \u0026 Correct Advanced Brightening Treatment is a powerful daily serum to help target and prevent visible hyperpigmentation. Hydroquinone-free and Retinol-free. Store at room t...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinmedica-even-correct-advanced-brightening-treatment/"
    },
    {
        "id":  1490,
        "slug":  "skinmedica-ha%e2%81%b5-hydra-collagen-hydrator-with-vegan-collagen",
        "name":  "Skinmedica HA⁵® Hydra Collagen Hydrator with Vegan Collagen",
        "brand":  "SkinMedica",
        "category":  "Hydrators",
        "categories":  [
                           "Hydrators"
                       ],
        "price":  192,
        "regularPrice":  192,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/20086699_HA5-HydraCollagen_Carousel_Soldier_1000x1000.jpg",
        "shortDescription":  "An Evolution in Hydration – Introducing the next-gen HA⁵®, now with 2X more hyaluronic acid. Enhance with vegan Hydra Collagen for instant hydration and smoothness, plus Advance...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinmedica-ha%e2%81%b5-hydra-collagen-hydrator-with-vegan-collagen/"
    },
    {
        "id":  1477,
        "slug":  "skinceuticals-age-interrupter-ultra-serum",
        "name":  "SkinCeuticals AGE Interrupter Ultra Serum",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  210,
        "regularPrice":  210,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/AGEIntUltraSerum_Packshot.jpg",
        "shortDescription":  "A.G.E. Interrupter Ultra Serum, is a double-patented skin firming serum for visible lift. This serum tightens 4 key areas including the forehead, cheeks, jaw line, and neck, for...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinceuticals-age-interrupter-ultra-serum/"
    },
    {
        "id":  1383,
        "slug":  "skinceuticals-a-g-e-interrupter-advanced",
        "name":  "SkinCeuticals A.G.E. Interrupter Advanced Cream",
        "brand":  "SkinCeuticals",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  235,
        "regularPrice":  235,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/AIA_BIL-1.jpg",
        "shortDescription":  "A.G.E. Interrupter Advanced is a potent wrinkle cream that helps reverse visible signs of aging, including fine lines and deep wrinkles, caused by collagen decline and glycation...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinceuticals-a-g-e-interrupter-advanced/"
    },
    {
        "id":  1368,
        "slug":  "skinceuticals-p-tiox",
        "name":  "SkinCeuticals P-TIOX Anti-Wrinkle Serum",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  195,
        "regularPrice":  195,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Product_Slide_01_Packshot.jpg",
        "shortDescription":  "P-TIOX is a peptide-powered serum inspired by the effects of anti-wrinkle neurotoxin injections, proven to reduce the appearance of 9 types of expression lines and reveal glass...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinceuticals-p-tiox/"
    },
    {
        "id":  1352,
        "slug":  "skinceuticals-triple-lipid-restore-242",
        "name":  "SkinCeuticals Triple Lipid Restore 2:4:2",
        "brand":  "SkinCeuticals",
        "category":  "Anti-Aging Creams",
        "categories":  [
                           "Anti-Aging Creams"
                       ],
        "price":  190,
        "regularPrice":  190,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/TRIPLE-LIPID-RESTORE-242_BIL.jpg",
        "shortDescription":  "Triple Lipid Restore 2:4:2 is an anti-aging cream that contains the optimal and patented lipid ratio of 2% pure ceramides 1 and 3, 4% natural cholesterol, and 2% fatty acids, wh...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinceuticals-triple-lipid-restore-242/"
    },
    {
        "id":  1345,
        "slug":  "skinceuticals-c-e-ferulic-with-15-l-ascorbic-acid",
        "name":  "SkinCeuticals C E Ferulic with 15% L-Ascorbic Acid",
        "brand":  "SkinCeuticals",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  225,
        "regularPrice":  225,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/26_0710_SkinCeuticals_Award_Seals_V2.webp",
        "shortDescription":  "The #1 dermatologist recommended vitamin C serum among medical aesthetic skincare brands, C E Ferulic serum is now proven to visibly reverse 10 years of aging signs so you can a...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/skinceuticals-c-e-ferulic-with-15-l-ascorbic-acid/"
    },
    {
        "id":  1340,
        "slug":  "zoskinhealth-retinol-skin-brightener-1",
        "name":  "ZO Skin Health Retinol Skin Brightener 1%",
        "brand":  "ZO Skin Health",
        "category":  "Retinols",
        "categories":  [
                           "Retinols"
                       ],
        "price":  140,
        "regularPrice":  140,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/rsb1.webp",
        "shortDescription":  "A retinol-based solution clinically proven to rapidly improve the appearance of uneven skin tone for a brighter, clearer and smoother complexion. Please see below anticipated re...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zoskinhealth-retinol-skin-brightener-1/"
    },
    {
        "id":  1332,
        "slug":  "zoskinhealth-daily-power-defense",
        "name":  "ZO Skin Health Daily Power Defense",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  145,
        "regularPrice":  145,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/dpd.webp",
        "shortDescription":  "Daily Power Defense has been elevated with ZO®’s exclusive technologies – including new ZPOLY™ complex – to enable a long-lasting, youthful and healthy skin complexion. This adv...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zoskinhealth-daily-power-defense/"
    },
    {
        "id":  1327,
        "slug":  "zoskinhealth-complexion-clarifying-serum",
        "name":  "ZO Skin Health Complexion Clarifying Serum",
        "brand":  "ZO Skin Health",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  150,
        "regularPrice":  150,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/ccserum.webp",
        "shortDescription":  "Complexion Clarifying Serum is a water-based serum engineered with Z-SEB 3TM , ZO’s exclusive sebum-targeting science, clinically shown to reduce surface oil, congestion + visib...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zoskinhealth-complexion-clarifying-serum/"
    },
    {
        "id":  1312,
        "slug":  "zoskinhealth-rozatrol",
        "name":  "ZO Skin Health Rozatrol",
        "brand":  "ZO Skin Health",
        "category":  "Targeted Treatments",
        "categories":  [
                           "Targeted Treatments"
                       ],
        "price":  62,
        "regularPrice":  62,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/rozatrol.webp",
        "shortDescription":  "Rozatrol® is a patented serum clinically shown to visibly relieve multiple symptoms of reddened and rosacea-prone skin. Formulated with ZPOLY complex for enhanced redness-soothi...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zoskinhealth-rozatrol/"
    },
    {
        "id":  1303,
        "slug":  "zoskinhealth-soothing-hydro-mist",
        "name":  "ZO Skin Health Soothing Hydro Mist",
        "brand":  "ZO Skin Health",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care",
                           "SkinCare"
                       ],
        "price":  90,
        "regularPrice":  90,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Soothing-Hydro-Mist_PLP.webp",
        "shortDescription":  "A soothing facial mist that restores hydration, immediately calms visible redness and supports skin’s protective barrier. Lightweight formula provides ongoing relief + comfort t...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zoskinhealth-soothing-hydro-mist/"
    },
    {
        "id":  1290,
        "slug":  "alastin-regenerating-skin-nectar-with-trihex-technology",
        "name":  "Alastin Regenerating Skin Nectar with TriHex Technology",
        "brand":  "Alastin",
        "category":  "SkinCare",
        "categories":  [
                           "SkinCare"
                       ],
        "price":  293,
        "regularPrice":  293,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Nectar_Shadow_800x800_crop_center@2x.webp",
        "shortDescription":  "Maximize Treatment Results Helps strengthen skin ahead of cosmetic treatments, enhances treatment outcomes and reduces recovery time. Designed to complement skin-rejuvenating pr...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-regenerating-skin-nectar-with-trihex-technology/"
    },
    {
        "id":  1283,
        "slug":  "silkshield-all-mineral-sunscreen-spf-30-with-trihex-technology",
        "name":  "Alastin SilkSHIELD All Mineral Sunscreen SPF 30 with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  85,
        "regularPrice":  85,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Silk_Shield_Shadow_800x800_crop_center@2x.webp",
        "shortDescription":  "Powerful Protection with Added Benefits With powerful yet gentle protection, this transparent sunscreen has an exclusive peptide blend that provides anti-aging benefits long aft...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/silkshield-all-mineral-sunscreen-spf-30-with-trihex-technology/"
    },
    {
        "id":  1275,
        "slug":  "alastin-ha-hyaluronic-acid-immerse-serum",
        "name":  "Alastin HA (Hyaluronic Acid) IMMERSE Serum",
        "brand":  "Alastin",
        "category":  "Serums",
        "categories":  [
                           "Serums"
                       ],
        "price":  161,
        "regularPrice":  161,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/HA_Immerse_Shadow_800x800_crop_center@2x.webp",
        "shortDescription":  "Lightweight, Non-Tacky Hydration A breakthrough hyaluronic acid serum that delivers instant hydration for smoother, more radiant-looking skin — while helping amplify skin’s hyal...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-ha-hyaluronic-acid-immerse-serum/"
    },
    {
        "id":  1268,
        "slug":  "alastin-restorative-eye-complex-with-trihex-technology",
        "name":  "Alastin Restorative Eye Complex with TriHex Technology",
        "brand":  "Alastin",
        "category":  "Face \u0026 Eye Care",
        "categories":  [
                           "Face \u0026 Eye Care"
                       ],
        "price":  144,
        "regularPrice":  144,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Restorative_Eye_Complex_Shadow_800x800_crop_center@2x.webp",
        "shortDescription":  "Visibly Reduce Dark Circles \u0026 Fine Lines An award-winning anti-aging eye cream designed to reduce the appearance of puffiness and dark circles while smoothing the appearance of...",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-restorative-eye-complex-with-trihex-technology/"
    },
    {
        "id":  1152,
        "slug":  "alastin-gentle-cleanser",
        "name":  "Alastin Gentle Cleanser",
        "brand":  "Alastin",
        "category":  "Cleansers",
        "categories":  [
                           "Cleansers"
                       ],
        "price":  58,
        "regularPrice":  58,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/11/Gentle_Cleanser_Shadow_800x800_crop_center@2x.webp",
        "shortDescription":  "Elevate Your Daily Deep Cleanser A gentle foaming gel cleanser specifically designed to remove impurities and leave a clean finish.",
        "permalink":  "https://shabnammedicalaesthetic.com/product/alastin-gentle-cleanser/"
    },
    {
        "id":  340,
        "slug":  "zo-skin-brightening-sheet-masque",
        "name":  "ZO Skin Health Brightening Sheet Masque",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics"
                       ],
        "price":  76,
        "regularPrice":  76,
        "onSale":  false,
        "inStock":  false,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-9.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-skin-brightening-sheet-masque/"
    },
    {
        "id":  339,
        "slug":  "zo-smart-tone-broad-spectrum-sunscreen-spf-50",
        "name":  "ZO Skin Health Smart Tone Broad-Spectrum Sunscreen SPF 50",
        "brand":  "ZO Skin Health",
        "category":  "Sunscreens",
        "categories":  [
                           "Sunscreens"
                       ],
        "price":  83,
        "regularPrice":  83,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-6.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-smart-tone-broad-spectrum-sunscreen-spf-50/"
    },
    {
        "id":  338,
        "slug":  "zo-sunscreen-powder-broad-spectrum-spf-45",
        "name":  "ZO Skin Health Sunscreen Powder Broad Spectrum SPF 45",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics",
                           "Sunscreens"
                       ],
        "price":  81,
        "regularPrice":  81,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-8.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-sunscreen-powder-broad-spectrum-spf-45/"
    },
    {
        "id":  337,
        "slug":  "zo-sunscreen-primer-broad-spectrum-spf-30",
        "name":  "ZO Skin Health Sunscreen + Primer Broad Spectrum SPF 30",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics",
                           "Sunscreens"
                       ],
        "price":  78,
        "regularPrice":  78,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-4.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-sunscreen-primer-broad-spectrum-spf-30/"
    },
    {
        "id":  336,
        "slug":  "zo-recovery-creme",
        "name":  "ZO Skin Health Recovery Creme",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics"
                       ],
        "price":  165,
        "regularPrice":  165,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-7.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-recovery-creme/"
    },
    {
        "id":  334,
        "slug":  "zo-daily-sheer-broad-spectrum-sunscreen-spf-50",
        "name":  "ZO Skin Health Daily Sheer Broad-Spectrum Sunscreen SPF 50",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics",
                           "Sunscreens"
                       ],
        "price":  90,
        "regularPrice":  90,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-5.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-daily-sheer-broad-spectrum-sunscreen-spf-50/"
    },
    {
        "id":  326,
        "slug":  "zo-sheer-fluid-broad-spectrum-sunscreen-spf-50",
        "name":  "ZO Skin Health Sheer Fluid Broad-Spectrum Sunscreen SPF 50",
        "brand":  "ZO Skin Health",
        "category":  "Cosmetics",
        "categories":  [
                           "Cosmetics",
                           "Sunscreens"
                       ],
        "price":  65,
        "regularPrice":  65,
        "onSale":  false,
        "inStock":  true,
        "image":  "https://shabnammedicalaesthetic.com/wp-content/uploads/2025/09/image-3.png",
        "shortDescription":  "",
        "permalink":  "https://shabnammedicalaesthetic.com/product/zo-sheer-fluid-broad-spectrum-sunscreen-spf-50/"
    }
]
