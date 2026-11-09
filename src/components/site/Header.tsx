import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  Menu,
  X,
  Sparkles,
  Calendar,
  ChevronDown,
  Handshake,
  MapPin,
  Sun,
  Snowflake,
  Trophy,
} from "lucide-react";
import logoImg from "@/assets/logo.png";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { PartnerModal, type PartnerModalType } from "./PartnerModal";

const announcements = [
  {
    id: "regular",
    tag: "Classes",
    icon: Sparkles,
    iconBg: "bg-[#FFB800] text-[#13254C]",
    prefix: "Regular Classes Active!",
    text: "Book a free demo for",
    highlight: "Saturday or Sunday",
    ctaText: "Claim a Free Slot",
    ctaHref: "#contact",
  },
  {
    id: "summer",
    tag: "Summer Camp",
    icon: Sun,
    iconBg: "bg-amber-400 text-amber-950",
    prefix: "☀️ Summer Sports Camp:",
    text: "Multi-Sport, Agility & Athletic Games for Kids (Ages 3–10) –",
    highlight: "Early Bird Enrolment Open!",
    ctaText: "Join Summer Camp",
    ctaHref: "#contact",
  },
  {
    id: "winter",
    tag: "Winter Camp",
    icon: Snowflake,
    iconBg: "bg-cyan-300 text-cyan-950",
    prefix: "❄️ Winter Sports Bootcamp:",
    text: "Fun holiday fitness, ball skills & obstacle challenges for little champions –",
    highlight: "Limited Batch Seats",
    ctaText: "Register for Camp",
    ctaHref: "#contact",
  },
  {
    id: "weekend",
    tag: "Centres",
    icon: Trophy,
    iconBg: "bg-emerald-400 text-emerald-950",
    prefix: "🏆 Chennai Centres:",
    text: "KK Nagar, Anna Nagar, Adyar & more – small coach-to-student batches –",
    highlight: "Book Free Trial",
    ctaText: "View Centres",
    ctaHref: "#centres",
  },
];

