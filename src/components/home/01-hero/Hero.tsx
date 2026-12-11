"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PhoneCall, Star } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { cn } from "@/lib/utils";

interface StoryScene {
  id: "problem" | "action" | "solution" | "trust";
  num: string;
  durationMs: number;
  imageSrc: string;
  imagePosition: string;
  badgeKey: string;
  badgeFallback: string;
  title1Key: string;
  title1Fallback: string;
  title2Key: string;
  title2Fallback: string;
  descKey: string;
  descFallback: string;
}

const STORY_SCENES: StoryScene[] = [
  {
    id: "problem",
    num: "01",
    durationMs: 4200,
    imageSrc: "/images/hero-story/scene-1-blackout.jpg",
    imagePosition: "object-center",
    badgeKey: "hero.story.s1.badge",
    badgeFallback: "01 • SUDDEN POWER CUT",
    title1Key: "hero.story.s1.title1",
    title1Fallback: "Power Cut at Your Wedding?",
    title2Key: "hero.story.s1.title2",
    title2Fallback: "Don't Let the Lights Go Out.",
    descKey: "hero.story.s1.desc",
    descFallback: "Sudden grid failure or generator breakdown can halt your celebration in seconds.",
  },
  {
    id: "action",
    num: "02",
    durationMs: 4200,
    imageSrc: "/images/hero-story/scene-2-booking.jpg",
    imagePosition: "object-[46%_center] sm:object-center",
    badgeKey: "hero.story.s2.badge",
    badgeFallback: "02 • INSTANT ONLINE BOOKING",
    title1Key: "hero.story.s2.title1",
    title1Fallback: "Book in 30 Seconds",
    title2Key: "hero.story.s2.title2",
    title2Fallback: "Right From Your Phone.",
    descKey: "hero.story.s2.desc",
    descFallback: "Pick your kVA capacity on our website or tap Call Now for instant emergency dispatch.",
  },
  {
    id: "solution",
    num: "03",
    durationMs: 5000,
    imageSrc: "/images/hero-story/scene-3-solution.jpg",
    imagePosition: "object-[58%_center] sm:object-center",
    badgeKey: "hero.story.s3.badge",
    badgeFallback: "03 • 15-MIN RAPID DISPATCH",
    title1Key: "hero.story.s3.title1",
    title1Fallback: "On-Site in 15 Minutes.",
    title2Key: "hero.story.s3.title2",
    title2Fallback: "Power Restored Instantly.",
    descKey: "hero.story.s3.desc",
    descFallback: "Our mobile silent generator truck arrives with cabling & technician to light up your venue.",
  },
  {
    id: "trust",
    num: "04",
    durationMs: 4600,
    imageSrc: "/images/hero-story/scene-4-trust.jpg",
    imagePosition: "object-[50%_20%]",
    badgeKey: "hero.story.s4.badge",
    badgeFallback: "04 • 5-STAR VERIFIED TRUST",
    title1Key: "hero.story.s4.title1",
    title1Fallback: "Celebrations Keep Shining.",
    title2Key: "hero.story.s4.title2",
    title2Fallback: "10,000+ Happy Clients.",
    descKey: "hero.story.s4.desc",
    descFallback: "Trusted by Nashik & Maharashtra families for whisper-quiet, zero-blackout celebrations.",
  },
];

/**
 * Hero Component (Home)
 *
 * ~18-second silent looping hyper-realistic story:
 * 1. Problem: Real wedding guests in sudden blackout with phone flashlights
 * 2. Action: Customer booking on smartphone with animated tap ripple
 * 3. Solution: 15-min orange generator truck arrival & bright golden light restoration
 * 4. Trust: Happy smiling Indian wedding host family + 5-star verified review card
 * Includes 3D depth parallax motion and persistent Book Now / Call Now CTAs.
 */
