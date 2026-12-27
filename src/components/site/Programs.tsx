import { useEffect, useRef, useState } from "react";
import nurtureCircleImg from "@/assets/prog-nurture-circle.jpg";
import littleGraspersImg from "@/assets/prog-little-graspers.jpg";
import multiImg from "@/assets/prog-multisports.jpg";
import littleStrikersImg from "@/assets/prog-little-strikers.jpg";
import gymImg from "@/assets/prog-gym.jpg";
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from "lucide-react";

interface AgeGroup {
  name: string;
  age: string;
  desc: string;
}

interface TrainingStage {
  stage: string;
  points: string[];
}

interface ProgramItem {
  title: string;
  age: string;
  desc: string;
  intro: string;
  img: string;
  objectPosition: string;
  tint: string;
  badgeColor: string;
  benefits: string[];
  ageGroups?: AgeGroup[];
  focusAreas?: { title: string; desc: string }[];
  framework?: string[];
  stages?: TrainingStage[];
}

const programs: ProgramItem[] = [
  {
    title: "The Nurture Circle",
    age: "1–2 years",
    desc: "Parent & Child Movement Program",
    intro:
      "A warm, guided parent-and-child movement program designed to help toddlers explore balance, coordination, and sensory play in a safe indoor environment.",
    img: nurtureCircleImg,
    objectPosition: "50% 25%",
    tint: "from-orange-500 to-red-500",
    badgeColor: "var(--color-primary)",
    benefits: [
      "Early gross motor & balance development",
      "Parent-child bonding through guided movement",
      "Sensory exploration in a safe, cushioned space",
    ],
  },
  {
    title: "Little Graspers",
    age: "2–4 years",
    desc: "Toddler Gymnastics Program",
    intro:
      "Playful toddler gymnastics focused on building body awareness, coordination, and early confidence through fun obstacle courses and movement games.",
    img: littleGraspersImg,
    objectPosition: "50% 22%",
    tint: "from-emerald-500 to-green-600",
    badgeColor: "var(--color-grass)",
    benefits: [
      "Coordination, agility & spatial awareness",
      "Confidence through age-appropriate gymnastics",
      "Listening skills & joyful group participation",
    ],
  },
  {
    title: "Little Spartans Movement Program",
    age: "3–8 years",
    desc: "Gross Motor & Focus Sport Program",
    intro:
      "Our signature multi-sport and gross motor development program that builds athletic fundamentals, focus, teamwork, and a lifelong love for physical activity.",
    img: multiImg,
    objectPosition: "50% 20%",
    tint: "from-yellow-400 to-amber-500",
    badgeColor: "var(--color-sun)",
    benefits: [
      "All-round athletic & gross motor fundamentals",
      "Focus, discipline & social teamwork",
      "Structured progression across age stages",
    ],
  },
  {
    title: "Little Strikers",
    age: "3–7 years",
    desc: "Structured Football Program",
    intro:
      "An engaging football program tailored to young players, developing ball control, footwork, teamwork, and confidence on the pitch.",
    img: littleStrikersImg,
    objectPosition: "50% 30%",
    tint: "from-indigo-600 to-navy",
    badgeColor: "var(--color-navy)",
    benefits: [
      "Ball control, dribbling & passing fundamentals",
      "Agility, balance & spatial awareness",
      "Team spirit & sportsmanship in small groups",
    ],
    ageGroups: [
      {
        name: "Juniors",
        age: "3–5 years",
        desc: "Toddler Football Program focused on fun ball skills, balance, and coordination.",
      },
      {
        name: "Mighties",
        age: "5–7 years",
        desc: "Junior Football Program building dribbling, passing, teamwork, and game awareness.",
      },
    ],
  },
  {
    title: "Little Flippers",
    age: "Artistic Gymnastics",
    desc: "A structured gymnastics program focused on physical preparation, progressive skill development, apparatus training, routine preparation and competitive performance.",
    intro:
      "A structured Artistic Gymnastics program focused on physical preparation, progressive skill development, apparatus training, routine preparation and competitive performance.",
    img: gymImg,
    objectPosition: "50% 25%",
    tint: "from-rose-500 to-orange-500",
    badgeColor: "var(--color-primary)",
    benefits: [],
    focusAreas: [
      {
        title: "Physical Preparation",
        desc: "Warm-up, flexibility, strength and conditioning.",
      },
      {
        title: "Technical Development",
        desc: "Progressive skill training and execution.",
      },
      {
        title: "Routine Preparation",
        desc: "Learning, refining and performing competitive routines.",
      },
      {
        title: "Apparatus Training",
        desc: "Girls: Beam and Floor | Boys: Vault and Floor.",
      },
      {
        title: "Performance Development",
        desc: "Balance, coordination, agility, power and body control.",
      },
      {
        title: "Competition Preparation",
        desc: "Routine consistency, technical accuracy and performance evaluation.",
      },
    ],
    framework: [
      "Based on the Gymnastics Federation of India (GFI) National Competition Programme.",
      "Progressive training according to the gymnast's ability and competition level.",
      "Regular assessment of technical development and performance.",
      "Preparation for participation in gymnastics competitions.",
    ],
    stages: [
      {
        stage: "Stage 1 – Foundation",
        points: [
          "Basic strength and flexibility.",
          "Fundamental gymnastics movements.",
          "Introduction to apparatus-specific skills.",
          "Balance, coordination and body control.",
        ],
      },
      {
        stage: "Stage 2 – Intermediate",
        points: [
          "Progressive skill development.",
          "Strength and flexibility enhancement.",
          "Skill combinations and routine preparation.",
          "Technical execution and consistency.",
        ],
      },
      {
        stage: "Stage 3 – Advanced",
        points: [
          "Advanced skill development and refinement.",
          "Competitive routine preparation.",
          "Execution, precision and performance improvement.",
          "Preparation for gymnastics competitions.",
        ],
      },
    ],
  },
];

