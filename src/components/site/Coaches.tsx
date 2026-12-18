import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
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

export interface CoachProfile {
  name: string;
  sport: string;
  image: string;
}

const coaches: CoachProfile[] = [
  { name: "Teja", sport: "Athletics", image: coachTeja },
  { name: "Mohammad Hanif", sport: "Silambam", image: coachHanif },
  { name: "Venkat Bala", sport: "Football", image: coachVenkat },
  { name: "Sivali", sport: "Basketball", image: coachSivali },
  { name: "Pugazh", sport: "Hockey", image: coachPugazh },
  { name: "Suriya", sport: "Athletics", image: coachSuriya },
  { name: "Bhuvanesh", sport: "Multisports", image: coachBhuvanesh },
  { name: "Jayasri", sport: "Frisbee", image: coachJayasri },
  { name: "Dhvya", sport: "Gymnastics", image: coachDhvya },
  { name: "Lochana", sport: "Multisports", image: coachLochana },
  { name: "Ponvanna Kumar", sport: "Multisports", image: coachPonvanna },
  { name: "Dibi", sport: "Multisports", image: coachDibi },
];

const lanyardColors = [
  "from-[#F05023] to-[#d43d14]",
  "from-[#13254C] to-[#0b1733]",
  "from-[#1EAA5D] to-[#158547]",
  "from-[#FFB800] to-[#d99b00]",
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

  const [isDragging, setIsDragging] = useState(false);
  const [swingDeg, setSwingDeg] = useState(0);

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
    const speedPxPerSec = 55;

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
    setIsDragging(true);
    dragStartXRef.current = clientX;
    dragStartOffsetRef.current = offsetRef.current;
    lastMoveXRef.current = clientX;
  };

  const moveDrag = (clientX: number) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const totalDx = clientX - dragStartXRef.current;
    const deltaDx = clientX - lastMoveXRef.current;
    lastMoveXRef.current = clientX;

    offsetRef.current = normalizeOffset(dragStartOffsetRef.current + totalDx);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;

    const tilt = Math.max(-5, Math.min(5, deltaDx * 0.45));
    setSwingDeg(tilt);
  };

  const endDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    setSwingDeg(0);
  };

  const nudge = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const step = direction === "left" ? -300 : 300;
    offsetRef.current = normalizeOffset(offsetRef.current + step);
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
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
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="chip !bg-[#E5F7EE] !text-[#1EAA5D] !border-[#1EAA5D]/20">
            Our Coaches
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#13254C] leading-tight">
            Our <span className="text-[#F05023]">Coaches</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Qualified, experienced, and passionate mentors who guide children to discover their
            potential through sports.
          </p>
        </div>
      </div>

      {/* Hanging Display Area */}
      <div className="relative mt-12">
        {/* Fixed Horizontal Metallic Hanging Rod */}
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="relative h-3.5 w-full rounded-full bg-gradient-to-b from-slate-300 via-slate-100 to-slate-400 shadow-md border border-slate-400/60 z-20">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-5 rounded-sm bg-slate-500 border border-slate-600 shadow" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-5 rounded-sm bg-slate-500 border border-slate-600 shadow" />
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
          className={`overflow-hidden pt-0 pb-8 -mt-1.5 ${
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
              const lanyardGradient = lanyardColors[idx % lanyardColors.length];
              return (
                <div
                  key={`${coach.name}-${idx}`}
                  className="shrink-0 px-3 sm:px-4 flex flex-col items-center origin-top transition-transform duration-300 ease-out"
                  style={{
                    transform: `rotate(${swingDeg}deg)`,
                  }}
                >
                  {/* Metal Hook on Rod */}
                  <div className="w-4 h-3 rounded-t-full border-2 border-slate-500 bg-slate-200 shadow-sm z-20" />

                  {/* Colourful Lanyard Strap */}
                  <div
                    className={`w-4 h-10 bg-gradient-to-b ${lanyardGradient} shadow-inner border-x border-black/10`}
                  />

                  {/* Realistic Metal Clip */}
                  <div className="w-6 h-3.5 bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-500 rounded-xs shadow-sm z-10 flex items-center justify-center">
                    <div className="w-2.5 h-1 bg-slate-600 rounded-full" />
                  </div>

                  {/* Straight Vertical Rectangular ID Card */}
                  <div
                    className="w-[240px] sm:w-[265px] flex flex-col bg-white border border-slate-200 shadow-lg hover:shadow-xl transition-shadow duration-300 -mt-0.5"
                    style={{ borderRadius: "0px" }}
                  >
                    {/* ID Card Slot Punch */}
                    <div className="pt-2 pb-1 flex justify-center bg-white">
                      <div className="w-10 h-1.5 rounded-full bg-slate-200 border border-slate-300" />
                    </div>

                    {/* Coach Profile Photo */}
                    <div
                      className="w-full h-60 sm:h-64 overflow-hidden bg-slate-100 shrink-0"
                      style={{ borderRadius: "0px" }}
                    >
                      <img
                        src={coach.image}
                        alt={`${coach.name} - ${coach.sport} Coach`}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-cover object-top pointer-events-none"
                        style={{ borderRadius: "0px" }}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <span
                          className="inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#E5F7EE] text-[#1EAA5D]"
                          style={{ borderRadius: "0px" }}
                        >
                          Qualified Mentor
                        </span>

                        <h3 className="mt-2.5 text-lg sm:text-xl font-extrabold text-emerald-950 leading-snug">
                          {coach.name}
                        </h3>

                        <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#F05023]">
                          {coach.sport}
                        </p>
                      </div>

                      <div>
                        <div className="border-t border-slate-200 my-3.5" />
                        <div className="flex items-center gap-2 text-[11px] sm:text-xs font-medium text-slate-600">
                          <ShieldCheck className="w-4 h-4 text-[#1EAA5D] shrink-0" />
                          <span>Background Verified &amp; Child-Safety Trained</span>
                        </div>
                      </div>
                    </div>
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
