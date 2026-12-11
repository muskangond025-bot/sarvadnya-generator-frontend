"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageContext";

export interface TimelineItem {
  id: string;
  year: string;
  chapter?: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
}

interface TimelineClientProps {
  items: TimelineItem[];
}

/**
 * Top-Down Generator Transport Truck Vehicle
 * 
 * High-definition vector generator truck facing in the direction of travel:
 * - 4 side tires with wheel rims
 * - White & chrome cab with curved windshield
 * - Mounted signature Sarvadnya Energy Orange Generator (#FF5500) with cooling louvers
 * - Dual front headlights casting volumetric amber light beams onto the road ahead
 */
function GeneratorTruckVehicle() {
  return (
    <div className="relative flex flex-col items-center select-none pointer-events-none">
      {/* Single Wide Volumetric Headlight Spread */}
      <div
        aria-hidden="true"
        className="absolute top-[86%] left-1/2 -translate-x-1/2 w-52 h-36 pointer-events-none z-0 opacity-90 blur-[2px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255, 195, 90, 0.45) 0%, rgba(255, 125, 0, 0.22) 45%, transparent 78%)",
          clipPath: "polygon(32% 0%, 68% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* High-Detail 3D Top-Down Generator Transport Truck SVG */}
      <svg
        width="56"
        height="90"
        viewBox="0 0 64 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 filter drop-shadow-[0_14px_24px_rgba(17,19,21,0.34)]"
      >
        <defs>
          <linearGradient id="tl-chassis-grad" x1="8" y1="8" x2="56" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F5F3EF" />
            <stop offset="100%" stopColor="#E4DFD6" />
          </linearGradient>
          <linearGradient id="tl-deck-grad" x1="11" y1="12" x2="53" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECEAE4" />
            <stop offset="100%" stopColor="#DCD7CE" />
          </linearGradient>
          <linearGradient id="tl-gen-orange" x1="13" y1="14" x2="51" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B1A" />
            <stop offset="50%" stopColor="#FF5500" />
            <stop offset="100%" stopColor="#C93B00" />
          </linearGradient>
          <linearGradient id="tl-cab-grad" x1="10" y1="58" x2="54" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#32373E" />
            <stop offset="50%" stopColor="#1D2126" />
            <stop offset="100%" stopColor="#101316" />
          </linearGradient>
          <linearGradient id="tl-glass-grad" x1="14" y1="68" x2="50" y2="83" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7DA2C4" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#3E5C78" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1E3042" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="tl-chrome-grad" x1="20" y1="92" x2="44" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CFCBC4" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#B5B0A8" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Under-Vehicle Shadow */}
        <rect x="8" y="6" width="48" height="90" rx="11" fill="#0B0C0E" fillOpacity="0.22" />

        {/* Rear Dual Tires & Front Steer Tires with Tread Detail */}
        <g>
          <rect x="3" y="18" width="6" height="16" rx="2.5" fill="#181A1D" />
          <rect x="55" y="18" width="6" height="16" rx="2.5" fill="#181A1D" />
          <rect x="3" y="66" width="6" height="17" rx="2.5" fill="#181A1D" />
          <rect x="55" y="66" width="6" height="17" rx="2.5" fill="#181A1D" />
          {/* Tire treads & metallic wheel rims */}
          <line x1="4" y1="22" x2="8" y2="22" stroke="#2D3136" strokeWidth="1" />
          <line x1="4" y1="26" x2="8" y2="26" stroke="#2D3136" strokeWidth="1" />
          <line x1="4" y1="30" x2="8" y2="30" stroke="#2D3136" strokeWidth="1" />
          <line x1="56" y1="22" x2="60" y2="22" stroke="#2D3136" strokeWidth="1" />
          <line x1="56" y1="26" x2="60" y2="26" stroke="#2D3136" strokeWidth="1" />
          <line x1="56" y1="30" x2="60" y2="30" stroke="#2D3136" strokeWidth="1" />
          <rect x="4.5" y="23" width="2" height="6" rx="1" fill="#9E978D" />
          <rect x="57.5" y="23" width="2" height="6" rx="1" fill="#9E978D" />
          <rect x="4.5" y="71" width="2" height="7" rx="1" fill="#9E978D" />
          <rect x="57.5" y="71" width="2" height="7" rx="1" fill="#9E978D" />
        </g>

        {/* Side-View Wing Mirrors */}
        <path d="M9 66 L3 68 L3 72 L9 70 Z" fill="#23272D" stroke="#454B54" strokeWidth="0.6" />
        <path d="M55 66 L61 68 L61 72 L55 70 Z" fill="#23272D" stroke="#454B54" strokeWidth="0.6" />

        {/* Flatbed Chassis & Metallic Perimeter Frame */}
        <rect x="7" y="7" width="50" height="86" rx="9" fill="url(#tl-chassis-grad)" stroke="#D7D0C5" strokeWidth="1.2" />
        <rect x="10" y="11" width="44" height="46" rx="4" fill="url(#tl-deck-grad)" stroke="#CFC8BC" strokeWidth="0.8" />

        {/* Deck Anti-Slip Rib Lines */}
        <line x1="12" y1="15" x2="52" y2="15" stroke="#C5BEB2" strokeWidth="0.6" strokeOpacity="0.6" />
        <line x1="12" y1="53" x2="52" y2="53" stroke="#C5BEB2" strokeWidth="0.6" strokeOpacity="0.6" />

        {/* Rear Steel Bumper, Reflectors & Ruby LED Taillights */}
        <rect x="9" y="7" width="46" height="4" rx="1.5" fill="#1F2328" />
        <rect x="11" y="7.8" width="8" height="2.2" rx="0.8" fill="#EF233C" />
        <rect x="45" y="7.8" width="8" height="2.2" rx="0.8" fill="#EF233C" />
        <rect x="26" y="8" width="12" height="1.6" rx="0.8" fill="#646B73" />

        {/* Mounted Acoustic Diesel Generator Unit */}
        <g>
          {/* Generator Base Skid Shadow */}
          <rect x="13" y="15.5" width="38" height="38" rx="5" fill="#111315" fillOpacity="0.18" />
          {/* Acoustic Canopy Body */}
          <rect x="13" y="14" width="38" height="37" rx="5" fill="url(#tl-gen-orange)" stroke="#B83500" strokeWidth="1" />
          {/* Canopy Roof Bevel Highlight */}
          <rect x="15" y="16" width="34" height="33" rx="3.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="0.9" />

          {/* Corner Crane Lifting Brackets */}
          <circle cx="16.5" cy="17.5" r="1.3" fill="#23272D" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.5" />
          <circle cx="47.5" cy="17.5" r="1.3" fill="#23272D" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.5" />
          <circle cx="16.5" cy="47.5" r="1.3" fill="#23272D" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.5" />
          <circle cx="47.5" cy="47.5" r="1.3" fill="#23272D" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.5" />

          {/* Recessed Top Acoustic Louver Intake Panel */}
          <rect x="18" y="19" width="28" height="16" rx="2.5" fill="#A62F00" fillOpacity="0.45" />
          <line x1="20" y1="22" x2="44" y2="22" stroke="#FFE4D6" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
          <line x1="20" y1="25.5" x2="44" y2="25.5" stroke="#FFE4D6" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
          <line x1="20" y1="29" x2="44" y2="29" stroke="#FFE4D6" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
          <line x1="20" y1="32.5" x2="44" y2="32.5" stroke="#FFE4D6" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />

          {/* Stainless Exhaust Stack + Heat Shield */}
          <circle cx="23" cy="42.5" r="4.2" fill="#22252A" stroke="#D7D2C8" strokeWidth="0.9" />
          <circle cx="23" cy="42.5" r="2.1" fill="#0B0C0E" />
          <circle cx="22.3" cy="41.8" r="0.7" fill="#6E747C" />

          {/* Digital AMF Control Window + Active Green Power LED */}
          <rect x="31" y="38.5" width="14" height="8" rx="1.8" fill="#171A1E" stroke="#FFB288" strokeOpacity="0.5" strokeWidth="0.7" />
          <rect x="33" y="40.5" width="7" height="4" rx="0.8" fill="#0E2E22" />
          <circle cx="42.5" cy="42.5" r="1.2" fill="#22C55E" />
        </g>

        {/* Aerodynamic Heavy Truck Cab */}
        <path
          d="M9 58 H55 V81 C55 88 50 93 43 93 H21 C14 93 9 88 9 81 V58 Z"
          fill="url(#tl-cab-grad)"
          stroke="#484F59"
          strokeWidth="0.9"
        />

        {/* Cab Roof Wind Deflector & Amber Clearance Beacons */}
        <path
          d="M15 61 H49 C50 61 51 62 51 63.5 V67 H13 V63.5 C13 62 14 61 15 61 Z"
          fill="#262B31"
          stroke="#4A525D"
          strokeWidth="0.6"
        />
        <line x1="20" y1="62.5" x2="20" y2="66" stroke="#57606B" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="32" y1="62.5" x2="32" y2="66" stroke="#57606B" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="44" y1="62.5" x2="44" y2="66" stroke="#57606B" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="17" cy="64.5" r="1.2" fill="#FFA62B" />
        <circle cx="32" cy="64.5" r="1.2" fill="#FFA62B" />
        <circle cx="47" cy="64.5" r="1.2" fill="#FFA62B" />

        {/* Panoramic Tinted Windshield with Gloss Reflection & Wipers */}
        <path
          d="M13 73.5 C13 70 15.8 68.5 19.5 68.5 H44.5 C48.2 68.5 51 70 51 73.5 V80.5 C51 81.8 50 82.5 48.5 82.5 H15.5 C14 82.5 13 81.8 13 80.5 V73.5 Z"
          fill="url(#tl-glass-grad)"
          stroke="#6A7C91"
          strokeWidth="0.7"
        />
        {/* Specular Diagonal Glass Reflection */}
        <path d="M16 70.5 H26 L21 81 H14.5 L16 70.5 Z" fill="#FFFFFF" fillOpacity="0.28" />
        <path d="M29 70.5 H33 L28 81 H24 L29 70.5 Z" fill="#FFFFFF" fillOpacity="0.14" />
        {/* Dual Windshield Wipers */}
        <line x1="18" y1="81.5" x2="27" y2="78.5" stroke="#101316" strokeWidth="1.1" strokeLinecap="round" />
        <line x1="34" y1="81.5" x2="43" y2="78.5" stroke="#101316" strokeWidth="1.1" strokeLinecap="round" />

        {/* Sculpted Hood Lines */}
        <line x1="20" y1="84" x2="22" y2="90" stroke="#454C56" strokeWidth="0.9" strokeLinecap="round" />
        <line x1="44" y1="84" x2="42" y2="90" stroke="#454C56" strokeWidth="0.9" strokeLinecap="round" />

        {/* Dual Crystal LED Headlamps */}
        <rect x="11.5" y="88.5" width="8.5" height="3.2" rx="1.4" fill="#FFF7B2" stroke="#FFD166" strokeWidth="0.6" />
        <rect x="44" y="88.5" width="8.5" height="3.2" rx="1.4" fill="#FFF7B2" stroke="#FFD166" strokeWidth="0.6" />

        {/* Chrome Front Grille & Bumper */}
        <rect x="22" y="90" width="20" height="2.4" rx="1" fill="url(#tl-chrome-grad)" />
        <rect x="18" y="92.2" width="28" height="2" rx="1" fill="#E6E1D8" />
      </svg>
    </div>
  );
}

