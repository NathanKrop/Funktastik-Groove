"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const catalogueImages = [
  "/img/photo_1_2026-12-22_15-46-27.jpg",
  "/img/photo_2_2026-12-22_15-46-27.jpg",
  "/img/photo_3_2026-12-22_15-46-27.jpg",
  "/img/photo_4_2026-12-22_15-46-27.jpg",
  "/img/photo_5_2026-12-22_15-46-27.jpg",
  "/img/photo_6_2026-12-22_15-46-27.jpg",
  "/img/photo_7_2026-12-22_15-46-27.jpg",
  "/img/photo_8_2026-12-22_15-46-27.jpg",
  "/img/photo_9_2026-12-22_15-46-27.jpg",
  "/img/photo_10_2026-12-22_15-46-27.jpg",
  "/img/photo_11_2026-12-22_15-46-27.jpg",
  "/img/photo_12_2026-12-22_15-46-27.jpg",
  "/img/photo_13_2026-12-22_15-46-27.jpg",
  "/img/photo_14_2026-12-22_15-46-27.jpg",
];

export default function Catalogue() {
  return (
    <section id="catalogue" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
      >
        The Catalogue
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-6 text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
      >
        Choose Your Groove.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-6 max-w-2xl text-base font-light text-[#EDE6D6]/55"
      >
        Explore the full collection.
      </motion.p>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {catalogueImages.map((src, index) => (
          <motion.figure
            key={src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (index % 4) * 0.08 }}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={src}
                alt={`Funktastic Groove catalogue image ${index + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-4 py-3 text-[0.65rem] tracking-[0.22em] uppercase text-[#EDE6D6]/50">
              Catalogue {String(index + 1).padStart(2, "0")}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
