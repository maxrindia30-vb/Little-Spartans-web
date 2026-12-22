import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  X,
  Sparkles,
  Calendar,
  ChevronDown,
  Handshake,
  MapPin,
  Sun,
  Snowflake,
  Trophy,
  Home,
  Info,
  MoreHorizontal,
  Phone,
  Building2,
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
  { label: "Why LS", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Centres", href: "#gallery" },
  { label: "Coaches", href: "#coaches" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  // Mobile Bottom Nav "More" Sheet State
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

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
    setMoreSheetOpen(false);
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
            {/* Left: Rolling Announcement Content */}
            <div className="flex items-center gap-2 sm:gap-3 overflow-hidden min-h-[26px]">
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
                    onClick={() => {
                      setPartnerDropdownOpen(false);
                      window.dispatchEvent(new CustomEvent("open-school-partner-modal"));
                    }}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-bold text-[#13254C] hover:text-[#F05023] hover:bg-orange-50/70 transition-all duration-150 cursor-pointer group/item"
                  >
                    <span className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 text-[#F05023] flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:bg-[#F05023] group-hover/item:text-white transition-all">
                      <Building2 className="w-4 h-4 stroke-[2.3]" />
                    </span>
                    <span>For Pre-Schools</span>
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
              className="inline-flex btn-primary text-xs sm:text-sm py-2 px-3 sm:py-2.5 sm:px-5 shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
            >
              Book a Free Demo
            </a>
          </div>
        </div>
      </header>

      {/* Mobile App-Style Bottom Navigation Dock (Fixed at bottom on mobile) */}
      <nav
        aria-label="Mobile Navigation Dock"
        className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-[0_-4px_25px_rgba(0,0,0,0.08)] select-none"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5 h-16 items-center px-1 max-w-lg mx-auto">
          {/* 1. Home */}
          <a
            href="#home"
            onClick={() => {
              setActive("#home");
              const el = document.getElementById("home");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
              active === "#home" ? "text-[#F05023]" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div
              className={`p-1 rounded-full transition-all ${
                active === "#home" ? "bg-orange-50 scale-110" : ""
              }`}
            >
              <Home className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">Home</span>
          </a>

          {/* 2. About */}
          <a
            href="#about"
            onClick={() => {
              setActive("#about");
              const el = document.getElementById("about");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
              active === "#about" ? "text-[#F05023]" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div
              className={`p-1 rounded-full transition-all ${
                active === "#about" ? "bg-orange-50 scale-110" : ""
              }`}
            >
              <Info className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">About</span>
          </a>

          {/* 3. Programs */}
          <a
            href="#programs"
            onClick={() => {
              setActive("#programs");
              const el = document.getElementById("programs");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
              active === "#programs" ? "text-[#F05023]" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div
              className={`p-1 rounded-full transition-all ${
                active === "#programs" ? "bg-orange-50 scale-110" : ""
              }`}
            >
              <Sparkles className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">Programs</span>
          </a>

          {/* 4. Events */}
          <a
            href="#events"
            onClick={() => {
              setActive("#events");
              const el = document.getElementById("events");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
              active === "#events" ? "text-[#F05023]" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div
              className={`p-1 rounded-full transition-all ${
                active === "#events" ? "bg-orange-50 scale-110" : ""
              }`}
            >
              <Calendar className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">Events</span>
          </a>

          {/* 5. More (Fifth tab) */}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(!moreSheetOpen)}
            className={`flex flex-col items-center justify-center py-1 transition-all duration-200 cursor-pointer ${
              moreSheetOpen ? "text-[#F05023]" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <div
              className={`p-1 rounded-full transition-all ${
                moreSheetOpen ? "bg-orange-50 scale-110" : ""
              }`}
            >
              <MoreHorizontal className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-[10px] font-bold tracking-tight mt-0.5">More</span>
          </button>
        </div>
      </nav>

      {/* Slide-Up Bottom Sheet for 'More' in Mobile View */}
      {moreSheetOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden animate-in fade-in duration-200">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMoreSheetOpen(false)}
          />

          {/* Sheet Panel */}
          <div
            className="absolute bottom-0 inset-x-0 bg-white rounded-t-[2.2rem] shadow-2xl border-t border-slate-100 p-5 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 1rem) + 4.5rem)" }}
          >
            {/* Grab Handle */}
            <div className="w-12 h-1.5 rounded-full bg-slate-300 mx-auto mb-4" />

            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <img src={logoImg} alt="Little Spartans" className="h-7 w-auto object-contain" />
                <span className="text-xs font-bold text-navy uppercase tracking-wider">
                  More Options & Partners
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200 transition"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Menu Items inside 'More' */}
            <div className="grid grid-cols-1 gap-2.5 mt-4">
              {/* Centres */}
              <a
                href="#gallery"
                onClick={() => {
                  setMoreSheetOpen(false);
                  const el =
                    document.getElementById("gallery") || document.getElementById("centres");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition text-[#13254C] hover:text-[#F05023]"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#F05023] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-sm font-bold">Our Centres</div>
                  <div className="text-[11px] text-slate-500">
                    KK Nagar, Anna Nagar, Adyar & more
                  </div>
                </div>
              </a>

              {/* Franchise Enquiry */}
              <button
                type="button"
                onClick={() => openPartnerModal("franchise")}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition text-[#13254C] hover:text-[#F05023] text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#F05023] flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-sm font-bold">Franchise Enquiry</div>
                  <div className="text-[11px] text-slate-500">
                    Partner & start a Little Spartans academy
                  </div>
                </div>
              </button>

              {/* For Pre-Schools */}
              <button
                type="button"
                onClick={() => {
                  setMoreSheetOpen(false);
                  window.dispatchEvent(new CustomEvent("open-school-partner-modal"));
                }}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition text-[#13254C] hover:text-[#F05023] text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#F05023] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-sm font-bold">For Pre-Schools</div>
                  <div className="text-[11px] text-slate-500">
                    Bring our PE curriculum to your school
                  </div>
                </div>
              </button>

              {/* Offer Your Space */}
              <button
                type="button"
                onClick={() => openPartnerModal("space")}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition text-[#13254C] hover:text-[#F05023] text-left cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#F05023] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-sm font-bold">Offer Your Space</div>
                  <div className="text-[11px] text-slate-500">
                    Monetize your turf, court or school ground
                  </div>
                </div>
              </button>

              {/* Contact */}
              <a
                href="#contact"
                onClick={(e) => {
                  setMoreSheetOpen(false);
                  handleScrollToBooking(e);
                }}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-slate-50 hover:bg-orange-50/70 border border-slate-100 transition text-[#13254C] hover:text-[#F05023]"
              >
                <span className="w-10 h-10 rounded-xl bg-orange-100/70 text-[#F05023] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 stroke-[2.2]" />
                </span>
                <div>
                  <div className="text-sm font-bold">Contact & Support</div>
                  <div className="text-[11px] text-slate-500">
                    Get in touch with our coaches & team
                  </div>
                </div>
              </a>
            </div>

            {/* Quick Actions at bottom of drawer */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
              <a
                href="https://wa.me/919176902919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#E5F7EE] text-[#1EAA5D] font-bold text-xs uppercase tracking-wider border border-[#1EAA5D]/30"
              >
                <WhatsAppIcon className="w-4 h-4 fill-[#1EAA5D]" />
                WhatsApp
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  setMoreSheetOpen(false);
                  handleScrollToBooking(e);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#F05023] text-white font-bold text-xs uppercase tracking-wider shadow-md"
              >
                Book Demo
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Partner Modal for Franchise & Space proposals */}
      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        defaultType={partnerModalType}
      />
    </>
  );
}
