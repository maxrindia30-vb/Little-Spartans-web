import { useState } from "react";
import { RotateCw, ShieldCheck, Award } from "lucide-react";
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
  { name: "Varoon", sport: "Kho Kho", image: coachVaroon },
];

const headerColors = ["bg-[#F05023]", "bg-[#13254C]", "bg-[#1EAA5D]", "bg-[#FFB800]"];

// Independent pendulum parameters for each of the 12 cards
const pendulumConfigs = [
  { duration: 3.6, delay: -0.4, angle: 2.6 },
  { duration: 4.3, delay: -1.8, angle: 2.2 },
  { duration: 3.9, delay: -2.9, angle: 2.8 },
  { duration: 4.7, delay: -0.9, angle: 2.1 },
  { duration: 3.5, delay: -3.2, angle: 2.5 },
  { duration: 4.5, delay: -1.3, angle: 2.3 },
  { duration: 4.1, delay: -2.4, angle: 2.7 },
  { duration: 3.8, delay: -0.7, angle: 2.4 },
  { duration: 4.6, delay: -3.5, angle: 2.2 },
  { duration: 3.7, delay: -1.9, angle: 2.6 },
  { duration: 4.4, delay: -2.7, angle: 2.3 },
  { duration: 4.0, delay: -0.2, angle: 2.5 },
];

