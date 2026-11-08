import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Sparkles, Calendar } from "lucide-react";
import logoImg from "@/assets/logo.png";
import { WhatsAppIcon } from "./WhatsAppIcon";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Centres", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleScrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.pushState(null, "", "#contact");
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-transparent backdrop-blur-md" : "bg-transparent"
      }`}
    >
      {/* Top Announcement Bar - Little Spartans Color Theme */}
      <div className="bg-[#13254C] text-white py-2 px-3 sm:px-6 border-b border-white/10 shadow-sm relative z-50">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center sm:justify-between gap-2.5 text-center sm:text-left">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#FFB800] text-[#13254C] flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#13254C]" />
            </span>
            <p className="text-xs sm:text-sm font-medium text-white/95 tracking-tight">
              Regular Classes Active! Book a free demo for{" "}
              <span className="font-bold text-[#FFB800]">Saturday or Sunday</span>.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 sm:py-1.5 rounded-full bg-[#FFB800] hover:bg-[#FFA500] text-[#13254C] font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
            Claim a Free Slot
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center group py-1">
          <img
            src={logoImg}
            alt="Little Spartans Sports Academy"
            className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-200"
          />
        </a>

        {/* Desktop Nav */}
        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-300 ${
            scrolled
              ? "bg-transparent border-transparent shadow-none"
              : "bg-white/90 backdrop-blur-md rounded-full shadow-md shadow-black/5 border border-border/60"
          }`}
        >
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 ${
                active === n.href
                  ? "text-primary-foreground font-bold"
                  : "text-navy hover:text-primary hover:bg-slate-100/60"
              }`}
            >
              {active === n.href && (
                <span
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[color:var(--color-primary)] to-[oklch(0.62_0.21_35)] shadow-md shadow-primary/25 -z-[1]"
                  style={{ zIndex: -1 }}
                />
              )}
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Authentic WhatsApp Icon Circle Button */}
          <a
            href="https://wa.me/919176902919"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            title="Chat with Little Spartans on WhatsApp"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#E5F7EE] border-2 border-[#1EAA5D]/30 text-[#1EAA5D] flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer group shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5 fill-[#1EAA5D] group-hover:scale-110 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={handleScrollToBooking}
            className="hidden sm:inline-flex btn-primary text-sm py-2.5 px-5 shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Book a Free Demo
          </a>
          {/* <Link to="/login" className="hidden sm:inline-flex btn-navy text-sm py-2.5 px-4 items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]">
            <LogIn className="w-4 h-4" /> Login
          </Link> */}
          <button
            aria-label="Toggle menu"
            className="lg:hidden grid place-items-center w-10 h-10 rounded-xl bg-navy text-navy-foreground hover:scale-105 transition shadow-sm"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border/60 bg-[color:var(--color-cream)]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-1">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-navy font-semibold hover:bg-primary/10 hover:text-primary transition"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {n.label}
            </a>
          ))}
          <div className="flex items-center gap-2 mt-3 sm:hidden">
            <a
              href="https://wa.me/919176902919"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-11 h-11 rounded-2xl bg-[#E5F7EE] border border-[#1EAA5D]/30 text-[#1EAA5D] flex items-center justify-center shrink-0 shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5 fill-[#1EAA5D]" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                setOpen(false);
                handleScrollToBooking(e);
              }}
              className="btn-primary flex-1 text-center py-2.5"
            >
              Book a Free Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