/**
 * TimelineClient Component
 *
 * Faithful recreation of user reference image:
 * - Natural continuous scroll flow
 * - Center vertical road track (solid orange for driven path, dashed for road ahead)
 * - Generator transport truck driving along the road track
 * - DYNAMIC DIRECTIONAL 180° TURN: When scrolling up, truck smoothly rotates 180° to face upward
 *   with headlights casting light in the upward direction of motion!
 * - Alternating layout: Year with horizontal connector line on one side directly touching the center node dot,
 *   Chapter and authentic story on the opposite side.
 */
const buildWavyRoadPath = (width: number, amplitude: number, knotYs: number[]) => {
  const centerX = width / 2;
  const safeKnots = knotYs.length >= 2 ? knotYs : [0, 340, 680, 1020, 1360];
  let d = `M ${centerX.toFixed(1)} ${safeKnots[0].toFixed(1)}`;
  const handleOffset = (4 / 3) * amplitude;
  const yFactor = 0.4244;

  for (let i = 0; i < safeKnots.length - 1; i++) {
    const y0 = safeKnots[i];
    const y1 = safeKnots[i + 1];
    const dy = y1 - y0;
    const sign = i % 2 === 0 ? 1 : -1;
    const ctrlX = centerX + sign * handleOffset;
    const cy1 = y0 + dy * yFactor;
    const cy2 = y1 - dy * yFactor;
    d += ` C ${ctrlX.toFixed(1)} ${cy1.toFixed(1)}, ${ctrlX.toFixed(1)} ${cy2.toFixed(1)}, ${centerX.toFixed(1)} ${y1.toFixed(1)}`;
  }

  return d;
};

