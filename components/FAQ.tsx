"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does a lava lamp work?",
    a: "A heat source at the base warms the wax. As it heats, the wax expands, becomes less dense than the surrounding liquid and rises. At the top it cools, becomes denser and sinks — creating the hypnotic rise-and-fall motion.",
  },
  {
    q: "How long does it take to heat up?",
    a: "Allow 20–30 minutes for the wax to reach full flow. The first warm-up is the longest; subsequent uses are quicker.",
  },
  {
    q: "How long can I leave it on?",
    a: "We recommend running your lamp for up to 8 hours at a time. Switch it off and let it cool before handling or moving it.",
  },
  {
    q: "Does it get hot?",
    a: "Yes. The glass vessel and base become hot during operation (typically 45–60°C). Keep it away from children, pets and flammable surfaces.",
  },
  {
    q: "What plug does it use?",
    a: "All lamps ship with a UK Type G plug — the standard used in Kenya — so they work straight out of the box.",
  },
  {
    q: "How do I care for it?",
    a: "Wipe the glass with a soft, dry cloth. Never shake the lamp, cover it while on, or open the vessel. Use only the supplied bulb and voltage.",
  },
  {
    q: "Do you deliver across Kenya?",
    a: "Yes. We deliver to Nairobi, Mombasa, Kisumu, Nakuru and all major towns across Kenya.",
  },
  {
    q: "How long does delivery take?",
    a: "Nairobi: 1–2 business days. Other regions: 2–5 business days depending on your location.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept M-Pesa, card payments, and bank transfer. M-Pesa is the fastest and most popular option.",
  },
  {
    q: "What is the return/exchange policy?",
    a: "If your lamp arrives damaged or faulty, contact us within 7 days for a free replacement or refund. Exchanges are easy — we're here to make it right.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
        >
          Good To Know
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-4xl font-medium leading-tight sm:text-6xl"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-[#EDE6D6]">{f.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-orange-500 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#EDE6D6]/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
