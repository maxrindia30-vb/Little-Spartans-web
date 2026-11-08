import { useState, useRef, useEffect } from "react";
import {
  X,
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import partyCake from "@/assets/party-cake.png";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface BirthdayPartyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BirthdayPartyModal({ isOpen, onClose }: BirthdayPartyModalProps) {
  const [parentName, setParentName] = useState("");
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("5 Years Old");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [guestCount, setGuestCount] = useState("11 – 20");
  const [timeSlot, setTimeSlot] = useState("Morning Slot (10:00 AM – 1:00 PM)");
  const [message, setMessage] = useState("");

  // Date state
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d;
  });
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarViewDate, setCalendarViewDate] = useState<Date>(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  const [submitted, setSubmitted] = useState(false);
  const [partyWaUrl, setPartyWaUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Close on ESC key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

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

  if (!isOpen) return null;

  const currentYear = calendarViewDate.getFullYear();
  const currentMonth = calendarViewDate.getMonth();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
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

  const formattedDate = selectedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handlePrevMonth = () => {
    setCalendarViewDate(new Date(currentYear, currentMonth - 1, 1));
  };
  const handleNextMonth = () => {
    setCalendarViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const isToday = (dayNum: number) => {
    const today = new Date();
    return (
      today.getDate() === dayNum &&
      today.getMonth() === currentMonth &&
      today.getFullYear() === currentYear
    );
  };

  const isSelected = (dayNum: number) => {
    return (
      selectedDate.getDate() === dayNum &&
      selectedDate.getMonth() === currentMonth &&
      selectedDate.getFullYear() === currentYear
    );
  };

  const isPast = (dayNum: number) => {
    const checkDate = new Date(currentYear, currentMonth, dayNum, 23, 59, 59);
    return checkDate < new Date();
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!parentName.trim()) newErrors.parentName = "Parent's name is required";
    if (!childName.trim()) newErrors.childName = "Child's name is required";
    const phoneClean = phone.trim().replace(/\s+/g, "");
    if (!/^[6-9]\d{9}$/.test(phoneClean) && !/^\+?91[6-9]\d{9}$/.test(phoneClean)) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});

    // Persist birthday party enquiry to localStorage
    try {
      const existing = JSON.parse(localStorage.getItem("little_spartans_party_bookings") || "[]");
      existing.unshift({
        id: "party-" + Date.now(),
        timestamp: new Date().toISOString(),
        parentName,
        childName,
        childAge,
        phone,
        email,
        partyDate: formattedDate,
        timeSlot,
        guestCount,
        message,
      });
      localStorage.setItem("little_spartans_party_bookings", JSON.stringify(existing));
    } catch (err) {
      console.warn("Could not save party booking", err);
    }

    // Build WhatsApp Message
    const waText = encodeURIComponent(
      `*Birthday Party Booking Request - Little Spartans Academy*\n\n` +
        `• *Parent:* ${parentName}\n` +
        `• *Child:* ${childName} (${childAge})\n` +
        `• *Phone:* ${phone}\n` +
        (email ? `• *Email:* ${email}\n` : ``) +
        `• *Preferred Party Date:* ${formattedDate}\n` +
        `• *Party Timings:* ${timeSlot}\n` +
        `• *Expected Guests:* ${guestCount}\n` +
        (message ? `• *Special Requests:* ${message}\n` : ``) +
        `\n_Sent via Little Spartans Website (Plan a Party)_`,
    );
    const waUrl = `https://wa.me/919176902919?text=${waText}`;
    setPartyWaUrl(waUrl);

    setSubmitted(true);
    try {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.log("Popup blocked", err);
    }
  }

  function handleResetAndClose() {
    setSubmitted(false);
    setParentName("");
    setChildName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setPartyWaUrl("");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Modal Container */}
      <div
        className="relative w-full max-w-2xl bg-white rounded-[2rem] sm:rounded-[2.4rem] p-6 sm:p-9 shadow-2xl border border-slate-100 my-auto animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          /* Success Screen */
          <div className="py-12 px-4 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#13254C]">
              Birthday Party Request Received! 🎉
            </h3>
            <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-[#13254C]">{parentName}</span>! We&apos;ve
              reserved your preferred party date for{" "}
              <span className="font-bold text-[#F05023]">{childName}</span>. Our party coordinator
              will WhatsApp you at <span className="font-bold text-[#13254C]">{phone}</span> within
              24 hours to organize games, themes and details.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              {partyWaUrl && (
                <a
                  href={partyWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm uppercase tracking-wider transition shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Send Party Details on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-[#13254C] hover:bg-[#1c3364] text-white font-extrabold text-sm uppercase tracking-wider transition shadow-md cursor-pointer hover:scale-105 active:scale-95"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          /* Form Content */
          <>
            {/* Header: Title + Subtitle + Cake Illustration */}
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4 pr-10 mb-6">
              <div className="max-w-md">
                <h3 className="text-2xl sm:text-[1.85rem] font-black text-[#13254C] leading-tight font-display relative">
                  Book a Birthday Party <br />
                  at Little Spartans
                  {/* Celebration energy sparkles */}
                  <span className="absolute -top-1.5 right-6 text-[#FFB800] select-none hidden sm:inline-block">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    >
                      <line x1="6" y1="3" x2="9" y2="8" />
                      <line x1="14" y1="2" x2="13" y2="8" />
                    </svg>
                  </span>
                </h3>
                <p className="text-slate-500 text-xs sm:text-[13px] font-medium mt-2 leading-relaxed">
                  Celebrate your child&apos;s special day with fun games, activities, coaches and a
                  memorable experience for their friends and families!
                </p>
              </div>

              {/* Birthday Cake Illustration */}
              <div className="shrink-0 -mt-2 -mr-2 hidden sm:block pointer-events-none select-none">
                <img
                  src={partyCake}
                  alt="Birthday Celebration Cake"
                  className="w-36 lg:w-44 h-auto object-contain drop-shadow-md"
                />
              </div>
            </div>

            {/* Birthday Party Booking Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Row 1: Parent's Name & Child's Name */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    PARENT&apos;S NAME <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all"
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
                    className="w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all"
                  />
                  {errors.childName && (
                    <p className="mt-1 text-[11px] text-red-500 font-semibold">
                      {errors.childName}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Child's Age & Phone Number */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    CHILD&apos;S AGE <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      className="w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 pr-10 text-xs sm:text-sm text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all cursor-pointer appearance-none"
                    >
                      <option>3 Years Old</option>
                      <option>4 Years Old</option>
                      <option>5 Years Old</option>
                      <option>6 Years Old</option>
                      <option>7 Years Old</option>
                      <option>8 Years Old</option>
                      <option>9 Years Old</option>
                      <option>10+ Years Old</option>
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
                    className="w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px] text-red-500 font-semibold">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Row 3: Email & Preferred Party Date */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    YOUR EMAIL (OPTIONAL)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. ananya@email.com"
                    className="w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] px-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all"
                  />
                </div>

                {/* Party Date Picker Popover */}
                <div className="relative" ref={calendarRef}>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    PREFERRED PARTY DATE <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                    className={`w-full h-11 sm:h-12 rounded-2xl bg-[#FDF7F2] border px-4 flex items-center justify-between gap-2 text-left transition-all duration-200 cursor-pointer ${
                      isCalendarOpen
                        ? "border-[#00A896] ring-2 ring-[#00A896]/20 bg-emerald-50/30"
                        : "border-[#EFE3D8] hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[#13254C] truncate">
                      {formattedDate}
                    </span>
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 text-[#00A896]">
                      <CalendarIcon className="w-4 h-4 stroke-[2.2]" />
                    </div>
                  </button>

                  {/* Interactive Calendar Popover */}
                  {isCalendarOpen && (
                    <div className="absolute z-50 left-0 right-0 sm:right-auto sm:w-[320px] bottom-full mb-2 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3.5 animate-in fade-in slide-in-from-bottom-2 duration-200">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <span className="font-extrabold text-xs text-[#13254C]">
                          {monthNames[currentMonth]} {currentYear}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-600 flex items-center justify-center"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-600 flex items-center justify-center"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 text-center pt-2 pb-1 text-[10px] font-bold text-slate-400">
                        <span className="text-[#F05023]">Su</span>
                        <span>Mo</span>
                        <span>Tu</span>
                        <span>We</span>
                        <span>Th</span>
                        <span>Fr</span>
                        <span className="text-[#00A896]">Sa</span>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center py-1">
                        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                          <div key={`blank-${i}`} className="h-7 w-7" />
                        ))}
                        {Array.from({ length: daysInMonth }).map((_, i) => {
                          const dayNum = i + 1;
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
                                setIsCalendarOpen(false);
                              }}
                              className={`h-7 w-7 mx-auto rounded-lg text-[11px] font-bold transition-all relative flex items-center justify-center cursor-pointer ${
                                selected
                                  ? "bg-[#F05023] text-white shadow-sm"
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
                    </div>
                  )}
                </div>
              </div>

              {/* Row 4: Expected Guests & Party Timings */}
              <div className="grid sm:grid-cols-12 gap-3.5 items-start">
                {/* Left: Expected Guests Chips */}
                <div className="sm:col-span-7">
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    EXPECTED NUMBER OF GUESTS <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {["Up to 10", "11 – 20", "21 – 30", "30+"].map((count) => {
                      const isSelected = guestCount === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setGuestCount(count)}
                          className={`h-11 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center justify-center ${
                            isSelected
                              ? "bg-orange-50 border-[#F05023] text-[#F05023] ring-1 ring-[#F05023]/25 shadow-sm"
                              : "bg-[#FDF7F2] border-[#EFE3D8] text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {count}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Vertical Divider on Desktop */}
                <div className="hidden sm:block sm:col-span-1 border-r border-slate-200 h-12 self-end mb-1" />

                {/* Right: Party Timings Dropdown */}
                <div className="sm:col-span-4 -ml-2">
                  <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                    PARTY TIMINGS (CHOOSE A SLOT) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full h-11 rounded-xl bg-[#FDF7F2] border border-[#EFE3D8] px-3 pr-8 text-xs text-slate-800 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all cursor-pointer appearance-none truncate"
                    >
                      <option value="Morning Slot (10:00 AM – 1:00 PM)">
                        Morning (10:00 AM – 1:00 PM)
                      </option>
                      <option value="Afternoon Slot (1:30 PM – 4:30 PM)">
                        Afternoon (1:30 PM – 4:30 PM)
                      </option>
                      <option value="Evening Slot (5:00 PM – 8:00 PM)">
                        Evening (5:00 PM – 8:00 PM)
                      </option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>

              {/* Row 5: Additional Message */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-[#13254C] mb-1.5">
                  ADDITIONAL MESSAGE OR SPECIAL REQUESTS (OPTIONAL)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Preferred games, food arrangements, any specific requests..."
                  className="w-full rounded-2xl bg-[#FDF7F2] border border-[#EFE3D8] p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 font-medium focus:bg-white focus:outline-none focus:border-[#F05023] focus:ring-2 focus:ring-[#F05023]/15 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 sm:h-13 rounded-2xl bg-[#F05023] hover:bg-[#d94319] text-white font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book My Birthday Party Slot</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
