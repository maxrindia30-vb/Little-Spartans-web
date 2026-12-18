import { useEffect, useRef, useState } from "react";
import { Target, Users, GraduationCap, ShieldCheck } from "lucide-react";
import founderVimal from "@/assets/founder-kapil.jpg";
import founderKapil from "@/assets/founder-vimal.jpg";
import propSoccer from "@/assets/prop-soccer.webp";
import propSaucerYellow from "@/assets/prop-saucer-yellow.svg";
import propCone from "@/assets/prop-cone.webp";

const pillars = [
  {
    icon: Target,
    title: "Our Vision",
    text: "To engage children in meaningful, physical, scientific and innovative activities at every stage of their growth.",
    gradient: "from-orange-400/20 to-red-400/10",
    iconBg: "from-orange-400 to-amber-500",
    accentColor: "#F05023",
    delay: 0,
  },
  {
    icon: Users,
    title: "Our Approach",
    text: "Age-appropriate programs designed to improve physical, emotional and social skills including cooperation and leadership.",
    gradient: "from-green-400/20 to-emerald-400/10",
    iconBg: "from-emerald-400 to-green-500",
    accentColor: "#10B981",
    delay: 100,
  },
  {
    icon: GraduationCap,
    title: "Expert Coaching",
    text: "All programs are delivered by highly qualified professionals and certified coaches.",
    gradient: "from-yellow-400/20 to-amber-400/10",
    iconBg: "from-yellow-400 to-amber-500",
    accentColor: "#F59E0B",
    delay: 200,
  },
  {
    icon: ShieldCheck,
    title: "Safe & Structured",
    text: "Conducted in a monitored, customized and hygienic environment for your child's all-round development.",
    gradient: "from-blue-400/20 to-indigo-400/10",
    iconBg: "from-blue-400 to-indigo-500",
    accentColor: "#3B82F6",
    delay: 300,
  },
];

const founders = [
  {
    name: "Vimal Menon",
    role: "CEO of VADR Active Learning",
    bio: "Brings over 15+ years of experience in fitness & management. NASM-PES, CPT and PN1 certified. Founder of EDIT Hybrid Fitness, a strength and conditioning centre.",
    img: founderVimal,
    cardBg: "from-[#EBF8F2] via-white to-[#DEF3EA]/70",
    borderColor: "border-emerald-200/60",
    roleColor: "text-[#F05023]",
    ringColor: "ring-emerald-200",
  },
  {
    name: "Kapildev Srinivasan",
    role: "Head of Coaching & Content Development",
    bio: "A certified gross motor skills coach from Motor Skills Institute, Switzerland with a degree in Child Psychology. 10+ years of experience in children's motor skills development.",
    img: founderKapil,
    cardBg: "from-[#FDF2E9] via-white to-[#FCE5DC]/70",
    borderColor: "border-orange-200/60",
    roleColor: "text-[#F05023]",
    ringColor: "ring-orange-200",
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export function Why() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 md:py-28 overflow-hidden"
    >
      {/* 3D Floating Soccer Ball Header Accent */}
      <div className="absolute top-10 right-4 sm:right-10 md:right-16 z-20 pointer-events-none select-none hidden md:block">
        <img
          src={propSoccer}
          alt="3D Soccer Ball"
          className="w-20 sm:w-28 md:w-36 h-auto drop-shadow-2xl animate-[float_7s_ease-in-out_infinite]"
        />
      </div>
      {/* Header */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(28px)",
          transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <span className="chip uppercase tracking-wider font-extrabold text-[11px]">
          About Little Spartans
        </span>
        <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-extrabold text-navy leading-[1.02]">
          A Playful Academy for <br className="hidden sm:inline" />
          Active, Confident{" "}
          <span className="relative inline-block">
            <span className="gradient-text italic">Kids.</span>
          </span>
        </h2>
        <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-3xl leading-relaxed">
          We help children grow through structured sports and physical activity programs that build
          strong bodies, sharp minds and essential life skills.
        </p>
      </div>

      {/* 4 Value Pillars Cards */}
      <div ref={ref} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map(({ icon: Icon, title, text, gradient, iconBg, delay }) => (
          <div
            key={title}
            className={`group relative bg-gradient-to-br ${gradient} rounded-3xl p-7 border border-border/60 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-black/8 overflow-hidden`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(36px)",
              transition: `opacity 0.6s ease ${delay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms, box-shadow 0.3s ease, translate 0.3s ease`,
            }}
          >
            {/* Subtle background glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/40 to-transparent rounded-3xl" />

            {/* Icon Circle */}
            <div
              className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${iconBg} grid place-items-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
            >
              <Icon className="w-7 h-7 text-white stroke-[2.2]" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-navy">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>

            {/* Bottom accent glow bar */}
            <div
              className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${iconBg} opacity-0 group-hover:opacity-70 transition-opacity duration-300 rounded-full`}
            />
          </div>
        ))}
      </div>

      {/* ══════════ MEET OUR FOUNDERS SECTION ══════════ */}
      <div
        className="mt-20 md:mt-28 pt-8 border-t border-slate-200/60"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(28px)",
          transition: "all 0.8s cubic-bezier(0.22,1,0.36,1) 200ms",
        }}
      >
        {/* Founders Header */}
        <div className="mb-10 relative flex items-center justify-between">
          <div>
            <div className="w-12 h-1.5 bg-[#F05023] rounded-full mb-3" />
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy">
              Meet Our <span className="gradient-text italic">Founders</span>
            </h3>
          </div>

          {/* 3D Saucer & Cone Prop near Founders */}
          <div className="hidden sm:flex items-center gap-3 pointer-events-none select-none">
            <img
              src={propSaucerYellow}
              alt="3D Saucer Cone"
              className="w-16 lg:w-20 h-auto drop-shadow-lg animate-[float-slow_6s_ease-in-out_infinite]"
            />
            <img
              src={propCone}
              alt="3D Agility Cone"
              className="w-12 lg:w-16 h-auto drop-shadow-xl rotate-6 animate-[float_5s_ease-in-out_infinite]"
            />
          </div>
        </div>

        {/* 2 Founder Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {founders.map((f, i) => (
            <div
              key={f.name}
              className={`relative bg-gradient-to-br ${f.cardBg} rounded-3xl p-6 sm:p-8 border ${f.borderColor} shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 group`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(24px)",
                transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${300 + i * 150}ms`,
              }}
            >
              {/* Circular Avatar */}
              <div className="shrink-0 relative">
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ${f.ringColor} shadow-lg group-hover:scale-105 transition-transform duration-300 bg-white`}
                >
                  <img
                    src={f.img}
                    alt={f.name}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Bio & Details */}
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-block">
                  <h4 className="text-xl sm:text-2xl font-black text-navy tracking-tight">
                    {f.name}
                  </h4>
                  <p
                    className={`text-xs sm:text-[13px] font-extrabold uppercase tracking-wider ${f.roleColor} mt-1 mb-3`}
                  >
                    {f.role}
                  </p>
                </div>

                <div className="h-px w-12 bg-slate-300/80 mb-3 mx-auto sm:mx-0" />

                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {f.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