const navItemsBefore = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Centres", href: "#gallery" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  // Live Announcement Roller State
  const [currentAnnouncementIndex, setCurrentAnnouncementIndex] = useState(0);
  const [isRollerPaused, setIsRollerPaused] = useState(false);

  // Partner Dropdown & Modal State
  const [partnerDropdownOpen, setPartnerDropdownOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [partnerModalType, setPartnerModalType] = useState<PartnerModalType>("franchise");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Auto-cycle announcements every 3.8s
  useEffect(() => {
    if (isRollerPaused) return;
    const timer = setInterval(() => {
      setCurrentAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isRollerPaused]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setPartnerDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const sections = [...navItemsBefore.map((n) => n.href), "#contact"].map((href) =>
      document.querySelector(href),
    );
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

  const openPartnerModal = (type: PartnerModalType) => {
    setPartnerModalType(type);
    setPartnerModalOpen(true);
    setPartnerDropdownOpen(false);
    setOpen(false);
  };

  const currentAnnouncement = announcements[currentAnnouncementIndex];
  const CurrentIcon = currentAnnouncement.icon;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-transparent backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Top Live Roller Announcement Bar */}
        <div
          className="bg-[#13254C] text-white py-2 px-3 sm:px-6 border-b border-white/10 shadow-sm relative z-50 select-none"
          onMouseEnter={() => setIsRollerPaused(true)}
          onMouseLeave={() => setIsRollerPaused(false)}
        >
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center sm:justify-between gap-2.5 text-center sm:text-left">
            {/* Left: Live Pulse Tag + Rolling Announcement Content */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-hidden min-h-[26px]">
              {/* Live Badge */}
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-black uppercase tracking-wider shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>

              {/* Animated Roller Message */}
              <div
                key={currentAnnouncement.id}
                className="flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300"
              >
                <span
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${currentAnnouncement.iconBg} flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <CurrentIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.4]" />
                </span>
                <p className="text-xs sm:text-sm font-medium text-white/95 tracking-tight">
                  <span className="font-bold text-[#FFB800] mr-1">
                    {currentAnnouncement.prefix}
                  </span>
                  {currentAnnouncement.text}{" "}
                  <span className="font-bold text-[#FFB800]">{currentAnnouncement.highlight}</span>
                </p>
              </div>
            </div>

            {/* Right: CTA Button + Step Indicator Dots */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Pagination Dots */}
              <div className="hidden md:flex items-center gap-1.5 px-1.5">
                {announcements.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentAnnouncementIndex(idx)}
                    aria-label={`Go to announcement ${idx + 1}: ${item.tag}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentAnnouncementIndex === idx
                        ? "w-4 bg-[#FFB800]"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>

              <a
                href={currentAnnouncement.ctaHref}
                onClick={
                  currentAnnouncement.ctaHref === "#contact" ? handleScrollToBooking : undefined
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-1 sm:py-1.5 rounded-full bg-[#FFB800] hover:bg-[#FFA500] text-[#13254C] font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                {currentAnnouncement.ctaText}
              </a>
            </div>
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
            {navItemsBefore.map((n) => (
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

            {/* Partner With Us Dropdown */}
            <div
              ref={dropdownRef}
              className="relative group"
              onMouseEnter={() => setPartnerDropdownOpen(true)}
              onMouseLeave={() => setPartnerDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPartnerDropdownOpen(!partnerDropdownOpen)}
                className={`relative inline-flex items-center gap-1 px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  partnerDropdownOpen
                    ? "text-primary bg-primary/10 font-bold"
                    : "text-navy hover:text-primary hover:bg-slate-100/60"
                }`}
                aria-expanded={partnerDropdownOpen}
                aria-haspopup="true"
              >
                <span>Partner With Us</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    partnerDropdownOpen ? "rotate-180 text-primary" : "text-navy/70"
                  }`}
                />
              </button>

              {/* Dropdown Menu Box */}
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 z-50 ${
                  partnerDropdownOpen
                    ? "opacity-100 translate-y-0 visible pointer-events-auto"
                    : "opacity-0 translate-y-1 invisible pointer-events-none"
                }`}
              >
                <div className="bg-white rounded-2xl shadow-xl shadow-black/10 border border-slate-100 p-2 min-w-[215px] space-y-1">
                  <button
                    type="button"
                    onClick={() => openPartnerModal("franchise")}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-bold text-[#13254C] hover:text-[#F05023] hover:bg-orange-50/70 transition-all duration-150 cursor-pointer group/item"
                  >
                    <span className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 text-[#F05023] flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:bg-[#F05023] group-hover/item:text-white transition-all">
                      <Handshake className="w-4 h-4 stroke-[2.3]" />
                    </span>
                    <span>Franchise Enquiry</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openPartnerModal("space")}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-bold text-[#13254C] hover:text-[#F05023] hover:bg-orange-50/70 transition-all duration-150 cursor-pointer group/item"
                  >
                    <span className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 text-[#F05023] flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:bg-[#F05023] group-hover/item:text-white transition-all">
                      <MapPin className="w-4 h-4 stroke-[2.3]" />
                    </span>
                    <span>Offer Your Space</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Nav Link */}
            <a
              href="#contact"
              className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200 ${
                active === "#contact"
                  ? "text-primary-foreground font-bold"
                  : "text-navy hover:text-primary hover:bg-slate-100/60"
              }`}
            >
              {active === "#contact" && (
                <span
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[color:var(--color-primary)] to-[oklch(0.62_0.21_35)] shadow-md shadow-primary/25 -z-[1]"
                  style={{ zIndex: -1 }}
                />
              )}
              Contact
            </a>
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
            open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-border/60 bg-[color:var(--color-cream)]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-1">
            {navItemsBefore.map((n, i) => (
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

            {/* Mobile Partner With Us Submenu */}
            <div className="my-1.5 p-2 rounded-2xl bg-white/70 border border-slate-200/60">
              <div className="px-3 py-1.5 text-xs font-bold text-navy/70 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#F05023]" /> Partner With Us
              </div>
              <div className="grid grid-cols-1 gap-1 mt-1">
                <button
                  type="button"
                  onClick={() => openPartnerModal("franchise")}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-bold text-navy hover:bg-orange-50 hover:text-primary transition"
                >
                  <Handshake className="w-4 h-4 text-[#F05023]" />
                  <span>Franchise Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={() => openPartnerModal("space")}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-bold text-navy hover:bg-orange-50 hover:text-primary transition"
                >
                  <MapPin className="w-4 h-4 text-[#F05023]" />
                  <span>Offer Your Space</span>
                </button>
              </div>
            </div>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-navy font-semibold hover:bg-primary/10 hover:text-primary transition"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              Contact
            </a>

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

      {/* Partner Modal for Franchise & Space proposals */}
      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        defaultType={partnerModalType}
      />
    </>
  );
}
