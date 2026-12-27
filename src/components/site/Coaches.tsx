import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Award,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  Leaf,
  Medal,
  RotateCw,
  ShieldCheck,
  Trophy,
  Waves,
} from "lucide-react";
import coachTeja from "@/assets/coach-teja.jpg";
import coachHanif from "@/assets/coach-hanif.jpg";
import coachVenkat from "@/assets/coach-venkat.jpg";
import coachSivali from "@/assets/coach-sivali.jpg";
import coachPugazh from "@/assets/coach-pugazh.jpg";
import coachSuriya from "@/assets/coach-suriya.jpg";
import coachBhuvanesh from "@/assets/coach-bhuvanesh.jpg";
import coachJayasri from "@/assets/coach-jayasri.jpg";
import coachDhvya from "@/assets/coach-dhvya.jpg";
import coachLochana from "@/assets/coach-lochana.jpg";
import coachPonvanna from "@/assets/coach-ponvanna.jpg";
import coachDibi from "@/assets/coach-dibi.jpg";
import coachVaroon from "@/assets/coach-varoon.jpg";
import coachAjay from "@/assets/coach-ajay.jpg";

export interface CoachProfile {
  name: string;
  sport: string;
  image?: string;
  education?: string[];
  professionalQualifications?: string[];
  achievements?: string[];
}

const coaches: CoachProfile[] = [
  { name: "Teja", sport: "Parkour, Volleyball", image: coachTeja },
  { name: "Mohammad Hanif", sport: "Silambam", image: coachHanif },
  { name: "Venkat Bala", sport: "Football", image: coachVenkat },
  { name: "Sivali", sport: "Basketball", image: coachSivali },
  { name: "Pugazh", sport: "Football", image: coachPugazh },
  { name: "Suriya", sport: "Athletics", image: coachSuriya },
  { name: "Bhuvanesh", sport: "Multisports", image: coachBhuvanesh },
  { name: "Jayasri", sport: "Frisbee", image: coachJayasri },
  { name: "Dhvya", sport: "Gymnastics", image: coachDhvya },
  { name: "Lochana", sport: "Kho Kho", image: coachLochana },
  { name: "Ponvanna Kumar", sport: "Swimming, Skating", image: coachPonvanna },
  {
    name: "Dibi",
    sport: "Hockey (National), Kho Kho (University), Volleyball (University)",
    image: coachDibi,
  },
  { name: "Varoon", sport: "Kho Kho", image: coachVaroon },
  { name: "Ajay", sport: "Gymnastics", image: coachAjay },
  {
    name: "Monika",
    sport: "Gymnastics",
    education: [
      "HSSLC & HSLC (2018, 2020) – Padma Seshadri Bala Bhavan Senior Secondary School",
      "Bachelor of Sports and Exercise Sciences (2020–2024) – Sri Ramachandra Institute of Higher Education & Research",
      "Masters in Fitness and Exercise Rehabilitation (Pursuing) – YMCA College of Physical Education",
    ],
    professionalQualifications: [
      "Completed 6-week NIS Gymnastics Coaching Course (2025)",
      "Completed FIG International Judges Course – DMT (2025)",
      "Completed GFI Trampoline National Judges Course (2025)",
    ],
    achievements: [
      "Gold Medal – CBSE National Gymnastics Championship (Under-19), Allahabad",
      "4× Gold Medal – State Games Chief Minister's Trophy Gymnastics (2017, 2019, 2024, 2025)",
      "Represented Tamil Nadu in 20 National Gymnastics Championships",
    ],
  },
];

