import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  School,
  User,
  Users,
  X,
} from "lucide-react";
import schoolImg from "@/assets/school-program.jpg";

interface SchoolPartnershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DESIGNATIONS = ["Principal", "Director", "Founder", "Administrator", "Coordinator", "Other"];
const CHILDREN_RANGES = ["1–25", "26–50", "51–100", "101–200", "200+"];
const AGE_GROUPS = ["1–2 years", "2–4 years", "3–5 years", "5–7 years", "3–8 years"];

export function SchoolPartnershipModal({ isOpen, onClose }: SchoolPartnershipModalProps) {
  const [schoolName, setSchoolName] = useState("");
  const [location, setLocation] = useState("");
  const [website, setWebsite] = useState("");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [childrenCount, setChildrenCount] = useState("");
  const [ageGroups, setAgeGroups] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleAgeGroup = (group: string) => {
    setAgeGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group],
    );
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!schoolName.trim()) nextErrors.schoolName = "Please enter school / pre-school name";
    if (!location.trim()) nextErrors.location = "Please enter school location / area";

    if (website.trim()) {
      try {
        const parsed = new URL(
          website.trim().startsWith("http") ? website.trim() : `https://${website.trim()}`,
        );
        if (!parsed.hostname.includes(".")) {
          nextErrors.website = "Enter a valid website URL";
        }
      } catch {
        nextErrors.website = "Enter a valid website URL (e.g. https://your-school.com)";
      }
    }

    if (!contactName.trim()) nextErrors.contactName = "Please enter contact person name";
    if (!designation) nextErrors.designation = "Please select a designation";

    const cleanedPhone = phone.trim().replace(/^(\+91|91)[- ]?/, "");
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!childrenCount) nextErrors.childrenCount = "Please select approximate number of children";
    if (ageGroups.length === 0) nextErrors.ageGroups = "Select at least one age group";
    if (!startDate) nextErrors.startDate = "Please select a preferred start date";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const enquiry = {
      id: `SCH-${Date.now()}`,
      schoolName: schoolName.trim(),
      location: location.trim(),
      website: website.trim(),
      contactName: contactName.trim(),
      designation,
      phone: phone.trim(),
      email: email.trim(),
      childrenCount,
      ageGroups,
      startDate,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("ls_school_partnerships") || "[]");
      localStorage.setItem("ls_school_partnerships", JSON.stringify([enquiry, ...existing]));
    } catch {
      // ignore storage errors
    }

    const message = [
      "🏫 *Pre-School Partnership Enquiry*",
      `*School:* ${enquiry.schoolName}`,
      `*Location:* ${enquiry.location}`,
      enquiry.website ? `*Website:* ${enquiry.website}` : "",
      `*Contact:* ${enquiry.contactName} (${enquiry.designation})`,
      `*Phone:* ${enquiry.phone}`,
      `*Email:* ${enquiry.email}`,
      `*Children:* ${enquiry.childrenCount}`,
      `*Age Groups:* ${enquiry.ageGroups.join(", ")}`,
      `*Preferred Start Date:* ${enquiry.startDate}`,
      enquiry.notes ? `*Notes:* ${enquiry.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/919176902918?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="school-partner-title"
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close partnership popup"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-slate-100 text-[#172B50] flex items-center justify-center shadow-sm border border-slate-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Header */}
          <div className="relative px-6 sm:px-8 pt-6 pb-5 grid md:grid-cols-12 gap-4 items-center border-b border-slate-100">
            <div className="md:col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F7EE] text-[#1EAA5D] text-xs font-bold">
                <School className="w-3.5 h-3.5" />
                Pre-School Partnership
              </span>
              <h2
                id="school-partner-title"
                className="text-2xl sm:text-3xl font-extrabold text-[#172B50] leading-tight"
              >
                Let&apos;s Partner Together!
              </h2>
              <div className="w-32 h-1 rounded-full bg-[#F4510B]" />
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Bring Little Spartans&apos; fun and structured physical education curriculum to your
                school.
              </p>
            </div>
            <div className="md:col-span-5 hidden sm:block">
              <div className="h-36 w-full rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <img
                  src={schoolImg}
                  alt="Little Spartans coach with children"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="p-8 sm:p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#E5F7EE] text-[#1EAA5D] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#172B50]">Partnership Enquiry Ready!</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Your enquiry details have been prepared for WhatsApp. Our team will get in touch
                with you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full bg-[#172B50] text-white text-sm font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-6">
              {/* 1. School Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF4E8]">
                  <Building2 className="w-4 h-4 text-[#F4510B]" />
                  <h3 className="text-sm font-extrabold text-[#172B50]">School Information</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      School / Pre-School Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="Enter school name"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                      />
                    </div>
                    {errors.schoolName && (
                      <p className="mt-1 text-xs text-red-500">{errors.schoolName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      School Location / Area <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Adyar, Chennai"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                      />
                    </div>
                    {errors.location && (
                      <p className="mt-1 text-xs text-red-500">{errors.location}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172B50] mb-1">
                    School Website <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://your-school.com"
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                    />
                  </div>
                  {errors.website && <p className="mt-1 text-xs text-red-500">{errors.website}</p>}
                </div>
              </div>

              {/* 2. Contact Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF4E8]">
                  <User className="w-4 h-4 text-[#F4510B]" />
                  <h3 className="text-sm font-extrabold text-[#172B50]">Contact Information</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Contact Person Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                      />
                    </div>
                    {errors.contactName && (
                      <p className="mt-1 text-xs text-red-500">{errors.contactName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Designation <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none bg-white"
                    >
                      <option value="">Select designation</option>
                      {DESIGNATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    {errors.designation && (
                      <p className="mt-1 text-xs text-red-500">{errors.designation}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit number"
                        maxLength={14}
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                      />
                    </div>
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email address"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none"
                      />
                    </div>
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* 3. Partnership Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF4E8]">
                  <Calendar className="w-4 h-4 text-[#F4510B]" />
                  <h3 className="text-sm font-extrabold text-[#172B50]">Partnership Details</h3>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Approximate Number of Children <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={childrenCount}
                        onChange={(e) => setChildrenCount(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none bg-white"
                      >
                        <option value="">Select range</option>
                        {CHILDREN_RANGES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.childrenCount && (
                      <p className="mt-1 text-xs text-red-500">{errors.childrenCount}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Preferred Program Start Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none bg-white"
                    />
                    {errors.startDate && (
                      <p className="mt-1 text-xs text-red-500">{errors.startDate}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#172B50] mb-1">
                      Children&apos;s Age Group <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {AGE_GROUPS.map((group) => {
                        const active = ageGroups.includes(group);
                        return (
                          <button
                            key={group}
                            type="button"
                            onClick={() => toggleAgeGroup(group)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                              active
                                ? "bg-[#F4510B] text-white border-[#F4510B]"
                                : "bg-white text-slate-600 border-slate-200 hover:border-[#F4510B]"
                            }`}
                          >
                            {group}
                          </button>
                        );
                      })}
                    </div>
                    {errors.ageGroups && (
                      <p className="mt-1 text-xs text-red-500">{errors.ageGroups}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. Additional Information */}
              <div>
                <label className="block text-xs font-bold text-[#172B50] mb-1.5">
                  Anything else you&apos;d like us to know?
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your school or partnership requirements..."
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-[#F4510B] focus:outline-none resize-y"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2 text-center space-y-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto sm:min-w-[300px] px-8 py-3.5 rounded-full bg-[#172B50] hover:bg-[#0f1d38] text-white font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
                >
                  <span>Submit Partnership Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-slate-500">
                  Our team will get in touch with you shortly.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
