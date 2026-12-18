import { ShieldCheck } from "lucide-react";
import coachTeja from "@/assets/coach-teja.jpg";
import coachHanif from "@/assets/coach-hanif.jpg";
import coachVenkat from "@/assets/coach-venkat.jpg";
import coachSivali from "@/assets/coach-sivali.jpg";
import coachPugazh from "@/assets/coach-pugazh.jpg";
import coachSuriya from "@/assets/coach-suriya.jpg";
import coachBhuvanesh from "@/assets/coach-bhuvanesh.jpg";
import coachJayasri from "@/assets/coach-jayasri.jpg";
import coachDhvya from "@/assets/coach-dhvya.jpg";
import coachLochana from "@/assets/coach-lochana.jpg";
import coachPonvanna from "@/assets/coach-ponvanna.jpg";

export interface CoachProfile {
  name: string;
  sport: string;
  image: string;
}

const coaches: CoachProfile[] = [
  {
    name: "Teja",
    sport: "Athletics",
    image: coachTeja,
  },
  {
    name: "Mohammad Hanif",
    sport: "Silambam",
    image: coachHanif,
  },
  {
    name: "Venkat Bala",
    sport: "Football",
    image: coachVenkat,
  },
  {
    name: "Sivali",
    sport: "Basketball",
    image: coachSivali,
  },
  {
    name: "Pugazh",
    sport: "Hockey",
    image: coachPugazh,
  },
  {
    name: "Suriya",
    sport: "Athletics",
    image: coachSuriya,
  },
  {
    name: "Bhuvanesh",
    sport: "Multisports",
    image: coachBhuvanesh,
  },
  {
    name: "Jayasri",
    sport: "Frisbee",
    image: coachJayasri,
  },
  {
    name: "Dhvya",
    sport: "Gymnastics",
    image: coachDhvya,
  },
  {
    name: "Lochana",
    sport: "Multisports",
    image: coachLochana,
  },
  {
    name: "Ponvanna Kumar",
    sport: "Multisports",
    image: coachPonvanna,
  },
];

export function Coaches() {
  return (
    <section id="coaches" className="relative py-20 md:py-24 bg-[color:var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="chip !bg-[#E5F7EE] !text-[#1EAA5D] !border-[#1EAA5D]/20">
            Our Coaches
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#13254C] leading-tight">
            Meet Our <span className="text-[#F05023]">Qualified Mentors</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Certified, background-verified coaches dedicated to building confidence, discipline, and
            a lifelong love for sport.
          </p>
        </div>

        {/* 3 cards on first row, 2 cards centered on second row */}
        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {coaches.map((coach) => (
            <div
              key={coach.name}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300"
              style={{ borderRadius: "0px" }}
            >
              {/* Coach Profile Photo */}
              <div
                className="w-full h-72 overflow-hidden bg-slate-100 shrink-0"
                style={{ borderRadius: "0px" }}
              >
                <img
                  src={coach.image}
                  alt={`${coach.name} - ${coach.sport} Coach`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                  style={{ borderRadius: "0px" }}
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <span
                    className="inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#E5F7EE] text-[#1EAA5D]"
                    style={{ borderRadius: "0px" }}
                  >
                    Qualified Mentor
                  </span>

                  <h3 className="mt-3 text-xl font-extrabold text-emerald-950 leading-snug">
                    {coach.name}
                  </h3>

                  <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#F05023]">
                    {coach.sport}
                  </p>
                </div>

                <div>
                  <div className="border-t border-slate-200 my-4" />
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-[#1EAA5D] shrink-0" />
                    <span>Background Verified &amp; Child-Safety Trained</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
