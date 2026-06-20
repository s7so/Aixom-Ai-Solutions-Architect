import {
  Sparkles,
  Video,
  Share2,
  Palette,
  Compass,
  Wand2,
  Layers,
  Aperture,
  Film,
  Megaphone,
  Package,
  Gem,
  Crown,
  Rocket,
  Lightbulb,
  PenTool,
  Settings2,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  accent: "gold" | "coral" | "violet" | "amber";
};

export const services: Service[] = [
  {
    id: "artistic-imagery",
    icon: Sparkles,
    title: "AI Artistic Imagery",
    tagline: "High-end generative artistry",
    description:
      "Bespoke, gallery-grade visuals crafted through proprietary AI pipelines combined with meticulous art direction. Each frame is composed, lit, and finished to editorial standards — indistinguishable from a master photographer's signature work.",
    deliverables: [
      "Editorial-grade key visuals",
      "Multi-variant art directions",
      "Print-ready resolution (8K+)",
      "Full commercial licensing",
    ],
    accent: "gold",
  },
  {
    id: "video-production",
    icon: Film,
    title: "AI Video Production",
    tagline: "Cinematic motion, algorithmically directed",
    description:
      "End-to-end video production fusing generative motion, live-action plates, and traditional post. From 6-second hooks to 90-second brand films — every cut is engineered for retention and emotional resonance.",
    deliverables: [
      "Brand films & commercials",
      "Product launch sequences",
      "Motion design packages",
      "Vertical, square & widescreen masters",
    ],
    accent: "coral",
  },
  {
    id: "social-creative",
    icon: Share2,
    title: "Social Media Creative",
    tagline: "Platform-native, scroll-stopping",
    description:
      "Always-on creative systems optimized for Instagram, TikTok, LinkedIn, and X. We engineer content batches tuned to each platform's algorithm — pacing, hook density, and visual hierarchy built for the feed.",
    deliverables: [
      "30/60/90-day content batches",
      "Platform-specific aspect ratios",
      "Hook variations & A/B sets",
      "Caption & hashtag strategy",
    ],
    accent: "amber",
  },
  {
    id: "brand-identity",
    icon: Palette,
    title: "Brand Visual Identity",
    tagline: "Design systems with surgical precision",
    description:
      "Full-spectrum identity systems — logo architecture, color science, typographic voice, motion principles, and generative brand toolkits. Built to scale across every touchpoint with zero degradation.",
    deliverables: [
      "Logo & mark system",
      "Color & type specification",
      "Motion & sound identity",
      "120-page brand guideline",
    ],
    accent: "violet",
  },
  {
    id: "creative-direction",
    icon: Compass,
    title: "Creative Direction",
    tagline: "Campaign concepting, end to end",
    description:
      "Senior creative leadership for launches, rebrands, and flagship campaigns. We define the big idea, the visual world, and the production roadmap — then orchestrate every craft to land it.",
    deliverables: [
      "Strategic creative brief",
      "Mood boards & reference decks",
      "Production roadmaps",
      "On-call art direction",
    ],
    accent: "gold",
  },
  {
    id: "post-production",
    icon: Wand2,
    title: "Retouching & Finishing",
    tagline: "The last 10% that makes it sing",
    description:
      "High-end color, compositing, skin work, and AI-assisted cleanup. The invisible craft that separates professional work from amateur — applied to your existing assets or ours.",
    deliverables: [
      "Editorial color grading",
      "High-end compositing",
      "Skin & fabric retouching",
      "AI-assisted cleanup",
    ],
    accent: "coral",
  },
];