export function Programs() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleBookDemo = (programTitle: string) => {
    setSelectedProgram(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.dispatchEvent(new CustomEvent("select-program", { detail: { program: programTitle } }));
    window.history.pushState(null, "", "#contact");
  };

  return (
    <section
      id="programs"
      ref={ref}
      className="relative overflow-hidden py-14 md:py-20 mx-3 sm:mx-4 rounded-[28px] md:rounded-[30px]"
    >
      {/* Animated gradient mesh background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.28 0.07 260), oklch(0.2 0.06 280) 40%, oklch(0.25 0.08 250) 70%, oklch(0.3 0.07 260))",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 8s ease infinite",
        }}
      />
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Decorative radial glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(24px)",
            transition: "all 0.7s ease",
          }}
        >
          <div>
            <span className="chip !bg-white/10 !text-[color:var(--color-sun)] !border-white/20">
              Our Programs
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.02]">
              Pick a path. <br /> Let them{" "}
              <span className="italic text-[color:var(--color-sun)]">fly.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/70 text-lg">
            Four purpose-built programs for every stage — from wobbly first steps to confident young
            athletes.
          </p>
        </div>

        {/* 5 Main Program Cards — Desktop Grid */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-5 gap-4">
          {programs.map((p, i) => (
            <button
              type="button"
              onClick={() => setSelectedProgram(p)}
              key={p.title}
              title={`View details for ${p.title}`}
              className="group flex flex-col text-left bg-white text-navy rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 transition-all duration-400 hover:shadow-2xl cursor-pointer h-[420px]"
              style={{
                transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)`,
                opacity: visible ? 1 : 0,
                transition: `opacity 0.6s ease ${i * 100}ms, transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease, translate 0.4s ease`,
              }}
            >
              {/* Image (~60% of card height) */}
              <div className="relative h-[60%] w-full overflow-hidden shrink-0">
                <img
                  src={p.img}
                  alt={p.title}
                  width={900}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ objectPosition: p.objectPosition }}
                />
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${p.tint} opacity-0 group-hover:opacity-25 transition-opacity duration-300`}
                />
                {/* Age badge */}
                <span
                  className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${p.badgeColor}, color-mix(in oklab, ${p.badgeColor} 70%, black))`,
                  }}
                >
                  {p.age}
                </span>
              </div>

              {/* White content section (~40% of card height) */}
              <div className="h-[40%] w-full p-5 flex flex-col justify-start">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold leading-tight text-navy group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <span
                    className="shrink-0 w-9 h-9 grid place-items-center rounded-full bg-primary/10 text-primary group-hover:bg-[#F05023] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {p.desc}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile & Tablet Live Auto-Scrolling Program Cards */}
        <div className="mt-10 lg:hidden overflow-hidden -mx-5 px-5">
          <style>{`
            @keyframes programs-marquee {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-50%, 0, 0); }
            }
            .programs-marquee-track {
              animation: programs-marquee 22s linear infinite;
            }
            .programs-marquee-track:hover,
            .programs-marquee-track:active {
              animation-play-state: paused;
            }
            @media (prefers-reduced-motion: reduce) {
              .programs-marquee-track {
                animation: none !important;
              }
            }
          `}</style>
          <div className="programs-marquee-track flex w-max gap-4 py-2">
            {[...programs, ...programs].map((p, idx) => (
              <button
                type="button"
                onClick={() => setSelectedProgram(p)}
                key={`${p.title}-${idx}`}
                title={`View details for ${p.title}`}
                className="group shrink-0 w-[260px] sm:w-[280px] flex flex-col text-left bg-white text-navy rounded-3xl overflow-hidden shadow-xl cursor-pointer h-[390px]"
              >
                <div className="relative h-[60%] w-full overflow-hidden shrink-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: p.objectPosition }}
                  />
                  <span
                    className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${p.badgeColor}, color-mix(in oklab, ${p.badgeColor} 70%, black))`,
                    }}
                  >
                    {p.age}
                  </span>
                </div>

                <div className="h-[40%] w-full p-4 flex flex-col justify-start">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold leading-tight text-navy">{p.title}</h3>
                    <span
                      className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-primary/10 text-primary"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {p.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProgram(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
        >
          <div
            className="relative w-full max-w-xl bg-white text-navy rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              aria-label="Close program details"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-navy hover:bg-slate-100 flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-52 sm:h-60 w-full overflow-hidden relative">
              <img
                src={selectedProgram.img}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
                style={{ objectPosition: selectedProgram.objectPosition }}
              />
              <span
                className="absolute bottom-4 left-5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${selectedProgram.badgeColor}, color-mix(in oklab, ${selectedProgram.badgeColor} 70%, black))`,
                }}
              >
                {selectedProgram.age}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3
                  id="program-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-navy"
                >
                  {selectedProgram.title}
                </h3>
                <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {selectedProgram.intro}
                </p>
              </div>

              {selectedProgram.ageGroups && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F05023]">
                    Age Groups
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedProgram.ageGroups.map((group) => (
                      <div
                        key={group.name}
                        className="p-3.5 rounded-2xl bg-[#FFF4E8] border border-orange-200/70"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-navy">{group.name}</span>
                          <span className="text-xs font-bold text-[#F05023]">{group.age}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{group.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProgram.benefits.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1EAA5D]">
                    Program Benefits
                  </h4>
                  <ul className="space-y-2">
                    {selectedProgram.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1EAA5D] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProgram.focusAreas && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#F05023]">
                    Focus Areas
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {selectedProgram.focusAreas.map((fa) => (
                      <div
                        key={fa.title}
                        className="p-3 rounded-2xl bg-[#FFF4E8] border border-orange-200/60"
                      >
                        <div className="text-xs font-extrabold text-navy">{fa.title}</div>
                        <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">{fa.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProgram.framework && (
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#1EAA5D]">
                    Training Framework
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedProgram.framework.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#1EAA5D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProgram.stages && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#13254C]">
                    Training Stages
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProgram.stages.map((st) => (
                      <div
                        key={st.stage}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                      >
                        <div className="text-xs font-extrabold text-[#F05023] mb-1.5">
                          {st.stage}
                        </div>
                        <ul className="space-y-1">
                          {st.points.map((pt) => (
                            <li key={pt} className="text-xs text-slate-600 flex items-start gap-2">
                              <span className="text-[#1EAA5D] font-bold">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleBookDemo(selectedProgram.title)}
                  className="w-full btn-primary py-3.5 px-6 text-sm sm:text-base font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
