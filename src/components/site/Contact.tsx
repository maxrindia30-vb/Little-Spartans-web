import { useState, useRef, useEffect } from "react";
import { z } from "zod";
import {
  Phone,
  Mail,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Loader2,
  Instagram,
  Facebook,
  MessageCircle,
  MapPin,
  Clock,
  ArrowUp,
  ExternalLink,
  ShieldCheck,
  Heart,
} from "lucide-react";
import kidsPeeking from "@/assets/demo-kids.png";
import logoImg from "@/assets/logo.png";
import propSoccer from "@/assets/prop-soccer.webp";
import propCone from "@/assets/prop-cone.webp";
import propSaucerOrange from "@/assets/prop-saucer-orange.svg";
import { WhatsAppIcon } from "./WhatsAppIcon";

const schema = z.object({
  parentName: z.string().trim().min(1, "Parent's name is required"),
  childName: z.string().trim().min(1, "Child's name is required"),
  childAge: z.string().min(1, "Please select child's age"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(\+91[- ]?)?[6-9]\d{9}$/,
      "Please enter a valid 10-digit Indian mobile number (e.g. 9876543210)",
    ),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  demoDate: z.string().min(1, "Please select demo date"),
  location: z.string().min(1, "Please select preferred location").optional(),
  message: z.string().trim().max(500).optional(),
  agreeTerms: z.boolean().refine((val) => val === true, "Must accept terms & policies"),
});

function getNextWeekendDate(): Date {
  const date = new Date();
  const day = date.getDay();
  if (day === 0 || day === 6) return date;
  const daysUntilSaturday = 6 - day;
  date.setDate(date.getDate() + daysUntilSaturday);
  return date;
}

function formatDateString(date: Date, timeSlot: string): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const fullDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const dayName = days[date.getDay()];
  const fullDayName = fullDays[date.getDay()];
  const monthName = months[date.getMonth()];
  const dayNum = date.getDate();

  return `${dayName}, ${monthName} ${dayNum} (${fullDayName}) (${timeSlot})`;
}

const quickLinks = [
  { label: "About Academy", href: "#about" },
  { label: "Our Programs", href: "#programs" },
  { label: "School Sports", href: "#events" },
  { label: "Birthday Parties", href: "#events" },
  { label: "6 Chennai Centres", href: "#gallery" },
  { label: "Parent Testimonials", href: "#testimonials" },
];

const programsList = [
  { label: "Little Spartans Multi-Sports", tag: "Ages 1.5–10" },
  { label: "Little Yogis (Mind & Body)", tag: "Ages 3–10" },
  { label: "Little Flippers (Gymnastics)", tag: "Ages 3–10" },
  { label: "The Art of Falling (Judo)", tag: "Ages 4–10" },
  { label: "School Physical Education", tag: "Partner Schools" },
];

const centresList = ["KK Nagar", "Kilpauk", "Arumbakkam (Anna Nagar)", "Mahalingapuram"];

const socials = [
  {
    Icon: Instagram,
    href: "https://www.instagram.com/littlespartans?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==",
    label: "Instagram",
    color: "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600",
  },
  {
    Icon: Facebook,
    href: "https://www.facebook.com/littlespartansindia/",
    label: "Facebook",
    color: "hover:bg-[#1877F2]",
  },
  {
    Icon: WhatsAppIcon,
    href: "https://wa.me/919176902918?text=Hello%20Little%20Spartans!%20I'd%20like%20to%20know%20more%20about%20your%20sports%20academy.",
    label: "WhatsApp",
    color: "hover:bg-[#25D366]",
  },
];

