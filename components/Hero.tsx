"use client";
import { motion } from "framer-motion";
import LavaLamp from "./LavaLamp";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/8 blur-3xl" />
        <div className="absolute right-1/5 bottom-1/4 h-80 w-80 rounded-full bg-purple-500/6 blur-3xl" />
      </div>

      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/50"
      >
        Handcrafted Ambient Motion
      </motion.span>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="mt-8"
      >
        <LavaLamp glow="rgba(255,126,62,0.45)" accent="#FF6B3E" size={260} />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-10 max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
      >
        Life is too short to live in{" "}
        <em className="font-light italic text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-purple-400 to-blue-400">
          boring spaces.
        </em>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="mx-auto mt-8 max-w-md text-sm font-light tracking-wide text-[#EDE6D6]/60"
      >
        Colourful objects for spaces with personality.
      </motion.p>

      <motion.a
        href="#meet-the-groove"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="group mt-12 inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 text-xs font-medium tracking-[0.25em] uppercase text-[#EDE6D6] transition-all duration-300 hover:border-orange-500/60 hover:bg-orange-500/10 hover:text-orange-400"
      >
        Shop The Lava Lamps
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </motion.a>
    </section>
  );
}
