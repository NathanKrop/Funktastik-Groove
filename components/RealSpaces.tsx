"use client";
import { motion } from "framer-motion";
import LavaLamp from "./LavaLamp";

const scenes = [
  { label: "Bedroom", accent: "#FF6B3E", height: "h-64" },
  { label: "Living Room", accent: "#0085FF", height: "h-72" },
  { label: "Desk", accent: "#8A2BE2", height: "h-64" },
  { label: "Apartment", accent: "#00FF87", height: "h-80" },
];

export default function RealSpaces() {
  return (
    <section id="real-spaces" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
        >
          Social Proof
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-4xl font-medium leading-tight sm:text-6xl"
        >
          See The Groove IRL.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-lg text-[#EDE6D6]/60"
        >
          See the lava lamps in real bedrooms, living rooms, desks, apartments, creative spaces and night-time
          environments — imagine them in your own space.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {scenes.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex ${s.height} items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent`}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${s.accent}22, transparent 70%)`,
                }}
              />
              <LavaLamp glow={`rgba(255,255,255,0.2)`} accent={s.accent} size={130} />
              <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-[10px] tracking-widest uppercase backdrop-blur">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
