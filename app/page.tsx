"use client";
import { useState } from "react";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MeetTheGroove from "@/components/MeetTheGroove";
import Catalogue from "@/components/Catalogue";
import ProductPage from "@/components/ProductPage";
import NotJustALamp from "@/components/NotJustALamp";
import About from "@/components/About";
import BrandPhilosophy from "@/components/BrandPhilosophy";
import FunktasticFamily from "@/components/FunktasticFamily";
import RealSpaces from "@/components/RealSpaces";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { contact, getWhatsAppUrl } from "@/data/contact";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <main className="min-h-screen bg-[#0B0F14] text-[#EDE6D6]">
      {!hasEntered && <SplashScreen onEnter={() => setHasEntered(true)} />}

      <Navbar />

      <Hero />
      <MeetTheGroove />
      <Catalogue />
      <ProductPage />
      <NotJustALamp />
      <About />
      <BrandPhilosophy />
      <FunktasticFamily />
      <RealSpaces />
      <FAQ />
      <FinalCTA />

      {/* Contact / footer */}
      <footer id="contact" className="scroll-mt-20 border-t border-white/5 px-6 py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <div className="font-display text-xl font-medium tracking-[0.15em] text-orange-400">
              Funktastic Groove
            </div>
            <p className="mt-3 max-w-xs text-xs font-light text-[#EDE6D6]/50">
              Colourful objects for spaces with personality. Delivered across Kenya.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-xs text-[#EDE6D6]/60">
            <span className="text-[0.65rem] font-normal tracking-[0.3em] uppercase text-[#EDE6D6]/40">
              Contact
            </span>
            <a href={`mailto:${contact.email}`} className="font-light transition hover:text-orange-400">
              {contact.email}
            </a>
            <a href={`tel:+254${contact.phone.slice(1)}`} className="font-light transition hover:text-orange-400">
              {contact.phone}
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="font-light text-green-400 transition hover:text-green-300">
              Chat on WhatsApp
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer" className="font-light transition hover:text-orange-400">
              Instagram
            </a>
            <a href={contact.tiktok} target="_blank" rel="noreferrer" className="font-light transition hover:text-orange-400">
              TikTok
            </a>
            <span className="font-light">Nairobi, Kenya</span>
          </div>

          <div className="text-[0.7rem] font-light tracking-wide text-[#EDE6D6]/40">
            © 2026 Funktastic Groove. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
