"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import LavaLamp from "./LavaLamp";

const spaces = [
  { label: "Bedroom", accent: "#FF6B3E", glow: "rgba(255,107,62,0.4)" },
  { label: "Living Room", accent: "#0085FF", glow: "rgba(0,133,255,0.4)" },
  { label: "Desk", accent: "#8A2BE2", glow: "rgba(138,43,226,0.4)" },
  { label: "Reading Corner", accent: "#00FF87", glow: "rgba(0,255,135,0.4)" },
];

export default function NotJustALamp() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.6, 1.4]);

  return (
    <section id="not-just-a-lamp" className="relative overflow-hidden py-32 text-center">
      {/* Wax zoom as you scroll */}
      <div ref={ref} className="relative flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
        >
          Liquid Motion Technology
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
        >
          Not Just A Lamp.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-lg text-[#EDE6D6]/70"
        >
          It's movement. It's colour. It's atmosphere. It's a conversation starter. One little object. A whole
          different feeling.
        </motion.p>

        <motion.div style={{ scale }} className="mt-16">
          <LavaLamp glow="rgba(255,126,62,0.6)" accent="#FF6B3E" size={320} />
        </motion.div>

        <p className="mt-10 max-w-lg text-sm text-[#EDE6D6]/60">
          You don't need to renovate your entire home to transform it. Show the lamp in bedrooms, living rooms,
          desks, reading corners and creative spaces.
        </p>
      </div>

      {/* Spaces grid */}
      <div className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-6 px-6 lg:grid-cols-4">
        {spaces.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <LavaLamp glow={s.glow} accent={s.accent} size={100} />
            <span className="text-xs tracking-widest uppercase text-[#EDE6D6]/60">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
