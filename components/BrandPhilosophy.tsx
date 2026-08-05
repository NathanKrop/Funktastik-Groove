"use client";
import { motion } from "framer-motion";

const statements = [
  "COLOUR BELONGS IN EVERYDAY LIFE.",
  "YOUR HOME SHOULD HAVE PERSONALITY.",
  "YOU DON'T NEED TO RENOVATE TO TRANSFORM A SPACE.",
  "YOUR DÉCOR SHOULD START CONVERSATIONS.",
  "LIFE IS TOO SHORT TO LIVE IN BORING SPACES.",
];

export default function BrandPhilosophy() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 px-6 py-28">
      {/* Subtle lava glow behind text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            borderRadius: ["40% 60% 60% 40% / 60% 40% 60% 40%", "60% 40% 40% 60% / 40% 60% 40% 60%"],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="h-[28rem] w-[28rem] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #FF6B3E 0%, #8A2BE2 60%, transparent 100%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        {statements.map((s, i) => (
          <motion.h2
            key={s}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
className="py-3 text-3xl font-medium leading-tight tracking-tight text-[#EDE6D6]/90 sm:text-5xl"
          >
            {s}
          </motion.h2>
        ))}
      </div>
    </section>
  );
}
