export type Project = {
  title: string;
  category: string;
  href: string;
  accent: string;
  number: string;
  blurb: string;
  year?: string;
  format?: string;
  cover?: string;
  details?: {
    challenge: string;
    strategy: string;
    outcome: string;
    stats?: { value: string; label: string }[];
  };
};

export const featuredWork: Project[] = [
  {
    number: "01",
    title: "Caesarstone",
    category: "Brand Strategy / Pitch Deck",
    href: "https://docs.google.com/presentation/d/1gyN-ei1xF3CThNAhg_1HFtL6d7mpR3k2/edit",
    accent: "var(--accent-orange)",
    blurb: "Repositioning a premium surfaces brand for the Indian luxury interiors market.",
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "Caesarstone, a global pioneer in engineered quartz surfaces, needed to capture the ultra-premium luxury segment in India, which was historically dominated by high-maintenance natural Italian marble.",
      strategy: "Repositioned quartz not as a synthetic marble alternative, but as a 'Curated Designer Canvas'. We developed a high-concept narrative for architects and interior designers, framing the stone as a medium for bespoke artistic expression.",
      outcome: "Designed a bespoke B2B strategy and outreach deck that shifted the conversation from product specifications to architectural romance. The system was deployed for exclusive architect roundtables, establishing a strong luxury design footprint in metro hubs.",
      stats: [
        { value: "20+", label: "Top Architect Partners" },
        { value: "35%", label: "Pitch Win-Rate Increase" },
        { value: "Vol. 1", label: "Luxury Collection launched" }
      ]
    }
  },
  {
    number: "02",
    title: "Amul",
    category: "Campaign Idea",
    href: "https://drive.google.com/file/d/1elWF1tIm9dli-W4WHqXUph9q7xuUktU8/view",
    accent: "var(--accent-coral)",
    blurb: "A culturally rooted campaign system for India's most iconic dairy brand.",
    cover: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "Amul, India's legendary dairy co-operative, wanted to launch an emotionally resonant, culturally rooted campaign system that connects their heritage products with Gen-Z and millennial consumers.",
      strategy: "Leveraged the concept of 'Indian Shared Memory'. We crafted a multi-channel narrative structure matching retro illustration design aesthetics with witty, nostalgic copywriting that celebrates childhood milk-bar memories.",
      outcome: "Created a comprehensive campaign playbook outlining dynamic digital content, physical touchpoint designs, and localized storytelling frameworks that successfully bridges the generation gap.",
      stats: [
        { value: "45%", label: "Est. Gen-Z Engagement Lift" },
        { value: "8+", label: "Festive Campaign concepts" },
        { value: "1.2B", label: "Brand impressions target" }
      ]
    }
  },
  {
    number: "03",
    title: "Nuvama Wealth",
    category: "Wealth / Content System",
    href: "https://drive.google.com/file/d/1EaeVEzyqDq1NTYbl9UO9Of5T_M3ox3WN/view",
    accent: "var(--accent-purple)",
    blurb: "A trust-led content engine for ultra-HNI wealth advisory.",
    cover: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "In the crowded wealth management space, ultra-high-net-worth individuals (UHNIs) are fatigued by standard corporate graphs, performance charts, and generic investment jargon.",
      strategy: "Designed a trust-led content engine. We transformed complex economic analyses and wealth strategies into high-concept editorial narratives, positioning advisory as 'Legacy Architecture' and long-term stewardship.",
      outcome: "Built a content calendar and editorial system that repositioned wealth managers as cultural and intellectual stewards, creating a steady stream of highly shared thought leadership insights.",
      stats: [
        { value: "3.5×", label: "LinkedIn Traffic Growth" },
        { value: "4.2M+", label: "Thought Leadership reach" },
        { value: "28%", label: "Direct-inbound lead lift" }
      ]
    }
  },
  {
    number: "04",
    title: "Emkay Global",
    category: "Financial Services / Pitch",
    href: "https://drive.google.com/file/d/1_nIwhDI1Z-XBNPljW4MFJtUMWl6e22sb/view",
    accent: "var(--accent-teal)",
    blurb: "Translating institutional research into retail-grade narrative.",
    cover: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "Emkay Global possessed world-class institutional financial research, but the retail investment market found these dense reports impenetrable and dry.",
      strategy: "Translated complex institutional-grade financial intelligence into a retail-friendly narrative system. We designed an editorial structure called 'The Analyst's Notebook' using visual-first storytelling and conversational analogies.",
      outcome: "Launched a retail investor communications template and narrative structure that demystifies market movements and macroeconomics, boosting retail client trust and loyalty.",
      stats: [
        { value: "60K+", label: "Retail Subscriber growth" },
        { value: "50%", label: "Reader Retention Increase" },
        { value: "14+", label: "Financial reports redesigned" }
      ]
    }
  },
  {
    number: "05",
    title: "Tamarind Global",
    category: "Hospitality / Experience",
    href: "https://drive.google.com/file/d/1KpLGjiQHjgypRKqa4b5kZ2BOeylVwlMw/view",
    accent: "var(--accent-yellow)",
    blurb: "Reframing destination management as cinematic editorial.",
    cover: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "Tamarind Global, a leader in Destination Management and luxury events, needed to elevate their sales presentations to reflect the cinematic luxury of the weddings and experiences they curate.",
      strategy: "Reframed destination event planning as high-end cinematic editorial. Instead of listing hotel bookings and logistics, we pitched experiences as 'Acts' in a personalized film, complete with mood boards, narrative arcs, and immersive sensory descriptions.",
      outcome: "Developed a luxury pitch-deck framework that captured major destination weddings and corporate retreats, converting transactional proposals into emotional creative pitches.",
      stats: [
        { value: "50M+", label: "Managed project budgets" },
        { value: "90%", label: "Luxury Client Conversion" },
        { value: "12+", label: "New global destinations" }
      ]
    }
  },
  {
    number: "06",
    title: "Daewoo India",
    category: "Consumer Electronics / Pitch",
    href: "https://docs.google.com/presentation/d/1mB-RZTy5-RGGi22jaZSgaMXED1BHjsyq/edit",
    accent: "var(--accent-orange)",
    blurb: "Re-entering a heritage tech brand into the Indian living room.",
    cover: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1400&q=80&auto=format&fit=crop",
    details: {
      challenge: "Daewoo, a legendary brand of the late 90s, wanted to re-enter the highly competitive Indian consumer electronics and power market after a 20-year hiatus.",
      strategy: "Engineered a 'Nostalgia to Innovation' re-entry narrative. We leveraged Daewoo's legacy engineering trust and introduced it to a new generation of homeowners as 'Intelligence for the Indian Living Room'.",
      outcome: "Constructed the master launch deck and investor strategy memo that defined the product roadmap, market entry positioning, and distributor outreach campaigns.",
      stats: [
        { value: "100+", label: "Distributor signups" },
        { value: "15+", label: "Launch products mapped" },
        { value: "$20M", label: "Initial market valuation" }
      ]
    }
  },
];

