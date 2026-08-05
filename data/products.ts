export interface Product {
  id: string;
  name: string;
  tagline: string;
  mood: string;
  quote: string;
  waterColor: string;
  waxColor: string;
  price: number;
  glowColor: string;
  accentColor: string;
  highlights: string[];
  specs: {
    dimensions: string;
    weight: string;
    voltage: string;
    plug: string;
    materials: string;
    includes: string;
    care: string;
  };
}

export const products: Product[] = [
  {
    id: "sunset-flow",
    name: "Sunset Flow",
    tagline: "When the day slows down, the vibes turn up.",
    mood: "RELAXING FLOW · WARM GLOW · INSTANT MOOD · STATEMENT PIECE",
    quote: "LIGHT THAT MOVES. PURE FLOW. PURE ENERGY.",
    waterColor: "Clear Water",
    waxColor: "Red Wax",
    price: 4500,
    glowColor: "rgba(255,62,62,0.4)",
    accentColor: "#FF3E3E",
    highlights: ["RELAXING FLOW", "WARM GLOW", "INSTANT MOOD", "STATEMENT PIECE"],
    specs: {
      dimensions: "Ø 12cm × H 38cm",
      weight: "1.2 kg",
      voltage: "220–240V",
      plug: "UK Type G (Kenya standard)",
      materials: "Aluminium base, glass vessel, paraffin wax, tinted liquid",
      includes: "1× lamp, 1× bulb, power cable, care card",
      care: "Allow 20–30 min to heat. Wipe with a soft dry cloth. Do not shake or cover.",
    },
  },
  {
    id: "ocean-groove",
    name: "Ocean Groove",
    tagline: "Calm never looked this good.",
    mood: "SOOTHING FLOW · COOL & CALM · INSTANT MOOD · STATEMENT PIECE",
    quote: "DRIFT INTO THE MOMENT.",
    waterColor: "Clear Water",
    waxColor: "Blue Wax",
    price: 4500,
    glowColor: "rgba(0,133,255,0.4)",
    accentColor: "#0085FF",
    highlights: ["SOOTHING FLOW", "COOL & CALM", "INSTANT MOOD", "STATEMENT PIECE"],
    specs: {
      dimensions: "Ø 12cm × H 38cm",
      weight: "1.2 kg",
      voltage: "220–240V",
      plug: "UK Type G (Kenya standard)",
      materials: "Aluminium base, glass vessel, paraffin wax, tinted liquid",
      includes: "1× lamp, 1× bulb, power cable, care card",
      care: "Allow 20–30 min to heat. Wipe with a soft dry cloth. Do not shake or cover.",
    },
  },
  {
    id: "cosmic-pulse",
    name: "Cosmic Pulse",
    tagline: "For dreamers, creators and night owls.",
    mood: "MESMERIZING FLOW · BOLD & CREATIVE · INSTANT MOOD · STATEMENT PIECE",
    quote: "SPACE AGE ENERGY. MOOD MEETS MOTION.",
    waterColor: "Purple Water",
    waxColor: "Red Wax",
    price: 4800,
    glowColor: "rgba(138,43,226,0.4)",
    accentColor: "#8A2BE2",
    highlights: ["MESMERIZING FLOW", "BOLD & CREATIVE", "INSTANT MOOD", "STATEMENT PIECE"],
    specs: {
      dimensions: "Ø 12cm × H 38cm",
      weight: "1.2 kg",
      voltage: "220–240V",
      plug: "UK Type G (Kenya standard)",
      materials: "Aluminium base, glass vessel, paraffin wax, tinted liquid",
      includes: "1× lamp, 1× bulb, power cable, care card",
      care: "Allow 20–30 min to heat. Wipe with a soft dry cloth. Do not shake or cover.",
    },
  },
  {
    id: "aurora-drift",
    name: "Aurora Drift",
    tagline: "Inspired by nature's most beautiful light show.",
    mood: "SMOOTH FLOW · NATURAL VIBES · INSTANT MOOD · STATEMENT PIECE",
    quote: "FLOW NATURALLY. LET YOUR SPACE BREATHE.",
    waterColor: "Blue Water",
    waxColor: "Green Wax",
    price: 4800,
    glowColor: "rgba(0,255,135,0.4)",
    accentColor: "#00FF87",
    highlights: ["SMOOTH FLOW", "NATURAL VIBES", "INSTANT MOOD", "STATEMENT PIECE"],
    specs: {
      dimensions: "Ø 12cm × H 38cm",
      weight: "1.2 kg",
      voltage: "220–240V",
      plug: "UK Type G (Kenya standard)",
      materials: "Aluminium base, glass vessel, paraffin wax, tinted liquid",
      includes: "1× lamp, 1× bulb, power cable, care card",
      care: "Allow 20–30 min to heat. Wipe with a soft dry cloth. Do not shake or cover.",
    },
  },
];