export function Hero() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  const activeScene = STORY_SCENES[activeIdx] || STORY_SCENES[0];

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % STORY_SCENES.length);
    }, activeScene.durationMs);

    return () => clearTimeout(timer);
  }, [activeIdx, activeScene.durationMs]);

  return (
    <section
      aria-label="Sarvadnya Rapid Power Restoration Story"
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] lg:min-h-[640px] max-h-[920px] flex flex-col justify-end lg:justify-center overflow-hidden bg-[#0D0E10] pt-24 sm:pt-28 pb-10 sm:pb-14 select-none border-b border-white/10"
      style={{ perspective: "1200px" }}
    >
      {/* ========================================================================
          1. PRELOADED 4-SCENE HYPER-REALISTIC STAGE WITH 3D CAMERA MOTION
          ======================================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {STORY_SCENES.map((scene, idx) => {
          const isActive = idx === activeIdx;
          const targetScale = idx % 2 === 0 ? 1.08 : 1.02;
          const initialScale = idx % 2 === 0 ? 1.01 : 1.08;
          const targetX = idx % 2 === 0 ? -10 : 10;
          const initialX = idx % 2 === 0 ? 10 : -10;

          return (
            <motion.div
              key={scene.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? targetScale : initialScale,
                x: isActive ? targetX : initialX,
              }}
              transition={{
                opacity: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: scene.durationMs / 1000 + 0.8, ease: "linear" },
                x: { duration: scene.durationMs / 1000 + 0.8, ease: "linear" },
              }}
              className="absolute inset-0 w-full h-full will-change-[opacity,transform]"
              style={{ zIndex: isActive ? 2 : 1 }}
            >
              <Image
                src={scene.imageSrc}
                alt={t(scene.title1Key, scene.title1Fallback)}
                fill
                priority
                unoptimized
                sizes="100vw"
                className={cn("object-cover", scene.imagePosition)}
              />
            </motion.div>
          );
        })}

        {/* Scene 1: Power-cut blackout flicker effect */}
        <AnimatePresence>
          {activeScene.id === "problem" && (
            <motion.div
              key="blackout-flicker"
              initial={{ opacity: 0.78 }}
              animate={{ opacity: [0.78, 0.2, 0.62, 0.1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="absolute inset-0 z-10 bg-black pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Scene 2: Glowing touch-tap ripple over smartphone Book Now button */}
        <AnimatePresence>
          {activeScene.id === "action" && (
            <motion.div
              key="phone-tap-pulse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="hidden md:flex absolute left-[46%] top-[59%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none items-center justify-center"
            >
              <motion.span
                animate={{ scale: [0.8, 2.2], opacity: [0.85, 0] }}
                transition={{ repeat: Infinity, duration: 1.3, ease: "easeOut" }}
                className="absolute size-12 rounded-full border-2 border-[#FF5500] bg-[#FF5500]/25"
              />
              <span className="size-3.5 rounded-full bg-white shadow-[0_0_16px_rgba(255,85,0,0.95)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scene 3: Bright warm golden light-restored glow when generator turns on */}
        <AnimatePresence>
          {activeScene.id === "solution" && (
            <motion.div
              key="power-restore-flash"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: [0.9, 0.35, 0.14] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute inset-0 z-10 bg-gradient-to-tr from-[#FF7A00]/35 via-[#FFE59E]/45 to-transparent pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Scene 4: Warm celebratory golden aura */}
        <AnimatePresence>
          {activeScene.id === "trust" && (
            <motion.div
              key="trust-golden-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 z-10 bg-radial from-[#FFD27D]/30 via-transparent to-transparent pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Cinematic Gradient Scrims keeping text crisp while subjects stay bright */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-black/82 via-black/42 to-black/10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none"
        />
      </div>

      {/* ========================================================================
          2. FOREGROUND STORY COPY + ALWAYS-BRIGHT BOOK NOW / CALL NOW CTAs
          ======================================================================== */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl lg:max-w-[54%] w-full flex flex-col items-start text-left">
          {/* Smooth cross-slide copy without blanking out to opacity:0 */}
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0.35, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start w-full"
          >
            {/* Monumental Story Headline with Devanagari-Safe Headroom */}
            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[62px] tracking-tight leading-[1.22] sm:leading-[1.18] text-white pt-1 pb-1 drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)] max-w-full">
              <span className="block text-white">
                {t(activeScene.title1Key, activeScene.title1Fallback)}
              </span>
              <span className="block text-[#FF5500] mt-0.5 drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)]">
                {t(activeScene.title2Key, activeScene.title2Fallback)}
              </span>
            </h1>

            {/* Subtle Orange Accent Line */}
            <div className="w-16 h-0.5 bg-[#FF5500] mt-2 mb-2 shadow-[0_0_12px_rgba(255,85,0,0.65)]" />

            {/* Concise Scene Description */}
            <p className="text-xs sm:text-sm lg:text-base text-white/95 leading-relaxed font-sans font-medium max-w-lg drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] min-h-[3.25rem] sm:min-h-[3rem]">
              {t(activeScene.descKey, activeScene.descFallback)}
            </p>
          </motion.div>

          {/* Compact Mobile 5-Star Review Card (Scene 4 on < lg) */}
          <AnimatePresence>
            {activeScene.id === "trust" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden mt-2.5 w-full max-w-md rounded-xl bg-white/95 backdrop-blur-md border border-[#E8E2D9] px-3.5 py-2.5 shadow-lg text-[#1F1F1E]"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-0.5 text-[#FF5500]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF5500]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {t("hero.story.reviewRating", "5.0 ★ Verified Client")}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#2B2927] leading-snug">
                  {t("hero.story.reviewQuote", "\"Power went out mid-sangeet — Sarvadnya's truck reached in 15 mins and saved the night!\"")}
                </p>
                <span className="block text-[10px] font-bold text-[#625D55] mt-1">
                  — {t("hero.story.reviewAuthor", "Deshmukh Family • Nashik")}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Persistent Emergency Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-4 sm:mt-6 w-full">
            <Link
              href="/book"
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#FF5500] hover:bg-[#E04800] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-300 shadow-[0_10px_28px_rgba(255,85,0,0.45)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t("hero.story.bookNow", "Book Now")}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="tel:+916262629944"
              className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-md border border-white/30 hover:border-white/55 shadow-md active:scale-[0.98]"
            >
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-400" />
              </span>
              <PhoneCall className="w-3.5 h-3.5 text-[#FF8547]" />
              <span>{t("hero.story.callNow", "Call Now")}</span>
              <span className="hidden sm:inline font-mono text-xs text-white/90">+91 62626 29944</span>
            </a>
          </div>

          {/* 4-Scene Timeline Video Progress Bar */}
          <div className="flex items-center gap-2 mt-5 sm:mt-6 w-full max-w-sm">
            {STORY_SCENES.map((scene, idx) => {
              const isActive = idx === activeIdx;
              const isPast = idx < activeIdx;

              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Scene ${scene.num}`}
                  className="group flex-1 py-2 cursor-pointer focus:outline-none"
                >
                  <div className="relative h-1 rounded-full overflow-hidden bg-white/25 group-hover:bg-white/40 transition-colors">
                    {isPast && <div className="h-full w-full bg-[#FF5500] rounded-full" />}
                    {isActive && (
                      <motion.div
                        key={`progress-${activeIdx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: scene.durationMs / 1000, ease: "linear" }}
                        className="h-full bg-[#FF5500] rounded-full"
                      />
                    )}
                  </div>
                </button>
              );
            })}
            <span className="font-mono text-[11px] font-bold text-white/90 ml-1.5 shrink-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              0{activeIdx + 1} / 0{STORY_SCENES.length}
            </span>
          </div>
        </div>

        {/* Desktop Floating 5-Star Trust Review Card (Scene 4) */}
        <AnimatePresence>
          {activeScene.id === "trust" && (
            <motion.div
              key="desktop-trust-card"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex flex-col max-w-xs rounded-2xl bg-white/95 backdrop-blur-md border border-[#E8E2D9] p-5 shadow-2xl text-[#1F1F1E]"
            >
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-1 text-[#FF5500]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FF5500]" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  {t("hero.story.reviewRating", "5.0 ★ Verified Client")}
                </span>
              </div>
              <p className="text-xs xl:text-sm font-medium text-[#242220] leading-relaxed">
                {t("hero.story.reviewQuote", "\"Power went out mid-sangeet — Sarvadnya's truck reached in 15 mins and saved the night!\"")}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#EAE4DA] flex items-center justify-between text-[11px] font-bold text-[#625D55]">
                <span>{t("hero.story.reviewAuthor", "Deshmukh Family • Nashik")}</span>
                <span className="text-[#FF5500]">15 Min</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