function getSportLanyardStyle(sport: string) {
  const s = sport.toLowerCase();
  if (s.includes("athletics") || s.includes("parkour") || s.includes("volleyball")) {
    return {
      gradient: "from-[#F05023] to-[#d43d14]",
      Icon: Flame,
    };
  }
  if (s.includes("silambam") || s.includes("kho")) {
    return {
      gradient: "from-[#13254C] to-[#0b1733]",
      Icon: Award,
    };
  }
  if (s.includes("football") || s.includes("frisbee")) {
    return {
      gradient: "from-[#1EAA5D] to-[#158547]",
      Icon: Trophy,
    };
  }
  if (s.includes("basketball") || s.includes("swimming") || s.includes("skating")) {
    return {
      gradient: "from-[#FFB800] to-[#d99b00]",
      Icon: Waves,
    };
  }
  if (s.includes("hockey") || s.includes("gymnastics")) {
    return {
      gradient: "from-[#DC2626] to-[#991B1B]",
      Icon: Dumbbell,
    };
  }
  return {
    gradient: "from-[#DC2626] to-[#991B1B]",
    Icon: Activity,
  };
}

const pendulumConfigs = [
  { duration: 3.6, delay: -0.4, angle: 2.0 },
  { duration: 4.3, delay: -1.8, angle: 1.8 },
  { duration: 3.9, delay: -2.9, angle: 2.2 },
  { duration: 4.7, delay: -0.9, angle: 1.7 },
  { duration: 3.5, delay: -3.2, angle: 2.0 },
  { duration: 4.5, delay: -1.3, angle: 1.9 },
  { duration: 4.1, delay: -2.4, angle: 2.1 },
  { duration: 3.8, delay: -0.7, angle: 1.8 },
  { duration: 4.6, delay: -3.5, angle: 1.7 },
  { duration: 3.7, delay: -1.9, angle: 2.0 },
  { duration: 4.4, delay: -2.7, angle: 1.9 },
  { duration: 4.0, delay: -0.2, angle: 2.1 },
  { duration: 4.2, delay: -1.5, angle: 1.8 },
];

