import { useEffect, useRef, useState } from "react";
import nurtureCircleImg from "@/assets/prog-nurture-circle.jpg";
import littleGraspersImg from "@/assets/prog-little-graspers.jpg";
import multiImg from "@/assets/prog-multisports.jpg";
import gamersImg from "@/assets/prog-gamers.jpg";
import teamersImg from "@/assets/prog-teamers.jpg";
import playersImg from "@/assets/prog-players.jpg";
import littleStrikersImg from "@/assets/prog-little-strikers.jpg";
import mightyStrikersImg from "@/assets/prog-mighty-strikers.jpg";
import gymImg from "@/assets/prog-gym.jpg";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import propBasketball from "@/assets/prop-basketball.webp";
import propCone from "@/assets/prop-cone.webp";

const programs = [
  {
    title: "The Nurture Circle",
    age: "Ages 1–2 yrs",
    desc: "Parent & Child Movement Program",
    img: nurtureCircleImg,
    tint: "from-orange-500 to-red-500",
    badgeColor: "var(--color-primary)",
  },
  {
    title: "Little Graspers",
    age: "Ages 2–3 yrs",
    desc: "Toddler Gymnastics Program",
    img: littleGraspersImg,
    tint: "from-emerald-500 to-green-600",
    badgeColor: "var(--color-grass)",
  },
  {
    title: "Movers",
    age: "Ages 3–4 yrs",
    desc: "Little Spartans Gross Motor & Focus Sport Program",
    img: multiImg,
    tint: "from-yellow-400 to-amber-500",
    badgeColor: "var(--color-sun)",
  },
  {
    title: "Gamers",
    age: "Ages 4–5 yrs",
    desc: "Little Spartans Gross Motor & Focus Sport Program",
    img: gamersImg,
    tint: "from-indigo-600 to-navy",
    badgeColor: "var(--color-navy)",
  },
  {
    title: "Teamers",
    age: "Ages 5–6 yrs",
    desc: "Little Spartans Gross Motor & Focus Sport Program",
    img: teamersImg,
    tint: "from-orange-500 to-red-500",
    badgeColor: "var(--color-primary)",
  },
  {
    title: "Players",
    age: "Ages 6–8 yrs",
    desc: "Little Spartans Gross Motor & Focus Sport Program",
    img: playersImg,
    tint: "from-emerald-500 to-green-600",
    badgeColor: "var(--color-grass)",
  },
  {
    title: "Little Strikers",
    age: "Ages 3–5 yrs",
    desc: "Toddler Football Program",
    img: littleStrikersImg,
    tint: "from-yellow-400 to-amber-500",
    badgeColor: "var(--color-sun)",
  },
  {
    title: "Mighty Strikers",
    age: "Ages 5–7 yrs",
    desc: "Junior Football Program",
    img: mightyStrikersImg,
    tint: "from-indigo-600 to-navy",
    badgeColor: "var(--color-navy)",
  },
  {
    title: "Little Flippers",
    age: "Ages 5+",
    desc: "Gymnastics Program",
    img: gymImg,
    tint: "from-orange-500 to-red-500",
    badgeColor: "var(--color-primary)",
  },
];

export function Programs() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const hasDragged = useRef(false);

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

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, programs.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const scrollToSlide = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth / visibleCount;
    el.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
    setCurrentIndex(index);
  };

  const handlePrev = () => {
    const nextIdx = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    scrollToSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToSlide(nextIdx);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth / visibleCount;
    if (cardWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / cardWidth);
    const clamped = Math.max(0, Math.min(maxIndex, idx));
    if (clamped !== currentIndex) {
      setCurrentIndex(clamped);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    hasDragged.current = false;
    dragStartX.current = e.pageX;
    scrollStartLeft.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const dx = e.pageX - dragStartX.current;
    if (Math.abs(dx) > 5) {
      hasDragged.current = true;
    }
    scrollRef.current.scrollLeft = scrollStartLeft.current - dx * 1.2;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  const handleBookSlot = (e: React.MouseEvent, programTitle: string) => {
    if (hasDragged.current) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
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
      className="relative overflow-hidden py-20 md:py-28 md:mx-4 md:rounded-[2.5rem]"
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

      {/* Decorative 3D Sports Elements */}
      <div className="absolute top-12 right-6 md:right-16 z-20 pointer-events-none select-none hidden lg:block">
        <img
          src={propCone}
          alt="3D Agility Cone"
          className="w-16 md:w-20 h-auto drop-shadow-2xl -rotate-12 animate-[float_6s_ease-in-out_infinite]"
        />
      </div>

      <div className="absolute -bottom-8 -left-6 z-20 pointer-events-none select-none hidden md:block opacity-90">
        <img
          src={propBasketball}
          alt="3D Basketball"
          className="w-24 md:w-32 h-auto drop-shadow-2xl animate-[float-reverse_8s_ease-in-out_infinite]"
        />
      </div>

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
            Nine purpose-built programs for every stage — from wobbly first steps to confident young
            athletes.
          </p>
        </div>

        {/* Program cards carousel */}
        <div ref={ref} className="mt-14 relative">
          {/* Carousel viewport with mouse drag & touch swipe */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className={`overflow-x-auto overflow-y-hidden py-4 -my-4 px-1 -mx-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab scroll-smooth snap-x snap-mandatory"
            }`}
          >
            <div className="flex">
              {programs.map((p, i) => (
                <div
                  key={p.title}
                  className="shrink-0 px-2.5 snap-start"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <a
                    href="#contact"
                    draggable={false}
                    onClick={(e) => handleBookSlot(e, p.title)}
                    title={`Book a demo slot for ${p.title}`}
                    className="group flex flex-col bg-white text-navy rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 transition-all duration-400 hover:shadow-2xl cursor-pointer h-[420px]"
                    style={{
                      transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)`,
                      opacity: visible ? 1 : 0,
                      transition: `opacity 0.6s ease ${Math.min(i, 4) * 100}ms, transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease, translate 0.4s ease`,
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
                    <div className="h-[40%] p-5 flex flex-col justify-start">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold leading-tight text-navy group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                        <span
                          className="shrink-0 w-9 h-9 grid place-items-center rounded-full bg-primary/10 text-primary group-hover:bg-[#F05023] group-hover:text-white group-hover:rotate-45 group-hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm"
                          aria-label={`Book slot for ${p.title}`}
                        >
                          <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {p.desc}
                      </p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls: Left/Right Arrows & Pagination Dots */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous programs"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F05023] text-white border border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Program slides">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={currentIndex === idx}
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? "w-8 bg-[#F05023]"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next programs"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#F05023] text-white border border-white/20 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
