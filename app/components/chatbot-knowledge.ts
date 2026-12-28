/**
 * GaiaNexus chatbot knowledge engine.
 *
 * Answers are generated locally from the website's own content
 * (messages/en.json + the copy on gaianexus.tech) — no API key,
 * no external service, and nothing a visitor types is stored or sent
 * anywhere.
 *
 * Future AI upgrade path: create a server-only route such as
 * app/api/chat/route.ts, read OPENAI_API_KEY from the environment
 * there (never in client code), ground the model on the KNOWLEDGE
 * facts below, and have Chatbot.tsx call that route instead of
 * answerQuestion(). Keep this local engine as the offline fallback.
 */

export type ChatAction =
  | { label: string; kind: "scroll"; target: string }
  | { label: string; kind: "link"; href: string }
  | { label: string; kind: "chip"; value: string };

export interface ChatAnswer {
  text: string;
  bullets?: string[];
  chips: string[];
  actions?: ChatAction[];
}

export interface ProductInfo {
  name: string;
  tag: string;
  body: string;
  aliases: string[];
  /** One-line "why" used in problem-based recommendations. */
  why: string;
}

export const CONTACT = {
  email: "gaianexustech@gmail.com",
  phones: ["+91 7708240744", "+91 9597342014"],
  brochure: "/assets/gaianexus-brochure.pdf",
} as const;

export const STARTER_CHIPS = [
  "What is systemic farming?",
  "Which product for flowering?",
  "How does the Three-Step Process work?",
  "I want distribution/partnership",
  "Request a brochure",
  "Talk to the team",
];

/** All 10 Aman products, worded as on the site (messages/en.json). */
export const PRODUCTS: ProductInfo[] = [
  {
    name: "Aman BioVaccine",
    tag: "Plant Immunity Activator",
    body: "Enhances early crop establishment and activates plant defense mechanisms. Mode of application: foliar spray, seed treatment, and root feeding. Does not affect pollinators.",
    aliases: ["biovaccine", "bio vaccine", "vaccine"],
    why: "activates plant defense mechanisms and enhances early crop establishment",
  },
  {
    name: "Aman BioCocktail",
    tag: "Flowering & Yield Enhancer",
    body: "Boosts flowering, fruit setting, and directs plant energy toward higher yield. Enhances quality, encourages vibrant flowering, and promotes robust plant growth via foliar spray.",
    aliases: ["biococktail", "bio cocktail", "cocktail"],
    why: "boosts flowering and fruit setting and directs plant energy toward higher yield",
  },
  {
    name: "Bacillus Subtilis Biological Fungicide",
    tag: "Dual Defense",
    body: "Enriched with the goodness of seaweed — a biological fungicide loaded with beneficial microorganisms and packed with essential macro and micronutrients. Improves soil health and plant nutrient uptake efficiency.",
    aliases: ["bacillus", "subtilis", "fungicide", "biological fungicide"],
    why: "a seaweed-enriched biological fungicide with beneficial microorganisms for dual defense",
  },
  {
    name: "Aman BioCocktail Plus",
    tag: "Advanced Microbial Formula",
    body: "Rich in beneficial microbes; prevents pathogenic infections while improving vigor.",
    aliases: ["biococktail plus", "bio cocktail plus", "cocktail plus"],
    why: "rich in beneficial microbes; helps prevent pathogenic infections while improving vigor",
  },
  {
    name: "Aman Oceanus",
    tag: "Root & Soil Vitalizer",
    body: "Improves root growth, soil structure, and water retention using seaweed bioactives.",
    aliases: ["oceanus", "ocean"],
    why: "improves root growth, soil structure, and water retention using seaweed bioactives",
  },
  {
    name: "Aman TerraDigest",
    tag: "Composting Microbial Consortium",
    body: "Accelerates decomposition of organic waste into nutrient-rich compost.",
    aliases: ["terradigest", "terra digest", "digest"],
    why: "accelerates decomposition of organic waste into nutrient-rich compost",
  },
  {
    name: "Aman TerraEssence",
    tag: "Essential Microorganism Consortium",
    body: "Restores soil microbial balance and suppresses harmful pathogens effectively.",
    aliases: ["terraessence", "terra essence", "essence"],
    why: "restores soil microbial balance and suppresses harmful pathogens",
  },
  {
    name: "Aman TerraNPK",
    tag: "Nutrient Mobilizing Consortium",
    body: "Enhances availability of N, P & K for efficient plant uptake from soil.",
    aliases: ["terranpk", "terra npk", "npk"],
    why: "enhances availability of N, P & K for efficient plant uptake from soil",
  },
  {
    name: "Aman Terraformer",
    tag: "Fermented Organic Manure (Powder)",
    body: "Improves soil organic carbon and long-term fertility. Solid formulation.",
    aliases: ["terraformer", "terra former", "former", "manure"],
    why: "improves soil organic carbon and long-term fertility (solid formulation)",
  },
  {
    name: "TopCare & TerraBooster",
    tag: "Seaweed Granules & Gel",
    body: "Slow-release granules for sustained growth; concentrated gel for rapid stress recovery. Makes a nutrient reserve in the soil without affecting soil biodiversity.",
    aliases: ["topcare", "top care", "terrabooster", "terra booster", "booster", "granules"],
    why: "slow-release seaweed granules for sustained growth, gel for rapid stress recovery",
  },
];

