import { Activity, Brain, Heart, Users } from "lucide-react";

const developments = [
  {
    title: "Physical Development",
    desc: "Build balance, coordination, strength and agility through enjoyable movement activities.",
    Icon: Activity,
    iconBg: "bg-orange-100 text-[#F05023]",
    borderBottom: "border-b-4 border-b-[#F05023]",
    blobBg: "bg-orange-50",
  },
  {
    title: "Emotional Development",
    desc: "Encourage confidence, resilience and self-expression in a safe, supportive environment.",
    Icon: Heart,
    iconBg: "bg-purple-100 text-purple-600",
    borderBottom: "border-b-4 border-b-purple-500",
    blobBg: "bg-purple-50",
  },
  {
    title: "Social Development",
    desc: "Develop teamwork, communication, friendship and respect through group games.",
    Icon: Users,
    iconBg: "bg-emerald-100 text-[#1EAA5D]",
    borderBottom: "border-b-4 border-b-[#1EAA5D]",
    blobBg: "bg-emerald-50",
  },
  {
    title: "Cognitive Development",
    desc: "Improve focus, creativity, decision-making and problem-solving through playful challenges.",
    Icon: Brain,
    iconBg: "bg-sky-100 text-sky-600",
    borderBottom: "border-b-4 border-b-sky-500",
    blobBg: "bg-sky-50",
  },
];

export function OurApproach() {
  return (
    <section
      id="our-approach"
      className="pt-20 pb-16 md:pt-28 md:pb-24 bg-[color:var(--color-cream)] relative z-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="chip uppercase tracking-wider font-extrabold text-[11px]">
            Our Approach
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#13254C] leading-[1.08]">
            Every Child Learns, Moves &amp;{" "}
            <span className="italic text-[#F05023]">Grows Differently.</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Play is more than fun. It&apos;s how children discover their strengths.
          </p>
        </div>

        {/* 4 Development Cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {developments.map(({ title, desc, Icon, iconBg, borderBottom, blobBg }) => (
            <div
              key={title}
              className={`bg-white rounded-3xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 ${borderBottom} flex flex-col`}
            >
              <div
                className={`w-full h-24 rounded-2xl ${blobBg} flex items-center justify-center mb-5`}
              >
                <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>

              <h3 className="text-lg font-extrabold text-[#13254C] leading-snug">{title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-14 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#13254C]">
            More Than Sports.{" "}
            <span className="italic text-[#F05023]">A Foundation for Life.</span>
          </h3>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            At Little Spartans, every class is an opportunity to explore, experiment and grow. We
            introduce different sports and movement activities in a friendly, age-appropriate way,
            without pressure to compete or perform. Children learn through curiosity, imagination
            and joyful participation.
          </p>
        </div>
      </div>
    </section>
  );
}
