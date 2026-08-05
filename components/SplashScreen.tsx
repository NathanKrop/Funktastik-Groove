"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ onEnter }: { onEnter: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  const handleEnter = () => {
    setIsVisible(false);
    onEnter();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0B0F14] p-8 text-[#EDE6D6]"
        >
          <div className="pt-8 text-xs tracking-[0.3em] uppercase opacity-60">
            Funktastic Groove — Vol. 01
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="h-32 w-32 rounded-full border border-orange-500/30 border-t-orange-500"
              />
              <motion.div
                animate={{ scale: [1.1, 0.95, 1.1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-20 w-20 rounded-full bg-orange-500/10 blur-xl"
              />
            </div>

            <button
              onClick={handleEnter}
              className="group relative overflow-hidden rounded-full border border-[#EDE6D6]/20 px-8 py-4 text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:border-orange-500 hover:text-orange-500"
            >
              <span className="relative z-10">Enter With Sound</span>
            </button>
          </div>

          <div className="pb-4 text-center text-xs opacity-40">
            Click to initialize ambient experience
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
