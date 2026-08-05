"use client";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function MeetTheGroove() {
  return (
    <section id="meet-the-groove" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
<motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[0.65rem] tracking-[0.5em] uppercase text-[#EDE6D6]/40"
      >
        The First Collection
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-6 text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
      >
        Meet The Groove.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-base font-light text-[#EDE6D6]/55"
      >
        Four colours. Four moods. One whole lot of groove.
      </motion.p>

      <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
