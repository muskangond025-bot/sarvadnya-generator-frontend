"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowDown, ChevronDown, PhoneCall } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { cn } from "@/lib/utils";

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Deterministic PRNG so branches and perched birds remain identical across frames */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawPerchedBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  facingRight: boolean,
  tilt: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(facingRight ? scale : -scale, scale);
  ctx.fillStyle = color;

  // Compact crow/starling silhouette perched on a twig
  ctx.beginPath();
  // Tail extending down-back
  ctx.moveTo(-12, 10);
  ctx.lineTo(-4, 1);
  // Smooth chest and belly
  ctx.bezierCurveTo(-1, -4, 3, -8, 6, -12);
  // Head & subtle pointed beak
  ctx.bezierCurveTo(7.5, -14.5, 10, -14.5, 11, -12.5);
  ctx.lineTo(15.5, -11.5); // beak tip
  ctx.lineTo(11, -9.8);
  // Back & folded wing contour down to tail
  ctx.bezierCurveTo(10, -5, 6, 1, -2, 6);
  ctx.lineTo(-9, 12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFlyingBird(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angleDeg: number,
  facingRight: boolean,
  flapPhase: number,
  alpha: number
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate((angleDeg * Math.PI) / 180);
  ctx.scale(facingRight ? 1 : -1, 1);

  const s = size / 100;
  ctx.scale(s, s);

  const wingLift = Math.sin(flapPhase); // -1 (downstroke) .. +1 (upstroke)
  const wingTipY = -38 * wingLift - 6;
  const wingMidY = -22 * wingLift - 2;
  const secondaryTipY = -26 * wingLift + 4;

  ctx.fillStyle = "#050808";

  // Aerodynamic bird body + head + beak + fanned tail
  ctx.beginPath();
  ctx.moveTo(-42, 4); // fanned tail top
  ctx.lineTo(-22, 0);
  ctx.bezierCurveTo(-8, -7, 14, -7, 26, -3);
  ctx.lineTo(35, -1); // beak
  ctx.lineTo(25, 2.5);
  ctx.bezierCurveTo(14, 8, -8, 8, -22, 4);
  ctx.lineTo(-40, 10); // tail bottom
  ctx.closePath();
  ctx.fill();

  // Far wing (slightly recessed)
  ctx.beginPath();
  ctx.moveTo(-2, -3);
  ctx.quadraticCurveTo(8, wingMidY * 0.88 - 4, -8, secondaryTipY - 8);
  ctx.quadraticCurveTo(-12, wingMidY * 0.5, -14, 0);
  ctx.closePath();
  ctx.fill();

  // Primary sweeping wing silhouette
  ctx.beginPath();
  ctx.moveTo(6, -1);
  ctx.bezierCurveTo(12, wingMidY, -6, wingTipY, -30, wingTipY + 8);
  ctx.bezierCurveTo(-18, wingMidY * 0.72, -14, 2, -10, 3);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Generates the cached twilight teal sky, bare branch canopy, and perched bird silhouettes
 * once per resize so scroll animation blits effortlessly at 60+ fps.
 */
function buildTwilightCanopyCanvas(width: number, height: number, dpr: number): HTMLCanvasElement {
  const off = document.createElement("canvas");
  off.width = Math.round(width * dpr);
  off.height = Math.round(height * dpr);
  const ctx = off.getContext("2d");
  if (!ctx) return off;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // 1. Deep emerald-teal twilight sky gradient matching Switched-On Station 5
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, "#0E2D29");
  skyGrad.addColorStop(0.45, "#15423C");
  skyGrad.addColorStop(0.82, "#194C44");
  skyGrad.addColorStop(1, "#0B2521");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft dusk atmospheric gradient highlight behind treetops
  const mistGrad = ctx.createRadialGradient(
    width * 0.48,
    height * 0.65,
    width * 0.05,
    width * 0.48,
    height * 0.65,
    Math.max(width, height) * 0.65
  );
  mistGrad.addColorStop(0, "rgba(42, 108, 96, 0.24)");
  mistGrad.addColorStop(1, "rgba(7, 22, 19, 0)");
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle fine twilight sky film texture
  const rng = createRng(40917);
  ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
  const speckleCount = Math.min(1800, Math.round((width * height) / 650));
  for (let i = 0; i < speckleCount; i++) {
    ctx.fillRect(rng() * width, rng() * height, 1.2, 1.2);
  }

  const branchTargets: { x: number; y: number; angle: number }[] = [];

  const drawBranch = (
    x: number,
    y: number,
    len: number,
    angle: number,
    thickness: number,
    depth: number,
    color: string,
    recordPerch: boolean
  ) => {
    if (depth <= 0 || len < 4) return;
    const ctrlX = x + Math.cos(angle + (rng() - 0.5) * 0.22) * len * 0.52;
    const ctrlY = y + Math.sin(angle + (rng() - 0.5) * 0.22) * len * 0.52;
    const endX = x + Math.cos(angle) * len;
    const endY = y + Math.sin(angle) * len;

    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    ctx.stroke();

    if (recordPerch && depth >= 2 && depth <= 4 && endY < height * 0.88 && endY > height * 0.54) {
      branchTargets.push({ x: endX, y: endY, angle });
    }

    const subCount = depth > 4 ? 2 + (rng() > 0.45 ? 1 : 0) : 2;
    for (let i = 0; i < subCount; i++) {
      const spread = (i - (subCount - 1) / 2) * (0.34 + rng() * 0.24) + (rng() - 0.5) * 0.16;
      drawBranch(
        endX,
        endY,
        len * (0.64 + rng() * 0.16),
        angle + spread,
        Math.max(0.7, thickness * 0.65),
        depth - 1,
        color,
        recordPerch
      );
    }
  };

  // 2. Soft midground misty tree silhouettes
  const bgTreeCount = Math.max(5, Math.round(width / 220));
  for (let i = 0; i < bgTreeCount; i++) {
    const baseX = (width / bgTreeCount) * (i + 0.35 + (rng() - 0.5) * 0.35);
    const trunkLen = height * (0.14 + rng() * 0.08);
    drawBranch(baseX, height + 8, trunkLen, -Math.PI / 2 + (rng() - 0.5) * 0.18, 4.5, 6, "#0B211E", false);
  }

  // 3. Sharp foreground ink-black winter tree silhouettes framing bottom third
  const fgTreeCount = Math.max(7, Math.round(width / 155));
  for (let i = 0; i < fgTreeCount; i++) {
    const baseX = (width / fgTreeCount) * (i + 0.4 + (rng() - 0.5) * 0.35);
    const trunkLen = height * (0.15 + rng() * 0.11);
    drawBranch(baseX, height + 10, trunkLen, -Math.PI / 2 + (rng() - 0.5) * 0.2, 5.8, 7, "#050808", true);
  }

  // 4. Subtle dark ground silhouette strip at bottom edge
  ctx.fillStyle = "#040707";
  ctx.fillRect(0, height - 10, width, 12);

  // 5. Perched birds scattered naturally along upper twigs
  const perchedCount = Math.min(34, Math.max(14, Math.round(width / 42)));
  for (let i = 0; i < perchedCount && branchTargets.length > 0; i++) {
    const idx = Math.floor(rng() * branchTargets.length);
    const pt = branchTargets.splice(idx, 1)[0];
    const scale = 0.72 + rng() * 0.55;
    drawPerchedBird(
      ctx,
      pt.x,
      pt.y - 1.5,
      scale,
      rng() > 0.45,
      (rng() - 0.5) * 0.14,
      "#050808"
    );
  }

  // Soft perched takeoff silhouette near lower left like the reference
  drawFlyingBird(ctx, width * 0.125, height * 0.82, Math.min(width * 0.055, 68), -18, true, 0.7, 0.85);

  return off;
}

/**
 * ForgeHero Component (Contact Page)
 *
 * Interactive "Switched On — Twilight Birds" Scrollytelling Hero:
 * - Sticky 100dvh viewport inside a 240dvh scroll track
 * - Deep emerald-teal twilight sky with bare winter trees & perched bird silhouettes
 * - 3 scroll-scrubbed wing-flapping birds gliding across the sky sequentially
 * - Opening localized Contact Headline dissolves on scroll -> 3 quick dispatch & engineer callouts ->
 *   direct Call / Specification CTA before entering Direct Channels & Form
 */
export function ForgeHero() {
  const { language, t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canopyCacheRef = useRef<{ canvas: HTMLCanvasElement; w: number; h: number; dpr: number } | null>(null);

  const [introClickable, setIntroClickable] = useState(true);
  const [finalCtaClickable, setFinalCtaClickable] = useState(false);

  const headlineWords =
    language === "hi"
      ? ["हर", "काम", "की", "शुरुआत", "एक", "बातचीत", "से", "होती", "है"]
      : language === "mr"
        ? ["प्रत्येक", "कामाची", "सुरुवात", "एका", "संवादातून", "होते"]
        : ["Every", "deployment", "starts", "with", "a", "conversation"];

  const accentWords = new Set(["conversation", "बातचीत", "संवादातून"]);

  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.0005,
  });

  // Opening Beat fades smoothly as user scrolls into flight beats
  const introOpacity = useTransform(smoothProgress, [0, 0.04, 0.14], [1, 1, 0]);
  const introY = useTransform(smoothProgress, [0, 0.14], [0, -28]);

  // 3 Sequential Flight Callout Beats across the open twilight sky
  const beat1Opacity = useTransform(smoothProgress, [0.14, 0.22, 0.37, 0.44], [0, 1, 1, 0]);
  const beat1Y = useTransform(smoothProgress, [0.14, 0.22, 0.44], [24, 0, -14]);

  const beat2Opacity = useTransform(smoothProgress, [0.42, 0.5, 0.65, 0.72], [0, 1, 1, 0]);
  const beat2Y = useTransform(smoothProgress, [0.42, 0.5, 0.72], [24, 0, -14]);

  const beat3Opacity = useTransform(smoothProgress, [0.7, 0.78, 1], [0, 1, 1]);
  const beat3Y = useTransform(smoothProgress, [0.7, 0.78], [24, 0]);

  const renderFrame = (progress: number) => {
    const canvas = canvasRef.current;
    const cache = canopyCacheRef.current;
    if (!canvas || !cache) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h, dpr } = cache;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(cache.canvas, 0, 0, w, h);

    // 3 birds matching Switched-On station 5 sequential scroll flight arcs
    const birdsConfig = [
      {
        start: 0.12,
        end: 0.45,
        from: [w < 768 ? -0.25 : -0.14, 0.76],
        to: [1.14, 0.16],
        dip: 0.08,
        angle: -16,
        flipRight: true,
        size: clamp(w * 0.085, 64, 118),
        flaps: 4.5,
      },
      {
        start: 0.41,
        end: 0.73,
        from: [1.14, 0.36],
        to: [-0.16, 0.16],
        dip: 0.12,
        angle: 14,
        flipRight: false,
        size: clamp(w * 0.075, 58, 106),
        flaps: 4.2,
      },
      {
        start: 0.69,
        end: 1.0,
        from: [0.56, 0.85],
        to: [-0.14, 0.14],
        dip: -0.07,
        angle: 22,
        flipRight: false,
        size: clamp(w * 0.08, 62, 110),
        flaps: 4.0,
      },
    ];

    birdsConfig.forEach((b) => {
      const localT = clamp((progress - b.start) / (b.end - b.start), 0, 1);
      if (localT <= 0 || localT >= 1) return;

      const x = (b.from[0] + (b.to[0] - b.from[0]) * localT) * w;
      const y =
        (b.from[1] + (b.to[1] - b.from[1]) * localT + b.dip * Math.sin(localT * Math.PI)) * h;
      const fadeIn = smoothstep(0, 0.1, localT);
      const fadeOut = 1 - smoothstep(0.88, 1, localT);
      const flapPhase = localT * Math.PI * 2 * b.flaps;

      drawFlyingBird(ctx, x, y, b.size, b.angle, b.flipRight, flapPhase, fadeIn * fadeOut);
    });
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextIntro = latest < 0.09;
    setIntroClickable((prev) => (prev === nextIntro ? prev : nextIntro));
    const nextFinal = latest >= 0.7;
    setFinalCtaClickable((prev) => (prev === nextFinal ? prev : nextFinal));
    renderFrame(latest);
  });

  useEffect(() => {
    const setupCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      canopyCacheRef.current = {
        canvas: buildTwilightCanopyCanvas(w, h, dpr),
        w,
        h,
        dpr,
      };
      renderFrame(smoothProgress.get());
    };

    setupCanvas();
    window.addEventListener("resize", setupCanvas);
    return () => window.removeEventListener("resize", setupCanvas);
  }, [smoothProgress]);

  return (
    <>
      {/* Signature Top Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: pageProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-white mix-blend-difference z-50 pointer-events-none"
      />

      {/* Scroll Runway Container (no overflow-hidden so sticky remains active) */}
      <section
        ref={heroRef}
        aria-label="Contact Sarvadnya Dispatch & Engineering Team"
        className="relative w-full h-[240dvh] min-h-[1550px] bg-[#0B2622] text-white select-none border-b border-white/10"
      >
        {/* Sticky 100dvh Twilight Stage */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#0E2D29]">
          {/* Twilight Teal Sky + Bare Trees + Perched & Scroll-Animated Flying Birds */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 z-0 pointer-events-none"
          />

          {/* Soft Edge Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 72% at 50% 45%, transparent 0%, transparent 48%, rgba(6, 18, 16, 0.58) 100%)",
            }}
          />

          {/* Opening Beat: Localized Contact Headline in Open Sky (Fades out on scroll) */}
          <motion.div
            style={{ opacity: introOpacity, y: introY }}
            className={cn(
              "relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-10 lg:px-16 pb-20 sm:pb-24 pt-16 flex flex-col items-start text-left",
              introClickable ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#FF8547] mb-3 font-['Poppins',sans-serif]">
              {t("contact.hero.kicker", "24/7 EMERGENCY DESK · NASHIK & MAHARASHTRA")}
            </p>

            <h1
              data-no-translate="true"
              className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[74px] font-normal tracking-tight text-white leading-[1.2] sm:leading-[1.14] flex flex-wrap items-start text-left gap-x-2.5 sm:gap-x-4 gap-y-1.5 drop-shadow-[0_3px_18px_rgba(0,0,0,0.65)] max-w-full"
            >
              {headlineWords.map((word, index) => (
                <span
                  key={`${language}-${index}`}
                  className={cn(
                    "inline-block",
                    language === "en"
                      ? "overflow-hidden pt-1 pb-0.5"
                      : "pt-1.5 pb-1 overflow-visible",
                    accentWords.has(word) && "mr-2 sm:mr-3 pr-1.5"
                  )}
                >
                  <motion.span
                    initial={{ y: language === "en" ? "115%" : 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.08 + index * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      "inline-block leading-tight",
                      accentWords.has(word)
                        ? "text-[#FF5500] italic font-serif"
                        : "text-white"
                    )}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="mt-4 text-xs sm:text-base lg:text-lg text-[#DCE6E3] font-['Outfit',sans-serif] max-w-2xl leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
              {t(
                "contact.hero.subtitle",
                "Connect with Nashik's senior power engineers for 60-minute site dispatch, wedding silent DG sets, and turnkey industrial operations."
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="tel:+916262629944"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#E04800] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-[0_10px_28px_rgba(255,85,0,0.38)] hover:scale-[1.02]"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{t("contact.hero.ctaCall", "Call Dispatch")}</span>
                <span className="hidden sm:inline font-mono text-xs opacity-90">+91 62626 29944</span>
              </a>

              <a
                href="#form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider border border-white/25 transition-all"
              >
                <span>{t("contact.hero.ctaForm", "Define Specification")}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#FF8547]" />
              </a>
            </div>
          </motion.div>

          {/* Bottom Scroll Cue */}
          <motion.div
            style={{ opacity: introOpacity }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/75 pointer-events-none"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.28em]">
              {t("contact.hero.scrollCue", "SCROLL")}
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4 text-[#FF5500]" />
            </motion.div>
          </motion.div>

          {/* Flight Beat 1 (Centered in Upper Open Sky while Bird 1 crosses) */}
          <motion.div
            style={{ opacity: beat1Opacity, y: beat1Y }}
            className="absolute inset-x-4 sm:inset-x-8 top-[34%] sm:top-[38%] -translate-y-1/2 z-10 max-w-2xl mx-auto text-center pointer-events-none"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-['Poppins',sans-serif] [text-shadow:0_4px_24px_rgba(0,0,0,0.7)] pt-1 pb-1">
              {t("contact.hero.beat1Title", "< 60 Min Rapid Dispatch")}
            </h2>
            <p className="mt-3 text-sm sm:text-lg text-[#E2ECE9] font-['Outfit',sans-serif] leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
              {t(
                "contact.hero.beat1Desc",
                "From silent wedding mandaps to emergency factory shutdowns — one phone call mobilizes our mobile fleet."
              )}
            </p>
          </motion.div>

          {/* Flight Beat 2 (Centered in Open Sky while Bird 2 crosses) */}
          <motion.div
            style={{ opacity: beat2Opacity, y: beat2Y }}
            className="absolute inset-x-4 sm:inset-x-8 top-[34%] sm:top-[38%] -translate-y-1/2 z-10 max-w-2xl mx-auto text-center pointer-events-none"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#FF6B24] tracking-tight font-['Poppins',sans-serif] [text-shadow:0_4px_24px_rgba(0,0,0,0.7)] pt-1 pb-1">
              {t("contact.hero.beat2Title", "Direct Field Engineers")}
            </h2>
            <p className="mt-3 text-sm sm:text-lg text-[#E2ECE9] font-['Outfit',sans-serif] leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
              {t(
                "contact.hero.beat2Desc",
                "Speak straight with Tanmay Avhad & Gopal Avhad for exact kVA load sizing and fuel planning."
              )}
            </p>
          </motion.div>

          {/* Flight Beat 3 + Action Climax (while Bird 3 ascends) */}
          <motion.div
            style={{ opacity: beat3Opacity, y: beat3Y }}
            className={cn(
              "absolute inset-x-4 sm:inset-x-8 top-[34%] sm:top-[38%] -translate-y-1/2 z-10 max-w-2xl mx-auto text-center flex flex-col items-center",
              finalCtaClickable ? "pointer-events-auto" : "pointer-events-none"
            )}
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-['Poppins',sans-serif] [text-shadow:0_4px_24px_rgba(0,0,0,0.7)] pt-1 pb-1">
              {t("contact.hero.beat3Title", "Ready When You Are")}
            </h2>
            <p className="mt-3 text-sm sm:text-lg text-[#E2ECE9] font-['Outfit',sans-serif] leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,0.75)]">
              {t(
                "contact.hero.beat3Desc",
                "Reach our 24/7 dispatch helpline directly or jump down to submit your site power specification."
              )}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:+916262629944"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF5500] hover:bg-[#E04800] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-[0_10px_28px_rgba(255,85,0,0.42)]"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>+91 62626 29944</span>
              </a>
              <a
                href="#form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#111315] hover:bg-[#FF5500] hover:text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg"
              >
                <span>{t("contact.hero.ctaForm", "Define Specification")}</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
