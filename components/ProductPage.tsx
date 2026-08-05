"use client";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import LavaLamp from "./LavaLamp";

export default function ProductPage() {
  return (
    <section id="products" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12">
      {products.map((product, idx) => (
        <motion.div
          key={product.id}
          id={`product-${product.id}`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className={`scroll-mt-24 border-t border-white/10 py-20 ${
            idx % 2 === 1 ? "lg:flex-row-reverse" : ""
          } flex flex-col gap-12 lg:flex-row lg:items-center`}
        >
          {/* Large visual */}
          <div className="relative flex flex-1 items-center justify-center">
            <div
              className="absolute h-96 w-96 rounded-full blur-3xl"
              style={{ background: product.glowColor }}
            />
            <LavaLamp glow={product.glowColor} accent={product.accentColor} size={320} />
          </div>

          {/* Details */}
          <div className="flex-1">
<span className="text-[0.65rem] tracking-[0.4em] uppercase" style={{ color: product.accentColor }}>
              {product.waterColor} × {product.waxColor}
            </span>
            <h2 className="font-display mt-4 text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
              {product.name}
            </h2>
            <p className="mt-3 text-lg font-light text-[#EDE6D6]/70">{product.tagline}</p>
            <p className="mt-2 text-[0.65rem] font-normal tracking-[0.3em] uppercase text-[#EDE6D6]/40">
              {product.mood}
            </p>

            <p className="mt-8 text-3xl font-medium">KSh {product.price.toLocaleString()}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                className="flex-1 rounded-full bg-white py-4 text-[0.7rem] font-normal tracking-[0.2em] uppercase text-black transition hover:bg-[#EDE6D6]/90"
              >
                Add To Cart
              </button>
              <button
                className="flex-1 rounded-full py-4 text-[0.7rem] font-normal tracking-[0.2em] uppercase text-black transition hover:opacity-90"
                style={{ background: product.accentColor }}
              >
                Buy Now
              </button>
            </div>

            {/* Specs */}
            <div className="mt-10 grid grid-cols-2 gap-4 text-sm">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[10px] tracking-widest uppercase text-[#EDE6D6]/40">
                    {key.replace(/([A-Z])/g, " $1")}
                  </div>
                  <div className="mt-1 text-[#EDE6D6]/80">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