export type PortfolioItem = {
  id: string;
  title: string;
  client: string;
  category: "Imagery" | "Video" | "Social" | "Identity" | "Editorial" | "Product";
  year: string;
  description: string;
  image: string;
  ratio: "portrait" | "landscape" | "square" | "wide";
  featured?: boolean;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    title: "Aurum — Liquid Gold Series",
    client: "Aurum Atelier",
    category: "Imagery",
    year: "2025",
    description:
      "A six-piece editorial series exploring the alchemy of light and precious metals. Generated through a custom diffusion pipeline, finished with traditional retouching.",
    image: "/portfolio/aurum-gold.jpg",
    ratio: "portrait",
    featured: true,
  },
  {
    id: "p2",
    title: "Helix — Brand Film",
    client: "Helix Biotech",
    category: "Video",
    year: "2025",
    description:
      "60-second brand film translating molecular biology into cinematic metaphor. Generative motion mixed with macro photography.",
    image: "/portfolio/helix-film.jpg",
    ratio: "landscape",
    featured: true,
  },
  {
    id: "p3",
    title: "Mira — Social Launch Kit",
    client: "Mira Beauty",
    category: "Social",
    year: "2025",
    description:
      "90-day Instagram and TikTok creative system for a clean-beauty launch. 120 assets across hooks, demos, and founder stories.",
    image: "/portfolio/mira-social.jpg",
    ratio: "square",
  },
  {
    id: "p4",
    title: "Verde — Identity System",
    client: "Verde Studio",
    category: "Identity",
    year: "2024",
    description:
      "Complete visual identity for an architecture practice — mark, type system, generative pattern toolkit, and motion principles.",
    image: "/portfolio/verde-identity.jpg",
    ratio: "landscape",
  },
  {
    id: "p5",
    title: "Solace — Editorial Cover",
    client: "Solace Magazine",
    category: "Editorial",
    year: "2025",
    description:
      "Cover and 12-page editorial spread on the future of solitude. Each frame a generative portrait lit as if by candlelight.",
    image: "/portfolio/solace-editorial.jpg",
    ratio: "portrait",
    featured: true,
  },
  {
    id: "p6",
    title: "Noir — Product Visualization",
    client: "Noir Audio",
    category: "Product",
    year: "2024",
    description:
      "Hero product imagery for a flagship headphone launch. Generative studio lighting composited with engineering-accurate CAD renders.",
    image: "/portfolio/noir-product.jpg",
    ratio: "square",
  },
  {
    id: "p7",
    title: "Élan — Campaign Film",
    client: "Élan Motors",
    category: "Video",
    year: "2025",
    description:
      "30-second cinematic spot for an EV launch. AI-driven environment generation paired with live-action driving plates.",
    image: "/portfolio/elan-campaign.jpg",
    ratio: "wide",
    featured: true,
  },
  {
    id: "p8",
    title: "Atlas — Social Carousel",
    client: "Atlas Finance",
    category: "Social",
    year: "2025",
    description:
      "LinkedIn thought-leadership carousel system. Data-viz meets editorial design, optimized for B2B engagement.",
    image: "/portfolio/atlas-social.jpg",
    ratio: "landscape",
  },
  {
    id: "p9",
    title: "Mirage — Surreal Series",
    client: "Mirage Gallery",
    category: "Imagery",
    year: "2024",
    description:
      "Limited-edition generative print series exploring desert architecture through impossible geometry.",
    image: "/portfolio/mirage-surreal.jpg",
    ratio: "portrait",
  },
];

export type PricingTier = {
  id: string;
  name: string;
  tier: string;
  tagline: string;
  price: string;
  cadence: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  highlight?: boolean;
  cta: string;
  accent: "gold" | "coral" | "violet" | "amber";
};