export function Coaches() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isVisibleRef = useRef(true);
  const offsetRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const lastMoveXRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [dragTiltDeg, setDragTiltDeg] = useState(0);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  // Observe visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Continuous live auto-scrolling marquee
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        const singleWidth = track.scrollWidth / 2;
        if (
          singleWidth > 0 &&
          isVisibleRef.current &&
          !isHoveredRef.current &&
          !isDraggingRef.current
        ) {
          offsetRef.current -= speedPxPerSec * dt;
          if (offsetRef.current <= -singleWidth) {
            offsetRef.current += singleWidth;
          } else if (offsetRef.current > 0) {
            offsetRef.current -= singleWidth;
          }
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const normalizeOffset = (nextOffset: number) => {
    const track = trackRef.current;
    if (!track) return nextOffset;
    const singleWidth = track.scrollWidth / 2;
    if (singleWidth <= 0) return nextOffset;
    let val = nextOffset;
    while (val <= -singleWidth) val += singleWidth;
    while (val > 0) val -= singleWidth;
    return val;
  };

  const startDrag = (clientX: number) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);
    dragStartXRef.current = clientX;
    dragStartOffsetRef.current = offsetRef.current;
    lastMoveXRef.current = clientX;
  };

  const moveDrag = (clientX: number) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const totalDx = clientX - dragStartXRef.current;
    if (Math.abs(totalDx) > 6) {
      hasDraggedRef.current = true;
    }
    const deltaDx = clientX - lastMoveXRef.current;
    lastMoveXRef.current = clientX;

    offsetRef.current = normalizeOffset(dragStartOffsetRef.current + totalDx);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;

    const tilt = Math.max(-5, Math.min(5, deltaDx * 0.45));
    setDragTiltDeg(tilt);
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    setDragTiltDeg(0);
  };

  const nudge = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const step = direction === "left" ? -300 : 300;
    offsetRef.current = normalizeOffset(offsetRef.current + step);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  const handleCardClick = (name: string) => {
    if (hasDraggedRef.current) return;
    setFlippedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const duplicatedCoaches = [...coaches, ...coaches];

  return (
    <section
      ref={sectionRef}
      id="coaches"
      className="relative py-20 md:py-24 bg-[color:var(--color-cream)] overflow-x-clip"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        endDrag();
      }}
    >
      <style>{`
        @keyframes pendulum-swing {
          0%, 100% {
            transform: rotate(calc(var(--swing-angle, 2deg) * -1));
          }
          50% {
            transform: rotate(var(--swing-angle, 2deg));
          }
        }
        .pendulum-swing-body {
          transform-origin: top center;
          animation: pendulum-swing var(--swing-duration, 4s) ease-in-out var(--swing-delay, 0s) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pendulum-swing-body {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#13254C] leading-tight">
            Our <span className="text-[#F05023]">Coaches</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Qualified, experienced, and passionate mentors who guide children to discover their
            potential through sports.
          </p>
          <p className="mt-2 text-xs font-semibold text-slate-500">
            Click any coach ID badge to flip &amp; view profile
          </p>
        </div>
      </div>

      {/* Hanging Display Area */}
      <div className="relative mt-16">
        {/* Fixed Horizontal Wooden Sports-Themed Hanging Rod */}
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
          {/* Subtle Sports-Themed Decorations Along the Rod */}
          <div className="relative h-5 w-full rounded-full bg-gradient-to-b from-[#D49A5A] via-[#A96A30] to-[#744218] shadow-[0_6px_14px_rgba(116,66,24,0.35)] border border-[#653712]/70 z-20 flex items-center justify-between">
            {/* Left Leaf & Rope Wrapping */}
            <div className="flex items-center gap-2 pl-2">
              <Leaf className="w-5 h-5 text-[#1EAA5D] fill-[#1EAA5D]/80 -rotate-45 -mt-4 drop-shadow-sm" />
              <div className="w-3 h-6 rounded-xs bg-gradient-to-r from-[#E5C99B] via-[#D2AE74] to-[#B68E52] border border-[#9E7840]/60 shadow-sm" />
            </div>

            {/* Left Sports Accents: Football & Cone */}
            <div className="hidden sm:flex items-center gap-5 -mt-7">
              <span
                aria-hidden="true"
                className="text-2xl drop-shadow-md select-none"
                title="Football"
              >
                ⚽
              </span>
              <span
                aria-hidden="true"
                className="w-5 h-6 bg-gradient-to-b from-[#F05023] to-[#d43d14] clip-triangle rounded-b-xs border-b-4 border-white/90 shadow-md inline-block"
                style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
              />
            </div>

            {/* Center Rope Wrap & Whistle / Medal */}
            <div className="hidden md:flex items-center gap-4 -mt-5">
              <div className="w-3 h-6 rounded-xs bg-gradient-to-r from-[#E5C99B] via-[#D2AE74] to-[#B68E52] border border-[#9E7840]/60 shadow-sm mt-5" />
              <div className="flex items-center gap-1.5 bg-[#FFB800] text-[#13254C] px-2.5 py-1 rounded-full shadow-md border border-amber-300 text-[11px] font-extrabold">
                <Medal className="w-3.5 h-3.5" />
                <span>LITTLE SPARTANS</span>
              </div>
              <div className="w-3 h-6 rounded-xs bg-gradient-to-r from-[#E5C99B] via-[#D2AE74] to-[#B68E52] border border-[#9E7840]/60 shadow-sm mt-5" />
            </div>

            {/* Right Sports Accents: Basketball & Tennis Ball */}
            <div className="hidden sm:flex items-center gap-5 -mt-7">
              <span
                aria-hidden="true"
                className="text-2xl drop-shadow-md select-none"
                title="Basketball"
              >
                🏀
              </span>
              <span
                aria-hidden="true"
                className="text-xl drop-shadow-md select-none"
                title="Tennis"
              >
                🎾
              </span>
            </div>

            {/* Right Rope Wrapping & Leaf */}
            <div className="flex items-center gap-2 pr-2">
              <div className="w-3 h-6 rounded-xs bg-gradient-to-r from-[#E5C99B] via-[#D2AE74] to-[#B68E52] border border-[#9E7840]/60 shadow-sm" />
              <Leaf className="w-5 h-5 text-[#1EAA5D] fill-[#1EAA5D]/80 rotate-45 -mt-4 drop-shadow-sm" />
            </div>
          </div>
        </div>

        {/* Left / Right Navigation Arrows outside card track */}
        <button
          type="button"
          onClick={() => nudge("left")}
          aria-label="Scroll coaches left"
          className="hidden md:flex absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#F05023] text-white shadow-lg hover:bg-[#d43d14] hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => nudge("right")}
          aria-label="Scroll coaches right"
          className="hidden md:flex absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#F05023] text-white shadow-lg hover:bg-[#d43d14] hover:scale-105 active:scale-95 transition-all items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Continuous Marquee Viewport */}
        <div
          className={`overflow-hidden pt-0 pb-10 -mt-1.5 ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
          onMouseDown={(e) => startDrag(e.clientX)}
          onMouseMove={(e) => moveDrag(e.clientX)}
          onMouseUp={endDrag}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          onTouchMove={(e) => moveDrag(e.touches[0].clientX)}
          onTouchEnd={endDrag}
        >
          <div ref={trackRef} className="flex w-max will-change-transform">
            {duplicatedCoaches.map((coach, idx) => {
              const { gradient: lanyardGradient, Icon: SportIcon } = getSportLanyardStyle(
                coach.sport,
              );
              const cfg = pendulumConfigs[idx % pendulumConfigs.length];
              const isFlipped = !!flippedMap[coach.name];

              return (
                <div
                  key={`${coach.name}-${idx}`}
                  className="shrink-0 px-3 sm:px-4 flex flex-col items-center origin-top transition-transform duration-300 ease-out"
                  style={{ transform: `rotate(${dragTiltDeg}deg)` }}
                >
                  {/* Fixed Hanging Attachment: Brushed Metal Hook + Sport Lanyard + Silver Clip */}
                  <div className="w-4 h-3.5 rounded-t-full border-2 border-slate-400 bg-gradient-to-b from-slate-100 to-slate-300 shadow-sm z-20" />
                  <div
                    className={`w-6 h-12 bg-gradient-to-b ${lanyardGradient} shadow-inner border-x border-black/15 flex items-center justify-center rounded-b-xs`}
                  >
                    <SportIcon className="w-3.5 h-3.5 text-white/95 drop-shadow-xs" />
                  </div>
                  <div className="w-7 h-4 bg-gradient-to-b from-slate-100 via-slate-200 to-slate-400 border border-slate-400 rounded-xs shadow-sm z-10 flex items-center justify-center">
                    <div className="w-3 h-1 bg-slate-500 rounded-full" />
                  </div>

                  {/* Independent Swinging Card Wrapper (separated from 3D flip) */}
                  <div
                    className="pendulum-swing-body -mt-0.5"
                    style={
                      {
                        "--swing-duration": `${cfg.duration}s`,
                        "--swing-delay": `${cfg.delay}s`,
                        "--swing-angle": `${cfg.angle}deg`,
                      } as React.CSSProperties
                    }
                  >
                    {/* Inner 3D Flip Container */}
                    <button
                      type="button"
                      onClick={() => handleCardClick(coach.name)}
                      aria-label={`Flip ID badge for ${coach.name}`}
                      aria-pressed={isFlipped}
                      className="w-[240px] sm:w-[265px] h-[395px] sm:h-[415px] cursor-pointer text-left focus:outline-none group block"
                      style={{ perspective: "1000px" }}
                    >
                      <div
                        className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          transformStyle: "preserve-3d",
                          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                        }}
                      >
                        {/* FRONT FACE */}
                        <div
                          className="absolute inset-0 w-full h-full flex flex-col bg-white border border-slate-200 shadow-lg group-hover:shadow-xl rounded-b-2xl overflow-hidden"
                          style={{ backfaceVisibility: "hidden" }}
                        >
                          {/* ID Card Slot Punch */}
                          <div className="pt-2 pb-1 flex justify-center bg-white shrink-0">
                            <div className="w-10 h-1.5 rounded-full bg-slate-200 border border-slate-300" />
                          </div>

                          {/* Coach Profile Photo */}
                          <div className="w-full h-60 sm:h-64 overflow-hidden bg-slate-100 shrink-0">
                            {coach.image ? (
                              <img
                                src={coach.image}
                                alt={`${coach.name} - ${coach.sport} Coach`}
                                loading="lazy"
                                draggable={false}
                                className="w-full h-full object-cover object-top pointer-events-none"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-[#FFF4E8] to-orange-100/70 flex flex-col items-center justify-center text-[#13254C]">
                                <div className="w-20 h-20 rounded-full bg-[#13254C] text-white flex items-center justify-center text-2xl font-black shadow-md">
                                  {coach.name.slice(0, 2).toUpperCase()}
                                </div>
                                <span className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#F05023]">
                                  {coach.sport}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Front Card Body */}
                          <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                            <div>
                              <h3 className="text-lg sm:text-xl font-extrabold text-[#13254C] leading-snug truncate">
                                {coach.name}
                              </h3>
                              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#F05023]">
                                {coach.sport}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium text-slate-500">
                              <span className="flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4 text-[#1EAA5D] shrink-0" />
                                Coaches
                              </span>
                              <RotateCw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </div>
                          </div>
                        </div>

                        {/* BACK FACE */}
                        <div
                          className="absolute inset-0 w-full h-full flex flex-col bg-white border border-slate-200 shadow-lg rounded-b-2xl overflow-hidden"
                          style={{
                            backfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                          }}
                        >
                          {/* ID Card Slot Punch */}
                          <div className="pt-2 pb-1 flex justify-center bg-[#13254C] shrink-0">
                            <div className="w-10 h-1.5 rounded-full bg-white/40" />
                          </div>

                          <div className="p-5 flex flex-col flex-1 justify-between text-[#13254C]">
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F05023]">
                                  Little Spartans Coach
                                </span>
                                <Award className="w-4 h-4 text-[#FFB800]" />
                              </div>

                              <h3 className="mt-2 text-xl font-extrabold leading-snug">
                                {coach.name}
                              </h3>
                              <p className="mt-0.5 text-xs font-bold uppercase tracking-widest text-[#1EAA5D]">
                                {coach.sport}
                              </p>

                              {coach.education ||
                              coach.professionalQualifications ||
                              coach.achievements ? (
                                <div className="mt-2.5 pt-2 border-t border-slate-200 space-y-1.5 text-[10px] text-slate-600 leading-snug overflow-y-auto max-h-[245px] pr-1">
                                  {coach.education && (
                                    <div>
                                      <span className="font-bold text-[#13254C] block">
                                        Education
                                      </span>
                                      <ul className="list-disc pl-3.5 space-y-0.5">
                                        {coach.education.map((ed) => (
                                          <li key={ed}>{ed}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {coach.professionalQualifications && (
                                    <div>
                                      <span className="font-bold text-[#13254C] block">
                                        Professional Qualifications
                                      </span>
                                      <ul className="list-disc pl-3.5 space-y-0.5">
                                        {coach.professionalQualifications.map((pq) => (
                                          <li key={pq}>{pq}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {coach.achievements && (
                                    <div>
                                      <span className="font-bold text-[#13254C] block">
                                        Sports Achievements
                                      </span>
                                      <ul className="list-disc pl-3.5 space-y-0.5">
                                        {coach.achievements.map((ach) => (
                                          <li key={ach}>{ach}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="mt-3 pt-2.5 border-t border-slate-200 space-y-2 text-[11px] text-slate-600 leading-snug">
                                  <div>
                                    <span className="font-bold text-[#13254C] block">
                                      Specialization
                                    </span>
                                    {coach.sport}
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#13254C] block">
                                      Key Coaching Skills
                                    </span>
                                    {coach.sport} fundamentals, teamwork &amp; fun-based drills.
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#13254C] block">
                                      Coaching Philosophy
                                    </span>
                                    Making learning fun, building confidence and helping every child
                                    enjoy sports.
                                  </div>
                                  <div>
                                    <span className="font-bold text-[#13254C] block">
                                      Coaching Style
                                    </span>
                                    Fun, friendly and energetic, encouraging every child to
                                    participate and give their best.
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] font-medium text-slate-600">
                              <span className="flex items-center gap-1.5">
                                <ShieldCheck className="w-4 h-4 text-[#1EAA5D] shrink-0" />
                                Background Verified &amp; Child-Safety Trained
                              </span>
                              <RotateCw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
