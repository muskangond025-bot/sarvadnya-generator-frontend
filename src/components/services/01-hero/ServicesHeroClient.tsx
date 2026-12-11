"use client";

import React from "react";
import { motion } from "framer-motion";
import { PhoneCall, ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

/**
 * ServicesHeroClient Component (Clean White Studio Theme)
 *
 * Architectural Light Studio Stage (#FAF8F5 -> #FFFFFF):
 * - Crisp dark charcoal typography (#111315) with #FF5500 brand accent
 * - Monumental full-scale 3D Silent Generator showcase slot on the right/center
 *   that shrinks smoothly on scroll and docks into ServiceVerticals[0]
 * - Zero background photo clutter — subtle soft cyclorama lighting & spec strip
 */
export function ServicesHeroClient() {
  const { t } = useLanguage();

  const scrollToWorkflow = () => {
    const el = document.getElementById("process-workflow") || document.getElementById("applications");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full min-h-[86vh] lg:h-[92vh] lg:min-h-[640px] lg:max-h-[860px] flex items-center overflow-hidden bg-[#FAF8F5] text-[#111315] select-none border-b border-[#E8E2D9] pt-24 sm:pt-28 pb-10 sm:pb-12">
      {/* ========================================================================
          1. CLEAN WHITE STUDIO CYCLORAMA BACKDROP
          ======================================================================== */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft White Studio Key Cyclorama Glow behind the 3D Generator */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 72% at 68% 48%, rgba(255, 255, 255, 0.95) 0%, rgba(250, 248, 245, 0.5) 50%, rgba(242, 237, 228, 0.45) 100%)",
          }}
        />

        {/* Subtle Architectural Studio Grid Floor */}
        <div
          className="absolute inset-x-0 bottom-0 h-[52%] opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(17,19,21,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 45%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 45%, transparent 100%)",
          }}
        />

        {/* Oversized Subtle Architectural Spec Watermark */}
        <div className="hidden lg:flex absolute right-[4%] top-[46%] -translate-y-1/2 items-center justify-center pointer-events-none">
          <span className="font-sans font-black text-[130px] xl:text-[185px] tracking-tighter text-[#111315]/[0.035] leading-none uppercase">
            250 kVA
          </span>
        </div>
      </div>

      {/* ========================================================================
          2. FOREGROUND CONTENT LEFT + MONUMENTAL HERO-SIZED 3D GENERATOR RIGHT
          ======================================================================== */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[60px] my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
          {/* Left Column: Editorial Headline, Narrative & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-3 sm:space-y-4 relative z-20">
            <div className="overflow-hidden pt-2 sm:pt-3 pb-1 px-1">
              <motion.h1
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-5xl lg:text-[48px] xl:text-[58px] font-extrabold text-[#111315] tracking-tight leading-[1.18] sm:leading-[1.12] font-['Poppins',sans-serif] pt-1 pb-1"
              >
                <span className="block text-[#111315]">
                  {t("services.hero.title1", "Uninterrupted Power,")}
                </span>
                <span className="block text-[#FF5500] mt-1 sm:mt-1.5">
                  {t("services.hero.title2", "Engineered for Zero Downtime")}
                </span>
              </motion.h1>
            </div>

            <div className="overflow-hidden pt-1 pb-1 max-w-xl">
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#524E48] text-xs sm:text-base lg:text-[17px] leading-relaxed font-['Outfit',sans-serif] font-normal"
              >
                {t(
                  "services.hero.subtitle",
                  "From continuous industrial manufacturing and critical healthcare facilities to grand weddings and high-profile festivals, Sarvadnya delivers 24/7 turnkey silent generator rentals, fuel logistics, and rapid 60-minute emergency dispatch across Nashik and Maharashtra."
                )}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3"
            >
              <a
                href="tel:+916262629944"
                className="px-6 sm:px-7 py-3.5 bg-[#FF5500] hover:bg-[#E04400] text-white font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-98 flex items-center gap-2.5 shadow-lg shadow-[#FF5500]/25 text-xs sm:text-sm uppercase tracking-wider cursor-pointer group/btn"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>{t("services.hero.directDispatch", "Direct Dispatch: +91 62626 29944")}</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-300 shrink-0" />
              </a>

              <button
                type="button"
                onClick={scrollToWorkflow}
                className="px-5 sm:px-6 py-3.5 bg-white hover:bg-[#111315] text-[#111315] hover:text-white font-bold rounded-xl border border-[#E8E2D9] hover:border-[#111315] shadow-xs transition-all flex items-center gap-2 text-xs sm:text-sm uppercase tracking-wider cursor-pointer group/btn"
              >
                <span>View Rental Process</span>
                <ChevronDown className="w-4 h-4 text-[#FF5500] group-hover/btn:text-white group-hover/btn:translate-y-0.5 transition-all" />
              </button>
            </motion.div>

            {/* Architectural Spec Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 sm:pt-5 mt-2 border-t border-[#E8E2D9] w-full max-w-md"
            >
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[#111315] font-['Poppins',sans-serif]">
                  &lt; 60m
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#736B5E] font-semibold">
                  {t("services.hero.stat1.label", "Emergency Reach")}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[#FF5500] font-['Poppins',sans-serif]">
                  250 kVA
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#736B5E] font-semibold">
                  {t("services.hero.stat2.label", "Silent Flagship")}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[#111315] font-['Poppins',sans-serif]">
                  24/7
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[#736B5E] font-semibold">
                  {t("services.hero.stat3.label", "Uptime SLA")}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Monumental Hero-Sized 3D Generator Showcase Stage */}
          <div className="lg:col-span-7 flex items-center justify-center relative">
            <div
              data-services-3d="hero-slot"
              className="relative w-[92vw] max-w-[440px] sm:max-w-[580px] lg:max-w-[700px] xl:max-w-[820px] aspect-[760/540] flex items-center justify-center pointer-events-none"
            >
              {/* Soft White Studio Highlight Halo behind the Generator */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-white/80 blur-[65px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
