"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

/**
 * BlogHero Component
 *
 * Interactive "Switched On" Scrollytelling Hero:
 * - Long sticky scroll stage (270dvh runway + 100dvh sticky viewport)
 * - Photorealistic hanging Edison A60 tungsten filament bulb on emerald-teal studio wall
 * - 3-phase scroll-driven ignition: dark unlit standby -> tungsten filament core ignites ->
 *   full emerald-teal & amber studio bloom reveals smoothly as you scroll
 * - 3-beat typography choreography matching Switched On:
 *   Beat 1 (0-13%): Centered editorial headline + excerpt + CTA dissolve on scroll
 *   Beat 2 (13-48%): Left insight hook fades in (slides horizontally on mobile)
 *   Beat 3 (36-100%): Right sequential stats & Featured Guide CTA illuminate
 * - Top fixed mix-blend-difference scroll progress bar
 */
export function BlogHero() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const [introClickable, setIntroClickable] = useState(true);
  const [rightCtaClickable, setRightCtaClickable] = useState(false);

  const featuredPost = {
    slug: "choosing-right-generator-wedding",
    title: "The Ultimate Guide to Choosing the Right Generator for Your Wedding",
    excerpt:
      "Don't let power outages dim your big day. Learn how to calculate your kVA needs, manage acoustic levels, and ensure seamless entertainment.",
    bulbImage: "/images/blog/edison-bulb-hero.jpg",
  };

  // Global page progress for the top mix-blend-difference indicator
  const { scrollYProgress: pageProgress } = useScroll();

  // Section-local scroll progress through the 270dvh runway
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    restDelta: 0.0005,
  });

  // Pixel-locked camera push as light turns on
  const bulbScale = useTransform(smoothProgress, [0, 1], [1.07, 1.0]);

  // Phase 1 ignition: filament core lights up first inside the unlit glass
  const filamentGlowOpacity = useTransform(smoothProgress, [0.02, 0.28, 0.72], [0.06, 0.92, 1]);
  // Phase 2 full room bloom: emerald-teal & golden light floods across the frame
  const litSceneOpacity = useTransform(smoothProgress, [0.12, 0.45, 0.85], [0, 0.72, 1]);
  // Warm optical screen-blend aura around the filament at high scroll
  const bloomAuraOpacity = useTransform(smoothProgress, [0.3, 0.85, 1], [0, 0.45, 0.55]);

  // Beat 1: Centered hero intro fades out shortly after user begins scrolling
  const introOpacity = useTransform(smoothProgress, [0, 0.04, 0.13], [1, 1, 0]);
  const introY = useTransform(smoothProgress, [0, 0.13], [0, -32]);

  // Beat 2: Left callout (desktop fade-in, mobile horizontal slide in & out)
  const leftDesktopOpacity = useTransform(smoothProgress, [0.13, 0.24, 0.9, 1], [0, 1, 1, 0.92]);
  const leftDesktopY = useTransform(smoothProgress, [0.13, 0.24], [26, 0]);
  const leftMobileX = useTransform(
    smoothProgress,
    [0.14, 0.23, 0.39, 0.47],
    ["-110%", "0%", "0%", "-110%"]
  );
  const leftMobileOpacity = useTransform(smoothProgress, [0.14, 0.21, 0.4, 0.47], [0, 1, 1, 0]);

  // Beat 3: Right sequential stat callouts + final CTA
  const stat1DesktopOpacity = useTransform(smoothProgress, [0.36, 0.48], [0, 1]);
  const stat1DesktopY = useTransform(smoothProgress, [0.36, 0.48], [24, 0]);
  const stat1MobileX = useTransform(
    smoothProgress,
    [0.44, 0.52, 0.66, 0.74],
    ["110%", "0%", "0%", "110%"]
  );
  const stat1MobileOpacity = useTransform(smoothProgress, [0.44, 0.51, 0.67, 0.74], [0, 1, 1, 0]);

  const stat2DesktopOpacity = useTransform(smoothProgress, [0.58, 0.7], [0, 1]);
  const stat2DesktopY = useTransform(smoothProgress, [0.58, 0.7], [24, 0]);
  const stat2MobileX = useTransform(smoothProgress, [0.71, 0.79, 1], ["-110%", "0%", "0%"]);
  const stat2MobileOpacity = useTransform(smoothProgress, [0.71, 0.78, 1], [0, 1, 1]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextIntro = latest < 0.09;
    setIntroClickable((prev) => (prev === nextIntro ? prev : nextIntro));
    const nextRightCta = latest >= 0.58;
    setRightCtaClickable((prev) => (prev === nextRightCta ? prev : nextRightCta));
  });

  return (
    <>
      {/* Signature Top Scroll Progress Line (mix-blend-difference) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: pageProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-white mix-blend-difference z-50 pointer-events-none"
      />

      {/* Scroll Runway Container (must NOT use overflow-hidden so sticky works) */}
      <section
        ref={heroRef}
        aria-label={t("blog.hero.title", featuredPost.title)}
        className="relative w-full h-[270dvh] min-h-[1750px] bg-[#071613] border-b border-white/10 select-none"
      >
        {/* Sticky 100dvh Stage */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#071613]">
          {/* Shared Camera Transform Wrapper keeping Off & On Layers Pixel-Locked */}
          <motion.div
            style={{ scale: bulbScale }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            {/* Layer A: Dim Unlit Standby Bulb State (0% Scroll) */}
            <Image
              src={featuredPost.bulbImage}
              alt={t("blog.hero.title", featuredPost.title)}
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center brightness-[0.18] saturate-[0.22] contrast-[1.15]"
            />

            {/* Layer B: Tungsten Filament Core Ignition First (Masked to Center Glass Coil) */}
            <motion.div
              style={{
                opacity: filamentGlowOpacity,
                WebkitMaskImage:
                  "radial-gradient(ellipse 14% 22% at 50% 65%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
                maskImage:
                  "radial-gradient(ellipse 14% 22% at 50% 65%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
              }}
              className="absolute inset-0 will-change-[opacity]"
            >
              <Image
                src={featuredPost.bulbImage}
                alt=""
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-center brightness-[1.12] saturate-[1.15]"
              />
            </motion.div>

            {/* Layer C: Full Switched-On Lit Studio Bulb & Emerald-Teal Wall Illumination */}
            <motion.div
              style={{ opacity: litSceneOpacity }}
              className="absolute inset-0 will-change-[opacity]"
            >
              <Image
                src={featuredPost.bulbImage}
                alt=""
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-center contrast-[1.03]"
              />
            </motion.div>

            {/* Layer D: Warm Golden Filament Halo Bloom */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: bloomAuraOpacity,
                background:
                  "radial-gradient(circle at 50% 65%, rgba(255, 212, 130, 0.45) 0%, rgba(255, 118, 28, 0.22) 22%, transparent 56%)",
              }}
              className="absolute inset-0 mix-blend-screen pointer-events-none"
            />
          </motion.div>

          {/* Subtle Emerald-Teal Vignette Framing */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[2] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 75% 70% at 50% 50%, transparent 0%, transparent 38%, rgba(7, 26, 22, 0.28) 64%, rgba(6, 18, 15, 0.68) 100%)",
            }}
          />

          {/* Beat 1: Centered Hero Intro (Fades out on scroll) */}
          <motion.div
            style={{ opacity: introOpacity, y: introY }}
            className={`relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 pt-16 text-center flex flex-col items-center ${
              introClickable ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Soft radial glow backdrop behind centered typography */}
            <div
              aria-hidden="true"
              className="absolute -inset-10 sm:-inset-16 -z-10 pointer-events-none blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 55% 48% at 50% 50%, rgba(10, 32, 26, 0.72) 0%, rgba(10, 32, 26, 0.3) 55%, transparent 90%)",
              }}
            />

            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#FF8547] mb-3 sm:mb-4 font-['Poppins',sans-serif]">
              {t("blog.hero.kicker", "POWER INSIGHTS · REAL EVENT & INDUSTRIAL GUIDES")}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-[64px] font-extrabold text-white leading-[1.18] sm:leading-[1.1] tracking-tight font-['Poppins',sans-serif] pt-1 pb-1 [text-shadow:0_4px_28px_rgba(0,0,0,0.85)] text-balance">
              {t("blog.hero.title", featuredPost.title)}
            </h1>

            <p className="mt-4 text-xs sm:text-base lg:text-lg text-[#E3E8E5] font-['Outfit',sans-serif] leading-relaxed max-w-2xl [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
              {t("blog.hero.excerpt", featuredPost.excerpt)}
            </p>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#FF5500] hover:bg-[#E04800] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full transition-all duration-300 shadow-[0_12px_32px_rgba(255,85,0,0.42)] hover:scale-[1.03] active:scale-[0.98] group/btn"
              >
                <span>{t("blog.hero.cta", "Read Full Guide")}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Bottom Scroll Cue (Fades out on scroll) */}
          <motion.div
            style={{ opacity: introOpacity }}
            className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/75 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.28em]">
              {t("blog.hero.scrollCue", "SCROLL")}
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 text-[#FF5500]" />
            </motion.div>
          </motion.div>

          {/* ========================================================== */}
          {/* DESKTOP SCROLL CALLOUTS (Left & Right of Central Bulb)     */}
          {/* ========================================================== */}

          {/* Left Callout Block */}
          <motion.div
            style={{ opacity: leftDesktopOpacity, y: leftDesktopY }}
            className="hidden md:block absolute left-[4vw] top-1/2 -translate-y-1/2 z-10 w-[clamp(240px,25vw,380px)] p-6 rounded-2xl bg-[#071A16]/60 border border-white/10 pointer-events-none"
          >
            <h2 className="text-2xl lg:text-3xl font-extrabold text-[#FF6B24] leading-tight font-['Poppins',sans-serif] pt-0.5 pb-0.5">
              {t("blog.hero.leftHook", "Light is never just light.")}
            </h2>
            <p className="mt-3 text-sm lg:text-base text-[#EAEFEF] font-['Outfit',sans-serif] leading-relaxed">
              {t(
                "blog.hero.leftDesc",
                "Behind every bright mandap, stage, and factory floor stands one reliable silent generator sizing every single watt."
              )}
            </p>
          </motion.div>

          {/* Right Callout Stack (Sequential Stats + Featured Guide CTA) */}
          <div className="hidden md:flex flex-col gap-6 absolute right-[4vw] top-1/2 -translate-y-1/2 z-10 w-[clamp(250px,26vw,400px)]">
            <motion.div
              style={{ opacity: stat1DesktopOpacity, y: stat1DesktopY }}
              className="p-5 rounded-2xl bg-[#071A16]/60 border border-white/10 pointer-events-none"
            >
              <div className="text-3xl lg:text-4xl font-extrabold text-white font-['Poppins',sans-serif] tracking-tight">
                {t("blog.hero.stat1Value", "< 75 dBA")}
              </div>
              <p className="mt-1.5 text-sm text-[#DDE4E0] font-['Outfit',sans-serif] leading-relaxed">
                {t(
                  "blog.hero.stat1Desc",
                  "CPCB-II acoustic canopy silence so your wedding music shines uninterrupted."
                )}
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: stat2DesktopOpacity, y: stat2DesktopY }}
              className={`p-5 rounded-2xl bg-[#071A16]/70 border border-white/15 shadow-2xl ${
                rightCtaClickable ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="text-3xl lg:text-4xl font-extrabold text-[#FF5500] font-['Poppins',sans-serif] tracking-tight">
                {t("blog.hero.stat2Value", "5 – 250 kVA")}
              </div>
              <p className="mt-1.5 text-sm text-[#EAEFEF] font-['Outfit',sans-serif] leading-relaxed">
                {t(
                  "blog.hero.stat2Desc",
                  "Smart load sizing formulas covered inside our complete Nashik field guides."
                )}
              </p>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#111315] hover:bg-[#FF5500] hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-lg group/cta"
              >
                <span>{t("blog.hero.cta", "Read Full Guide")}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF5500] group-hover/cta:text-white group-hover/cta:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          </div>

          {/* ========================================================== */}
          {/* MOBILE SCROLL CALLOUTS (Horizontal Slide In / Out)         */}
          {/* ========================================================== */}

          {/* Mobile Left Slide Card */}
          <motion.div
            style={{ x: leftMobileX, opacity: leftMobileOpacity }}
            className="md:hidden absolute left-4 right-4 bottom-12 z-10 p-5 rounded-2xl bg-[#071A16]/80 border border-white/15 pointer-events-none"
          >
            <h2 className="text-xl font-extrabold text-[#FF6B24] leading-snug font-['Poppins',sans-serif]">
              {t("blog.hero.leftHook", "Light is never just light.")}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#EAEFEF] font-['Outfit',sans-serif] leading-relaxed">
              {t(
                "blog.hero.leftDesc",
                "Behind every bright mandap, stage, and factory floor stands one reliable silent generator sizing every single watt."
              )}
            </p>
          </motion.div>

          {/* Mobile Stat 1 Slide Card */}
          <motion.div
            style={{ x: stat1MobileX, opacity: stat1MobileOpacity }}
            className="md:hidden absolute left-4 right-4 bottom-12 z-10 p-5 rounded-2xl bg-[#071A16]/80 border border-white/15 pointer-events-none"
          >
            <div className="text-2xl font-extrabold text-white font-['Poppins',sans-serif]">
              {t("blog.hero.stat1Value", "< 75 dBA")}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#DDE4E0] font-['Outfit',sans-serif] leading-relaxed">
              {t(
                "blog.hero.stat1Desc",
                "CPCB-II acoustic canopy silence so your wedding music shines uninterrupted."
              )}
            </p>
          </motion.div>

          {/* Mobile Stat 2 + CTA Slide Card */}
          <motion.div
            style={{ x: stat2MobileX, opacity: stat2MobileOpacity }}
            className={`md:hidden absolute left-4 right-4 bottom-10 z-10 p-5 rounded-2xl bg-[#071A16]/85 border border-[#FF5500]/35 shadow-2xl ${
              rightCtaClickable ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <div className="text-2xl font-extrabold text-[#FF5500] font-['Poppins',sans-serif]">
              {t("blog.hero.stat2Value", "5 – 250 kVA")}
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#EAEFEF] font-['Outfit',sans-serif] leading-relaxed">
              {t(
                "blog.hero.stat2Desc",
                "Smart load sizing formulas covered inside our complete Nashik field guides."
              )}
            </p>
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="mt-3.5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF5500] hover:bg-[#E04800] text-white font-bold text-xs uppercase tracking-wider rounded-full transition-colors"
            >
              <span>{t("blog.hero.cta", "Read Full Guide")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