interface RealisticWavyRoadSvgProps {
  idPrefix: string;
  width: number;
  height: number;
  roadPath: string;
  pathRef: React.RefObject<SVGPathElement | null>;
  smoothProgress: ReturnType<typeof useSpring>;
  variant: "desktop" | "mobile";
}

function RealisticWavyRoadSvg({
  idPrefix,
  width,
  height,
  roadPath,
  pathRef,
  smoothProgress,
  variant,
}: RealisticWavyRoadSvgProps) {
  const isDesktop = variant === "desktop";
  const shadowW = isDesktop ? 72 : 42;
  const shoulderW = isDesktop ? 66 : 38;
  const bevelW = isDesktop ? 58 : 33;
  const edgeLineW = isDesktop ? 52 : 29;
  const asphaltW = isDesktop ? 47 : 25;
  const crownW = isDesktop ? 24 : 13;
  const dashArray = isDesktop ? "14 14" : "9 9";
  const dashW = isDesktop ? 2.5 : 1.8;
  const glowW = isDesktop ? 18 : 10;
  const traceW = isDesktop ? 3.5 : 2.5;
  const patternId = `tl-asphalt-${idPrefix}`;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="5" cy="7" r="0.9" fill="#17181B" fillOpacity="0.45" />
          <circle cx="18" cy="4" r="0.7" fill="#464950" fillOpacity="0.35" />
          <circle cx="29" cy="12" r="1.0" fill="#151618" fillOpacity="0.4" />
          <circle cx="11" cy="20" r="0.8" fill="#42454C" fillOpacity="0.3" />
          <circle cx="24" cy="24" r="0.7" fill="#161719" fillOpacity="0.45" />
          <circle cx="33" cy="30" r="0.9" fill="#484B52" fillOpacity="0.3" />
          <circle cx="7" cy="31" r="0.8" fill="#17181B" fillOpacity="0.4" />
        </pattern>
      </defs>

      {/* Soft Ground Elevation Shadow */}
      <path
        d={roadPath}
        transform="translate(0 3)"
        fill="none"
        stroke="rgba(17, 19, 21, 0.14)"
        strokeWidth={shadowW}
        strokeLinecap="round"
      />
      {/* Gravel / Concrete Embankment Shoulder */}
      <path
        d={roadPath}
        fill="none"
        stroke="#D4CCC0"
        strokeWidth={shoulderW}
        strokeLinecap="round"
      />
      {/* Outer Curb Bevel Edge */}
      <path
        d={roadPath}
        fill="none"
        stroke="#18191C"
        strokeWidth={bevelW}
        strokeLinecap="round"
      />
      {/* Crisp Painted White Highway Edge Borders */}
      <path
        d={roadPath}
        fill="none"
        stroke="#F4F0E8"
        strokeOpacity={0.92}
        strokeWidth={edgeLineW}
        strokeLinecap="round"
      />
      {/* Dark Tarmac Roadbed */}
      <path
        d={roadPath}
        fill="none"
        stroke="#27292D"
        strokeWidth={asphaltW}
        strokeLinecap="round"
      />
      {/* Fine Asphalt Aggregate Grain */}
      <path
        d={roadPath}
        fill="none"
        stroke={`url(#${patternId})`}
        strokeWidth={asphaltW}
        strokeLinecap="round"
      />
      {/* Subtle Crowned Center Asphalt Sheen */}
      <path
        d={roadPath}
        fill="none"
        stroke="#33363C"
        strokeOpacity={0.6}
        strokeWidth={crownW}
        strokeLinecap="round"
      />
      {/* Realistic Dashed Highway Center Divider */}
      <path
        d={roadPath}
        fill="none"
        stroke="#F59E0B"
        strokeOpacity={0.82}
        strokeWidth={dashW}
        strokeDasharray={dashArray}
        strokeLinecap="butt"
      />
      {/* Driven Route Warm Illumination Glow */}
      <motion.path
        d={roadPath}
        fill="none"
        stroke="#FF5500"
        strokeOpacity={0.22}
        strokeWidth={glowW}
        strokeLinecap="round"
        style={{ pathLength: smoothProgress }}
      />
      {/* Active Driven Route Center Trace + Vehicle Tracking Path */}
      <motion.path
        ref={pathRef}
        d={roadPath}
        fill="none"
        stroke="#FF5500"
        strokeWidth={traceW}
        strokeLinecap="round"
        style={{ pathLength: smoothProgress }}
      />
    </svg>
  );
}

