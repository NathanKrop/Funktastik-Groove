"use client";
import { motion } from "framer-motion";
import LavaLamp from "./LavaLamp";

export default function FinalCTA() {
  return (
    <section id="shop" className="relative overflow-hidden border-t border-white/10 px-6 py-28 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center">
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <LavaLamp glow="rgba(255,107,62,0.5)" accent="#FF6B3E" size={260} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
className="mt-8 text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
        >
          Ready To Get Into The Groove?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-lg text-[#EDE6D6]/70"
        >
          Give your space a little personality.
        </motion.p>

        <motion.a
          href="#meet-the-groove"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
className="group mt-10 inline-flex items-center gap-3 rounded-full bg-orange-500 px-10 py-4 text-xs font-medium tracking-[0.25em] uppercase text-black transition hover:bg-orange-400"
        >
          Shop The Lava Lamps
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </motion.a>
      </div>
    </section>
  );
}
