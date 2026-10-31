"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/data/contact";
import LavaLamp from "./LavaLamp";

export default function ProductPage() {
  return (
    <section id="products" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-12">
      <div className="border-t border-white/10 py-16">
        <div className="mb-8">
          <p className="text-[0.65rem] tracking-[0.4em] uppercase text-[#EDE6D6]/40">
            The real-life groove
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium sm:text-5xl">
            See them glow.
          </h2>
          <p className="mt-3 text-lg text-[#EDE6D6]/75">
            Cost: <span className="font-medium text-orange-400">KSh 3,500/=</span>
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/photo_2026-10-31_15-15-51.jpg"
                alt="Two glowing Funktastic Groove lava lamps in blue and pink"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
            <figcaption className="px-5 py-4 text-sm text-[#EDE6D6]/70">
              A closer look at the lamps and their colourful glow.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="aspect-[4/3]">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/photo_2026-10-31_15-15-51.jpg"
                className="h-full w-full object-contain"
                aria-label="Funktastic Groove lava lamp product video"
              >
                <source src="/images/video_2026-10-31_15-18-48.mp4" type="video/mp4" />
                Your browser does not support embedded videos.
              </video>
            </div>
            <figcaption className="px-5 py-4 text-sm text-[#EDE6D6]/70">
              Watch the lava lamps in motion.
            </figcaption>
          </figure>
        </div>
      </div>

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

            <div className="mt-8">
              <a
                href={getWhatsAppUrl(
                  `Hi! I'm interested in the ${product.name} lava lamp (KSh ${product.price.toLocaleString()}).`,
                )}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center rounded-full py-4 text-[0.7rem] font-normal tracking-[0.2em] uppercase text-black transition hover:opacity-90"
                style={{ background: product.accentColor }}
              >
                Order on WhatsApp
              </a>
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