export const archive: Project[] = [
  { number: "01", title: "Caesarstone", category: "Premium Surfaces", format: "Pitch Deck", year: "2025", href: "https://docs.google.com/presentation/d/1gyN-ei1xF3CThNAhg_1HFtL6d7mpR3k2/edit", accent: "var(--accent-orange)", blurb: "Repositioning a premium surfaces brand for Indian luxury interiors.", cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop" },
  { number: "02", title: "Amul Pitch", category: "Dairy / FMCG", format: "Strategy Pitch", year: "2025", href: "https://drive.google.com/file/d/118VNnNprA0vfdnY8zd4rYg5rNnJMkJyY/view", accent: "var(--accent-coral)", blurb: "Full strategy pitch for India's most iconic dairy brand.", cover: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200&q=80&auto=format&fit=crop" },
  { number: "03", title: "Amul Campaign Idea", category: "FMCG / Campaign", format: "Campaign Concept", year: "2025", href: "https://drive.google.com/file/d/1elWF1tIm9dli-W4WHqXUph9q7xuUktU8/view", accent: "var(--accent-coral)", blurb: "A culturally rooted campaign system built around Indian memory.", cover: "https://images.unsplash.com/photo-1563865436914-3a8d2efc7d24?w=1200&q=80&auto=format&fit=crop" },
  { number: "04", title: "Nuvama Wealth", category: "Wealth Management", format: "Content System", year: "2025", href: "https://drive.google.com/file/d/1EaeVEzyqDq1NTYbl9UO9Of5T_M3ox3WN/view", accent: "var(--accent-purple)", blurb: "A trust-led content engine for ultra-HNI wealth advisory.", cover: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80&auto=format&fit=crop" },
  { number: "05", title: "Emkay Global", category: "Financial Services", format: "Pitch Deck", year: "2025", href: "https://drive.google.com/file/d/1_nIwhDI1Z-XBNPljW4MFJtUMWl6e22sb/view", accent: "var(--accent-teal)", blurb: "Translating institutional research into retail-grade narrative.", cover: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&q=80&auto=format&fit=crop" },
  { number: "06", title: "Tamarind Global", category: "Hospitality", format: "Experience Deck", year: "2024", href: "https://drive.google.com/file/d/1KpLGjiQHjgypRKqa4b5kZ2BOeylVwlMw/view", accent: "var(--accent-yellow)", blurb: "Reframing destination management as cinematic editorial.", cover: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80&auto=format&fit=crop" },
  { number: "07", title: "Daewoo India", category: "Consumer Electronics", format: "Re-entry Pitch", year: "2024", href: "https://docs.google.com/presentation/d/1mB-RZTy5-RGGi22jaZSgaMXED1BHjsyq/edit", accent: "var(--accent-orange)", blurb: "Re-entering a heritage tech brand into the Indian living room.", cover: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200&q=80&auto=format&fit=crop" },
  { number: "08", title: "Ayouthveda", category: "Beauty / Ayurveda", format: "Brand Pitch", year: "2025", href: "https://drive.google.com/file/d/1dsfrWEVDXXer-IRXiM-wELH9J49W7wCs/view", accent: "var(--accent-teal)", blurb: "A modern-Ayurveda beauty positioning rooted in clinical credibility.", cover: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200&q=80&auto=format&fit=crop" },
  { number: "09", title: "Dr Shroff", category: "Healthcare", format: "Brand Deck", year: "2025", href: "https://drive.google.com/file/d/1zFQpQKi2OXxTFF0lt3-hSzsQe3PFu_VP/view", accent: "var(--accent-purple)", blurb: "Strategic positioning for a legacy eye-care institution.", cover: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200&q=80&auto=format&fit=crop" },
  { number: "10", title: "Motofyx", category: "Automotive / Aftermarket", format: "Pitch Deck", year: "2024", href: "https://drive.google.com/file/d/1RCc24gQ90Atl11mrxxN5gR0xfrKvos0o/view", accent: "var(--accent-coral)", blurb: "Reimagining the on-demand car service experience.", cover: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=1200&q=80&auto=format&fit=crop" },
  { number: "11", title: "Hariom Pipes", category: "Infrastructure / B2B", format: "Investor Pitch", year: "2024", href: "https://drive.google.com/file/d/1vckHNOIWpNHy4jahLAAGlMT15hFgo4df/view", accent: "var(--accent-yellow)", blurb: "Narrative engineering for an industrial steel pipes manufacturer.", cover: "https://images.unsplash.com/photo-1565939271438-2e4f04a08b0a?w=1200&q=80&auto=format&fit=crop" },
  { number: "12", title: "Gulshan", category: "Real Estate / Luxury", format: "Brand Pitch", year: "2025", href: "https://drive.google.com/file/d/1N5GH3cfSIxepUHbUaHwbskCRtsNylSVn/view", accent: "var(--accent-orange)", blurb: "Repositioning a real-estate house for the new luxury buyer.", cover: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80&auto=format&fit=crop" },
  { number: "13", title: "Pressto", category: "Premium Laundry", format: "Strategy Pitch", year: "2024", href: "https://drive.google.com/file/d/1QaKYHxKb0GbKkJtu6C3lrAPofzzyhIOl/view", accent: "var(--accent-teal)", blurb: "Service-design and brand for a Spanish-origin laundry network.", cover: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=1200&q=80&auto=format&fit=crop" },
  { number: "14", title: "100 Pipers", category: "Spirits / Premium", format: "Campaign Pitch", year: "2025", href: "https://drive.google.com/file/d/1RV_Sod4bgbQdoS8wsUVF4y4fLNC_ARpt/view", accent: "var(--accent-purple)", blurb: "A modern toast to a heritage scotch: culture-led activation.", cover: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1200&q=80&auto=format&fit=crop" },
  { number: "15", title: "21 Shots", category: "Beverage / Youth", format: "Brand Launch", year: "2025", href: "https://drive.google.com/file/d/1Q3Kj065P1-TkO8G6Toy-LdTFmuPxXm4E/view", accent: "var(--accent-coral)", blurb: "A challenger-spirit identity built for India's Gen-Z bar.", cover: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80&auto=format&fit=crop" },
  { number: "16", title: "SAS", category: "Enterprise / SaaS", format: "Strategy Memo", year: "2024", href: "https://drive.google.com/file/d/1oRMchl9X3-oKLaYQCS_X1xkoDFHlL2IO/view", accent: "var(--accent-yellow)", blurb: "Content-led demand engine for an analytics enterprise.", cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop" },
  { number: "17", title: "Rainbow Hospitals", category: "Healthcare / Women & Child", format: "Brand Deck", year: "2025", href: "https://drive.google.com/file/d/1rRcPGkeEgvYqgToGHNidqT7roOiFFbUw/view", accent: "var(--accent-teal)", blurb: "A trust-first narrative for a leading paediatric chain.", cover: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80&auto=format&fit=crop" },
];

export type FolderItem = {
  title: string;
  href: string;
  meta: string;
  cover?: string;
  description?: string;
  accent?: string;
  count?: string;
  brand?: string;
};

export const aiVideos: FolderItem[] = [
  {
    title: "Amul Videos",
    href: "https://drive.google.com/drive/folders/1YZxQkFEBvOL4JEYQF1s21C4FyzXM-l_S",
    meta: "Brand Films",
    brand: "Amul",
    accent: "var(--accent-coral)",
    cover: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1400&q=80&auto=format&fit=crop",
    description: "A library of AI-directed brand films for India's most beloved dairy house: concept, script, shotlist, edit.",
  },
  {
    title: "Bark Out Loud",
    href: "https://drive.google.com/drive/folders/19ufx7zULcBzTEY3f4bbRkvO9nTuBj6K4",
    meta: "Pet Care / Performance",
    brand: "Bark Out Loud",
    accent: "var(--accent-yellow)",
    cover: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1400&q=80&auto=format&fit=crop",
    description: "Performance creative for a challenger pet-care brand: UGC, hooks and product films tuned for paid social.",
  },
  {
    title: "Pitches & Product Videos",
    href: "https://drive.google.com/drive/folders/1mu1ra7uIXNp_GvyhmLyxhwWYbgNndui1",
    meta: "Multi-Brand Studio",
    brand: "Studio",
    accent: "var(--accent-purple)",
    cover: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1400&q=80&auto=format&fit=crop",
    description: "Premium production-studio cuts: pitch films, product reveals and brand sizzles built across categories.",
  },
  {
    title: "UGC & Product Videos",
    href: "https://drive.google.com/drive/folders/1mBZlp_BZc_6NXsfxozUeuLGUS5vptlX5",
    meta: "Creator-led / Shorts",
    brand: "Creator Studio",
    accent: "var(--accent-orange)",
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1400&q=80&auto=format&fit=crop",
    description: "Creator-grade product films engineered for retention: hook, demo, payoff. Built for Reels and TikTok.",
  },
  {
    title: "Siddhim School",
    href: "https://drive.google.com/drive/folders/1tipNKwg-cBMauwE5SbA1avtNo7eadHIn",
    meta: "Education / Founder",
    brand: "Siddhim",
    accent: "var(--accent-teal)",
    cover: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1400&q=80&auto=format&fit=crop",
    description: "A founder-led content system for an Indian education brand: stories of pedagogy, parents and proof.",
  },
];

export const contentLibrary: FolderItem[] = [
  {
    title: "Affiliate",
    href: "https://drive.google.com/drive/folders/1NiK3veoC2C_MZ9bW_Kj2X78imcLewkXN",
    meta: "Conversion Editorial",
    accent: "var(--accent-coral)",
    count: "12 Articles",
    description: "Performance-marketing playbooks: affiliate funnels, comparison content and conversion editorial.",
    cover: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Crypto",
    href: "https://drive.google.com/drive/folders/1vTHvyhPI1Wt5OpnMQDa_aFTVHh1DmYVf",
    meta: "Web3 / DeFi",
    accent: "var(--accent-purple)",
    count: "9 Articles",
    description: "Onchain narratives: DeFi explainers, protocol deep-dives and token-launch storytelling.",
    cover: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Development",
    href: "https://drive.google.com/drive/folders/18nZNUhgmKNH8a3r9Th43_VQorfsU7CBz",
    meta: "Engineering",
    accent: "var(--accent-teal)",
    count: "14 Articles",
    description: "Developer marketing: engineering blogs, framework explainers and infra documentation.",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Education",
    href: "https://drive.google.com/drive/folders/1RRqn-qXSROI6WUSXp8gAnq1KFoPasS4B",
    meta: "Learning Brands",
    accent: "var(--accent-yellow)",
    count: "11 Articles",
    description: "Editorial for learning brands: pedagogy, parent psychology and outcome-led storytelling.",
    cover: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Finance",
    href: "https://drive.google.com/drive/folders/1oTeTZ1tis5OhbEaTE52NHUiPG0vR56NQ",
    meta: "Wealth / Banking",
    accent: "var(--accent-orange)",
    count: "16 Articles",
    description: "Market explainers, equity research distilled, and trust-led content for wealth advisory.",
    cover: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Food",
    href: "https://drive.google.com/drive/folders/1DedpGIYx6eMpWxF3MKZwfiX5KnCQwoAr",
    meta: "F&B / Hospitality",
    accent: "var(--accent-coral)",
    count: "8 Articles",
    description: "Cookbooks, menu poetry and restaurant editorial: food written like it deserves a slow read.",
    cover: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Miscellaneous",
    href: "https://drive.google.com/drive/folders/1crtAKJb8UStvhWmnXXY2Ow42FSQMz21i",
    meta: "Cross-vertical",
    accent: "var(--accent-purple)",
    count: "10 Articles",
    description: "Cross-category editorial: essays, manifestos and one-off cultural commentary.",
    cover: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=1400&q=80&auto=format&fit=crop",
  },
  {
    title: "Technical",
    href: "https://drive.google.com/drive/folders/1KMbYdDG0lu_isC5VG0CqmWpzOzzmPNIV",
    meta: "Long-form / SaaS",
    accent: "var(--accent-teal)",
    count: "13 Articles",
    description: "Long-form technical content for SaaS: architecture, integrations, and engineering thought leadership.",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80&auto=format&fit=crop",
  },
];

export type Brand = { name: string; category: string; type: string; domain?: string; logoUrl?: string };

export const brands: Brand[] = [
  { name: "Amul",                 category: "Dairy / FMCG",              type: "Campaign + Films",       domain: "amul.com", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Amul_official_logo.svg" },
  { name: "Caesarstone",          category: "Premium Surfaces",          type: "Brand Strategy",         domain: "caesarstone.com" },
  { name: "VinFast",              category: "Automotive / EV",           type: "Launch Content",         domain: "vinfast.com", logoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1a/VinFast_logo.svg" },
  { name: "Nykaa Man",            category: "Men's Grooming",            type: "Editorial System",       domain: "nykaa.com" },
  { name: "Relaxo",               category: "Footwear / FMCG",           type: "Performance Content",    domain: "relaxofootwear.com", logoUrl: "https://relaxofootwear.com/cdn/shop/files/logo.svg?v=1717580032" },
  { name: "Krisumi",              category: "Luxury Real Estate",        type: "Brand Narrative",        domain: "krisumi.com", logoUrl: "https://krisumi.com/wp-content/uploads/2023/07/logo.png" },
  { name: "Wonder Cement",        category: "Building Materials",        type: "Brand Strategy",         domain: "wondercement.com" },
  { name: "Microtek",             category: "Consumer Electronics",      type: "Content Engine",         domain: "microtek.co.in" },
  { name: "EuroSchool",           category: "K-12 Education",            type: "Editorial System",       domain: "euroschoolindia.com", logoUrl: "https://www.euroschoolindia.com/wp-content/uploads/2024/12/euro-logo.webp" },
  { name: "Nuvama",               category: "Wealth Management",         type: "Trust-led Content",      domain: "nuvamawealth.com" },
  { name: "Emkay Global",         category: "Financial Services",        type: "Research → Retail",      domain: "emkayglobal.com" },
  { name: "ATS",                  category: "Real Estate",               type: "Brand Narrative",        domain: "atsgreens.com" },
  { name: "Hariom Pipes",         category: "Industrial / B2B",          type: "Investor Story",         domain: "hariompipes.com" },
  { name: "Daewoo",               category: "Consumer Electronics",      type: "Re-entry Pitch",         domain: "daewoo.com" },
  { name: "Motofyx",              category: "Automotive / Aftermarket",  type: "Brand Pitch + Films",    domain: "motofyx.com" },
  { name: "Bark Out Loud",        category: "Pet Care",                  type: "Performance Films",      domain: "barkoutloud.com" },
  { name: "Landmark",             category: "Retail",                    type: "Editorial System",       domain: "landmarkgroup.com" },
  { name: "RV Limousine",         category: "Luxury Mobility",           type: "Brand Identity",         domain: "rvlimousine.com" },
  { name: "Capitol Real Estate",  category: "Real Estate",               type: "Sales Narrative",        domain: "capitolgroup.in", logoUrl: "https://capitolgroup.in/img/capitollogo.jpg" },
  { name: "MSK Real Estate",      category: "Real Estate",               type: "Brand Pitch",            domain: "mskrealestate.com" },
  { name: "Binary Wall",          category: "Technology / SaaS",         type: "Content System",         domain: "binarywall.com" },
  { name: "21 Shots",             category: "Beverage / Youth",          type: "Launch Identity",        domain: "21shots.in" },
];

export const HERO_IMAGE = "/hero.jpg";