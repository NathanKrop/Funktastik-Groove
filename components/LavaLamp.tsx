"use client";
import { motion } from "framer-motion";

type LavaLampProps = {
  glow: string;
  accent: string;
  size?: number;
  className?: string;
};

/**
 * Animated lava lamp visual built with CSS + Framer Motion.
 * Used as a placeholder until real product photography/video is supplied.
 */
export default function LavaLamp({ glow, accent, size = 260, className = "" }: LavaLampProps) {
  const waxColors = [accent, "rgba(255,255,255,0.18)", accent];

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size * 1.5 }}
    >
      {/* Ambient glow */}
      <div
        className="absolute rounded-full blur-3xl"
        style={{ width: size * 1.2, height: size * 1.2, background: glow }}
      />

      {/* Lamp base */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 h-8 w-24 rounded-full"
        style={{ background: "linear-gradient(180deg,#3a3a3a,#1a1a1a)", boxShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
      />

      {/* Lamp glass */}
      <div
        className="relative absolute overflow-hidden rounded-[50%_50%_50%_50%/60%_60%_40%_40%]"
        style={{
          width: size * 0.55,
          height: size * 1.05,
          background: "linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.4)",
        }}
      >
        {/* Wax blobs */}
        {waxColors.map((c, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${c}, ${accent})`,
              filter: "blur(2px)",
              left: `${20 + i * 22}%`,
              width: size * 0.22,
              height: size * 0.22,
            }}
            animate={{
              y: [size * 0.5, size * 0.05, size * 0.5],
              scale: [1, 1.35, 1],
              x: [0, i % 2 === 0 ? 14 : -14, 0],
            }}
            transition={{
              y: { duration: 9 + i * 2, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 7 + i, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 11 + i, repeat: Infinity, ease: "easeInOut" },
            }}
          />
        ))}
      </div>
    </div>
  );
}
