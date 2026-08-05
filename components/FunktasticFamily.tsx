"use client";
import { motion } from "framer-motion";
import LavaLamp from "./LavaLamp";

const personas = ["The Colourful Ones", "The Creative Ones", "The Hosts", "The Collectors"];

export default function FunktasticFamily() {
  return (
    <section className="border-t border-white/10 px-6 py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
className="text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
      >
        Welcome To The Funktastic Family.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-6 max-w-xl text-lg text-[#EDE6D6]/70"
      >
        For the colourful ones. The creative ones. The hosts. The collectors. The people who refuse to live in
        boring spaces.
      </motion.p>

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-6 lg:grid-cols-4">
        {personas.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <LavaLamp glow="rgba(255,107,62,0.35)" accent={i % 2 === 0 ? "#FF6B3E" : "#0085FF"} size={80} />
            <span className="text-xs tracking-widest uppercase text-[#EDE6D6]/70">{p}</span>
          </motion.div>
        ))}
      </div>

      <motion.a
        href="#contact"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
className="group mt-14 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xs font-medium tracking-[0.25em] uppercase text-black transition hover:bg-[#EDE6D6]/90"
      >
        Show Us Your Space
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </motion.a>
    </section>
  );
}
