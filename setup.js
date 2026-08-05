const fs = require("fs");
const path = require("path");

const baseDir = process.cwd();

["app", "components", "data", "public/images"].forEach((d) =>
  fs.mkdirSync(path.join(baseDir, d), { recursive: true })
);

fs.writeFileSync(
  path.join(baseDir, "package.json"),
  JSON.stringify(
    {
      name: "funktastic-groove",
      version: "1.0.0",
      private: true,
      scripts: { dev: "next dev", build: "next build", start: "next start" },
      dependencies: {
        next: "^14.2.0",
        react: "^18.3.0",
        "react-dom": "^18.3.0",
        "framer-motion": "^11.0.0",
        "lucide-react": "^0.350.0",
        autoprefixer: "^10.4.0",
        postcss: "^8.4.0",
        tailwindcss: "^3.4.0",
        typescript: "^5.4.0",
        "@types/node": "^20.0.0",
        "@types/react": "^18.2.0",
      },
    },
    null,
    2
  )
);

fs.writeFileSync(
  path.join(baseDir, "tsconfig.json"),
  JSON.stringify(
    {
      compilerOptions: {
        target: "es5",
        lib: ["dom", "dom.iterable", "esnext"],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: "esnext",
        moduleResolution: "bundler",
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: "preserve",
        incremental: true,
        plugins: [{ name: "next" }],
        paths: { "@/*": ["./*"] },
      },
      include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
      exclude: ["node_modules"],
    },
    null,
    2
  )
);

fs.writeFileSync(
  path.join(baseDir, "tailwind.config.js"),
  'module.exports = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: {} }, plugins: [] };'
);

fs.writeFileSync(
  path.join(baseDir, "postcss.config.js"),
  'module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } };'
);

fs.writeFileSync(
  path.join(baseDir, "app/globals.css"),
  '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\nbody { background-color: #0B0F14; color: #EDE6D6; font-family: system-ui, sans-serif; overflow-x: hidden; }'
);

const productsData = `export interface Product {
  id: string;
  name: string;
  tagline: string;
  waterColor: string;
  waxColor: string;
  price: number;
  glowColor: string;
  accentColor: string;
  highlights: string[];
}

export const products: Product[] = [
  { id: "sunset-flow", name: "Sunset Flow", tagline: "When the day slows down, the vibes turn up.", waterColor: "Clear Water", waxColor: "Red Wax", price: 4500, glowColor: "rgba(255,62,62,0.4)", accentColor: "#FF3E3E", highlights: ["RELAXING FLOW", "WARM GLOW", "INSTANT MOOD", "STATEMENT PIECE"] },
  { id: "ocean-groove", name: "Ocean Groove", tagline: "Calm never looked this good.", waterColor: "Clear Water", waxColor: "Blue Wax", price: 4500, glowColor: "rgba(0,133,255,0.4)", accentColor: "#0085FF", highlights: ["SOOTHING FLOW", "COOL & CALM", "INSTANT MOOD", "STATEMENT PIECE"] },
  { id: "cosmic-pulse", name: "Cosmic Pulse", tagline: "For dreamers, creators and night owls.", waterColor: "Purple Water", waxColor: "Red Wax", price: 4800, glowColor: "rgba(138,43,226,0.4)", accentColor: "#8A2BE2", highlights: ["MESMERIZING FLOW", "BOLD & CREATIVE", "INSTANT MOOD", "STATEMENT PIECE"] },
  { id: "aurora-drift", name: "Aurora Drift", tagline: "Inspired by nature light show.", waterColor: "Blue Water", waxColor: "Green Wax", price: 4800, glowColor: "rgba(0,255,135,0.4)", accentColor: "#00FF87", highlights: ["SMOOTH FLOW", "NATURAL VIBES", "INSTANT MOOD", "STATEMENT PIECE"] }
];`;

fs.writeFileSync(path.join(baseDir, "data/products.ts"), productsData);

console.log("Setup complete! package.json successfully created.");
