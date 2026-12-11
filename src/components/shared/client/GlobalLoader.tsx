"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/**
 * GlobalLoader Component
 *
 * Signature Sarvadnya Entrance Preloader with Premotio-Style Navbar Flight:
 * - Warm architectural #FAF8F5 canvas with soft orange ambient glow
 * - Official Sarvadnya Generator emblem (/images/brand/sarvadnya-emblem.png) with kinetic ring
 * - Clipped digital progress counter (0% -> 100%) + micro progress bar
 * - Preserves full Sarvadnya Generator + Devanagari lockup & "POWER YOU CAN TRUST"
 * - On 100% completion: digits & brand copy gracefully clear, ground lifts,
 *   and the official Sarvadnya emblem glides straight into the Navbar Logo slot
 */
export function GlobalLoader() {
  const [phase, setPhase] = useState<"loading" | "hold" | "exiting-copy" | "flying" | "done">(
    "loading"
  );
  const [count, setCount] = useState(0);

  const emblemRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<"loading" | "hold" | "exiting-copy" | "flying" | "done">("loading");

  const setPhaseSynced = (next: "loading" | "hold" | "exiting-copy" | "flying" | "done") => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    html.classList.add("overflow-hidden");

    const loadStart = performance.now();
    const COUNT_DURATION = 850; // ms from 0 to 100
    const HOLD_DURATION = 420; // ms holding 100% • READY
    const COPY_EXIT_DURATION = 240; // ms fading out copy before emblem flies
    const FLIGHT_DURATION = 580; // ms emblem glide to navbar

    let rafId = 0;
    let flightStart = 0;
    let flightStartRect: DOMRect | null = null;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let flyTimer: ReturnType<typeof setTimeout> | null = null;

    const getNavLogoRect = () => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>('[data-loader-target="nav-emblem"]')
      );
      return (
        targets
          .map((el) => el.getBoundingClientRect())
          .find((r) => r.width > 0 && r.height > 0) ?? null
      );
    };

    const finish = () => {
      if (holdTimer) clearTimeout(holdTimer);
      if (flyTimer) clearTimeout(flyTimer);
      html.classList.remove("overflow-hidden");
      setPhaseSynced("done");
    };

    const tick = (now: number) => {
      if (phaseRef.current === "done") return;

      if (phaseRef.current === "loading") {
        const rawProgress = Math.min(1, (now - loadStart) / COUNT_DURATION);
        const eased = 1 - Math.pow(1 - rawProgress, 2.0);
        setCount(Math.min(100, Math.round(eased * 100)));

        if (rawProgress >= 1) {
          setCount(100);
          setPhaseSynced("hold");

          holdTimer = setTimeout(() => {
            if (phaseRef.current === "done") return;
            if (reducedMotion) {
              finish();
              return;
            }
            setPhaseSynced("exiting-copy");

            flyTimer = setTimeout(() => {
              if (phaseRef.current === "done") return;
              html.classList.remove("overflow-hidden");
              const el = emblemRef.current;
              flightStartRect = el ? el.getBoundingClientRect() : null;
              flightStart = performance.now();
              setPhaseSynced("flying");
            }, COPY_EXIT_DURATION);
          }, HOLD_DURATION);
        }
      } else if (phaseRef.current === "flying") {
        const u = Math.min(1, (now - flightStart) / FLIGHT_DURATION);
        const eased = easeInOutQuart(u);
        const navRect = getNavLogoRect();
        const el = emblemRef.current;

        if (el && flightStartRect && navRect) {
          const dx = (navRect.left - flightStartRect.left) * eased;
          const dy = (navRect.top - flightStartRect.top) * eased;
          const curW = flightStartRect.width + (navRect.width - flightStartRect.width) * eased;
          const curH = flightStartRect.height + (navRect.height - flightStartRect.height) * eased;
          const curRadius = 18 + (50 - 18) * eased;

          el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
          el.style.width = `${curW.toFixed(2)}px`;
          el.style.height = `${curH.toFixed(2)}px`;
          el.style.borderRadius = `${curRadius.toFixed(1)}%`;

          if (u > 0.78) {
            el.style.opacity = `${Math.max(0, 1 - (u - 0.78) / 0.22).toFixed(3)}`;
          }
        } else if (el) {
          el.style.opacity = `${Math.max(0, 1 - u).toFixed(3)}`;
        }

        if (u >= 1) {
          finish();
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") {
        finish();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      if (flyTimer) clearTimeout(flyTimer);
      window.removeEventListener("keydown", onKeyDown);
      html.classList.remove("overflow-hidden");
    };
  }, []);

  if (phase === "done") return null;

  const isCopyExiting = phase === "exiting-copy" || phase === "flying";
  const isComplete = phase !== "loading";
  const digits = String(count).split("");

  return (
    <div
      role="progressbar"
      aria-label="Sarvadnya Power Initializing"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={count}
      onClick={() => {
        document.documentElement.classList.remove("overflow-hidden");
        setPhaseSynced("done");
      }}
      className="fixed inset-0 z-[99999] select-none"
      style={{ pointerEvents: phase === "flying" ? "none" : "auto", cursor: phase === "flying" ? "default" : "pointer" }}
    >
      {/* Clean Warm Architectural Ground — drops cleanly as emblem flies to navbar */}
      {phase !== "flying" && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[#FAF8F5] flex items-center justify-center overflow-hidden"
        >
          {/* Subtle warm ambient orange glow */}
          <div className="size-[380px] sm:size-[520px] bg-[#FF5500]/[0.08] blur-[110px] rounded-full pointer-events-none" />
        </div>
      )}

      {/* Official Website Logo Emblem — centered during load, then glides into Navbar Logo */}
      <div
        ref={emblemRef}
        className="fixed top-[33%] sm:top-[32%] left-1/2 -ml-10 sm:-ml-12 w-20 h-20 sm:w-24 sm:h-24 z-20 pointer-events-none will-change-transform flex items-center justify-center rounded-[18px] bg-white border border-[#E8E2D9] shadow-[0_14px_34px_rgba(243,104,5,0.18)] p-1.5"
      >
        <motion.img
          src="/images/brand/sarvadnya-emblem.png"
          alt="Sarvadnya Generator Emblem"
          width={524}
          height={524}
          animate={
            phase === "loading"
              ? { scale: [0.96, 1.03, 0.96] }
              : { scale: 1 }
          }
          transition={{
            repeat: phase === "loading" ? Infinity : 0,
            duration: 1.4,
            ease: "easeInOut",
          }}
          className="w-full h-full object-contain"
          draggable={false}
        />

        {/* Luminous pulse ring on reaching 100% */}
        {phase === "hold" && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0.85 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute inset-0 rounded-[20px] border-2 border-[#FF5500] pointer-events-none"
          />
        )}
      </div>

      {/* Counter, Progress Bar & Full Brand Lockup Copy (preserved cleanly) */}
      {phase !== "flying" && (
        <motion.div
          animate={
            isCopyExiting
              ? { opacity: 0, y: -16 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.22, ease: [0.65, 0, 0.35, 1] }}
          className="fixed top-[calc(33%+6.25rem)] sm:top-[calc(32%+7.25rem)] inset-x-0 z-10 flex flex-col items-center text-center px-4 pointer-events-none"
        >
          {/* Clipped Tabular Digit Counter + Micro Progress Bar */}
          <div className="flex flex-col items-center mb-4 sm:mb-5">
            <div
              className="font-mono text-3xl sm:text-4xl font-extrabold text-[#111315] tracking-tight tabular-nums flex items-baseline gap-0.5 leading-none"
              style={{ clipPath: "inset(-0.15em -0.15em -0.2em)" }}
            >
              {digits.map((d, i) => (
                <motion.span
                  key={`d-${i}`}
                  animate={
                    phase === "exiting-copy"
                      ? { y: "-120%", scaleY: 1.35, opacity: 0 }
                      : { y: "0%", scaleY: 1, opacity: 1 }
                  }
                  transition={{
                    duration: 0.2,
                    delay: phase === "exiting-copy" ? i * 0.03 : 0,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  style={{ transformOrigin: "50% 100%" }}
                  className="inline-block"
                >
                  {d}
                </motion.span>
              ))}
              <span className="text-[#FF5500] text-xl sm:text-2xl font-bold ml-0.5">%</span>
            </div>

            <div className="w-32 sm:w-40 h-1 bg-[#E8E2D9] rounded-full overflow-hidden mt-2.5">
              <div
                className="h-full bg-gradient-to-r from-[#FFAA00] to-[#FF5500] rounded-full transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>

          {/* Official Brand Lockup Typography */}
          <div className="flex flex-col items-center">
            <span className="font-sans font-black text-2xl sm:text-4xl md:text-5xl tracking-tight text-[#111315] uppercase leading-tight">
              SARVADNYA GENERATOR
            </span>
            <span className="font-sans font-bold text-lg sm:text-2xl md:text-3xl text-[#F36805] mt-1 leading-snug">
              सर्वज्ञ जनरेटर
            </span>

            <div className="flex items-center gap-2.5 mt-2 sm:mt-2.5">
              <div className="h-px w-6 sm:w-10 bg-[#FF5500]/45" />
              <span className="font-mono text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.28em] text-[#C75B0A] uppercase">
                POWER YOU CAN TRUST
              </span>
              <div className="h-px w-6 sm:w-10 bg-[#FF5500]/45" />
            </div>

            {isComplete && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-3 font-mono text-[11px] sm:text-xs font-bold tracking-[0.25em] text-[#111315]/55 uppercase"
              >
                100% • READY
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
