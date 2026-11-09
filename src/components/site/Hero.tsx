import { useEffect, useRef, useState } from "react";
import { Blob } from "./Blob";
import { ArrowRight, MessageCircle, Star } from "lucide-react";
import propBasketball from "@/assets/prop-basketball.webp";
import propCone from "@/assets/prop-cone.webp";
import propSaucerOrange from "@/assets/prop-saucer-orange.svg";
import heroPoster from "@/assets/hero-kids.jpg";

const HERO_VIDEO =
  "https://video.wixstatic.com/video/7fd8c8_6966ab8b8444442d928b2875d886ab45/720p/mp4/file.mp4";

const words = ["Big", "Adventures", "For", "Little", "People"];

export function Hero() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" ref={ref} className="relative overflow-hidden">
      <div className="relative bg-primary text-primary-foreground rounded-b-[2rem] sm:rounded-b-[2.5rem] md:mx-4 md:mt-3 md:rounded-[2.5rem] overflow-hidden min-h-[70vh] sm:min-h-[78vh] md:min-h-[82vh] flex flex-col justify-start">
        {/* Background video - adjusted for mobile view */}
        <video
          className="absolute inset-0 w-full h-full object-cover object-[center_20%] sm:object-center"
          src={HERO_VIDEO}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Overlays - tuned so kids sports action is clearly visible on mobile */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/35 sm:bg-gradient-to-br sm:from-navy/85 sm:via-primary/55 sm:to-navy/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy/70 via-transparent to-transparent hidden sm:block"
          aria-hidden="true"
        />

        {/* Decorative blobs */}
        <Blob
          className="absolute -top-16 -left-16 w-72 opacity-25 z-[1]"
          color="var(--color-sun)"
        />
        <Blob
          className="absolute -bottom-16 -right-16 w-96 opacity-15 z-[1]"
          color="oklch(1 0 0)"
        />

        {/* Animated ring decoration */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] rounded-full border border-white/5 hidden lg:block" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[480px] h-[480px] rounded-full border border-white/8 hidden lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-12 pt-12 pb-10 sm:pt-16 sm:pb-8 md:pt-24 md:pb-10 grid lg:grid-cols-12 gap-8 md:gap-10 items-center w-full">
          {/* Left content */}
          <div className="lg:col-span-7 relative z-10">
            {/* Badge */}
            <span
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold border border-white/20"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(16px)",
                transition: "all 0.6s ease 0.1s",
              }}
            >
              <Star className="w-4 h-4 fill-current text-[color:var(--color-sun)]" />
              Chennai's playful sports academy
            </span>

            {/* Headline */}
            <h1 className="mt-4 sm:mt-5 text-[2.4rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)] leading-[1.02] sm:leading-[0.98] tracking-tight space-y-1">
              <div
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "none" : "translateY(24px)",
                  transition: "all 0.6s cubic-bezier(0.22,1,0.36,1) 0.25s",
                }}
              >
                Big Adventures
              </div>
              <div
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "none" : "translateY(24px)",
                  transition: "all 0.6s cubic-bezier(0.22,1,0.36,1) 0.45s",
                }}
              >
                For <span className="italic text-[color:var(--color-sun)]">Little</span> People
              </div>
            </h1>

            <p
              className="mt-6 max-w-xl text-base sm:text-lg text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] leading-relaxed"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(20px)",
                transition: "all 0.6s ease 0.7s",
              }}
            >
              Holistic child development through sports and games for kids aged 1.5–10. We take
              education outside the classroom and onto the playing field.
            </p>

            {/* CTA buttons */}
            <div
              className="mt-8 flex flex-wrap gap-3 items-center"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "none" : "translateY(16px)",
                transition: "all 0.6s ease 0.85s",
              }}
            >
              <a href="#contact" className="btn-primary">
                Book a Free Demo <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919176902919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#EBF7F0] hover:bg-[#DEF2E6] text-[#008751] font-bold text-sm tracking-wider uppercase border-2 border-[#008751] shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 text-[#008751] stroke-[2.4]" />
                TALK TO US
              </a>
            </div>
          </div>
        </div>
        {/* Floating 3D Sports Props */}
        <div className="absolute -bottom-6 -right-6 sm:bottom-4 sm:right-8 md:right-14 z-20 pointer-events-none select-none">
          <img
            src={propBasketball}
            alt="3D Basketball"
            className="w-24 sm:w-32 md:w-40 h-auto drop-shadow-2xl animate-[float_6s_ease-in-out_infinite]"
          />
        </div>

        <div className="absolute top-16 right-8 sm:top-20 sm:right-24 hidden lg:block z-20 pointer-events-none select-none">
          <img
            src={propCone}
            alt="3D Training Cone"
            className="w-16 sm:w-20 h-auto drop-shadow-2xl rotate-12 animate-[float-reverse_8s_ease-in-out_infinite]"
          />
        </div>

        <div className="absolute bottom-5 left-10 hidden xl:block z-20 pointer-events-none select-none opacity-90">
          <img
            src={propSaucerOrange}
            alt="3D Saucer Cone"
            className="w-16 h-auto drop-shadow-xl animate-[float-slow_5s_ease-in-out_infinite]"
          />
        </div>
      </div>
    </section>
  );
}
