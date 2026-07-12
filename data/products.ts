// ─── Types ────────────────────────────────────────────────────────────────────

export type IngredientLayer = "top" | "heart" | "base";

export interface Ingredient {
  name: string;
  origin: string;
  layer: IngredientLayer;
  extraction: string; // e.g. "Cold-pressed", "Headspace technology"
  role: string; // e.g. "Marine anchor", "Citrus brightness"
  description: string;
}

export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  priceNum: number;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageAlt: string };
  craftsmanshipSection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    fragranceNotes: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
  ingredients: Ingredient[];
  family: string;
  concentration: string;
  sillage: string;
  longevity: string;
  season: string[];
  occasion: string[];
  productShotUrl?: string;
}

// ─── Products ─────────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    id: "blu",
    name: "BLU",
    subName: "The breath of the sea.",
    price: "$125",
    priceNum: 125,
    description: "Marine Accord - Driftwood - Sea Salt",
    folderPath: "/images/blu",
    themeColor: "#0284C7",
    gradient: "linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)",
    features: ["Marine Notes", "Sun-dried Wood", "Sea Salt Crystals"],
    stats: [
      { label: "Longevity", val: "10h+" },
      { label: "Sillage", val: "Strong" },
      { label: "Type", val: "Eau de Parfum" },
    ],
    family: "Aquatic / Marine Chypre",
    concentration: "Eau de Parfum — 20% aromatic compounds",
    sillage: "Strong projection for 3–4h, then settles to a captivating skin scent",
    longevity: "10–12 hours on skin, 24h on fabric",
    season: ["Spring", "Summer"],
    occasion: ["Beach", "Daytime", "Sport", "Travel"],
    section1: { title: "BLU.", subtitle: "The breath of the sea." },
    section2: {
      title: "A tidal wave of freshness.",
      subtitle:
        "Crisp marine waters crashing against sun-weathered Mediterranean driftwood.",
    },
    section3: {
      title: "Crystal clear invigoration.",
      subtitle:
        "Infused with raw sea salt, evoking the pure essence of coastal winds.",
    },
    section4: { title: "Dive into the deep blue.", subtitle: "" },
    detailsSection: {
      title: "Oceanic Mastery",
      description:
        "BLU captures the raw, untamed spirit of the Mediterranean Sea. The opening is a sharp, invigorating splash of aquatic notes and pure sea salt, which slowly dries down to a comforting, earthy base of rustic driftwood. It is a fragrance for those who belong to the water.",
      imageAlt: "BLU Perfume Details",
    },
    craftsmanshipSection: {
      title: "Artisanal Extraction",
      description:
        "Our marine accords are crafted using advanced headspace technology to perfectly replicate the scent of the ocean breeze without harming marine ecosystems. Blended with naturally sourced driftwood essences, BLU is a triumph of modern perfumery.",
    },
    buyNowSection: {
      price: "$125",
      unit: "per 100ml bottle",
      fragranceNotes: [
        "Top: Sea Salt, Ozone",
        "Heart: Marine Accord",
        "Base: Driftwood",
      ],
      deliveryPromise:
        "Complimentary express shipping on all Eau de Parfums. Beautifully wrapped in our signature aquatic packaging.",
      returnPolicy:
        "Includes a 2ml sample. Try the sample first; if it's not for you, return the unopened full bottle for a full refund.",
    },
    ingredients: [
      {
        name: "Calone 1951®",
        origin: "Synthetic — IFF Laboratory",
        layer: "top",
        extraction: "Synthetic aromatic compound",
        role: "Marine foundation",
        description:
          "Discovered in 1966, Calone is the definitive aquatic molecule. It delivers a powerful watery freshness with subtle watermelon and sea-breeze nuances. We use a micro-dose formulation — the mark of restrained luxury — to avoid metallic harshness.",
      },
      {
        name: "Italian Bergamot",
        origin: "Reggio Calabria, Calabria, Italy",
        layer: "top",
        extraction: "Cold-pressed from rind",
        role: "Sparkling citrus lift",
        description:
          "Sourced from the protected IGP zone of Reggio Calabria — the only region on earth where bergamot thrives to perfumery grade. Cold-pressing the rind preserves the complete terpene profile, delivering an irreplaceable sparkling freshness.",
      },
      {
        name: "Helional",
        origin: "Synthetic — IFF Laboratory",
        layer: "top",
        extraction: "Synthetic aromatic aldehyde",
        role: "Ozonic coastal wind",
        description:
          "A marine aldehyde that simulates the sensation of ozone-rich coastal wind. When combined with Calone, it creates BLU's signature 'standing on a cliff overlooking the sea' opening accord.",
      },
      {
        name: "Ambroxan (Ambrox®)",
        origin: "Synthetic — Firmenich",
        layer: "heart",
        extraction: "Synthetic terpenoid (Clary Sage derived)",
        role: "Mineral skin-warmth anchor",
        description:
          "Ambroxan provides a warm, mineral, and slightly salty quality that mimics the scent of sun-warmed skin or smooth driftwood. It bridges the volatile marine top notes to the woody base, providing exceptional longevity and a signature skin-close warmth.",
      },
      {
        name: "Seaweed Absolute",
        origin: "Atlantic Coast, Brittany, France",
        layer: "heart",
        extraction: "Solvent extraction of Fucus vesiculosus",
        role: "Authentic briny depth",
        description:
          "Harvested sustainably from certified Atlantic seaweed beds. The absolute is cold-extracted to preserve its complex iodine-mineral character — the authentic briny note that separates a true marine fragrance from a synthetic fantasy.",
      },
      {
        name: "Virginian Cedarwood",
        origin: "Appalachian Mountains, Virginia, USA",
        layer: "base",
        extraction: "Steam distillation of heartwood",
        role: "Driftwood texture",
        description:
          "Sustainably harvested Juniperus virginiana provides BLU's textural 'sun-bleached driftwood' quality. Its warm, pencil-shaving character grounds the marine notes in something tangible and natural.",
      },
      {
        name: "Benzyl Salicylate",
        origin: "Synthetic",
        layer: "base",
        extraction: "Synthetic ester",
        role: "Sunscreen warmth & fixative",
        description:
          "This smooth, slightly floral ester adds the unmistakable warmth of sun-warmed skin and SPF — a subliminal olfactory cue for lazy days on the Mediterranean shore. Acts as a key fixative to anchor the entire composition.",
      },
      {
        name: "White Musk",
        origin: "Synthetic — various (ethically synthesised)",
        layer: "base",
        extraction: "Synthetic macrocyclic musk",
        role: "Clean skin signature",
        description:
          "A blend of clean, polycyclic musks provides the final skin-close warmth, ensuring BLU leaves a lasting, luminous trail. All musks are cruelty-free synthetic alternatives.",
      },
    ],
  },

  {
    id: "oro",
    name: "ORO",
    subName: "Mediterranean gold.",
    price: "$145",
    priceNum: 145,
    description: "Sicilian Orange - Warm Spices - Golden Amber",
    folderPath: "/images/oro",
    themeColor: "#D97706",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #B45309 100%)",
    features: ["Sweet Orange", "Cinnamon Bark", "Golden Amber"],
    stats: [
      { label: "Longevity", val: "12h+" },
      { label: "Sillage", val: "Radiant" },
      { label: "Type", val: "Eau de Parfum" },
    ],
    family: "Oriental / Spicy Citrus",
    concentration: "Eau de Parfum — 22% aromatic compounds",
    sillage: "Radiant projection, noticeable from 2–3 metres in the first hour",
    longevity: "12–14 hours on skin, 36h+ on fabric",
    season: ["Autumn", "Winter", "Spring"],
    occasion: ["Evening", "Formal", "Date Night", "Office"],
    section1: { title: "ORO.", subtitle: "Mediterranean gold." },
    section2: {
      title: "Liquid sunshine.",
      subtitle:
        "A vibrant explosion of juicy Sicilian oranges and warm, inviting spices.",
    },
    section3: {
      title: "A touch of opulence.",
      subtitle:
        "Rich, golden amber notes that linger on the skin like the late afternoon sun.",
    },
    section4: { title: "Luxurious warmth, bottled.", subtitle: "" },
    detailsSection: {
      title: "The Golden Hour",
      description:
        "ORO is an olfactory tribute to the Mediterranean sun. It opens with a burst of zesty, sun-ripened orange, seamlessly blending into a heart of aromatic woods and spices. The fragrance settles into a deep, luxurious amber base, radiating warmth and elegance all day long.",
      imageAlt: "ORO Perfume Details",
    },
    craftsmanshipSection: {
      title: "Sun-Kissed Ingredients",
      description:
        "We source our oranges directly from the lush orchards of Sicily, extracting the oils through traditional cold-pressing methods to preserve their bright, natural zest. The spices are aged in oak barrels to develop a deep, resonant warmth that gives ORO its golden character.",
    },
    buyNowSection: {
      price: "$145",
      unit: "per 100ml bottle",
      fragranceNotes: [
        "Top: Sicilian Orange, Bergamot",
        "Heart: Cinnamon, Sandalwood",
        "Base: Golden Amber",
      ],
      deliveryPromise:
        "Complimentary express shipping. Delivered in our premium gold-embossed presentation box.",
      returnPolicy:
        "Includes a 2ml sample. Try the sample first; if it's not for you, return the unopened full bottle for a full refund.",
    },
    ingredients: [
      {
        name: "Sicilian Sweet Orange Oil",
        origin: "Catania Province, Sicily, Italy",
        layer: "top",
        extraction: "Cold-pressed from peel (Citrus sinensis)",
        role: "Sun-ripened citrus burst",
        description:
          "Sourced from a single family estate in Catania, Sicily where volcanic basalt soil imparts exceptional sweetness. Cold-pressed within 4 hours of harvest, this oil has a complexity impossible to replicate — a full-bodied orange with floral undertones and a zesty, sun-warmed quality.",
      },
      {
        name: "IGP Bergamot Extra",
        origin: "Reggio Calabria, Calabria, Italy",
        layer: "top",
        extraction: "Cold-pressed from rind (Citrus bergamia)",
        role: "Aristocratic citrus complexity",
        description:
          "Protected Geographical Indication (IGP) bergamot grown within 3km of the Ionian Sea. The combination of sea spray, citrus-orchard microclimate, and volcanic soil produces a bergamot oil of extraordinary refinement — floral, powdery, and far more complex than any other citrus.",
      },
      {
        name: "Cinnamon Bark Oil",
        origin: "Sri Lanka (Cinnamomum verum)",
        layer: "heart",
        extraction: "Steam distillation of inner bark",
        role: "Spicy, warm heart",
        description:
          "True Ceylon cinnamon (verum), not cassia. The inner bark is steam-distilled to capture its delicate eugenol-rich warmth without the harsh sharpness of cassia varieties. Our barrels are aged for 18 months before distillation, deepening the amber-spice resonance.",
      },
      {
        name: "Iso E Super®",
        origin: "Synthetic — IFF",
        layer: "heart",
        extraction: "Synthetic terpenoid (woody/amber molecule)",
        role: "Diffusive woody warmth",
        description:
          "The molecule responsible for the 'smoothness' in many legendary fragrances. Iso E Super adds a cedar-velvet quality that bridges cinnamon spice to the amber base, giving ORO its signature seamless elegance and exceptional diffusiveness.",
      },
      {
        name: "Golden Amber Resinoid",
        origin: "Baltic & Dominican Republic",
        layer: "base",
        extraction: "Solvent extraction of fossilised resin",
        role: "Opulent balsamic fixative",
        description:
          "A rare blend of Baltic amber (fossilised Eocene resin, 44 million years old) and Dominican copal amber. Dissolved in a neutral carrier, the resinoid provides ORO's signature golden depth — a warm, balsamic sweetness that acts as a powerful fixative, ensuring the fragrance radiates for hours.",
      },
      {
        name: "Mysore Sandalwood",
        origin: "Karnataka, India (sustainably farmed)",
        layer: "base",
        extraction: "Steam distillation of heartwood (Santalum album)",
        role: "Creamy woody foundation",
        description:
          "Genuine Santalum album sourced from Government-certified sustainable farms in Karnataka. The heartwood takes 30+ years to develop its signature creamy, milky-woody richness. This is the 'velvet' that gives ORO its luxurious finish.",
      },
      {
        name: "Benzyl Benzoate",
        origin: "Synthetic (also found naturally in Balsam of Peru)",
        layer: "base",
        extraction: "Synthetic ester",
        role: "Balsamic diffuser",
        description:
          "A smooth, faintly sweet ester that acts as both a blending agent and a gentle diffuser of the amber base. It contributes a subtle balsamic warmth while ensuring all other base notes are evenly expressed on the skin.",
      },
    ],
  },

  {
    id: "scilla",
    name: "SCILLA",
    subName: "Floral elegance.",
    price: "$135",
    priceNum: 135,
    description: "Blue Squill - Creamy Accord - Aquatic Florals",
    folderPath: "/images/scilla",
    themeColor: "#818CF8",
    gradient: "linear-gradient(135deg, #C7D2FE 0%, #6366F1 100%)",
    features: ["Delicate Florals", "Milky Accord", "Fresh Dew"],
    stats: [
      { label: "Longevity", val: "8h+" },
      { label: "Sillage", val: "Intimate" },
      { label: "Type", val: "Eau de Parfum" },
    ],
    family: "Floral / Creamy Aquatic",
    concentration: "Eau de Parfum — 18% aromatic compounds",
    sillage: "Intimate and enveloping — a personal halo of scent",
    longevity: "8–10 hours on skin, 20h on fabric",
    season: ["Spring", "Summer", "Early Autumn"],
    occasion: ["Everyday", "Romantic", "Intimate", "Brunch"],
    section1: { title: "SCILLA.", subtitle: "Floral elegance." },
    section2: {
      title: "A delicate embrace.",
      subtitle:
        "Soft blue Mediterranean flowers swirling in a gentle, creamy essence.",
    },
    section3: {
      title: "Ethereal purity.",
      subtitle:
        "A pristine balance of morning dew, subtle salt, and milky florals.",
    },
    section4: { title: "Graceful and captivating.", subtitle: "" },
    detailsSection: {
      title: "The Nymph's Elixir",
      description:
        "Inspired by the mythical beauty of the coast, SCILLA is a uniquely comforting fragrance. It marries the delicate, breezy scent of blue coastal flowers with a surprisingly smooth, milky base. It feels like soft cashmere against the skin, kissed by a gentle sea breeze.",
      imageAlt: "SCILLA Perfume Details",
    },
    craftsmanshipSection: {
      title: "Gentle Maceration",
      description:
        "To capture the fragile scent of the blue squill, we use a slow, cold-maceration technique that delicately draws out the floral notes without bruising the petals. The creamy accord is carefully synthesized to provide depth without overpowering the delicate aquatic blooms.",
    },
    buyNowSection: {
      price: "$135",
      unit: "per 100ml bottle",
      fragranceNotes: [
        "Top: Morning Dew, Sea Salt",
        "Heart: Blue Squill, Lotus",
        "Base: Creamy Musk",
      ],
      deliveryPromise:
        "Complimentary express shipping. Ships in our pearl-finished signature box.",
      returnPolicy:
        "Includes a 2ml sample. Try the sample first; if it's not for you, return the unopened full bottle for a full refund.",
    },
    ingredients: [
      {
        name: "Floralozone",
        origin: "Synthetic — Firmenich",
        layer: "top",
        extraction: "Synthetic aromatic ketone",
        role: "Sea breeze & morning dew",
        description:
          "A refined marine molecule that evokes fresh coastal air and morning dew on petals. Unlike Calone, Floralozone has a softer, more floral-ozonic character — the sensation of standing in a sea-breeze garden at dawn rather than at the water's edge.",
      },
      {
        name: "Aldehydic Sea Salt Accord",
        origin: "Blended — our exclusive formula",
        layer: "top",
        extraction: "Blend of C-11 undecylenic aldehyde & marine molecules",
        role: "Airy, crystalline opening",
        description:
          "Our proprietary accord blends clean C-11 aldehydes (the same family used in Chanel N°5) with a mineral sea-salt note to create SCILLA's unique 'morning light on still water' opening — simultaneously powdery, marine, and luminous.",
      },
      {
        name: "Lotus Absolute",
        origin: "Nile Delta, Egypt & Malabar Coast, India",
        layer: "heart",
        extraction: "CO₂ supercritical extraction (Nelumbo nucifera)",
        role: "Creamy exotic floral heart",
        description:
          "Extracted via CO₂ supercritical technology — the gold standard for delicate flowers — to preserve lotus absolute's full nuance: a meditative, slightly spicy, and deeply creamy floral note with aquatic undertones. Far rarer and more complex than simple floral synthetics.",
      },
      {
        name: "Violet Leaf Absolute",
        origin: "Grasse, Alpes-Maritimes, France",
        layer: "heart",
        extraction: "Solvent extraction (Viola odorata leaf)",
        role: "Green, watery floral depth",
        description:
          "From the perfume capital of the world, Grasse. Violet leaf absolute (not the flower) provides a uniquely watery, green, and earthy dimension — the sensation of a dewy coastal meadow. It grounds the floral heart in something credibly botanical.",
      },
      {
        name: "Galaxolide®",
        origin: "Synthetic — IFF",
        layer: "base",
        extraction: "Synthetic polycyclic musk",
        role: "Clean creamy musk foundation",
        description:
          "The definitive 'white musk' of modern perfumery. Galaxolide provides a clean, smooth, slightly fruity-floral musk base that makes the skin smell innately beautiful. Its excellent substantivity ensures SCILLA leaves a lingering, comforting trail all day.",
      },
      {
        name: "Cashmeran®",
        origin: "Synthetic — IFF",
        layer: "base",
        extraction: "Synthetic woody musk (IFF patent)",
        role: "Cashmere-soft texture",
        description:
          "An IFF proprietary molecule that provides a uniquely soft, warm, slightly spicy-woody character evoking the feel of cashmere fabric. Cashmeran is responsible for SCILLA's signature 'skin like velvet' dry-down — intimate, comforting, unmistakable.",
      },
      {
        name: "Orris Butter",
        origin: "Tuscany, Italy (Iris pallida)",
        layer: "base",
        extraction: "Steam distillation of aged rhizome",
        role: "Powdery iris depth",
        description:
          "One of the most expensive natural ingredients in perfumery. Iris pallida rhizomes are dried for 3 years before steam distillation yields a butter with a deeply powdery, violet-carrot character. Just a fraction of a percent transforms SCILLA's base from creamy to truly opulent.",
      },
    ],
  },
];
