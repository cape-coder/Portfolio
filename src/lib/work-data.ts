export type Project = {
  title: string;
  category: string;
  href: string;
  accent: string;
  number: string;
  blurb: string;
};

export const featuredWork: Project[] = [
  {
    number: "01",
    title: "Caesarstone",
    category: "Brand Strategy / Pitch Deck",
    href: "https://docs.google.com/presentation/d/1gyN-ei1xF3CThNAhg_1HFtL6d7mpR3k2/edit",
    accent: "var(--accent-orange)",
    blurb: "Repositioning a premium surfaces brand for the Indian luxury interiors market.",
  },
  {
    number: "02",
    title: "Amul",
    category: "Campaign Idea",
    href: "https://drive.google.com/file/d/1elWF1tIm9dli-W4WHqXUph9q7xuUktU8/view",
    accent: "var(--accent-coral)",
    blurb: "A culturally rooted campaign system for India's most iconic dairy brand.",
  },
  {
    number: "03",
    title: "Nuvama Wealth",
    category: "Wealth / Content System",
    href: "https://drive.google.com/file/d/1EaeVEzyqDq1NTYbl9UO9Of5T_M3ox3WN/view",
    accent: "var(--accent-purple)",
    blurb: "A trust-led content engine for ultra-HNI wealth advisory.",
  },
  {
    number: "04",
    title: "Emkay Global",
    category: "Financial Services / Pitch",
    href: "https://drive.google.com/file/d/1_nIwhDI1Z-XBNPljW4MFJtUMWl6e22sb/view",
    accent: "var(--accent-teal)",
    blurb: "Translating institutional research into retail-grade narrative.",
  },
  {
    number: "05",
    title: "Tamarind Global",
    category: "Hospitality / Experience",
    href: "https://drive.google.com/file/d/1KpLGjiQHjgypRKqa4b5kZ2BOeylVwlMw/view",
    accent: "var(--accent-yellow)",
    blurb: "Reframing destination management as cinematic editorial.",
  },
  {
    number: "06",
    title: "Daewoo India",
    category: "Consumer Electronics / Pitch",
    href: "https://docs.google.com/presentation/d/1mB-RZTy5-RGGi22jaZSgaMXED1BHjsyq/edit",
    accent: "var(--accent-orange)",
    blurb: "Re-entering a heritage tech brand into the Indian living room.",
  },
];

export const archive: Project[] = featuredWork;

export type FolderItem = { title: string; href: string; meta: string };

export const aiVideos: FolderItem[] = [
  { title: "Amul Videos", href: "https://drive.google.com/drive/folders/1YZxQkFEBvOL4JEYQF1s21C4FyzXM-l_S", meta: "Brand Films" },
  { title: "Bark Out Loud", href: "https://drive.google.com/drive/folders/19ufx7zULcBzTEY3f4bbRkvO9nTuBj6K4", meta: "Pet Care / Performance" },
  { title: "Pitches & Product Videos", href: "https://drive.google.com/drive/folders/1mu1ra7uIXNp_GvyhmLyxhwWYbgNndui1", meta: "Multi-Brand" },
  { title: "UGC & Product Videos", href: "https://drive.google.com/drive/folders/1mBZlp_BZc_6NXsfxozUeuLGUS5vptlX5", meta: "Creator-led" },
  { title: "Siddhim School", href: "https://drive.google.com/drive/folders/1tipNKwg-cBMauwE5SbA1avtNo7eadHIn", meta: "Education / Founder" },
];

export const contentLibrary: FolderItem[] = [
  { title: "Affiliate", href: "https://drive.google.com/drive/folders/1NiK3veoC2C_MZ9bW_Kj2X78imcLewkXN", meta: "Conversion editorial" },
  { title: "Crypto", href: "https://drive.google.com/drive/folders/1vTHvyhPI1Wt5OpnMQDa_aFTVHh1DmYVf", meta: "Web3 / DeFi" },
  { title: "Development", href: "https://drive.google.com/drive/folders/18nZNUhgmKNH8a3r9Th43_VQorfsU7CBz", meta: "Engineering" },
  { title: "Education", href: "https://drive.google.com/drive/folders/1RRqn-qXSROI6WUSXp8gAnq1KFoPasS4B", meta: "Learning brands" },
  { title: "Finance", href: "https://drive.google.com/drive/folders/1oTeTZ1tis5OhbEaTE52NHUiPG0vR56NQ", meta: "Wealth / Banking" },
  { title: "Food", href: "https://drive.google.com/drive/folders/1DedpGIYx6eMpWxF3MKZwfiX5KnCQwoAr", meta: "F&B" },
  { title: "Miscellaneous", href: "https://drive.google.com/drive/folders/1crtAKJb8UStvhWmnXXY2Ow42FSQMz21i", meta: "Cross-vertical" },
  { title: "Technical", href: "https://drive.google.com/drive/folders/1KMbYdDG0lu_isC5VG0CqmWpzOzzmPNIV", meta: "Long-form / SaaS" },
];

export const brands = [
  "Amul", "Caesarstone", "VinFast", "Nykaa Man", "Relaxo", "Krisumi",
  "Wonder Cement", "Microtek", "EuroSchool", "Nuvama", "Emkay Global",
  "ATS", "Hariom Pipes", "Daewoo", "Motofyx", "Bark Out Loud",
  "Landmark", "RV Limousine", "Capitol Real Estate", "MSK Real Estate",
  "Binary Wall", "21 Shots",
];

export const HERO_IMAGE = "https://drive.google.com/thumbnail?id=16b2a_vG0ko5xcXTREdrrJKfHxY4JQO9F&sz=w1600";