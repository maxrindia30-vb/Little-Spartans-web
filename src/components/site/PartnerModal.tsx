import { useState, useEffect } from "react";
import {
  X,
  Handshake,
  MapPin,
  CheckCircle2,
  Send,
  Building2,
  Sparkles,
  Phone,
  User,
  Mail,
  ChevronRight,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

export type PartnerModalType = "franchise" | "space";

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: PartnerModalType;
}

export function PartnerModal({ isOpen, onClose, defaultType = "franchise" }: PartnerModalProps) {
  const [activeTab, setActiveTab] = useState<PartnerModalType>(defaultType);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Franchise Form State
  const [franchiseName, setFranchiseName] = useState("");
  const [franchisePhone, setFranchisePhone] = useState("");
  const [franchiseEmail, setFranchiseEmail] = useState("");
  const [franchiseCity, setFranchiseCity] = useState("");
  const [franchiseBackground, setFranchiseBackground] = useState("Sports & Fitness Enthusiast");
  const [franchiseInvestment, setFranchiseInvestment] = useState("₹10L - ₹15L");
  const [franchiseMessage, setFranchiseMessage] = useState("");

  // Space Form State
  const [spaceName, setSpaceName] = useState("");
  const [spacePhone, setSpacePhone] = useState("");
  const [spaceLocation, setSpaceLocation] = useState("");
  const [spaceType, setSpaceType] = useState("Indoor Turf / Multi-Sport");
  const [spaceSize, setSpaceSize] = useState("2,000 - 4,000 sq.ft");
  const [spaceTiming, setSpaceTiming] = useState("Weekends & Evening Hours");
  const [spaceMessage, setSpaceMessage] = useState("");

  useEffect(() => {
    setActiveTab(defaultType);
  }, [defaultType]);

  useEffect(() => {
    function handleCustomOpen(e: Event) {
      const customEvent = e as CustomEvent<{ type?: PartnerModalType }>;
      if (customEvent.detail?.type) {
        setActiveTab(customEvent.detail.type);
      }
      setSubmitted(false);
      setErrors({});
    }
    window.addEventListener("open-partner-modal", handleCustomOpen);
    return () => window.removeEventListener("open-partner-modal", handleCustomOpen);
  }, []);

  if (!isOpen) return null;

  const validatePhone = (phone: string) => {
    const cleaned = phone.trim().replace(/^(\+91|91)[- ]?/, "");
    return /^[6-9]\d{9}$/.test(cleaned);
  };

  const handleFranchiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!franchiseName.trim()) newErrors.franchiseName = "Please enter your name";
    if (!franchisePhone.trim() || !validatePhone(franchisePhone)) {
      newErrors.franchisePhone = "Enter a valid 10-digit Indian mobile number (e.g. 9876543210)";
    }
    if (!franchiseCity.trim()) newErrors.franchiseCity = "Please enter your target city / area";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const enquiryRecord = {
      id: "FRAN-" + Date.now(),
      type: "Franchise Enquiry",
      name: franchiseName.trim(),
      phone: franchisePhone.trim(),
      email: franchiseEmail.trim(),
      city: franchiseCity.trim(),
      background: franchiseBackground,
      investment: franchiseInvestment,
      message: franchiseMessage.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("little_spartans_franchise_enquiries") || "[]",
      );
      existing.unshift(enquiryRecord);
      localStorage.setItem("little_spartans_franchise_enquiries", JSON.stringify(existing));
    } catch {
      // localStorage may fail in edge cases
    }

    const whatsappMessage = encodeURIComponent(
      `*🤝 New Franchise Enquiry - Little Spartans*\n\n` +
        `👤 *Name:* ${franchiseName.trim()}\n` +
        `📱 *Phone:* ${franchisePhone.trim()}\n` +
        (franchiseEmail.trim() ? `✉️ *Email:* ${franchiseEmail.trim()}\n` : "") +
        `📍 *Target City / Area:* ${franchiseCity.trim()}\n` +
        `💼 *Background:* ${franchiseBackground}\n` +
        `💰 *Investment Range:* ${franchiseInvestment}\n` +
        (franchiseMessage.trim() ? `📝 *Notes:* ${franchiseMessage.trim()}\n` : "") +
        `\n_Sent via Little Spartans Website (Partner With Us)_`,
    );

    window.open(`https://wa.me/919176902919?text=${whatsappMessage}`, "_blank");
    setSubmitted(true);
  };

  const handleSpaceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!spaceName.trim()) newErrors.spaceName = "Please enter your name or facility name";
    if (!spacePhone.trim() || !validatePhone(spacePhone)) {
      newErrors.spacePhone = "Enter a valid 10-digit Indian mobile number (e.g. 9876543210)";
    }
    if (!spaceLocation.trim()) newErrors.spaceLocation = "Please enter your space location";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const spaceRecord = {
      id: "SPACE-" + Date.now(),
      type: "Space Partnership Proposal",
      name: spaceName.trim(),
      phone: spacePhone.trim(),
      location: spaceLocation.trim(),
      spaceType,
      size: spaceSize,
      timing: spaceTiming,
      message: spaceMessage.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("little_spartans_space_proposals") || "[]");
      existing.unshift(spaceRecord);
      localStorage.setItem("little_spartans_space_proposals", JSON.stringify(existing));
    } catch {
      // localStorage fallback
    }

    const whatsappMessage = encodeURIComponent(
      `*📍 New Space Partnership Proposal - Little Spartans*\n\n` +
        `👤 *Owner / Facility:* ${spaceName.trim()}\n` +
        `📱 *Phone:* ${spacePhone.trim()}\n` +
        `📍 *Location / Address:* ${spaceLocation.trim()}\n` +
        `🏟️ *Space Type:* ${spaceType}\n` +
        `📐 *Approximate Size:* ${spaceSize}\n` +
        `⏰ *Available Timings:* ${spaceTiming}\n` +
        (spaceMessage.trim() ? `📝 *Notes:* ${spaceMessage.trim()}\n` : "") +
        `\n_Sent via Little Spartans Website (Partner With Us)_`,
    );

    window.open(`https://wa.me/919176902919?text=${whatsappMessage}`, "_blank");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="relative bg-gradient-to-r from-[#13254C] via-[#1a3266] to-[#13254C] text-white p-5 sm:p-7">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#FFB800] text-xs sm:text-sm font-bold tracking-wider uppercase">
            <Sparkles className="w-4 h-4 fill-current" />
            Partner With Little Spartans
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
            {activeTab === "franchise" ? "Franchise Opportunities" : "Offer Your Space"}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/80 max-w-lg">
            {activeTab === "franchise"
              ? "Join India's favorite child fitness & multi-sport academy. Deliver high-impact physical education in your community."
              : "Monetize your indoor turf, school campus, or club space. Guaranteed revenue with zero overhead."}
          </p>

          {/* Tab Switcher */}
          <div className="mt-5 grid grid-cols-2 p-1 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <button
              type="button"
              onClick={() => {
                setActiveTab("franchise");
                setSubmitted(false);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === "franchise"
                  ? "bg-[#F05023] text-white shadow-md"
                  : "text-white/80 hover:text-white hover:bg-white/5"
              }`}
            >
              <Handshake className="w-4 h-4" />
              Franchise Enquiry
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("space");
                setSubmitted(false);
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === "space"
                  ? "bg-[#F05023] text-white shadow-md"
                  : "text-white/80 hover:text-white hover:bg-white/5"
              }`}
            >
              <MapPin className="w-4 h-4" />
              Offer Your Space
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[75vh] overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 px-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-[#13254C]">
                Thank You for Reaching Out!
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                We have received your{" "}
                {activeTab === "franchise" ? "franchise enquiry" : "space proposal"}. Our
                partnership director will contact you within 24 hours.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 justify-center">
                <a
                  href="https://wa.me/919176902919"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1EAA5D] hover:bg-[#178f4e] text-white font-bold text-sm shadow-md transition-all duration-200 hover:scale-105"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#13254C] font-semibold text-sm transition-colors"
                >
                  ↺ Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : activeTab === "franchise" ? (
            /* Franchise Enquiry Form */
            <form onSubmit={handleFranchiseSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={franchiseName}
                      onChange={(e) => setFranchiseName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                        errors.franchiseName ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.franchiseName && (
                    <p className="mt-1 text-xs text-rose-500">{errors.franchiseName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Mobile Phone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      value={franchisePhone}
                      onChange={(e) => setFranchisePhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                        errors.franchisePhone ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.franchisePhone && (
                    <p className="mt-1 text-xs text-rose-500">{errors.franchisePhone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      value={franchiseEmail}
                      onChange={(e) => setFranchiseEmail(e.target.value)}
                      placeholder="e.g. ramesh@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Target City / Neighborhood *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={franchiseCity}
                      onChange={(e) => setFranchiseCity(e.target.value)}
                      placeholder="e.g. Chennai - Velachery / Bangalore"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                        errors.franchiseCity ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.franchiseCity && (
                    <p className="mt-1 text-xs text-rose-500">{errors.franchiseCity}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Your Professional Background
                  </label>
                  <select
                    value={franchiseBackground}
                    onChange={(e) => setFranchiseBackground(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                  >
                    <option value="Sports & Fitness Professional">
                      Sports & Fitness Professional
                    </option>
                    <option value="Educator / Preschool Owner">Educator / Preschool Owner</option>
                    <option value="Entrepreneur / Investor">Entrepreneur / Investor</option>
                    <option value="Corporate Professional">Corporate Professional</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Investment Readiness
                  </label>
                  <select
                    value={franchiseInvestment}
                    onChange={(e) => setFranchiseInvestment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                  >
                    <option value="₹5L - ₹10L">₹5L - ₹10L</option>
                    <option value="₹10L - ₹15L">₹10L - ₹15L</option>
                    <option value="₹15L - ₹25L">₹15L - ₹25L</option>
                    <option value="₹25L+ (Multi-centre)">₹25L+ (Multi-centre)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                  Questions or Preferred Launch Timeline
                </label>
                <textarea
                  rows={2}
                  value={franchiseMessage}
                  onChange={(e) => setFranchiseMessage(e.target.value)}
                  placeholder="Tell us about your timeline, proposed location or questions..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500 text-center sm:text-left">
                  🔒 Your proposal is private and confidential. Direct WhatsApp connect available.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F05023] hover:bg-[#d94218] text-white font-extrabold text-sm shadow-lg shadow-orange-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  Submit Franchise Enquiry
                </button>
              </div>
            </form>
          ) : (
            /* Offer Your Space Form */
            <form onSubmit={handleSpaceSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Owner / Contact Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={spaceName}
                      onChange={(e) => setSpaceName(e.target.value)}
                      placeholder="e.g. Priya Sundaram / Arena Turf"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                        errors.spaceName ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.spaceName && (
                    <p className="mt-1 text-xs text-rose-500">{errors.spaceName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Mobile Phone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      value={spacePhone}
                      onChange={(e) => setSpacePhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                        errors.spacePhone ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.spacePhone && (
                    <p className="mt-1 text-xs text-rose-500">{errors.spacePhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                  Space Location & Address *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={spaceLocation}
                    onChange={(e) => setSpaceLocation(e.target.value)}
                    placeholder="e.g. 100 Feet Road, Velachery / KK Nagar, Chennai"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023] ${
                      errors.spaceLocation ? "border-rose-500 bg-rose-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.spaceLocation && (
                  <p className="mt-1 text-xs text-rose-500">{errors.spaceLocation}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Facility / Space Type
                  </label>
                  <select
                    value={spaceType}
                    onChange={(e) => setSpaceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                  >
                    <option value="Indoor Turf / Box Cricket">Indoor Turf / Box Cricket</option>
                    <option value="Badminton / Basketball Court">
                      Badminton / Basketball Court
                    </option>
                    <option value="School Ground / Campus">School Ground / Campus</option>
                    <option value="Apartment / Villa Clubhouse">Apartment / Villa Clubhouse</option>
                    <option value="Dance Studio / Activity Hall">
                      Dance Studio / Activity Hall
                    </option>
                    <option value="Rooftop / Covered Terrace">Rooftop / Covered Terrace</option>
                    <option value="Other">Other Space</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                    Approximate Size
                  </label>
                  <select
                    value={spaceSize}
                    onChange={(e) => setSpaceSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                  >
                    <option value="1,000 - 2,000 sq.ft">1,000 - 2,000 sq.ft</option>
                    <option value="2,000 - 4,000 sq.ft">2,000 - 4,000 sq.ft</option>
                    <option value="4,000 - 8,000 sq.ft">4,000 - 8,000 sq.ft</option>
                    <option value="8,000+ sq.ft / Full Ground">8,000+ sq.ft / Full Ground</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                  Preferred Availability Hours
                </label>
                <select
                  value={spaceTiming}
                  onChange={(e) => setSpaceTiming(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                >
                  <option value="Weekend Mornings (Sat/Sun 7am-11am)">
                    Weekend Mornings (Sat/Sun 7am-11am)
                  </option>
                  <option value="Weekday Evenings (Mon-Fri 4pm-7pm)">
                    Weekday Evenings (Mon-Fri 4pm-7pm)
                  </option>
                  <option value="All Mornings & Evenings">All Mornings & Evenings</option>
                  <option value="Flexible / Full Day Dedicated Slot">
                    Flexible / Full Day Dedicated Slot
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#13254C] uppercase tracking-wider mb-1.5">
                  Additional Details or Amenities
                </label>
                <textarea
                  rows={2}
                  value={spaceMessage}
                  onChange={(e) => setSpaceMessage(e.target.value)}
                  placeholder="Parking availability, washroom facilities, flooring type, etc..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F05023]"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500 text-center sm:text-left">
                  🤝 We offer guaranteed monthly rental or revenue share models.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#F05023] hover:bg-[#d94218] text-white font-extrabold text-sm shadow-lg shadow-orange-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Building2 className="w-4 h-4" />
                  Submit Space Proposal
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