export function Coaches() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const toggleFlip = (name: string) => {
    setFlippedMap((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  // Split coaches into 2 hanging rails
  const rows = [coaches.slice(0, 6), coaches.slice(6)];

  return (
    <section
      id="coaches"
      className="relative py-20 md:py-24 bg-[color:var(--color-cream)] overflow-hidden"
    >
      <style>{`
        @keyframes pendulum-swing {
          0%, 100% {
            transform: rotate(calc(var(--swing-angle, 2.5deg) * -1));
          }
          50% {
            transform: rotate(var(--swing-angle, 2.5deg));
          }
        }
        .pendulum-card {
          transform-origin: top center;
          animation: pendulum-swing var(--swing-duration, 4s) ease-in-out var(--swing-delay, 0s) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pendulum-card {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <p className="mt-2 text-xs font-semibold text-slate-500">
            Click any coach ID badge to flip &amp; view details
          </p>
        </div>

        {/* Hanging Rails */}
        <div className="mt-12 space-y-14">
          {rows.map((rowCoaches, rowIdx) => (
            <div key={rowIdx} className="relative">
              {/* Fixed Horizontal Metallic Hanging Rail */}
              <div className="relative h-3 w-full rounded-full bg-gradient-to-b from-slate-300 via-slate-100 to-slate-400 shadow-md border border-slate-400/60 z-20">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-4 rounded-sm bg-slate-500 border border-slate-600 shadow" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-4 rounded-sm bg-slate-500 border border-slate-600 shadow" />
              </div>

              {/* 6 Hanging ID Cards per Rail on Desktop, 3 on Tablet, 2 on Mobile */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-10 pt-0 -mt-1">
                {rowCoaches.map((coach, colIdx) => {
                  const globalIdx = rowIdx * 6 + colIdx;
                  const cfg = pendulumConfigs[globalIdx % pendulumConfigs.length];
                  const headerBg = headerColors[globalIdx % headerColors.length];
                  const isFlipped = !!flippedMap[coach.name];
                  const isHovered = hoveredIdx === globalIdx;

                  return (
                    <div
                      key={coach.name}
                      className="flex flex-col items-center"
                      onMouseEnter={() => setHoveredIdx(globalIdx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      {/* Independent Pendulum Wrapper */}
                      <div
                        className="pendulum-card flex flex-col items-center w-full"
                        style={
                          {
                            "--swing-duration": `${cfg.duration}s`,
                            "--swing-delay": `${cfg.delay}s`,
                            "--swing-angle": `${isHovered ? cfg.angle + 2.2 : cfg.angle}deg`,
                          } as React.CSSProperties
                        }
                      >
                        {/* Metallic Hook */}
                        <div className="w-3.5 h-3 rounded-t-full border-2 border-slate-500 bg-slate-200 shadow-sm z-20" />

                        {/* Thin Visible String */}
                        <div className="w-[2px] h-8 bg-gradient-to-b from-slate-400 to-slate-500 shadow-xs" />

                        {/* Metal Clip */}
                        <div className="w-5 h-3 bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-500 rounded-xs shadow-sm z-10 flex items-center justify-center">
                          <div className="w-2 h-0.5 bg-slate-600 rounded-full" />
                        </div>

                        {/* 3D Flip Card Container */}
                        <button
                          type="button"
                          onClick={() => toggleFlip(coach.name)}
                          aria-label={`Flip ID badge for ${coach.name}`}
                          className="w-full max-w-[205px] h-[305px] -mt-0.5 cursor-pointer text-left focus:outline-none group"
                          style={{ perspective: "1000px" }}
                        >
                          <div
                            className="relative w-full h-full transition-transform duration-600 ease-out"
                            style={{
                              transformStyle: "preserve-3d",
                              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                            }}
                          >
                            {/* FRONT FACE */}
                            <div
                              className="absolute inset-0 w-full h-full bg-white border border-slate-200 shadow-lg group-hover:shadow-xl rounded-b-xl overflow-hidden flex flex-col"
                              style={{ backfaceVisibility: "hidden" }}
                            >
                              {/* Coloured Top ID Header */}
                              <div
                                className={`h-5 w-full ${headerBg} flex items-center justify-center shrink-0`}
                              >
                                <div className="w-7 h-1 rounded-full bg-white/70" />
                              </div>

                              {/* Coach Photograph */}
                              <div className="w-full h-44 bg-slate-100 overflow-hidden shrink-0">
                                <img
                                  src={coach.image}
                                  alt={`${coach.name} - ${coach.sport} Coach`}
                                  loading="lazy"
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>

                              {/* Front Card Content */}
                              <div className="p-3 flex flex-col flex-1 justify-between">
                                <div>
                                  <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#E5F7EE] text-[#1EAA5D] rounded-xs">
                                    Qualified Mentor
                                  </span>
                                  <h3 className="mt-1.5 text-sm sm:text-base font-extrabold text-[#13254C] leading-tight truncate">
                                    {coach.name}
                                  </h3>
                                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F05023]">
                                    {coach.sport}
                                  </p>
                                </div>

                                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                                  <span className="flex items-center gap-1 truncate">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#1EAA5D] shrink-0" />
                                    Verified
                                  </span>
                                  <RotateCw className="w-3 h-3 text-slate-400 shrink-0" />
                                </div>
                              </div>
                            </div>

                            {/* BACK FACE */}
                            <div
                              className="absolute inset-0 w-full h-full bg-white border border-slate-200 shadow-lg rounded-b-xl overflow-hidden flex flex-col"
                              style={{
                                backfaceVisibility: "hidden",
                                transform: "rotateY(180deg)",
                              }}
                            >
                              {/* Coloured Top ID Header */}
                              <div
                                className={`h-5 w-full ${headerBg} flex items-center justify-center shrink-0`}
                              >
                                <div className="w-7 h-1 rounded-full bg-white/70" />
                              </div>

                              <div className="p-3.5 flex flex-col flex-1 justify-between text-[#13254C]">
                                <div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#F05023]">
                                      Coach ID
                                    </span>
                                    <Award className="w-3.5 h-3.5 text-[#FFB800]" />
                                  </div>

                                  <h3 className="mt-1 text-base font-extrabold leading-tight">
                                    {coach.name}
                                  </h3>
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1EAA5D]">
                                    {coach.sport}
                                  </p>

                                  <div className="mt-2.5 pt-2 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-600">
                                    <div>
                                      <span className="font-bold text-[#13254C]">Role: </span>
                                      Qualified Mentor
                                    </div>
                                    <div>
                                      <span className="font-bold text-[#13254C]">Skills: </span>
                                      {coach.sport} fundamentals, agility &amp; child-safe coaching
                                    </div>
                                    <div>
                                      <span className="font-bold text-[#13254C]">Philosophy: </span>
                                      Building confidence, discipline &amp; joy through movement.
                                    </div>
                                  </div>
                                </div>

                                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                                  <span className="flex items-center gap-1">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#1EAA5D] shrink-0" />
                                    Child-Safety Trained
                                  </span>
                                  <RotateCw className="w-3 h-3 text-slate-400 shrink-0" />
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
          ))}
        </div>
      </div>
    </section>
  );
}