export function TimelineClient({ items }: TimelineClientProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Framer Motion scroll tracking: starts at 2009 (58% vh) and finishes cleanly at 2029 (78% vh)
  const { scrollY, scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 58%", "end 78%"],
  });

  // Real-time scroll direction detection without jitter
  useEffect(() => {
    return scrollY.on("change", (current) => {
      const prev = scrollY.getPrevious() ?? current;
      const diff = current - prev;
      if (diff < -3) {
        setIsScrollingUp(true);
      } else if (diff > 3) {
        setIsScrollingUp(false);
      }
    });
  }, [scrollY]);

  // Relaxed heavy-truck inertia while ensuring full completion to 100%
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 34,
    damping: 22,
    mass: 1.3,
    restDelta: 0.0005,
  });

  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const desktopVehicleRef = useRef<HTMLDivElement>(null);
  const desktopSteerRef = useRef<HTMLDivElement>(null);
  const mobileVehicleRef = useRef<HTMLDivElement>(null);
  const mobileSteerRef = useRef<HTMLDivElement>(null);

  const [desktopRoad, setDesktopRoad] = useState({
    width: 160,
    height: 1600,
    knots: [20, 410, 800, 1190, 1560],
  });
  const [mobileRoad, setMobileRoad] = useState({
    width: 64,
    height: 1250,
    knots: [20, 320, 620, 920, 1210],
  });

  const desktopRoadPath = buildWavyRoadPath(desktopRoad.width, 26, desktopRoad.knots);
  const mobileRoadPath = buildWavyRoadPath(mobileRoad.width, 9, mobileRoad.knots);

  const syncVehicleToRoad = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));

    const updateOne = (
      pathEl: SVGPathElement | null,
      vehicleEl: HTMLDivElement | null,
      steerEl: HTMLDivElement | null,
      extraScale = 1
    ) => {
      if (!pathEl || !vehicleEl || !steerEl) return;
      const totalLen = pathEl.getTotalLength();
      if (!totalLen || totalLen <= 0) return;

      const dist = clamped * totalLen;
      const pt = pathEl.getPointAtLength(dist);
      const delta = Math.min(10, totalLen * 0.02);
      const p1 = pathEl.getPointAtLength(Math.max(0, dist - delta));
      const p2 = pathEl.getPointAtLength(Math.min(totalLen, dist + delta));
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const angleDeg =
        dx === 0 && dy === 0 ? 0 : Math.atan2(-dx, dy) * (180 / Math.PI);

      vehicleEl.style.transform = `translate3d(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${extraScale})`;
      steerEl.style.transform = `rotate(${angleDeg.toFixed(2)}deg)`;
    };

    updateOne(desktopPathRef.current, desktopVehicleRef.current, desktopSteerRef.current, 1);
    updateOne(mobilePathRef.current, mobileVehicleRef.current, mobileSteerRef.current, 0.68);
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    syncVehicleToRoad(latest);
  });

  useEffect(() => {
    const measureRoads = () => {
      if (desktopTrackRef.current && containerRef.current) {
        const trackRect = desktopTrackRef.current.getBoundingClientRect();
        if (trackRect.height > 0 && trackRect.width > 0) {
          const dots = Array.from(
            containerRef.current.querySelectorAll<HTMLElement>('[data-timeline-dot="desktop"]')
          );
          const knots = dots
            .map((el) => {
              const r = el.getBoundingClientRect();
              return r.top + r.height / 2 - trackRect.top;
            })
            .filter((y) => Number.isFinite(y));

          if (knots.length >= 2) {
            setDesktopRoad({
              width: Math.round(trackRect.width),
              height: Math.round(trackRect.height),
              knots,
            });
          }
        }
      }

      if (mobileTrackRef.current && containerRef.current) {
        const trackRect = mobileTrackRef.current.getBoundingClientRect();
        if (trackRect.height > 0 && trackRect.width > 0) {
          const dots = Array.from(
            containerRef.current.querySelectorAll<HTMLElement>('[data-timeline-dot="mobile"]')
          );
          const knots = dots
            .map((el) => {
              const r = el.getBoundingClientRect();
              return r.top + r.height / 2 - trackRect.top;
            })
            .filter((y) => Number.isFinite(y));

          if (knots.length >= 2) {
            setMobileRoad({
              width: Math.round(trackRect.width),
              height: Math.round(trackRect.height),
              knots,
            });
          }
        }
      }
    };

    measureRoads();
    const ro = new ResizeObserver(() => {
      measureRoads();
      requestAnimationFrame(() => syncVehicleToRoad(smoothProgress.get()));
    });
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    window.addEventListener("resize", measureRoads);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureRoads);
    };
  }, [items.length, t, smoothProgress]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      syncVehicleToRoad(smoothProgress.get());
    });
    return () => cancelAnimationFrame(id);
  }, [desktopRoad, mobileRoad, smoothProgress]);

  // Sync active milestone index directly with the truck's position along the track
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (items.length <= 1) return;
    const idx = Math.min(
      items.length - 1,
      Math.max(0, Math.round(latest * (items.length - 1)))
    );
    setActiveIndex(idx);
  });

  const activeItem = items[activeIndex] || items[0];

  return (
    <section className="w-full py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-12 bg-[#FAF8F5] border-b border-[#E8E2D9] relative z-10 overflow-hidden">
      
      {/* Title Block (Zero Pill Badges) */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24 relative z-10">
        <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#111315] font-['Poppins',sans-serif] tracking-tight leading-[1.12]">
          {t("about.timeline.title", "Milestones of Excellence")}
        </h2>
        <p className="text-base sm:text-lg text-[#524E48] font-['Outfit',sans-serif] leading-relaxed mt-4">
          {t("about.timeline.desc", "Follow our operational roadmap from a single generator in 2009 to Maharashtra's leading power infrastructure partner.")}
        </p>
      </div>

      {/* Main Roadmap Timeline Container */}
      <div ref={containerRef} className="max-w-5xl mx-auto relative min-h-[1250px] sm:min-h-[1600px]">
        
        {/* ======================================================== */}
        {/* DESKTOP WAVY ROAD TRACK (Centered at left-1/2) */}
        {/* ======================================================== */}
        <div
          ref={desktopTrackRef}
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[160px] z-0 pointer-events-none"
        >
          <RealisticWavyRoadSvg
            idPrefix="desktop"
            width={desktopRoad.width}
            height={desktopRoad.height}
            roadPath={desktopRoadPath}
            pathRef={desktopPathRef}
            smoothProgress={smoothProgress}
            variant="desktop"
          />
        </div>

        {/* DESKTOP VEHICLE LAYER (z-30: renders above milestone dots at z-20) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[160px] z-30 pointer-events-none">
          {/* Generator Truck Driving Along the Wavy Curve + Upright Milestone Card */}
          <div
            ref={desktopVehicleRef}
            style={{ top: 0, left: 0 }}
            className="absolute z-30 pointer-events-none will-change-transform"
          >
            <div ref={desktopSteerRef} className="will-change-transform">
              <motion.div
                animate={{ rotate: isScrollingUp ? 180 : 0 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                  mass: 1.1,
                }}
                style={{ transformOrigin: "50% 50%" }}
              >
                <GeneratorTruckVehicle />
              </motion.div>
            </div>

            {/* Square Milestone Visual Card synced to truck headlight & active chapter */}
            {activeItem?.image && (
              <motion.div
                animate={{ y: isScrollingUp ? -176 : 54 }}
                transition={{
                  type: "spring",
                  stiffness: 170,
                  damping: 20,
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[108px] h-[108px] lg:w-[118px] lg:h-[118px] rounded-2xl bg-white/95 backdrop-blur-xs border-2 border-[#FF5500]/45 shadow-[0_14px_34px_rgba(255,85,0,0.22)] p-1 overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full rounded-xl overflow-hidden bg-[#111315]"
                  >
                    <Image
                      src={activeItem.image}
                      alt={activeItem.imageAlt || activeItem.title}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-mono font-bold text-white tracking-wider drop-shadow-xs truncate">
                      {activeItem.year}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>

        {/* ======================================================== */}
        {/* MOBILE WAVY ROAD TRACK (Left-aligned at left-7) */}
        {/* ======================================================== */}
        <div
          ref={mobileTrackRef}
          className="md:hidden absolute left-7 -translate-x-1/2 top-0 bottom-0 w-[64px] z-0 pointer-events-none"
        >
          <RealisticWavyRoadSvg
            idPrefix="mobile"
            width={mobileRoad.width}
            height={mobileRoad.height}
            roadPath={mobileRoadPath}
            pathRef={mobilePathRef}
            smoothProgress={smoothProgress}
            variant="mobile"
          />
        </div>

        {/* MOBILE VEHICLE LAYER (z-30: renders above mobile dots) */}
        <div className="md:hidden absolute left-7 -translate-x-1/2 top-0 bottom-0 w-[64px] z-30 pointer-events-none">
          <div
            ref={mobileVehicleRef}
            style={{ top: 0, left: 0 }}
            className="absolute z-30 pointer-events-none will-change-transform"
          >
            <div ref={mobileSteerRef} className="will-change-transform">
              <motion.div
                animate={{ rotate: isScrollingUp ? 180 : 0 }}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 20,
                  mass: 1.1,
                }}
                style={{ transformOrigin: "50% 50%" }}
              >
                <GeneratorTruckVehicle />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* TIMELINE MILESTONE NODES (Alternating layout from reference) */}
        {/* ======================================================== */}
        <div className="flex flex-col gap-32 sm:gap-44 lg:gap-52 relative z-10 pt-4 pb-12">
          {items.map((item, index) => {
            const isLeft = index % 2 === 0;
            const chapter = t(`about.timeline.item${index + 1}Chapter`, item.chapter || `Chapter ${index + 1}`);
            const title = t(`about.timeline.item${index + 1}Title`, item.title);
            const desc = t(`about.timeline.item${index + 1}Desc`, item.description);

            return (
              <div
                key={item.id}
                className={cn(
                  "relative flex flex-col md:flex-row items-start w-full",
                  "pl-20 md:pl-0"
                )}
              >
                {/* ------------------------------------------ */}
                {/* DESKTOP LAYOUT (md: and above) */}
                {/* ------------------------------------------ */}

                {/* Left Side (50% width) */}
                <div className="hidden md:flex w-1/2 items-start justify-end text-right">
                  {isLeft ? (
                    /* Left is YEAR + Connector Line ending at road curb */
                    <div className="flex items-center justify-end w-full">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111315] font-['Poppins',sans-serif] tracking-tight hover:text-[#FF5500] transition-colors leading-none">
                        {item.year}
                      </span>
                      <div className="w-12 sm:w-16 lg:w-20 h-[2px] bg-[#A8A29E] ml-4 sm:ml-6 mr-9 lg:mr-11" />
                    </div>
                  ) : (
                    /* Left is CHAPTER + Authentic Story */
                    <div className="flex flex-col items-end pr-20 lg:pr-24 max-w-md ml-auto">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#FF5500] leading-tight">
                        {chapter}
                      </h3>
                      <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#111315]/75 mt-1 font-['Poppins',sans-serif]">
                        {title}
                      </div>
                      <p className="text-sm sm:text-base text-[#403C36] font-['Outfit',sans-serif] leading-relaxed mt-2.5">
                        {desc}
                      </p>
                    </div>
                  )}
                </div>

                {/* Center Node Circle Dot (on the wavy road line) */}
                <div
                  data-timeline-dot="desktop"
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 z-20 items-center justify-center"
                >
                  <div className="w-4 h-4 rounded-full bg-[#FF5500] ring-[3px] ring-[#FAF8F5] shadow-md" />
                </div>

                {/* Right Side (50% width) */}
                <div className="hidden md:flex w-1/2 items-start justify-start text-left">
                  {isLeft ? (
                    /* Right is CHAPTER + Authentic Story */
                    <div className="flex flex-col items-start pl-20 lg:pl-24 max-w-md">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#FF5500] leading-tight">
                        {chapter}
                      </h3>
                      <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#111315]/75 mt-1 font-['Poppins',sans-serif]">
                        {title}
                      </div>
                      <p className="text-sm sm:text-base text-[#403C36] font-['Outfit',sans-serif] leading-relaxed mt-2.5">
                        {desc}
                      </p>
                    </div>
                  ) : (
                    /* Right is Connector Line + YEAR */
                    <div className="flex items-center justify-start w-full">
                      <div className="w-12 sm:w-16 lg:w-20 h-[2px] bg-[#A8A29E] ml-9 lg:ml-11 mr-4 sm:mr-6" />
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111315] font-['Poppins',sans-serif] tracking-tight hover:text-[#FF5500] transition-colors leading-none">
                        {item.year}
                      </span>
                    </div>
                  )}
                </div>

                {/* ------------------------------------------ */}
                {/* MOBILE LAYOUT (< md:) */}
                {/* ------------------------------------------ */}
                <div className="md:hidden flex flex-col items-start text-left">
                  {/* Mobile Node Dot */}
                  <div
                    data-timeline-dot="mobile"
                    className="absolute left-7 -translate-x-1/2 top-1.5 z-20"
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-[#FF5500] ring-3 ring-[#FAF8F5]" />
                  </div>

                  <span className="text-3xl font-extrabold text-[#FF5500] font-['Poppins',sans-serif] tracking-tight mb-1">
                    {item.year}
                  </span>
                  <div className="text-xl font-serif font-bold text-[#111315] leading-snug">
                    {chapter} &bull; {title}
                  </div>
                  <p className="text-sm text-[#403C36] font-['Outfit',sans-serif] leading-relaxed mt-2">
                    {desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
