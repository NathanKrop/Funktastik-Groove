"use client";
import { Product } from "@/data/products";
import { motion } from "framer-motion";
import LavaLamp from "./LavaLamp";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-shadow duration-500"
    >
      {/* Atmosphere shift on hover */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: product.accentColor }}
      />
      <div
        className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: product.glowColor }}
      />

<div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] tracking-widest uppercase opacity-50">
            {product.waterColor} / {product.waxColor}
          </span>
          <span
            className="rounded-full px-3 py-1 text-xs font-normal"
            style={{ color: product.accentColor, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
          >
            KSh {product.price.toLocaleString()}
          </span>
        </div>

        <h3 className="font-display mt-4 text-3xl font-medium tracking-tight text-[#EDE6D6] transition-all duration-500 group-hover:scale-105 group-hover:text-white">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-light text-[#EDE6D6]/60">{product.tagline}</p>
      </div>

      <div className="relative my-6 flex h-52 items-end justify-center">
        <LavaLamp glow={product.glowColor} accent={product.accentColor} size={150} />
      </div>

      <div className="relative space-y-4">
        <div className="flex flex-wrap gap-2">
          {product.highlights.map((h, i) => (
            <span
              key={i}
              className="rounded bg-white/5 px-2 py-0.5 text-[9px] tracking-wider uppercase text-[#EDE6D6]/60"
            >
              {h}
            </span>
          ))}
        </div>

<a
          href={`#product-${product.id}`}
          className="block w-full rounded-full py-3.5 text-center text-[0.7rem] font-normal tracking-[0.2em] uppercase transition-all duration-300 group-hover:bg-white group-hover:text-black"
          style={{
            border: `1px solid ${product.accentColor}`,
            color: product.accentColor,
          }}
        >
          Shop {product.name}
        </a>
      </div>
    </motion.div>
  );
}
