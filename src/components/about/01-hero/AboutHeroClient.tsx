"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  Gauge,
  Clock,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  shade: string;
  alpha: number;
}

/**
 * AboutHeroClient Component
 *
 * Interactive Road Arrival Scrollytelling Hero:
 * - Anchors the road photograph lower (object-[50%_88%]) so the wide asphalt road dominates the stage
 * - As the user scrolls through the sticky runway, the JCB generator descends onto the foreground road
 * - Ground contact shadow anchors the skid realistically on the asphalt
 * - Real-time <canvas> dust particle simulation kicks up warm sunlit road dust from beneath the skid
 */
export function AboutHeroClient() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const dustCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<DustParticle[]>([]);
  const lastProgressRef = useRef(0);
  const progressRef = useRef(0);
  const canvasSizeRef = useRef({ w: 1200, h: 700, dpr: 1 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 20,
    mass: 1.05,
    restDelta: 0.0004,
  });

  // Subtle forward highway perspective zoom as you scroll
  const roadScale = useTransform(smoothProgress, [0, 1], [1.0, 1.07]);

  // JCB generator drives down the road into foreground (0.08 -> 0.65) with slight touchdown settle
  const genOpacity = useTransform(smoothProgress, [0.06, 0.24, 0.9, 1], [0, 1, 1, 1]);
  const genScale = useTransform(smoothProgress, [0.06, 0.56, 0.7, 1], [0.26, 1.02, 1.0, 1.0]);
  const genY = useTransform(smoothProgress, [0.06, 0.52, 0.62, 0.72, 1], [-125, 0, 5, 0, 0]);

  // Ground contact shadow widens cleanly beneath the skid as it lands
  const shadowOpacity = useTransform(smoothProgress, [0.16, 0.54], [0, 0.8]);
  const shadowScaleX = useTransform(smoothProgress, [0.16, 0.58], [0.35, 1]);

  // Subtle scroll hint fades away once generator starts arriving
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);

  const spawnDustBurst = (count: number, intensity = 1) => {
    const { w, h } = canvasSizeRef.current;
    const isDesktop = w >= 1024;
    const isTablet = w >= 640 && w < 1024;
    const genWidth = isDesktop ? 410 : isTablet ? 330 : 250;
    // Generator sits centered near bottom-[15%] above metrics ribbon
    const groundY = h * (isDesktop ? 0.84 : isTablet ? 0.83 : 0.78);
    const centerX = w * 0.5;
    const shades = ["#EADAC0", "#D7C19E", "#BFA782", "#A99272"];

    for (let i = 0; i < count; i++) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const spreadX = (Math.random() * 0.48 + 0.04) * genWidth * side;
      const speedX = side * (0.7 + Math.random() * 2.4) * intensity;
      const speedY = -(0.25 + Math.random() * 1.15) * intensity;
      const baseR = (10 + Math.random() * 18) * (isDesktop ? 1.15 : 0.85);

      particlesRef.current.push({
        x: centerX + spreadX,
        y: groundY + (Math.random() - 0.5) * 10,
        vx: speedX,
        vy: speedY,
        radius: baseR,
        maxRadius: baseR * (1.8 + Math.random() * 1.4),
        life: 0,
        maxLife: 45 + Math.random() * 45,
        shade: shades[Math.floor(Math.random() * shades.length)],
        alpha: (0.24 + Math.random() * 0.24) * Math.min(intensity, 1.3),
      });
    }

    if (particlesRef.current.length > 140) {
      particlesRef.current.splice(0, particlesRef.current.length - 140);
    }
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const delta = Math.abs(latest - lastProgressRef.current);
    progressRef.current = latest;

    // Kick up dust puffs while generator settles onto the asphalt road (0.28..0.82)
    if (latest > 0.26 && latest < 0.88 && delta > 0.002) {
      const burstCount = Math.min(8, Math.max(2, Math.round(delta * 260)));
      spawnDustBurst(burstCount, 0.9 + Math.min(delta * 25, 0.6));
    }

    // Extra touchdown puff right around landing threshold
    if (lastProgressRef.current <= 0.5 && latest > 0.5) {
      spawnDustBurst(20, 1.25);
    }

    lastProgressRef.current = latest;
  });

  useEffect(() => {
    const canvas = dustCanvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvasSizeRef.current = { w, h, dpr };
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tickCount = 0;

    const tick = () => {
      tickCount++;
      const { w, h, dpr } = canvasSizeRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Gentle subtle wisps drifting beneath the skid once parked on the road
        if (progressRef.current > 0.45 && tickCount % 18 === 0 && particlesRef.current.length < 36) {
          spawnDustBurst(1, 0.55);
        }

        const alive: DustParticle[] = [];
        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;

          const t = p.life / p.maxLife;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.97;
          p.vy *= 0.985;
          p.radius = p.radius + (p.maxRadius - p.radius) * 0.04;

          const fade = Math.sin(Math.min(t * 4, 1) * (Math.PI / 2)) * Math.pow(1 - t, 1.45);
          const curAlpha = p.alpha * fade;

          if (curAlpha > 0.006) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, p.shade);
            grad.addColorStop(0.55, p.shade);
            grad.addColorStop(1, "rgba(218, 198, 165, 0)");

            ctx.save();
            ctx.globalAlpha = curAlpha;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          alive.push(p);
        }
        particlesRef.current = alive;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-0 w-full h-[185dvh] min-h-[1150px] bg-[#0D0E10] border-b border-white/10"
    >
      {/* Sticky Full-Viewport Road Stage */}
      <div className="sticky top-0 w-full h-[100dvh] min-h-[580px] flex flex-col justify-between pt-20 sm:pt-24 pb-3 sm:pb-4 overflow-hidden">
        {/* 1. ROAD-FOCUSED BACKGROUND (Anchored lower so wide road foreground dominates) */}
        <motion.div
          style={{ scale: roadScale }}
          className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        >
          <Image
            src="/images/about/about_hero_road.jpg"
            alt="Sarvadnya Power Infrastructure Journey Highway"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[50%_88%]"
          />
          {/* Subtle left-edge vignette so left copy stays crisp without darkening center road */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent pointer-events-none"
          />
        </motion.div>

        {/* 2. LEFT-SIDE EDITORIAL NARRATIVE (Compact on upper-left forest edge so center road stays wide open) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1 sm:pt-2">
          <div className="max-w-sm sm:max-w-md lg:max-w-lg w-full flex flex-col items-start text-left">
            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[60px] tracking-tight leading-[1.16] sm:leading-[1.15] text-white pt-1 pb-1 [text-shadow:0_2px_12px_rgba(0,0,0,0.92),0_4px_24px_rgba(0,0,0,0.78)] max-w-full">
              <span className="block overflow-hidden pt-1.5 pb-0.5 px-1">
                <motion.span
                  className="inline-block text-white"
                  initial={{ y: "115%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {t("about.hero.title1", "Powering Nashik's")}
                </motion.span>
              </span>

              <span className="block overflow-hidden pt-1 pb-0.5 px-1">
                <motion.span
                  className="inline-block text-[#FF5500]"
                  initial={{ y: "115%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {t("about.hero.title2", "Grandest Milestones.")}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="w-16 h-0.5 bg-[#FF5500] origin-left mt-1.5 mb-1.5 shadow-[0_0_12px_rgba(255,85,0,0.6)]"
            />

            <div className="overflow-hidden mt-1 max-w-md">
              <motion.p
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.36,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-xs sm:text-sm text-white/95 leading-relaxed font-sans font-medium [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]"
              >
                {t(
                  "about.hero.desc",
                  "Since 2009, Sarvadnya has engineered uninterrupted silent power solutions across Maharashtra. From high-stakes industrial operations and weddings to critical healthcare grids, we keep the state running with 5 to 250 kVA silent DG sets and 24/7 on-site technical dispatch."
                )}
              </motion.p>
            </div>
          </div>
        </div>

        {/* 3. SCROLL-DRIVEN JCB GENERATOR ON FOREGROUND ROAD + CONTACT SHADOW */}
        <motion.div
          style={{
            opacity: genOpacity,
            scale: genScale,
            y: genY,
          }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[19%] sm:bottom-[15%] lg:bottom-[14%] z-[15] flex flex-col items-center will-change-transform origin-bottom"
        >
          {/* Realistic Dark Asphalt Contact Shadow Directly Beneath Skid */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: shadowOpacity, scaleX: shadowScaleX }}
            className="absolute -bottom-2.5 w-[90%] h-5 rounded-full bg-black/80 blur-md"
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: shadowOpacity, scaleX: shadowScaleX }}
            className="absolute -bottom-1 w-[82%] h-2.5 rounded-full bg-black/95 blur-[2px]"
          />

          <div className="relative w-[240px] sm:w-[330px] lg:w-[410px] aspect-[500/334]">
            <Image
              src="/images/about/jcb-generator-cutout.png"
              alt="JCB Silent Diesel Generator Deployed on Highway"
              fill
              priority
              unoptimized
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 330px, 410px"
              className="object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)]"
            />
          </div>
        </motion.div>

        {/* 4. REAL-TIME ROAD DUST CLOUD CANVAS OVER/AROUND GENERATOR BASE */}
        <canvas
          ref={dustCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 z-[18] pointer-events-none"
        />

        {/* Subtle Initial Scroll Cue over open center road */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[24%] sm:bottom-[20%] z-10 flex flex-col items-center gap-1 text-white/85"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.26em] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-[#FF5500]" />
          </motion.div>
        </motion.div>

        {/* 5. COMPACT BOTTOM METRICS RIBBON */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="w-full bg-white/92 hover:bg-white/95 transition-all duration-300 backdrop-blur-xl border border-white/95 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 lg:px-5 lg:py-3 shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
              {/* Stat 1: Deployments Completed */}
              <div className="flex items-center gap-2.5 sm:gap-3 sm:border-r sm:border-[#E8E2D9]/70 sm:pr-3 lg:pr-4">
                <div className="size-8 sm:size-9 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500] shrink-0 shadow-2xs">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-extrabold text-base sm:text-lg lg:text-xl text-[#111315] tracking-tight leading-none">
                    {t("about.hero.metric2Value", "10,000+")}
                  </span>
                  <span className="font-sans text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#736B5E] mt-0.5 leading-tight">
                    {t("about.hero.metric2Desc", "Successful Project Deployments")}
                  </span>
                </div>
              </div>

              {/* Stat 2: Years Experience */}
              <div className="flex items-center gap-2.5 sm:gap-3 lg:border-r lg:border-[#E8E2D9]/70 sm:pr-3 lg:pr-4">
                <div className="size-8 sm:size-9 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500] shrink-0 shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-extrabold text-base sm:text-lg lg:text-xl text-[#111315] tracking-tight leading-none">
                    {t("about.track.stat1Value", "17+")}
                  </span>
                  <span className="font-sans text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#736B5E] mt-0.5 leading-tight">
                    {t("about.hero.metric1Desc", "17+ Years of Unbroken Trust")}
                  </span>
                </div>
              </div>

              {/* Stat 3: Fleet Capacity */}
              <div className="flex items-center gap-2.5 sm:gap-3 sm:border-r sm:border-[#E8E2D9]/70 sm:pr-3 lg:pr-4">
                <div className="size-8 sm:size-9 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500] shrink-0 shadow-2xs">
                  <Gauge className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-extrabold text-base sm:text-lg lg:text-xl text-[#111315] tracking-tight leading-none">
                    {t("about.hero.metric3Value", "5 – 250 kVA")}
                  </span>
                  <span className="font-sans text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#736B5E] mt-0.5 leading-tight">
                    {t("about.hero.metric3Desc", "Silent CPCB-IV+ Certified Sets")}
                  </span>
                </div>
              </div>

              {/* Stat 4: 24/7 Engineers */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="size-8 sm:size-9 rounded-xl bg-[#FF5500]/10 border border-[#FF5500]/20 flex items-center justify-center text-[#FF5500] shrink-0 shadow-2xs">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-extrabold text-base sm:text-lg lg:text-xl text-[#111315] tracking-tight leading-none">
                    {t("about.hero.metric4Value", "24/7/365")}
                  </span>
                  <span className="font-sans text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#736B5E] mt-0.5 leading-tight">
                    {t("about.hero.metric4Desc", "On-Site Technical Engineers")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
