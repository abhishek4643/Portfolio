"use client";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  workMode: string;
  description: string;
  skills: string[];
  current?: boolean;
}

const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "CSI GLOBAL LTD",
    employmentType: "Full-time",
    period: "Dec 2026 – Present",
    duration: "1 mo",
    location: "Hyderabad, Telangana, India",
    workMode: "Hybrid",
    description:
      "Software Engineer at CSI Global, working with HSBC in Hyderabad. Building reliable software that keeps banking running smoothly.",
    skills: [],
    current: true,
  },
  {
    role: "SDE Intern",
    company: "Ekthaa",
    employmentType: "Internship",
    period: "Jan 2026 – May 2026",
    duration: "5 mos",
    location: "India",
    workMode: "On-site",
    description:
      "Developed the EBC website end-to-end, implementing frontend, backend, admin panel, and community engagement features.",
    skills: ["Python", "React Native"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-container relative">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Heading */}
        <motion.div variants={fadeUp} className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00FF87] to-[#00FF87]">
            Experience
          </h2>
          <div
            className="w-16 h-[3px] mx-auto rounded-full"
            style={{ background: "linear-gradient(90deg,#00FF87,#00FF87)" }}
          />
        </motion.div>

        {/* Minimalist Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div
            className="hidden sm:block absolute left-[7px] top-2 bottom-2 w-[1px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,255,135,0.6), rgba(0,255,135,0.2) 75%, transparent)",
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.role}-${idx}`}
                variants={fadeUp}
                className="relative sm:pl-12 group"
              >
                {/* Timeline dot */}
                <span
                  className="hidden sm:block absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 border-[#00FF87] bg-black"
                  style={
                    exp.current
                      ? { boxShadow: "0 0 14px rgba(0,255,135,0.75)" }
                      : undefined
                  }
                >
                  {exp.current && (
                    <span className="absolute inset-1 rounded-full bg-[#00FF87] animate-pulse-dot" />
                  )}
                </span>

                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#00FF87] transition-colors">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest text-[#00FF87] border border-[#00FF87]/40 bg-[#00FF87]/10">
                        Present
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[#00FF87]/90 tracking-wide">
                    {exp.period} &middot; {exp.duration}
                  </span>
                </div>

                {/* Company & location */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm mb-4 font-mono">
                  <span className="text-white/90 font-semibold">{exp.company}</span>
                  <span className="text-white/30">&middot;</span>
                  <span className="text-white/55">{exp.employmentType}</span>
                  <span className="text-white/30">&middot;</span>
                  <span className="text-white/45">
                    {exp.location} ({exp.workMode})
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-3xl">
                  {exp.description}
                </p>

                {/* Skills */}
                {exp.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/[0.04] border border-white/[0.08] text-white/55"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Subtle divider */}
                {idx < experiences.length - 1 && (
                  <div className="mt-10 h-[1px] bg-white/[0.06]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
