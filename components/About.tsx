"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
<motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
        >
          Our Story
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-4xl font-medium leading-tight sm:text-6xl"
        >
          We Believe Colour Belongs In Everyday Life.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-lg leading-relaxed text-[#EDE6D6]/70"
        >
          Funktastic Groove was created for people who believe their homes should have personality. We curate
          unique décor that helps people create spaces full of colour, character and conversation — making
          self-expression accessible, one piece at a time. Because you don't need a permanent renovation to make
          a space feel like you.
        </motion.p>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
className="mt-12 font-display text-3xl font-light italic text-orange-400"
        >
          Life is too short to live in boring spaces.
        </motion.h3>
      </div>
    </section>
  );
}
