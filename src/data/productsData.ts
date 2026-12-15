export type MainCategorySlug = 'ferrous-scrap' | 'non-ferrous-scrap';
export type SubCategoryKey = 'copper' | 'aluminium' | 'ferrous';

export interface ProductGradeItem {
  slug: string;
  name: string;
  shortName: string;
  mainCategory: MainCategorySlug;
  mainCategoryLabel: 'Ferrous Scrap' | 'Non-Ferrous Scrap';
  subCategory: SubCategoryKey;
  subCategoryLabel: string;
  isriCode: string;
  purity: string;
  image: string;
  galleryImages: string[];
  badge: string;
  headline: string;
  shortDesc: string;
  fullDescription: string;
  specifications: { label: string; value: string }[];
  applications: string[];
}

export const productGrades: ProductGradeItem[] = [
  // ==========================================
  // NON-FERROUS -> COPPER SCRAP (5 Grades)
  // ==========================================
  {
    slug: 'copper-wire',
    name: 'Copper Wire Scrap',
    shortName: 'Copper Wire',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'copper',
    subCategoryLabel: 'Copper Scrap',
    isriCode: 'ISRI: Berry / Candy',
    purity: '99.9% Cu Purity',
    image: '/Copper-wire.png',
    galleryImages: ['/Copper-wire.png'],
    badge: 'Bright Bare Wire',
    headline: 'Millberry & Bright Uncoated Electrical Copper Wire Scrap',
    shortDesc:
      'Uncoated, untinned bare electrical copper wire sourced from clean power utilities with minimum 99.9% purity.',
    fullDescription:
      'We supply clean, uncoated, unalloyed Millberry copper wire scrap sourced from high-voltage transmission cables and transformer windings. Completely free of tin, enamel, insulation, and grease, delivering ultra-low slag residue for continuous copper rod casting and rotary smelters.',
    specifications: [
      { label: 'Copper Content (Cu)', value: '99.90% Min (ASTM B115 Equivalent)' },
      { label: 'Wire Gauge', value: '16 B&S and thicker heavy bare cables' },
      { label: 'Surface Condition', value: 'Bright, uncoated, untinned & unoxidized' },
      { label: 'Packaging', value: 'Loose coils or high-density strapped bales' },
    ],
    applications: [
      'Continuous Copper Rod (CCR) Casting',
      'High-Conductivity Power Cables & Wires',
      'EV Motor Stator & Rotor Windings',
      'Solar Inverter & Switchgear Busbars',
    ],
  },
  {
    slug: 'refined-copper-ingot',
    name: 'Refined Copper (Ingot)',
    shortName: 'Refined Copper (Ingot)',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'copper',
    subCategoryLabel: 'Copper Scrap',
    isriCode: 'ASTM B115 / Cathode Grade',
    purity: '99.95% Refined Cu',
    image: '/products/refined-copper-ingot-real.jpg',
    galleryImages: ['/products/refined-copper-ingot-real.jpg'],
    badge: 'Fire-Refined & Cast Ingot',
    headline: 'Precision Cast Refined Copper Ingots for Direct Alloying & Melting',
    shortDesc:
      'Uniform weight refined copper ingots with consistent chemical assay for brass mills, precision foundries, and electrical castings.',
    fullDescription:
      'Our Refined Copper Ingots are smelted and fire-refined under controlled metallurgical conditions to ensure uniform density, smooth surface finish, and low gas porosity. Verified through Optical Emission Spectrometry (OES) for dependable alloying and direct induction furnace charging.',
    specifications: [
      { label: 'Copper Purity (Cu)', value: '99.90% - 99.95% Spectro Verified' },
      { label: 'Ingot Weight', value: '18 kg - 25 kg standard notched bars' },
      { label: 'Oxygen & Impurities', value: 'Controlled low-oxygen deoxidized melt' },
      { label: 'Packaging', value: '1 MT strapped export wooden pallets' },
    ],
    applications: [
      'Brass, Bronze & Gunmetal Alloy Production',
      'Heavy Electrical Switchgear Castings',
      'Precision Foundry Components & Bushings',
      'Chemical & Electroplating Anode Manufacturing',
    ],
  },
  {
    slug: 'copper-armature-scrap',
    name: 'Copper Armature Scrap',
    shortName: 'Copper Armature Scrap',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'copper',
    subCategoryLabel: 'Copper Scrap',
    isriCode: 'ISRI: Clove / Birch',
    purity: '97% - 98.5% Cu',
    image: '/High-Quality-Copper-Armature-Scrap.jpg',
    galleryImages: ['/High-Quality-Copper-Armature-Scrap.jpg'],
    badge: 'Motor Winding Coils',
    headline: 'High-Recovery Copper Armature & Transformer Winding Scrap',
    shortDesc:
      'Clean copper windings extracted from industrial electric motors, generators, and transformer cores with minimal varnish.',
    fullDescription:
      'Sourced from dismantled industrial electric motors, alternators, and power distribution transformers, our Copper Armature Scrap is carefully stripped of iron laminations, steel shafts, and plastic bobbins to ensure maximum copper recovery during secondary smelting.',
    specifications: [
      { label: 'Recoverable Copper', value: '97.0% - 98.5% Net Cu Yield' },
      { label: 'Iron Attachment', value: 'Magnetic drum screened (< 0.5% max)' },
      { label: 'Form', value: 'Hand-stripped motor coils & stator loops' },
      { label: 'Packaging', value: 'Hydraulic compressed bales / Jumbo bags' },
    ],
    applications: [
      'Copper Ingot & Anode Secondary Refining',
      'Brass & Bronze Foundry Feedstock',
      'Industrial Copper Sulfate Manufacturing',
      'Rotary & Reverberatory Furnace Smelting',
    ],
  },
  {
    slug: 'copper-tally',
    name: 'Tally',
    shortName: 'Tally',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'copper',
    subCategoryLabel: 'Copper Scrap',
    isriCode: 'ISRI: Cliff / Birch Mix',
    purity: '98% - 99% Cu',
    image: '/copper-scrap-slider.png',
    galleryImages: ['/copper-scrap-slider.png'],
    badge: 'Clean Tally Grade',
    headline: 'Industrial Copper Tally Scrap for High-Efficiency Smelting',
    shortDesc:
      'Sorted copper tally wire and mixed solid industrial copper cuts delivering reliable recovery and clean melting characteristics.',
    fullDescription:
      'Innovix supplies carefully inspected Copper Tally scrap consisting of heavy unalloyed copper wires, stripped conductor bundles, and clean solid industrial copper pieces. Free from grease, excessive insulation, and non-metallic foreign debris.',
    specifications: [
      { label: 'Copper Assay', value: '98.0% - 99.0% Verified Cu Recovery' },
      { label: 'Contamination Limit', value: 'Zero brass, bronze, or lead attachments' },
      { label: 'Moisture & Oil', value: '< 0.5% dry clean lots' },
      { label: 'Packaging', value: '250 kg - 500 kg pressed bales / 1 MT bags' },
    ],
    applications: [
      'Secondary Copper Refining Furnaces',
      'Alloying Feedstock for Brass Mills',
      'Continuous Billet & Slab Casting',
      'Industrial Heat Exchanger Manufacturing',
    ],
  },
  {
    slug: 'ac-pipe',
    name: 'AC Pipe',
    shortName: 'AC Pipe',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'copper',
    subCategoryLabel: 'Copper Scrap',
    isriCode: 'ISRI: Birch / Candy Pipe',
    purity: '99.0%+ Cu Tubing',
    image: '/recycle-slider.png',
    galleryImages: ['/recycle-slider.png'],
    badge: 'HVAC & Plumbing Tubes',
    headline: 'Clean Refrigeration & AC Copper Pipe Scrap',
    shortDesc:
      'Clean HVAC air-conditioning lines and refrigeration copper tubing sorted free of compressor oil, flare nuts, and aluminium fins.',
    fullDescription:
      'Our AC Pipe copper scrap is sourced from HVAC dismantling, chillers, and industrial refrigeration tubing. Each lot is drained, cut, and stripped of brass fittings, rubber insulation, and solder joints to guarantee clean high-purity copper melting yield.',
    specifications: [
      { label: 'Copper Content (Cu)', value: '99.0% - 99.5% Clean Tubing' },
      { label: 'Residual Attachments', value: 'De-brazed & free of brass nuts/fins' },
      { label: 'Oil & Residue', value: 'Drained dry, minimal compressor oil trace' },
      { label: 'Packaging', value: 'Cut lengths / compressed export bundles' },
    ],
    applications: [
      'Seamless Copper Tube Re-extrusion',
      'High-Purity Copper Billet & Ingot Smelting',
      'Plumbing Valve & Brass Casting Alloys',
      'Electrical Grounding & Busbar Production',
    ],
  },

  // ==========================================
  // NON-FERROUS -> ALUMINIUM (6 Grades)
  // ==========================================
  {
    slug: 'aluminium-alloy-ingot',
    name: 'Alloy Ingot',
    shortName: 'Alloy Ingot',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ADC-12 / LM24 / LM6',
    purity: 'Certified Alloy Assay',
    image: '/products/aluminium-ingot-real.jpg',
    galleryImages: ['/products/aluminium-ingot-real.jpg'],
    badge: 'Die-Casting Ingots',
    headline: 'Secondary Aluminium Alloy Ingots (ADC-12, LM24 & Custom Grades)',
    shortDesc:
      'Precision alloyed aluminium ingots engineered for automotive high-pressure die-casting and sand-casting foundries.',
    fullDescription:
      'We supply secondary Aluminium Alloy Ingots including ADC-12, LM24, LM6, and A356 grades with strict silicon, copper, iron, and magnesium tolerances. Every heat batch is spectro-certified to ensure clean fluidity and low shrinkage porosity in finished castings.',
    specifications: [
      { label: 'Standard Grades', value: 'ADC-12, LM24, LM6, A356, AlSi9Cu3' },
      { label: 'Ingot Weight', value: '6 kg - 8 kg notched stackable ingots' },
      { label: 'Chemical Verification', value: 'OES Spectrometer report per heat lot' },
      { label: 'Packaging', value: '1,000 kg steel-strapped strapped bundles' },
    ],
    applications: [
      'Automotive Engine Blocks & Gearbox Housings',
      'Two-Wheeler Alloy Wheels & Crankcases',
      'LED Lighting & Industrial Heat Sinks',
      'Electric Motor End-Shields & Pumps',
    ],
  },
  {
    slug: 'aluminium-extrusion-6063',
    name: 'Extrusion Scrap (6063)',
    shortName: 'Extrusion Scrap (6063)',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ISRI: Tata / Toto / Taint',
    purity: '99% Al 6063 Alloy',
    image: '/products/aluminium-6063-real.jpg',
    galleryImages: ['/products/aluminium-6063-real.jpg'],
    badge: 'Architectural 6063 Profile',
    headline: 'Clean Aluminium 6063 Extrusion Profiles & Window Frame Scrap',
    shortDesc:
      'Clean architectural 6063 alloy extrusions free of thermal breaks, steel screws, and heavy plastic attachments.',
    fullDescription:
      'Our Extrusion Scrap (6063) consists of mill-finish, anodized, or clean painted architectural aluminium sections, industrial heat sink profiles, and window/door fabrication offcuts. Strictly sorted for low iron and copper limits, making it premier feedstock for 6063 billet homogenization.',
    specifications: [
      { label: 'Alloy Purity', value: '6063 Series (98.5%+ Al Matrix)' },
      { label: 'Iron Tolerance', value: '< 0.35% max low-iron billet grade' },
      { label: 'Foreign Material', value: 'Free of steel screws, glass & rubber seals' },
      { label: 'Form', value: 'Baled briquettes or sheared 1m lengths' },
    ],
    applications: [
      '6063 Extrusion Billet Remelting',
      'Architectural Window, Curtain Wall & Solar Profiles',
      'Industrial T-Slot Framing & Heat Exchangers',
      'Clean Deoxidizing Alloys for Steelmaking',
    ],
  },
  {
    slug: 'aluminium-cast-tense',
    name: 'Cast Scrap (Tense)',
    shortName: 'Cast Scrap (Tense)',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ISRI: Tense / Trump',
    purity: '96% - 98% Recoverable Al',
    image: '/aluminium-scrap-slider.png',
    galleryImages: ['/aluminium-scrap-slider.png'],
    badge: 'Clean Auto Castings',
    headline: 'ISRI Tense Clean Cast Aluminium Scrap for Alloy Foundries',
    shortDesc:
      'Auto cylinder heads, gearboxes, and industrial machinery castings cleaned of excess steel bolts, oil, and iron.',
    fullDescription:
      'Our Cast Aluminium Scrap (ISRI Tense) features whole or broken clean aluminium castings such as automotive cylinder heads, transmission housings, intake manifolds, and pump casings. Thoroughly de-ironed and stripped of oil sludge and brass bushings.',
    specifications: [
      { label: 'ISRI Standard', value: 'Tense (Clean Cast Aluminium Scrap)' },
      { label: 'Iron / Attachments', value: '< 2% max residual steel studs/sleeves' },
      { label: 'Metal Recovery', value: '> 92% net molten recovery yield' },
      { label: 'Contaminants', value: 'Zero magnesium, zinc die-cast or dross' },
    ],
    applications: [
      'ADC-12 & LM24 Secondary Alloy Ingots',
      'Gravity & Pressure Die-Cast Components',
      'Automotive Brackets & Housing Castings',
      'Industrial Valve & Compressor Bodies',
    ],
  },
  {
    slug: 'aluminium-wire-cable',
    name: 'Wire & Cable Scrap',
    shortName: 'Wire & Cable Scrap',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ISRI: Talon / Tann',
    purity: '99.5% - 99.7% EC Grade Al',
    image: '/High-Quality-Copper-Tally-Wire.jpg',
    galleryImages: ['/High-Quality-Copper-Tally-Wire.jpg'],
    badge: 'EC Conductor Wire',
    headline: 'High-Conductivity Aluminium Wire & Stripped Cable Scrap',
    shortDesc:
      'Clean unalloyed EC grade 1350 aluminium cable scrap stripped of steel cores (ACSR), grease, and insulation.',
    fullDescription:
      'Our Aluminium Wire & Cable Scrap comprises clean Electrical Conductor (EC Grade 1350) overhead transmission strands and power cables stripped free of galvanized steel cores, paper insulation, and PVC jacketing. Ideal for wire rod redrawing and steel deoxidation.',
    specifications: [
      { label: 'Aluminium Purity', value: '99.5% - 99.7% Minimum Al' },
      { label: 'Impurities (Fe + Si)', value: '< 0.30% combined maximum' },
      { label: 'ISRI Classification', value: 'Talon (Clean) / Tann (Stripped)' },
      { label: 'Packaging', value: 'Compact 250 kg - 500 kg hydraulic bales' },
    ],
    applications: [
      'Aluminium Steel Deoxidation Pellets & Stars',
      'Electrical Conductor Rod Redrawing',
      'High-Purity 1xxx Series Wrought Alloys',
      'Foil Stock & Capacitor Winding Feed',
    ],
  },
  {
    slug: 'aluminium-turning-borings',
    name: 'Turning & Borings',
    shortName: 'Turning & Borings',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ISRI: Telic / Teich',
    purity: 'De-oiled & De-ironed',
    image: '/High-Quality-Industrial-Copper-Hard-Scrap.jpg',
    galleryImages: ['/High-Quality-Industrial-Copper-Hard-Scrap.jpg'],
    badge: 'CNC Machine Shavings',
    headline: 'Centrifuged Clean Aluminium Turning & Boring Briquettes / Chips',
    shortDesc:
      'CNC machining turnings and lathe borings centrifuged to remove cutting coolants and magnetically screened for free iron.',
    fullDescription:
      'Generated from precision CNC automotive and aerospace machining lines, our Aluminium Turning & Borings undergo thermal drying or centrifugal de-oiling plus multi-stage magnetic separation to remove tool steel chips, delivering safe, dry, furnace-ready material.',
    specifications: [
      { label: 'Moisture & Cutting Oil', value: '< 1.5% - 2.0% centrifuged dry chips' },
      { label: 'Free Iron Separation', value: 'Multi-pass magnetic belt screened' },
      { label: 'Form', value: 'Loose clean chips or densified briquettes' },
      { label: 'Alloy Segregation', value: '6061, 6063, 7075 or ADC-12 casting grades' },
    ],
    applications: [
      'Secondary Aluminium Remelting Rotary Furnaces',
      'Aluminium Briquette Charging Feedstock',
      'Deoxidizer Shot & Granule Production',
      'Automotive Die-Casting Alloy Blending',
    ],
  },
  {
    slug: 'aluminium-purja',
    name: 'Purja',
    shortName: 'Purja',
    mainCategory: 'non-ferrous-scrap',
    mainCategoryLabel: 'Non-Ferrous Scrap',
    subCategory: 'aluminium',
    subCategoryLabel: 'Aluminium',
    isriCode: 'ISRI: Tense / Purja Grade',
    purity: '96%+ Clean Foundry Mix',
    image: '/Industrial-aluminium-ADC-12-Scrap.jpg',
    galleryImages: ['/Industrial-aluminium-ADC-12-Scrap.jpg'],
    badge: 'Heavy Cast & Engine Purja',
    headline: 'Clean Graded Aluminium Purja Scrap for Die-Casting & Melting',
    shortDesc:
      'Uniformly cleaned domestic and automotive aluminium purja scrap stripped of iron shafts, oil seals, and non-metallic impurities.',
    fullDescription:
      'Our Aluminium Purja scrap is hand-sorted and mechanically processed from automotive engine components, pistons, gearbox housings, and machinery parts. Rigorous manual inspection ensures elimination of iron attachments, rubber mounts, and zinc parts for high melting efficiency.',
    specifications: [
      { label: 'Grade', value: 'Clean Auto & Machinery Aluminium Purja' },
      { label: 'Dross Loss', value: 'Minimal slag generation (< 6% melt loss)' },
      { label: 'Foreign Iron', value: 'Cleaned & stripped (< 1.5% max)' },
      { label: 'Supply Capacity', value: 'Bulk loose container or jumbo bag loads' },
    ],
    applications: [
      'Secondary Aluminium Ingot Casting Plants',
      'Induction & Crucible Foundry Melting',
      'Gravity Cast Automotive & Agricultural Parts',
      'Heavy Machinery Housing Re-casting',
    ],
  },

  // ==========================================
  // FERROUS SCRAP (3 Grades)
  // ==========================================
  {
    slug: 'hms-1-heavy-metals',
    name: 'HMS 1 Heavy Metals',
    shortName: 'HMS 1 Heavy Metals',
    mainCategory: 'ferrous-scrap',
    mainCategoryLabel: 'Ferrous Scrap',
    subCategory: 'ferrous',
    subCategoryLabel: 'Ferrous Scrap',
    isriCode: 'ISRI: 200 / 201 (HMS 1)',
    purity: 'High Density >= 6mm Plate',
    image: '/products/hms1-heavy-metals-real.jpg',
    galleryImages: ['/products/hms1-heavy-metals-real.jpg'],
    badge: 'Heavy Melting Steel #1',
    headline: 'ISRI 200/201 HMS 1 Heavy Metals for Electric Arc & Induction Furnaces',
    shortDesc:
      'Heavy melting steel plate, structural beams, and industrial machinery steel 6mm (1/4 inch) thick and above, cut to furnace size.',
    fullDescription:
      'Our HMS 1 Heavy Metals inventory complies strictly with ISRI 200 & 201 specifications: clean wrought iron and carbon steel scrap 1/4 inch (6mm) and over in thickness, sheared to manageable furnace dimensions. Radiation-screened and free of galvanized coating, sealed cylinders, and non-metallic dirt.',
    specifications: [
      { label: 'Thickness Spec', value: 'Minimum 6 mm (1/4 inch) solid plate & beams' },
      { label: 'Cut Dimensions', value: 'Sheared under 1.5m x 0.5m (Furnace Ready)' },
      { label: 'Bulk Density', value: '0.90 - 1.25 Metric Tonnes / m³' },
      { label: 'Safety Screening', value: '100% Free of sealed vessels & radiation' },
    ],
    applications: [
      'Induction Furnace Direct Steel Melting',
      'Electric Arc Furnace (EAF) Billet & Bloom Casting',
      'TMT Rebar & Structural Angle Rolling Mills',
      'Heavy Forging & Foundry Steel Production',
    ],
  },
  {
    slug: 'crc-endcutting-scrap',
    name: 'CRC / End-Cutting Scrap',
    shortName: 'CRC / End-Cutting Scrap',
    mainCategory: 'ferrous-scrap',
    mainCategoryLabel: 'Ferrous Scrap',
    subCategory: 'ferrous',
    subCategoryLabel: 'Ferrous Scrap',
    isriCode: 'ISRI: 208 / Busheling',
    purity: 'Low Carbon Clean Sheet',
    image: '/products/crc-endcutting-real.jpg',
    galleryImages: ['/products/crc-endcutting-real.jpg'],
    badge: 'Prime CRCA Punchings',
    headline: 'Prime Low-Carbon CRC Bundles, Stamping & End-Cutting Scrap',
    shortDesc:
      'Clean uncoated Cold Rolled Close Annealed (CRC) sheet offcuts and end-cuttings from automotive stamping and appliance plants.',
    fullDescription:
      'Sourced directly from precision automotive body stamping presses and white-goods fabricators, our CRC & End-Cutting Scrap offers ultra-clean, low-carbon, low-sulfur steel chemistry. Pressed into uniform high-density bales or loose busheling punchings for rapid furnace melt-down with exceptional steel yield.',
    specifications: [
      { label: 'Carbon & Sulfur', value: 'Low Carbon (< 0.12%), Ultra-low P & S' },
      { label: 'Coating', value: 'Clean bare CRCA (free of zinc / paint)' },
      { label: 'Melting Yield', value: '> 95% Liquid Steel Recovery' },
      { label: 'Form', value: 'Compressed CRC cubes (300x300mm) or loose trims' },
    ],
    applications: [
      'Special Grade & Alloy Steel Induction Furnaces',
      'Precision SG Iron & Ductile Castings',
      'High-Yield Bright Steel & Wire Rod Production',
      'Seamless Pipe & Tube Steel Billets',
    ],
  },
  {
    slug: 'cast-iron-scrap',
    name: 'Cast Iron Scrap',
    shortName: 'Cast Iron Scrap',
    mainCategory: 'ferrous-scrap',
    mainCategoryLabel: 'Ferrous Scrap',
    subCategory: 'ferrous',
    subCategoryLabel: 'Ferrous Scrap',
    isriCode: 'ISRI: 252 - 256 (Foundry Cast)',
    purity: 'High Carbon Pig Substitute',
    image: '/ferrous-scrap-slider.png',
    galleryImages: ['/ferrous-scrap-slider.png'],
    badge: 'Machinery & Auto Cast Iron',
    headline: 'Broken Machinery, Motor Block & Heavy Cast Iron Foundry Scrap',
    shortDesc:
      'Clean grey and ductile cast iron scrap including machinery beds, brake drums, and motor blocks sized for cupola and induction foundries.',
    fullDescription:
      'Our Cast Iron Scrap includes clean machine bases, industrial pulleys, automotive brake drums, flywheels, and heavy grey iron castings broken to foundry charging sizes. Screened free of burnt stove grates, steel attachments, and sand build-up to act as a reliable, cost-effective pig iron substitute.',
    specifications: [
      { label: 'Carbon / Silicon', value: 'C: 3.1% - 3.6%, Si: 1.8% - 2.3% Typical' },
      { label: 'ISRI Spec', value: '252 Cupola Cast / 256 Clean Auto Cast' },
      { label: 'Sizing', value: 'Broken under 500mm for effortless furnace charging' },
      { label: 'Impurities', value: 'Free of non-ferrous inserts & burnt iron' },
    ],
    applications: [
      'Grey Iron & SG Ductile Iron Foundries',
      'Cupola & Coreless Induction Melting Furnaces',
      'Industrial Counterweights, Manhole Covers & Pipes',
      'Automotive Brake Disc, Drum & Pump Castings',
    ],
  },
];

export const productCatalogRecord: Record<string, ProductGradeItem> = Object.fromEntries(
  productGrades.map((item) => [item.slug, item])
);

// Convenient grouped helpers for UI components
export const nonFerrousCopperGrades = productGrades.filter(
  (p) => p.mainCategory === 'non-ferrous-scrap' && p.subCategory === 'copper'
);

export const nonFerrousAluminiumGrades = productGrades.filter(
  (p) => p.mainCategory === 'non-ferrous-scrap' && p.subCategory === 'aluminium'
);

export const ferrousGrades = productGrades.filter(
  (p) => p.mainCategory === 'ferrous-scrap'
);
