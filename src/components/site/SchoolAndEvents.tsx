import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Gamepad2,
  Gift,
  PartyPopper,
  Snowflake,
  Sparkles,
  Sun,
  Trophy,
  Users,
} from "lucide-react";
import summerImg from "@/assets/prog-gamers.jpg";
import winterImg from "@/assets/prog-little-graspers.jpg";
import partyImg from "@/assets/party.jpg";
import { BirthdayPartyModal } from "./BirthdayPartyModal";
import { SchoolPartnershipModal } from "./SchoolPartnershipModal";

export function SchoolAndEvents() {
  const [isPartyModalOpen, setIsPartyModalOpen] = useState(false);
  const [isSchoolPartnerOpen, setIsSchoolPartnerOpen] = useState(false);

  useEffect(() => {
    function handleOpenParty() {
      setIsPartyModalOpen(true);
    }
    function handleOpenSchool() {
      setIsSchoolPartnerOpen(true);
    }
    window.addEventListener("open-party-modal", handleOpenParty);
    window.addEventListener("open-school-partner-modal", handleOpenSchool);
    return () => {
      window.removeEventListener("open-party-modal", handleOpenParty);
      window.removeEventListener("open-school-partner-modal", handleOpenSchool);
    };
  }, []);

  const handleCampEnquiry = (campName: string) => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.dispatchEvent(new CustomEvent("select-program", { detail: { program: campName } }));
    window.history.pushState(null, "", "#contact");
  };

  return (
    <section id="events" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 md:py-24">
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* 1. LEFT: SUMMER CAMP (Full height, ~50% width on desktop) */}
        <div className="lg:col-span-6 flex flex-col rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#FFF4E8] via-white to-orange-50/70 border border-orange-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          {/* Top Image */}
          <div className="relative h-64 sm:h-80 lg:h-[340px] w-full overflow-hidden shrink-0">
            <img
              src={summerImg}
              alt="Summer Camp kids playing sports"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF4E8]/95 text-[#F4510B] text-xs font-extrabold uppercase tracking-wider shadow-md">
              <Sun className="w-3.5 h-3.5" />
              Summer Camp
            </span>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
            <div>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#172B50] leading-tight">
                Summer Camp
              </h3>
              <p className="mt-1 text-base sm:text-lg font-extrabold italic text-[#F4510B]">
                Play. Learn. Grow.
              </p>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                An action-packed summer filled with sports, games, and fun activities to keep your
                child active and happy.
              </p>

              {/* Activity Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4E8] text-[#172B50] text-xs font-bold border border-orange-200/70">
                  <Trophy className="w-3.5 h-3.5 text-[#F4510B]" /> Sports
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4E8] text-[#172B50] text-xs font-bold border border-orange-200/70">
                  <Gamepad2 className="w-3.5 h-3.5 text-[#F4510B]" /> Fun Games
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4E8] text-[#172B50] text-xs font-bold border border-orange-200/70">
                  <Award className="w-3.5 h-3.5 text-[#F4510B]" /> Skill Building
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4E8] text-[#172B50] text-xs font-bold border border-orange-200/70">
                  <Users className="w-3.5 h-3.5 text-[#F4510B]" /> Team Activities
                </span>
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => handleCampEnquiry("Summer Camp")}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#172B50] hover:bg-[#0f1d38] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
              >
                <span>Explore Summer Camp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: WINTER CAMP + BIRTHDAY PARTY */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* 2. TOP-RIGHT: WINTER CAMP (Cool Blue Theme) */}
          <div className="flex-1 rounded-[2rem] overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50/70 border border-sky-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 grid sm:grid-cols-12">
            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between order-2 sm:order-1">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-[11px] font-extrabold uppercase tracking-wider">
                  <Snowflake className="w-3.5 h-3.5" />
                  Winter Camp
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B50] leading-tight">
                  Winter Camp
                </h3>
                <p className="mt-0.5 text-sm sm:text-base font-extrabold italic text-[#F4510B]">
                  Stay Active. Stay Inspired.
                </p>
                <p className="mt-2.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
                  A fun-filled winter camp with indoor and outdoor activities to build skills,
                  confidence and friendship.
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-sky-100/80 text-[#172B50] text-[11px] font-bold">
                    Sports &amp; Fitness
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-sky-100/80 text-[#172B50] text-[11px] font-bold">
                    Creative Activities
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-sky-100/80 text-[#172B50] text-[11px] font-bold">
                    Team Challenges
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-sky-100/80 text-[#172B50] text-[11px] font-bold">
                    Confidence Building
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => handleCampEnquiry("Winter Camp")}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#172B50] hover:bg-[#0f1d38] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
                >
                  <span>Explore Winter Camp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-5 h-52 sm:h-auto overflow-hidden order-1 sm:order-2">
              <img
                src={winterImg}
                alt="Winter Camp indoor activities"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 3. BOTTOM-RIGHT: BIRTHDAY PARTY (Playful Purple Theme) */}
          <div className="flex-1 rounded-[2rem] overflow-hidden bg-gradient-to-br from-purple-50 via-white to-fuchsia-50/70 border border-purple-100 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 grid sm:grid-cols-12">
            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between order-2 sm:order-1">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-[11px] font-extrabold uppercase tracking-wider">
                  <Gift className="w-3.5 h-3.5" />
                  Birthday Party
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#172B50] leading-tight">
                  Birthday Party
                </h3>
                <p className="mt-0.5 text-sm sm:text-base font-extrabold italic text-[#F4510B]">
                  Celebrate. Play. Be Active!
                </p>
                <p className="mt-2.5 text-slate-600 text-xs sm:text-sm leading-relaxed">
                  A fun, active and memorable birthday party with exciting games, coach-led
                  activities and lots of positive energy.
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100/80 text-[#172B50] text-[11px] font-bold">
                    <PartyPopper className="w-3 h-3 text-purple-600" /> Fun Games
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100/80 text-[#172B50] text-[11px] font-bold">
                    <Users className="w-3 h-3 text-purple-600" /> Team Activities
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100/80 text-[#172B50] text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 text-purple-600" /> Active Play
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100/80 text-[#172B50] text-[11px] font-bold">
                    Custom Themes
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setIsPartyModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#172B50] hover:bg-[#0f1d38] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
                >
                  <span>Plan a Birthday Party</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-5 h-52 sm:h-auto overflow-hidden order-1 sm:order-2">
              <img
                src={partyImg}
                alt="Little Spartans Birthday Party"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <BirthdayPartyModal isOpen={isPartyModalOpen} onClose={() => setIsPartyModalOpen(false)} />
      <SchoolPartnershipModal
        isOpen={isSchoolPartnerOpen}
        onClose={() => setIsSchoolPartnerOpen(false)}
      />
    </section>
  );
}