export const pricingTiers: PricingTier[] = [
  {
    id: "spark",
    name: "Spark",
    tier: "Starter",
    tagline: "For founders & solo brands",
    price: "$1,200",
    cadence: "per project",
    description:
      "An entry point into AI-augmented creative. Ideal for first campaigns, product launches, or testing a new visual direction without committing to a full retainer.",
    icon: Rocket,
    features: [
      "8 AI-generated key visuals",
      "1 platform-native aspect ratio set",
      "2 rounds of revisions",
      "5-day delivery",
      "Commercial usage license",
      "Email support",
    ],
    cta: "Start with Spark",
    accent: "amber",
  },
  {
    id: "signature",
    name: "Signature",
    tier: "Studio",
    tagline: "For growing brands & teams",
    price: "$4,800",
    cadence: "per month",
    description:
      "Our most-requested partnership. A monthly creative engine producing imagery, short-form video, and social systems in continuous flow — engineered to compound brand equity.",
    icon: Gem,
    features: [
      "Up to 30 visuals / month",
      "4 short-form video edits",
      "Full multi-platform adaptation",
      "Unlimited revisions in flight",
      "48-hour turnaround SLA",
      "Dedicated creative lead",
      "Quarterly strategy review",
      "Priority Slack channel",
    ],
    cta: "Build with Signature",
    highlight: true,
    accent: "gold",
  },
  {
    id: "atelier",
    name: "Atelier",
    tier: "Bespoke",
    tagline: "For flagship launches & rebrands",
    price: "Custom",
    cadence: "scoped per engagement",
    description:
      "Full creative direction and production for moments that define a brand. We embed with your team, architect the visual world, and deliver every asset to the highest spec.",
    icon: Crown,
    features: [
      "End-to-end creative direction",
      "Brand film + identity system",
      "Unlimited asset production",
      "On-site art direction available",
      "Custom AI model training",
      "Founder-level access",
      "Quarterly on-site workshops",
      "White-glove project management",
    ],
    cta: "Request Atelier",
    accent: "violet",
  },
];

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
  duration: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "step-1",
    step: "01",
    title: "Discovery & Brief",
    description:
      "We start with a deep-dive session to understand your brand, audience, competitive landscape, and the specific outcomes you need. Every successful engagement begins here — a clear brief is the architecture beneath every great visual.",
    icon: Lightbulb,
    duration: "1–2 days",
  },
  {
    id: "step-2",
    step: "02",
    title: "Concept & Direction",
    description:
      "Our creative lead synthesizes the brief into 2–3 distinct visual directions, each with mood boards, references, and an AI exploration deck. You choose the world we'll build in before a single final asset is produced.",
    icon: PenTool,
    duration: "3–5 days",
  },
  {
    id: "step-3",
    step: "03",
    title: "Production & Refinement",
    description:
      "This is where the magic compounds. Generative pipelines, live plates, retouching, color, and motion all converge. You see daily progress through a private client portal and can redirect at any point.",
    icon: Settings2,
    duration: "1–3 weeks",
  },
  {
    id: "step-4",
    step: "04",
    title: "Delivery & Optimization",
    description:
      "Final assets arrive in every format you need — print-ready, platform-native, motion variants — with full commercial licensing. We close with a performance review and recommendations for the next chapter.",
    icon: CheckCircle2,
    duration: "2–4 days",
  },
];

export type Stat = {
  value: string;
  label: string;
  description: string;
};

export const stats: Stat[] = [
  {
    value: "240+",
    label: "Projects delivered",
    description: "Across 14 industries and 6 continents",
  },
  {
    value: "98%",
    label: "Client retention",
    description: "Of clients return for a second engagement",
  },
  {
    value: "12K+",
    label: "Assets produced",
    description: "Imagery, video, and design systems",
  },
  {
    value: "<48h",
    label: "Avg. turnaround",
    description: "On retainer-tier social deliverables",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Aixom didn't just deliver imagery — they delivered a visual language our entire company now speaks. The AI-augmented workflow produced work that exceeded what we'd seen from traditional studios at three times the cost.",
    author: "Lena Marsh",
    role: "VP Brand",
    company: "Helix Biotech",
  },
  {
    id: "t2",
    quote:
      "We launched a 90-day social campaign that outperformed our previous year's spend by 4x. The creative wasn't just beautiful — it was engineered to convert. That's the difference.",
    author: "Marcus Chen",
    role: "CMO",
    company: "Mira Beauty",
  },
  {
    id: "t3",
    quote:
      "Working with Aixom feels like having a creative director, an AI lab, and a production studio in one room. The craft is impeccable. The pace is impossible to replicate.",
    author: "Sofia Reyes",
    role: "Founder",
    company: "Verde Studio",
  },
];

export type Capability = {
  icon: LucideIcon;
  label: string;
};

export const capabilities: Capability[] = [
  { icon: Layers, label: "Brand Systems" },
  { icon: Aperture, label: "Editorial Photography" },
  { icon: Film, label: "Cinematic Direction" },
  { icon: Megaphone, label: "Campaign Strategy" },
  { icon: Package, label: "Packaging Design" },
  { icon: Palette, label: "Color Science" },
  { icon: Wand2, label: "Motion Design" },
  { icon: Sparkles, label: "Generative Art" },
];

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export const portfolioCategories = [
  "All",
  "Imagery",
  "Video",
  "Social",
  "Identity",
  "Editorial",
  "Product",
] as const;