const CONTACT_ACTIONS: ChatAction[] = [
  { label: "Email the team", kind: "link", href: `mailto:${CONTACT.email}` },
  { label: "Call +91 7708240744", kind: "link", href: "tel:+917708240744" },
  { label: "Go to contact section", kind: "scroll", target: "contact" },
];

const BROCHURE_ACTIONS: ChatAction[] = [
  { label: "Download brochure (PDF)", kind: "link", href: CONTACT.brochure },
  { label: "Go to contact section", kind: "scroll", target: "contact" },
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9+@.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function has(text: string, phrases: string[]): boolean {
  return phrases.some((p) => {
    if (p.includes(" ")) return text.includes(p);
    return new RegExp(`(^|\\s)${p}(s|es|ing|ed)?(\\s|$)`).test(text);
  });
}

function findProducts(text: string): ProductInfo[] {
  // Longest alias first so "biococktail plus" wins over "cocktail".
  const matches: { product: ProductInfo; len: number }[] = [];
  for (const product of PRODUCTS) {
    let best = 0;
    for (const alias of product.aliases) {
      if (text.includes(alias)) best = Math.max(best, alias.length);
    }
    if (best > 0) matches.push({ product, len: best });
  }
  matches.sort((a, b) => b.len - a.len);
  // If BioCocktail Plus matched, drop the plain BioCocktail partial match.
  const names = matches.map((m) => m.product.name);
  return matches
    .filter(
      (m) =>
        !(
          m.product.name === "Aman BioCocktail" &&
          names.includes("Aman BioCocktail Plus")
        ),
    )
    .map((m) => m.product);
}

function productAnswer(product: ProductInfo): ChatAnswer {
  return {
    text: `${product.name} — ${product.tag}.`,
    bullets: [product.body],
    chips: ["Show all products", "Request a brochure", "Talk to the team"],
    actions: [
      { label: "See all products", kind: "scroll", target: "products" },
      ...CONTACT_ACTIONS.slice(0, 1),
    ],
  };
}

function recommend(names: string[], intro: string): ChatAnswer {
  const picks = PRODUCTS.filter((p) => names.includes(p.name));
  return {
    text: intro,
    bullets: picks.map((p) => `${p.name} (${p.tag}) — ${p.why}.`),
    chips: ["Request a brochure", "Talk to the team", "Show all products"],
    actions: [
      { label: "See products", kind: "scroll", target: "products" },
      { label: "Ask the team", kind: "scroll", target: "contact" },
    ],
  };
}

const TEAM_NOTE =
  "The GaiaNexus team can confirm suitability for your crop and conditions.";

export function answerQuestion(rawInput: string): ChatAnswer {
  const text = normalize(rawInput);
  const products = findProducts(text);

  // Personal data typed into chat: never store/transmit it; hand off.
  if (
    /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/.test(text) ||
    /(\+?\d[\d\s-]{8,}\d)/.test(text.replace(/\s/g, ""))
  ) {
    if (!has(text, ["price", "brochure", "distributor", "partner", "product"])) {
      return {
        text: "Thank you — for your privacy I don't store or send details typed here. Please reach the team directly and they'll take it from there:",
        bullets: [
          `Email: ${CONTACT.email}`,
          `Call: ${CONTACT.phones.join("  ·  ")}`,
        ],
        chips: ["Request a brochure", "What is systemic farming?"],
        actions: CONTACT_ACTIONS,
      };
    }
  }

  // Greetings / thanks / bye
  if (/^(hi|hello|hey|namaste|vanakkam|good morning|good afternoon|good evening)\b/.test(text)) {
    return {
      text: "Hello! I'm Gaia, the GaiaNexus assistant. I answer from our website content — systemic farming, the Aman product range, partnerships, brochures and contact details. What would you like to know?",
      chips: STARTER_CHIPS,
    };
  }
  if (has(text, ["thank", "thanks", "great", "nice", "good"])) {
    if (text.length < 40) {
      return {
        text: "You're welcome! Anything else about systemic farming or the Aman products?",
        chips: ["Show all products", "Request a brochure", "Talk to the team"],
      };
    }
  }
  if (/^(bye|goodbye|see you)\b/.test(text)) {
    return {
      text: `Goodbye for now — you can reach GaiaNexus anytime at ${CONTACT.email} or ${CONTACT.phones[0]}. Food that nourishes, farming that heals.`,
      chips: ["What is systemic farming?"],
      actions: CONTACT_ACTIONS.slice(0, 2),
    };
  }
  if (has(text, ["who are you", "your name", "chatbot", "are you ai", "are you a bot"])) {
    return {
      text: "I'm Gaia, a website assistant for GaiaNexus Private Limited. I answer questions using the content on this site — no sign-up needed. For anything beyond the site (pricing, crop-specific advice), I'll point you to the team.",
      chips: STARTER_CHIPS,
    };
  }

  // Price / buying / dosage — not on the site; hand off, never invent.
  if (
    has(text, [
      "price", "pricing", "cost of", "how much", "buy", "order", "purchase",
      "dosage", "dose", "how many ml", "per acre", "per hectare", "quantity",
      "available", "availability", "stock", "delivery", "shipping", "discount",
      "offer", "quote", "quotation",
    ])
  ) {
    const subject = products.length
      ? ` for ${products.map((p) => p.name).join(" and ")}`
      : "";
    return {
      text: `Pricing, pack sizes, dosage and availability${subject} aren't listed on the website, so I don't want to guess. The team will advise based on your crop, area and region:`,
      bullets: [
        `Email: ${CONTACT.email}`,
        `Call: ${CONTACT.phones.join("  ·  ")}`,
        "You can also download the brochure for the full product range.",
      ],
      chips: ["Request a brochure", "I want distribution/partnership", "Show all products"],
      actions: [...BROCHURE_ACTIONS, CONTACT_ACTIONS[0]],
    };
  }

  // Brochure
  if (has(text, ["brochure", "catalogue", "catalog", "pdf", "flyer", "pamphlet", "leaflet"])) {
    return {
      text: "You can download the GaiaNexus brochure right away, or ask the team to send it with product guidance for your crop:",
      bullets: [
        "Brochure PDF — systemic farming and the Aman Series",
        `Or email ${CONTACT.email} and mention “brochure request”`,
      ],
      chips: ["Show all products", "Talk to the team", "What is systemic farming?"],
      actions: BROCHURE_ACTIONS,
    };
  }

  // Distribution / partnership
  if (
    has(text, [
      "distributor", "distribution", "dealer", "partner", "partnership",
      "franchise", "reseller", "retail", "cooperative", "become a partner",
      "business", "agency",
    ])
  ) {
    return {
      text: "GaiaNexus works with manufacturing, distribution and dealer partners to bring systemic farming solutions to farmers across regions. The network includes:",
      bullets: [
        "Indigo Aqua — manufacturing partner",
        "Regional distributors — farm-gate distribution",
        "Agri input dealers — retail network",
        "Farmer cooperatives — community adoption",
        TEAM_NOTE,
      ],
      chips: ["Request a brochure", "Talk to the team", "Show all products"],
      actions: [
        { label: "See partner network", kind: "scroll", target: "partners" },
        ...CONTACT_ACTIONS,
      ],
    };
  }

  // Contact
  if (
    has(text, [
      "contact", "call", "phone", "email", "talk to", "reach", "address",
      "location", "where are you", "team", "human", "person", "enquiry",
      "enquire", "inquiry",
    ])
  ) {
    return {
      text: "You can talk to Gaia Nexus about products, field adoption, or distribution:",
      bullets: [
        `Email: ${CONTACT.email}`,
        `Call: ${CONTACT.phones.join("  ·  ")}`,
        "Website: www.gaianexus.tech",
      ],
      chips: ["Request a brochure", "I want distribution/partnership"],
      actions: CONTACT_ACTIONS,
    };
  }

  // Manufacturer / Indigo Aqua
  if (has(text, ["indigo", "manufactur", "who makes", "made by", "company", "about gaianexus", "about gaia"])) {
    return {
      text: "GaiaNexus Private Limited develops systemic farming solutions that bridge natural farming with commercial efficiency — without harmful pesticides. Every Aman product is 100% naturally processed and manufactured in collaboration with Indigo Aqua.",
      chips: ["What is systemic farming?", "Show all products", "Talk to the team"],
      actions: [{ label: "Our story", kind: "scroll", target: "story" }],
    };
  }

  // Specific product(s) named
  if (products.length === 1) return productAnswer(products[0]);
  if (products.length > 1) {
    return {
      text: "Here are those products, as described on the site:",
      bullets: products.map((p) => `${p.name} (${p.tag}) — ${p.body}`),
      chips: ["Show all products", "Request a brochure", "Talk to the team"],
      actions: [{ label: "See all products", kind: "scroll", target: "products" }],
    };
  }
  if (has(text, ["terra"]) || text.includes("terra")) {
    const terra = PRODUCTS.filter((p) => p.name.includes("Terra"));
    return {
      text: "The Terra range focuses on soil health:",
      bullets: terra.map((p) => `${p.name} (${p.tag}) — ${p.why}.`),
      chips: ["Show all products", "Talk to the team"],
      actions: [{ label: "See products", kind: "scroll", target: "products" }],
    };
  }

  // Problem-based recommendations
  if (has(text, ["flower", "fruit", "bloom", "yield enhancer", "fruit setting"])) {
    return recommend(
      ["Aman BioCocktail"],
      `For flowering and fruit setting, the site points to:`,
    );
  }
  if (
    has(text, [
      "disease", "pest", "fungus", "fungal", "pathogen", "infection",
      "blight", "rot", "wilt", "virus", "bacteria", "immunity", "immune",
    ])
  ) {
    return recommend(
      ["Aman BioVaccine", "Bacillus Subtilis Biological Fungicide", "Aman BioCocktail Plus"],
      "For disease/pest pressure, defense priming is the core idea — activating the crop's own immune system. Relevant products:",
    );
  }
  if (has(text, ["root", "water retention", "drought", "moisture", "dry soil"])) {
    return recommend(
      ["Aman Oceanus", "TopCare & TerraBooster"],
      "For roots and water retention, look at:",
    );
  }
  if (has(text, ["compost", "decompos", "organic waste", "waste"])) {
    return recommend(
      ["Aman TerraDigest", "TopCare & TerraBooster"],
      "For composting and organic waste:",
    );
  }
  if (has(text, ["nutrient", "fertilizer", "fertiliser", "nitrogen", "phosphorus", "potassium", "npk"])) {
    return recommend(
      ["Aman TerraNPK", "Aman Terraformer", "TopCare & TerraBooster"],
      "For nutrient availability and soil fertility:",
    );
  }
  if (has(text, ["soil health", "soil fertility", "organic carbon", "fertility", "soil"])) {
    return recommend(
      ["Aman Terraformer", "Aman TerraEssence", "Aman Oceanus", "TopCare & TerraBooster"],
      "For soil health and long-term fertility, the Terra range plus Oceanus are the relevant ones:",
    );
  }
  if (has(text, ["stress", "recovery", "climate", "heat", "recover"])) {
    return recommend(
      ["TopCare & TerraBooster", "Aman BioVaccine"],
      "For stress resilience and recovery:",
    );
  }
  if (has(text, ["seed", "germination", "early growth", "establishment", "seedling"])) {
    return recommend(
      ["Aman BioVaccine"],
      "For early establishment (including seed treatment):",
    );
  }
  if (has(text, ["seaweed", "marine", "bioactive"])) {
    return {
      text: "Seaweed bioactives are a core technology layer at GaiaNexus — used in defense priming with beneficial microbes. Products that feature them include:",
      bullets: [
        "Aman Oceanus — root & soil vitalizer using seaweed bioactives",
        "Bacillus Subtilis Biological Fungicide — enriched with seaweed",
        "TopCare & TerraBooster — seaweed granules & gel (TopCare is seaweed biochar in Step 01 of the process)",
      ],
      chips: ["How does the Three-Step Process work?", "Show all products"],
      actions: [{ label: "See technology", kind: "scroll", target: "technology" }],
    };
  }

  // All products list
  if (
    has(text, [
      "products", "product list", "all products", "aman series", "aman",
      "range", "catalogue", "what do you sell", "solutions",
    ])
  ) {
    return {
      text: "The Aman Series — complete crop solutions. Every product is 100% naturally processed and manufactured in collaboration with Indigo Aqua:",
      bullets: PRODUCTS.map((p) => `${p.name} — ${p.tag}`),
      chips: [
        "Which product for flowering?",
        "Which product for soil health?",
        "Request a brochure",
      ],
      actions: [{ label: "See products", kind: "scroll", target: "products" }],
    };
  }
  if (has(text, ["which product", "recommend", "suggest", "best product", "help me choose"])) {
    return {
      text: "Tell me the goal and I'll match it to the site's product roles — for example flowering, disease pressure, roots, soil fertility, composting, or nutrients. Or start here:",
      bullets: [
        "Flowering/fruit → Aman BioCocktail",
        "Immunity/defense → Aman BioVaccine, Bacillus Subtilis",
        "Roots/water → Aman Oceanus",
        "Soil/compost/nutrients → TerraDigest, TerraEssence, TerraNPK, Terraformer",
      ],
      chips: ["Which product for flowering?", "Show all products", "Talk to the team"],
      actions: [{ label: "See products", kind: "scroll", target: "products" }],
    };
  }

  // Process
  if (
    has(text, [
      "process", "three-step", "three step", "3-step", "3 step", "how it works",
      "how does it work", "steps", "protocol", "green manuring", "legume",
    ])
  ) {
    return {
      text: "How systemic farming works — the Three-Step Process:",
      bullets: [
        "Step 01 · Build Nutrient Reserve — green manuring with tropical legume plants + TopCare (seaweed biochar with waste decomposer and essential microorganisms), without affecting soil biodiversity.",
        "Step 02 · Activate Plant Response — stimulate the plant's systemic acquired response with Aman Plant Activators (Bio Vaccine, Oceanus, Bio Cocktail) for enhanced nutrient uptake.",
        "Step 03 · Resilient Output — resistance to biotic and abiotic stress, nutrient-dense produce at affordable cost, and no effect on pollinators.",
      ],
      chips: ["What is systemic farming?", "Show all products", "Request a brochure"],
      actions: [{ label: "See the process", kind: "scroll", target: "process" }],
    };
  }

  // Pillars
  if (has(text, ["pillar", "approach", "core pillars", "principles"])) {
    return {
      text: "Systemic farming is built on three core pillars:",
      bullets: [
        "Soil Nutrient Regeneration — rich nutrient reserves without disrupting biodiversity, for long-term fertility.",
        "Plant Defense Priming — activate crops' natural immune systems against diseases, pests and climate stress with seaweed bioactives and beneficial microbes.",
        "Water Quality Enhancement — better water utilisation and soil moisture retention for stronger roots and resilient harvests.",
      ],
      chips: ["How does the Three-Step Process work?", "Show all products"],
      actions: [{ label: "See technology", kind: "scroll", target: "technology" }],
    };
  }

  // Technology / dual defense
  if (
    has(text, [
      "technology", "dual defense", "dual defence", "how does", "science",
      "microbe", "microorganism", "beneficial bacteria",
    ])
  ) {
    return {
      text: "Core technology: Dual Defense & Growth — beneficial microbes plus marine bioactives for double protection and enhanced growth, naturally:",
      bullets: [
        "Bacillus subtilis + seaweed-based plant activators suppress harmful pathogens and improve root development and nutrient absorption.",
        "Systemic Integrated Farming builds soil nutrient reserve, then stimulates systemic acquired response with Aman Plant Activators.",
        "Natural Defense Priming strengthens crops from within, reducing chemical pesticide dependency.",
      ],
      chips: ["How does the Three-Step Process work?", "Which product for disease?", "Show all products"],
      actions: [{ label: "See technology", kind: "scroll", target: "technology" }],
    };
  }

  // Paddy/rice specifics before generic yield/benefits
  if (has(text, ["paddy", "rice"])) {
    return {
      text: "From the site's updates and testimonials:",
      bullets: [
        "Paddy field trials recorded up to 20% yield increase, with improved soil organic carbon and pest resilience under the three-step protocol.",
        "A paddy farmer in Tamil Nadu reports stronger growth, fewer pest issues and lower input costs with the Aman Series.",
        TEAM_NOTE,
      ],
      chips: ["Show all products", "Request a brochure", "Talk to the team"],
      actions: [
        { label: "Read testimonials", kind: "link", href: "/testimonials" },
        { label: "See products", kind: "scroll", target: "products" },
      ],
    };
  }

  // Benefits / outcomes / stats
  if (
    has(text, [
      "benefit", "outcome", "expect", "result", "yield", "40%", "20%",
      "input cost", "save", "saving", "advantage", "why systemic",
    ])
  ) {
    return {
      text: "What you can expect from systemic farming, as framed on the site:",
      bullets: [
        "Reduces input costs by up to 40%",
        "Increases crop yield by up to 20%",
        "Improves quality and quantity of produce; nutrient-dense produce at an affordable price",
        "100% naturally processed inputs; safe for pollinators and beneficial insects",
        "Boosts crop immunity and nutrient uptake; reduces need for chemical pesticides",
        "Does not affect soil biodiversity; quick soil fertility turnover",
      ],
      chips: ["How does the Three-Step Process work?", "Request a brochure", "Talk to the team"],
      actions: [{ label: "See benefits", kind: "scroll", target: "benefits" }],
    };
  }

  // Pollinators / chemicals / organic
  if (has(text, ["pollinator", "bee", "beneficial insect", "harmful", "safe"])) {
    return {
      text: "Pollinator safety is a stated design principle: systemic farming is built without harmful pesticides or insecticides, is safe for pollinators and beneficial insects, and Aman BioVaccine specifically notes it does not affect pollinators.",
      chips: ["What is systemic farming?", "Show all products"],
      actions: [{ label: "See benefits", kind: "scroll", target: "benefits" }],
    };
  }
  if (has(text, ["chemical", "pesticide", "insecticide", "organic", "natural farming", "nitrogen"])) {
    return {
      text: "Systemic farming bridges the goodness of natural farming with chemical nitrogen efficiency — without harmful pesticides or insecticides. The site describes it as “conventional farming done the organic way”, designed for large-scale commercial adoption with ease of implementation.",
      chips: ["What is systemic farming?", "How does the Three-Step Process work?"],
      actions: [{ label: "Our story", kind: "scroll", target: "story" }],
    };
  }

  // Paddy / crops / trials / testimonials
  if (has(text, ["paddy", "rice", "vegetable", "crop", "trial", "field result", "testimonial", "farmer"])) {
    return {
      text: "From the site's updates and testimonials:",
      bullets: [
        "Paddy field trials recorded up to 20% yield increase, with improved soil organic carbon and pest resilience under the three-step protocol.",
        "A paddy farmer in Tamil Nadu reports stronger growth, fewer pest issues and lower input costs with the Aman Series.",
        "A vegetable grower reports improved flowering and fruit setting with Bio Vaccine + Bio Cocktail within one season.",
        TEAM_NOTE,
      ],
      chips: ["Show all products", "Request a brochure", "Talk to the team"],
      actions: [
        { label: "Read testimonials", kind: "link", href: "/testimonials" },
        { label: "See products", kind: "scroll", target: "products" },
      ],
    };
  }

  // Vision
  if (has(text, ["vision", "mission", "goal", "future", "sustainab"])) {
    return {
      text: "Our vision — bridging nature & technology: “To revolutionize agriculture by bridging nature and technology, enabling farmers to produce nutrient-rich, chemical-responsible food while preserving soil ecosystems for future generations.”",
      bullets: [
        "Improved soil organic carbon",
        "Enhanced plant disease resistance",
        "Increased flowering & fruiting",
        "Sustainable, cost-effective farming",
      ],
      chips: ["What is systemic farming?", "Show all products"],
      actions: [{ label: "Our story", kind: "scroll", target: "story" }],
    };
  }

  // What is systemic farming (also generic what/how)
  if (
    has(text, [
      "systemic farming", "what is", "what do you do", "explain", "about",
      "gaianexus", "gaia nexus", "farming that heals",
    ])
  ) {
    return {
      text: "Systemic farming bridges the goodness of natural farming with chemical nitrogen efficiency — without harmful pesticides or insecticides. Built for large-scale commercial agriculture, on three pillars: soil nutrient regeneration, plant defense priming, and water quality enhancement.",
      bullets: [
        "Up to 40% lower input cost",
        "Up to 20% crop yield increase",
        "100% naturally processed inputs",
      ],
      chips: [
        "How does the Three-Step Process work?",
        "Show all products",
        "Request a brochure",
      ],
      actions: [{ label: "Explore technology", kind: "scroll", target: "technology" }],
    };
  }

  // Fallback
  return {
    text: "I answer from the GaiaNexus website content, and I don't have that specific detail on the site. I can help with systemic farming, the Three-Step Process, Aman products and what each is for, benefits, partnerships, brochures and contact details — or the team can advise directly.",
    chips: STARTER_CHIPS,
    actions: CONTACT_ACTIONS,
  };
}
