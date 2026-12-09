"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { SolutionsClient } from "./SolutionsClient";
import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Solutions Component (Client Component with Multi-Language Support)
 * 
 * Re-architected to "How the Rental Process Works" (docs/content.md Section 7.6):
 * - Step 01: Share Your Requirements
 * - Step 02: Discuss Power Sizing
 * - Step 03: Confirm Availability & Quotation
 * 
 * Pinned Sticky Scroll Implementation:
 * - Locks the entire process stage in view as the user scrolls
 * - Step 1: 0.00 to 0.35 scroll progress
 * - Step 2: 0.35 to 0.70 scroll progress
 * - Step 3: 0.70 to 1.00 scroll progress (Remains locked in view until Step 3 is completed)
 * - Only after scrolling past Step 3 does the page naturally scroll down to the next section
 */
export function Solutions() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      title: t("solutions.step1Title"),
      description: t("solutions.step1Desc"),
      actionLabel: t("solutions.step1Action"),
      metric: t("solutions.step1Metric"),
    },
    {
      step: "02",
      title: t("solutions.step2Title"),
      description: t("solutions.step2Desc"),
      actionLabel: t("solutions.step2Action"),
      metric: t("solutions.step2Metric"),
    },
    {
      step: "03",
      title: t("solutions.step3Title"),
      description: t("solutions.step3Desc"),
      actionLabel: t("solutions.step3Action"),
      metric: t("solutions.step3Metric"),
    },
  ];

  const isProgrammaticScroll = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pin & track scroll through the mobile-calibrated track container
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isProgrammaticScroll.current) return;
    if (isMobile) {
      if (latest < 0.3) {
        setActiveStep(0);
      } else if (latest < 0.66) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
      return;
    }

    // Desktop calibrated step switching with wide middle window:
    // [0.00, 0.28) -> Step 01
    // [0.28, 0.72) -> Step 02
    // [0.72, 1.00] -> Step 03
    if (latest < 0.28) {
      setActiveStep(0);
    } else if (latest < 0.72) {
      setActiveStep(1);
    } else {
      setActiveStep(2);
    }
  });

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    if (!trackRef.current) return;
    isProgrammaticScroll.current = true;
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

    const rect = trackRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const scrollableDistance = trackRef.current.offsetHeight - window.innerHeight;
    const stepFractions = isMobile ? [0.12, 0.48, 0.85] : [0.12, 0.5, 0.86];
    const targetScroll = scrollTop + scrollableDistance * (stepFractions[index] ?? 0.5);
    window.scrollTo({ top: targetScroll, behavior: "smooth" });

    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScroll.current = false;
    }, isMobile ? 450 : 850);
  };

  return (
    <section
      ref={trackRef}
      className="relative w-full h-[165vh] sm:h-[185vh] lg:h-[260vh] bg-[#FAF8F5] border-b border-[#E8E2D9]"
    >
      <div className="sticky top-0 min-h-dvh lg:h-screen w-full flex flex-col justify-center pt-14 pb-4 sm:pt-16 sm:pb-6 lg:pt-0 lg:pb-0 px-4 sm:px-6 lg:px-8 overflow-x-clip lg:overflow-hidden">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-3 sm:gap-6 lg:gap-10">
          {/* Left-Aligned, Single-Line Desktop Header (No Eyebrow) */}
          <div className="max-w-4xl text-left">
            <h2 className="font-sans font-extrabold text-xl sm:text-3xl md:text-4xl text-[#1F1F1E] tracking-tight leading-[1.18] lg:whitespace-nowrap">
              {t("solutions.title")}
            </h2>
            <p className="text-xs sm:text-base text-[#625D55] mt-1 sm:mt-2 leading-snug sm:leading-relaxed">
              {t("solutions.desc")}
            </p>
          </div>

          {/* Interactive Steps Visual & Content Stage */}
          <SolutionsClient
            steps={steps}
            activeStep={activeStep}
            onStepClick={handleStepClick}
            isMobile={isMobile}
          />
        </div>
      </div>
    </section>
  );
}