export function Contact() {
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [gender, setGender] = useState("Prefer not to say");
  const [childDob, setChildDob] = useState("");
  const [childAge, setChildAge] = useState("5 Years Old (Build Phase)");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("KK Nagar (Head Office)");
  const [selectedProgram, setSelectedProgram] = useState<string>("");
  const [message, setMessage] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Listen for program selection from program cards
  useEffect(() => {
    function handleSelectProgram(e: Event) {
      const customEvent = e as CustomEvent<{ program?: string }>;
      if (customEvent.detail?.program) {
        const prog = customEvent.detail.program;
        setSelectedProgram(prog);
        setMessage(`Interested in a free demo slot for ${prog}.`);
        if (prog.includes("Yoga")) {
          setChildAge("3–4 Years (Foundation / Explore)");
        } else if (prog.includes("Falling") || prog.includes("Judo")) {
          setChildAge("6–7 Years (Develop / Multi-Sports)");
        } else if (prog.includes("Flippers")) {
          setChildAge("5 Years Old (Build Phase)");
        }
      }
    }
    window.addEventListener("select-program", handleSelectProgram);
    return () => window.removeEventListener("select-program", handleSelectProgram);
  }, []);

  // Live Calendar State
  const [selectedDate, setSelectedDate] = useState<Date>(getNextWeekendDate());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("10:00 AM to 11:00 AM");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarViewDate, setCalendarViewDate] = useState<Date>(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string>("");
  const [honeypot, setHoneypot] = useState("");
  const [activePolicy, setActivePolicy] = useState<"privacy" | "terms" | "safety" | null>(null);

  // Close calendar popover on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    }
    if (isCalendarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCalendarOpen]);

  const formattedDate = formatDateString(selectedDate, selectedTimeSlot);

  function handleReset() {
    setStatus("idle");
    setParentName("");
    setChildName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setSelectedProgram("");
    setSubmittedWaUrl("");
    setErrors({});
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (honeypot) return;
    const result = schema.safeParse({
      parentName,
      childName,
      childAge,
      phone,
      email,
      location: selectedLocation,
      demoDate: formattedDate,
      message,
      agreeTerms,
    });

    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) {
        errs[String(issue.path[0])] = issue.message;
      }
      setErrors(errs);
      return;
    }

    setErrors({});
    setStatus("loading");

    // Persist enquiry to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem("little_spartans_enquiries") || "[]");
      existing.unshift({
        id: "demo-" + Date.now(),
        timestamp: new Date().toISOString(),
        parentName,
        childName,
        childAge,
        phone,
        email,
        location: selectedLocation,
        demoDate: formattedDate,
        program: selectedProgram || "General / Multi-Sports",
        message: message || "No additional notes",
      });
      localStorage.setItem("little_spartans_enquiries", JSON.stringify(existing));
    } catch (err) {
      console.warn("Could not save enquiry to localStorage", err);
    }

    // Prepare WhatsApp message
    const waText = encodeURIComponent(
      `*New Free Demo Booking - Little Spartans Academy*\n\n` +
        `• *Parent:* ${parentName}\n` +
        `• *Child:* ${childName} (${childAge})\n` +
        `• *Phone:* ${phone}\n` +
        (email ? `• *Email:* ${email}\n` : ``) +
        `• *Centre:* ${selectedLocation}\n` +
        `• *Preferred Slot:* ${formattedDate}\n` +
        (selectedProgram ? `• *Program:* ${selectedProgram}\n` : ``) +
        (message ? `• *Notes:* ${message}\n` : ``) +
        `\n_Sent via Little Spartans Website_`,
    );
    const waUrl = `https://wa.me/919176902918?text=${waText}`;
    setSubmittedWaUrl(waUrl);

    setTimeout(() => {
      setStatus("success");
      try {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      } catch (err) {
        console.log("Auto-open blocked by browser, user can click button", err);
      }
    }, 600);
  }

  // Live Calendar navigation
  const currentYear = calendarViewDate.getFullYear();
  const currentMonth = calendarViewDate.getMonth();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCalendarViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCalendarViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const isToday = (dayNum: number) => {
    const today = new Date();
    return (
      dayNum === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };

  const isSelected = (dayNum: number) => {
    return (
      dayNum === selectedDate.getDate() &&
      currentMonth === selectedDate.getMonth() &&
      currentYear === selectedDate.getFullYear()
    );
  };

  const isWeekend = (dayNum: number) => {
    const d = new Date(currentYear, currentMonth, dayNum).getDay();
    return d === 0 || d === 6;
  };

  const isPast = (dayNum: number) => {
    const checkDate = new Date(currentYear, currentMonth, dayNum, 23, 59, 59);
    return checkDate < new Date();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0C2448] text-white pt-16 lg:pt-20 pb-12 scroll-mt-24 sm:scroll-mt-32"
    >
      {/* ─── Symmetrical Corner Orange Waves Framing the Entire Merged Block ─── */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none select-none opacity-40">
        <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
          <path
            d="M320 0 C 210 70, 160 170, 320 280"
            stroke="#F05023"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none select-none opacity-40">
        <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
          <path
            d="M0 320 C 70 210, 170 160, 280 320"
            stroke="#F05023"
            strokeWidth="38"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-[#008F85]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-[#F05023]/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ════════════════ PART 1: BOOK FREE DEMO SHOWCASE ════════════════ */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center pb-12">
          {/* Left Column: Headline & Features */}
          <div className="lg:col-span-5 space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFB800] text-[#13254C] font-extrabold text-xs sm:text-sm tracking-wide uppercase shadow-lg shadow-amber-500/15">
              <Sparkles className="w-4 h-4 fill-[#13254C]" />
              <span>REGULAR CLASSES ACTIVE – BOOK YOUR FREE DEMO</span>
            </div>

            {/* Main Headline with Exact Doodles */}
            <div className="relative">
              <h2 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black leading-[1.05] tracking-tight font-display text-white">
                COME LET{" "}
                <span className="relative inline-block">
                  YOUR
                  <span className="absolute -top-3.5 -right-5 text-[#FFB800] select-none">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    >
                      <line x1="8" y1="2" x2="11" y2="7" />
                      <line x1="16" y1="4" x2="14" y2="8" />
                    </svg>
                  </span>
                </span>
                <br />
                {/* LITTLE SPARTAN with thick curved yellow swoosh */}
                <span className="relative inline-block text-[#F05023]">
                  LITTLE SPARTAN
                  <svg
                    className="absolute -bottom-2.5 left-0 w-full h-3 text-[#FFB800] overflow-visible"
                    viewBox="0 0 300 12"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 9 C 85 2, 215 2, 298 7"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                {/* TRY IT! with 3 yellow energy rays */}
                <span className="relative inline-block mt-1">
                  TRY IT!
                  <span className="absolute -right-7 top-1/2 -translate-y-1/2 text-[#FFB800] select-none">
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    >
                      <line x1="3" y1="6" x2="12" y2="3" />
                      <line x1="3" y1="12" x2="13" y2="12" />
                      <line x1="3" y1="18" x2="12" y2="21" />
                    </svg>
                  </span>
                </span>
              </h2>
            </div>

            {/* Subtitle */}
            <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-md font-sans">
              Give them a chance to move, explore and discover what they&apos;re capable of in
              Chennai.
            </p>

            {/* Feature Checkmark Badges */}
            <div className="flex flex-nowrap items-center gap-2 sm:gap-4 pt-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-white bg-white/5 border border-white/10 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full whitespace-nowrap shrink-0">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                </span>
                Zero Pressure
              </div>
              <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-white bg-white/5 border border-white/10 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full whitespace-nowrap shrink-0">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                </span>
                Small Groups
              </div>
              <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-bold text-white bg-white/5 border border-white/10 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full whitespace-nowrap shrink-0">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#00A896] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                </span>
                Qualified Coaches
              </div>
            </div>

            {/* Direct Quick Contact Cards */}
            <div className="pt-2 grid sm:grid-cols-2 gap-3.5 max-w-lg">
              <a
                href="tel:+919176902919"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#00876C] hover:bg-[#00755D] text-white transition-all duration-200 shadow-md hover:scale-[1.02] group"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 fill-white text-white" />
                </div>
                <div className="leading-tight border-l border-white/25 pl-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-100 block">
                    CALL / CONTACT
                  </span>
                  <span className="text-sm font-extrabold block mt-0.5 tracking-tight">
                    +91 91769 02919
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/919176902918"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#0FA942] hover:bg-[#0C9238] text-white transition-all duration-200 shadow-md hover:scale-[1.02] group"
              >
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <WhatsAppIcon className="w-5 h-5 fill-white text-white" />
                </div>
                <div className="leading-tight border-l border-white/25 pl-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-100 block">
                    WHATSAPP
                  </span>
                  <span className="text-sm font-extrabold block mt-0.5 tracking-tight">
                    +91 91769 02918
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: White Form Card with Peeking Kids */}
          <div className="lg:col-span-7 relative pt-16 sm:pt-24 md:pt-28">
            {/* Seamlessly Feathered Kids Image Leaning Over the Top Edge of the Card */}
            <div className="absolute top-0 sm:top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none transition-all duration-700 ease-out animate-[float_5s_ease-in-out_infinite]">
              <img
                src={kidsPeeking}
                alt="Kids Playing"
                className="h-28 sm:h-36 md:h-44 w-auto object-contain select-none drop-shadow-xl"
              />
            </div>

            {/* White Card Frame with Soft Pill Edges */}
            <div className="bg-white rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 lg:p-9 pt-10 sm:pt-12 shadow-2xl text-slate-800 relative z-10 border border-slate-100">
              {/* Card Title & Subtitle */}
              <div className="mb-5">
                <h3 className="text-2xl sm:text-[1.75rem] font-black text-[#13254C] tracking-tight font-display inline-block">
                  Book a{" "}
                  <span className="relative inline-block">
                    Free Demo
                    <span className="block h-1 w-full bg-[#F05023] rounded-full mt-0.5" />
                  </span>{" "}
                  Class
                </h3>
                <p className="text-slate-500 text-xs sm:text-[13px] font-medium mt-2 leading-normal">
                  Tell us about your child and our team will call you to fix a demo class.
                </p>
                {selectedProgram && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F05023] text-xs font-bold animate-in fade-in slide-in-from-top-1">
                    <span>🎯 Selected Program: {selectedProgram}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProgram("");
                        setMessage("");
                      }}
                      className="ml-1 w-4 h-4 rounded-full hover:bg-orange-200/60 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
                      title="Clear program selection"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>

              {/* Form Inputs */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Row 1: Parent's Name & Child's Name */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      YOUR NAME <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                    />
                    {errors.parentName && (
                      <p className="mt-1 text-[11px] text-red-500 font-semibold">
                        {errors.parentName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      CHILD&apos;S NAME <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      placeholder="e.g. Aarav"
                      className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                    />
                    {errors.childName && (
                      <p className="mt-1 text-[11px] text-red-500 font-semibold">
                        {errors.childName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Gender & Child's Date of Birth */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      GENDER <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                    >
                      <option value="Prefer not to say">Prefer not to say</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      CHILD&apos;S DATE OF BIRTH <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={childDob}
                        onChange={(e) => setChildDob(e.target.value)}
                        className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Child's Age & Phone Number */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      CHILD&apos;S AGE (3–10) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 pr-10 text-xs sm:text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all cursor-pointer appearance-none"
                      >
                        <option>5 Years Old (Build Phase)</option>
                        <option>3–4 Years (Foundation / Explore)</option>
                        <option>6–7 Years (Develop / Multi-Sports)</option>
                        <option>8–10 Years (Spartan Mastery)</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      PHONE NUMBER (WHATSAPP) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 6369399297"
                      className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-red-500 font-semibold">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Row 3: Parent's Email & Live Calendar Date Picker */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      PARENT&apos;S EMAIL (OPTIONAL)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. ananya@email.com"
                      className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all"
                    />
                  </div>

                  {/* ══════════ LIVE CALENDAR DEMO DATE PICKER ══════════ */}
                  <div className="relative" ref={calendarRef}>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      SELECT DEMO DATE <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                      className={`w-full h-12 rounded-2xl bg-[#FDF7F2] border px-4 flex items-center justify-between gap-2 text-left transition-all duration-200 cursor-pointer ${
                        isCalendarOpen
                          ? "border-[#00A896] ring-2 ring-[#00A896]/20 bg-emerald-50/30"
                          : "border-[#EFE3D8] hover:border-slate-300"
                      }`}
                    >
                      <span className="text-xs sm:text-[13px] font-bold text-[#13254C] truncate">
                        {formattedDate}
                      </span>
                      <div className="w-6 h-6 flex items-center justify-center shrink-0 text-[#00A896]">
                        <CalendarIcon className="w-5 h-5 stroke-[2.2]" />
                      </div>
                    </button>

                    {/* LIVE INTERACTIVE CALENDAR DROPDOWN */}
                    {isCalendarOpen && (
                      <div className="absolute z-50 left-0 right-0 sm:right-auto sm:w-[350px] mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                        {/* Calendar Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <div>
                            <span className="font-extrabold text-sm text-[#13254C]">
                              {monthNames[currentMonth]} {currentYear}
                            </span>
                            <span className="text-[10px] block text-emerald-600 font-bold">
                              ● Saturdays & Sundays Active
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center transition"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center transition"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsCalendarOpen(false)}
                              className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center ml-1"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Weekday Labels */}
                        <div className="grid grid-cols-7 text-center pt-3 pb-1 text-[11px] font-bold text-slate-400">
                          <span className="text-[#F05023]">Su</span>
                          <span>Mo</span>
                          <span>Tu</span>
                          <span>We</span>
                          <span>Th</span>
                          <span>Fr</span>
                          <span className="text-[#00A896]">Sa</span>
                        </div>

                        {/* Days Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center py-1">
                          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                            <div key={`blank-${i}`} className="h-8 w-8" />
                          ))}

                          {Array.from({ length: daysInMonth }).map((_, i) => {
                            const dayNum = i + 1;
                            const weekend = isWeekend(dayNum);
                            const past = isPast(dayNum);
                            const selected = isSelected(dayNum);
                            const today = isToday(dayNum);

                            return (
                              <button
                                key={`day-${dayNum}`}
                                type="button"
                                disabled={past}
                                onClick={() => {
                                  setSelectedDate(new Date(currentYear, currentMonth, dayNum));
                                }}
                                className={`h-8 w-8 mx-auto rounded-lg text-xs font-bold transition-all relative flex items-center justify-center cursor-pointer ${
                                  selected
                                    ? "bg-[#F05023] text-white shadow-md shadow-orange-500/30 scale-105"
                                    : weekend && !past
                                      ? "bg-emerald-50 text-[#00A896] hover:bg-[#00A896] hover:text-white font-extrabold ring-1 ring-emerald-200"
                                      : past
                                        ? "text-slate-300 cursor-not-allowed"
                                        : "text-slate-700 hover:bg-slate-100"
                                }`}
                              >
                                {dayNum}
                                {today && !selected && (
                                  <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#F05023]" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Time Slot Picker */}
                        <div className="mt-3 pt-3 border-t border-slate-100">
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                            Available Time Slot
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedTimeSlot("10:00 AM to 11:00 AM")}
                              className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center border transition ${
                                selectedTimeSlot === "10:00 AM to 11:00 AM"
                                  ? "bg-[#00A896] text-white border-[#00A896] shadow-sm"
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              10:00 AM – 11:00 AM
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedTimeSlot("4:00 PM to 5:00 PM")}
                              className={`py-1.5 px-2 rounded-lg text-xs font-bold text-center border transition ${
                                selectedTimeSlot === "4:00 PM to 5:00 PM"
                                  ? "bg-[#00A896] text-white border-[#00A896] shadow-sm"
                                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              4:00 PM – 5:00 PM
                            </button>
                          </div>
                        </div>

                        {/* Confirm Button */}
                        <button
                          type="button"
                          onClick={() => setIsCalendarOpen(false)}
                          className="mt-3 w-full py-2 rounded-xl bg-[#13254C] hover:bg-[#1c3364] text-white font-bold text-xs uppercase tracking-wider transition shadow-sm"
                        >
                          Confirm Selected Date
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 4: Preferred Location & Optional Message Side-by-Side */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {/* Preferred Location / Centre */}
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      PREFERRED LOCATION / CENTRE <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 pr-10 text-xs sm:text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all cursor-pointer appearance-none"
                      >
                        <option value="KK Nagar (Head Office)">KK Nagar (Head Office)</option>
                        <option value="Anna Nagar Centre">Anna Nagar Centre</option>
                        <option value="Kilpauk Centre">Kilpauk Centre</option>
                        <option value="Mahalingapuram Centre">Mahalingapuram Centre</option>
                        <option value="Kolathur Centre">Kolathur Centre</option>
                        <option value="T Nagar Centre">T Nagar Centre</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                  </div>

                  {/* Optional Message or Special Requests */}
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                      OPTIONAL MESSAGE OR SPECIAL REQUESTS
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Any specific questions for our coaches or information about your child..."
                      className="w-full rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#00A896] focus:ring-2 focus:ring-[#00A896]/15 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Terms & Policies Checkbox */}
                <div className="pt-0.5">
                  <label className="flex items-start gap-2 cursor-pointer text-[11px] sm:text-xs text-slate-600 font-medium select-none">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded text-[#00A896] border-slate-300 focus:ring-[#00A896] accent-[#00A896] cursor-pointer shrink-0"
                    />
                    <span>
                      I accept the{" "}
                      <button
                        type="button"
                        onClick={() => setActivePolicy("privacy")}
                        className="text-[#008F85] font-semibold underline decoration-[#008F85] hover:opacity-80 cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      ,{" "}
                      <button
                        type="button"
                        onClick={() => setActivePolicy("terms")}
                        className="text-[#008F85] font-semibold underline decoration-[#008F85] hover:opacity-80 cursor-pointer"
                      >
                        Terms & Conditions
                      </button>
                      , and{" "}
                      <button
                        type="button"
                        onClick={() => setActivePolicy("safety")}
                        className="text-[#008F85] font-semibold underline decoration-[#008F85] hover:opacity-80 cursor-pointer"
                      >
                        Child Safety Policy
                      </button>
                      .
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <p className="mt-1 text-[11px] text-red-500 font-semibold">
                      {errors.agreeTerms}
                    </p>
                  )}
                </div>

                {/* Honeypot Spam Protection */}
                <input
                  type="text"
                  name="user_verification_website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {/* Submit Action Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading" || status === "success"}
                    className={`w-full h-12 rounded-2xl text-white font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-500/20 ${
                      status === "success"
                        ? "bg-emerald-600 shadow-emerald-500/30"
                        : "bg-gradient-to-r from-[#F05023] via-[#FF5F33] to-[#F05023] hover:opacity-95 hover:scale-[1.01] active:scale-[0.99]"
                    } disabled:opacity-80 disabled:cursor-not-allowed`}
                  >
                    {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                    {status === "success" && <CheckCircle2 className="w-4 h-4" />}
                    {status === "idle" && (
                      <>
                        <span>Confirm & Book Free Demo Slot</span>
                        <span className="text-lg leading-none">→</span>
                      </>
                    )}
                    {status === "loading" && "Securing Demo Slot…"}
                    {status === "success" && "Demo Slot Confirmed! See You Soon 🎉"}
                  </button>
                </div>

                {status === "success" && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm space-y-3 animate-in fade-in zoom-in-95 duration-200">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-extrabold text-emerald-800 text-sm">
                          Free Demo Slot Reserved! 🎉
                        </p>
                        <p className="text-emerald-700 text-xs mt-1 leading-relaxed">
                          Thank you, <strong>{parentName}</strong>! We have recorded your enquiry
                          for <strong>{childName}</strong> for <strong>{formattedDate}</strong> at
                          our <strong>{selectedLocation}</strong>.
                        </p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-2">
                      {submittedWaUrl && (
                        <a
                          href={submittedWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-sm hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
                          <span>Chat on WhatsApp (+91 91769 02919)</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="py-2.5 px-4 rounded-xl bg-[#13254C] hover:bg-[#1c3364] text-white font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 shadow-sm hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
                      >
                        <span>↺ Book Another Slot</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* ════════════════ UI/UX GLOWING SECTION CONNECTOR ════════════════ */}
        <div className="relative my-12 lg:my-16 flex items-center justify-center">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute px-4 py-1 rounded-full bg-[#132A54] border border-white/10 text-[11px] font-bold text-white/80 tracking-widest uppercase flex items-center gap-2 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
            <span>Little Spartans Sports Academy · Chennai</span>
          </div>
        </div>

        {/* ════════════════ PART 2: ELEVATED FOOTER & HUB ════════════════ */}
        <div className="pt-4 pb-6">
          {/* Top Centered Logo inside Horizontal Line */}
          <div className="relative flex items-center justify-center mb-10">
            <div className="w-full border-t border-white/20" />
            <div className="absolute bg-white rounded-full px-5 py-2 shadow-lg">
              <img
                src={logoImg}
                alt="Little Spartans Sports Academy"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-8 lg:gap-10">
            {/* Column 1: Holistic Sports & Child-Development Academy */}
            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                Holistic Sports &amp;{" "}
                <span className="text-[#F05023] block">Child-Development Academy</span>
              </h3>

              <p className="text-white/75 leading-relaxed text-sm">
                A fun and structured program to build active, confident and well-rounded kids aged
                1.5 – 10 years.
              </p>

              <a
                href="#contact"
                onClick={handleScrollToBooking}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#14B8A6] hover:bg-[#0D9488] text-[#0C2448] font-extrabold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4 shrink-0" />
                <span>Book a Free Demo Class This Weekend</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              {/* Social icons: Instagram, Facebook, WhatsApp only */}
              <div className="flex gap-2.5 pt-2">
                {socials.map(({ Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`w-10 h-10 rounded-full bg-white/10 border border-white/15 hover:border-transparent hover:-translate-y-1 grid place-items-center transition-all duration-200 hover:shadow-lg ${color}`}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: EXPLORE */}
            <div className="md:col-span-2">
              <p className="text-xs uppercase tracking-widest text-[#FFB800] font-black mb-4">
                EXPLORE
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  { label: "Why Little Spartans?", href: "#about" },
                  { label: "Programs", href: "#programs" },
                  { label: "School Partnerships", href: "#events" },
                  { label: "Events & Birthdays", href: "#events" },
                  { label: "Our Chennai Centres", href: "#centres" },
                ].map((item) => (
                  <li key={item.label} className="border-b border-white/10 pb-2">
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.label === "School Partnerships") {
                          e.preventDefault();
                          window.dispatchEvent(new CustomEvent("open-school-partner-modal"));
                        }
                      }}
                      className="hover:text-[#F05023] flex items-center justify-between transition-colors font-medium cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <span className="text-white/40 text-xs">&rsaquo;</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: OUR CENTRES IN CHENNAI */}
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-widest text-[#00A896] font-black mb-4">
                OUR CENTRES IN CHENNAI
              </p>
              <ul className="space-y-2.5 text-sm text-white/85">
                {centresList.map((centre) => (
                  <li
                    key={centre}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/15"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#00A896] shrink-0" />
                    <span>{centre}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: GET IN TOUCH & CENTRE TIMINGS */}
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-widest text-[#FFB800] font-black mb-4">
                GET IN TOUCH
              </p>
              <div className="space-y-3 text-sm text-white/85">
                <a
                  href="tel:+919176902919"
                  className="flex items-center gap-2.5 hover:text-[#F05023] transition-colors font-bold text-white"
                >
                  <Phone className="w-4 h-4 text-[#F05023] shrink-0" />
                  <span>+91 91769 02919</span>
                </a>
                <a
                  href="https://wa.me/919176902918"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#1EAA5D] transition-colors font-bold text-white"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-[#1EAA5D] shrink-0" />
                  <span>+91 91769 02918</span>
                </a>
                <a
                  href="mailto:hello@littlespartans.co.in"
                  className="flex items-center gap-2.5 hover:text-[#FFB800] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#FFB800] shrink-0" />
                  <span>hello@littlespartans.co.in</span>
                </a>

                {/* Centre Timings Card */}
                <div className="pt-2">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-[#FFB800]/50 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[#FFB800] font-black uppercase tracking-wide">
                      <Clock className="w-3.5 h-3.5" />
                      <span>CENTRE TIMINGS</span>
                    </div>
                    <p className="font-semibold text-white/95">Mon – Sat : 9:00 AM – 8:00 PM</p>
                    <p className="text-white/80">Sun : 9:00 AM – 12:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Strip & Back To Top */}
          <div className="mt-12 pt-6 border-t border-white/15 relative flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-white/75">
            <p className="text-center">© 2026 Little Spartans. All Rights Reserved.</p>

            {/* Back to top button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="sm:absolute sm:right-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#F05023] text-white/85 hover:text-white border border-white/15 transition-all duration-200 cursor-pointer shadow-sm"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal Dialog */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {activePolicy === "privacy" && (
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-[#13254C]">Privacy Policy</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  At Little Spartans Sports Academy, we respect the privacy of children and parents.
                  All personal data (names, contact numbers, email addresses, child age) collected
                  during free demo bookings and academy registrations are treated with the highest
                  confidentiality.
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>
                    Your phone number is strictly used for demo scheduling and coach directions via
                    WhatsApp/SMS.
                  </li>
                  <li>
                    We never share, sell, or rent family contact information to third-party
                    marketing services.
                  </li>
                  <li>
                    Photos and videos taken during academy sessions are only used with explicit
                    parental consent.
                  </li>
                </ul>
              </div>
            )}

            {activePolicy === "terms" && (
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#F05023] flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-[#13254C]">Terms & Conditions</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Please review the general terms governing demo sessions and classes at Little
                  Spartans:
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>
                    <strong>Free Demo Slot:</strong> One free demo session per child is offered
                    across any of our 6 Chennai centres.
                  </li>
                  <li>
                    <strong>Parent Attendance:</strong> Parents or guardians must accompany children
                    aged 1.5 to 5 during introductory sessions.
                  </li>
                  <li>
                    <strong>Attire:</strong> Children should wear comfortable athletic clothing and
                    non-marking sports shoes/grippy socks.
                  </li>
                  <li>
                    <strong>Cancellations & Rescheduling:</strong> Please inform your assigned
                    centre coordinator at least 4 hours in advance if rescheduling.
                  </li>
                </ul>
              </div>
            )}

            {activePolicy === "safety" && (
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-[#13254C]">Child Safety Policy</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Child safety is the core foundation of every Little Spartans activity:
                </p>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>
                    <strong>Certified Coaches:</strong> All head coaches hold certifications in
                    gross motor skills development, child psychology, and basic first aid.
                  </li>
                  <li>
                    <strong>Monitored Facilities:</strong> Training zones feature high-density
                    shock-absorbing mats, rounded safety equipment, and sanitization after every
                    session.
                  </li>
                  <li>
                    <strong>Hydration & Wellness:</strong> Regular water breaks and low
                    child-to-coach ratios (maximum 8:1) ensure attentive supervision.
                  </li>
                </ul>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="px-6 py-2 rounded-xl bg-[#13254C] hover:bg-[#1c3364] text-white font-bold text-xs uppercase tracking-wider transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
