"use client";

import { motion } from "framer-motion";
import { fadeIn, textVariant } from "@/constant/motion";
import { technologies } from "@/constant";
import Tilt from "react-parallax-tilt";
import Image from "next/image";
import SectionHeader from "./SectionHeader";

interface TechCardProps {
  techImg: { icon: string; name: string };
  index: number;
}

interface TechSectionConfig {
  category: string;
  title: string;
  accentClass: string;
}

const TECH_SECTIONS: TechSectionConfig[] = [
  {
    category: "frontend",
    title: "Frontend",
    accentClass: "border-neon-purple",
  },
  {
    category: "mobile",
    title: "Mobile",
    accentClass: "border-cyan-400",
  },
  {
    category: "backend",
    title: "Backend",
    accentClass: "border-neon-purple",
  },
  {
    category: "databases",
    title: "Databases & ORMs",
    accentClass: "border-cyan-400",
  },
  {
    category: "realtime",
    title: "Realtime",
    accentClass: "border-neon-purple",
  },
  {
    category: "tools",
    title: "Tools & Version Control",
    accentClass: "border-cyan-400",
  },
];

const TechCard = ({ techImg, index }: TechCardProps) => {
  return (
    <Tilt scale={1.05} transitionSpeed={400} className="w-full max-w-36">
      <motion.div
        variants={fadeIn("up", "spring", (index % 6) * 0.1, 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="w-full bg-gradient-to-br from-neon-purple/20 to-cyan-500/20 p-px rounded-2xl hover:from-neon-purple/60 hover:to-cyan-500/60 transition-all duration-500 shadow-xl group border border-white/10"
      >
        <div className="bg-tertiary backdrop-blur-sm rounded-2xl p-5 aspect-square flex flex-col items-center justify-center gap-4 transition-all duration-300">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-white/5 rounded-full blur-md group-hover:bg-neon-purple/20 transition-all duration-300"
            />
            <Image
              src={techImg.icon}
              alt={techImg.name}
              width={48}
              height={48}
              className="object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          <span className="text-white text-xs sm:text-sm font-semibold tracking-wide text-center transition-colors">
            {techImg.name}
          </span>
        </div>
      </motion.div>
    </Tilt>
  );
};

const Tech = () => {
  return (
    <section
      id="tech"
      aria-label="Technologies"
      className="sm:px-16 px-6 sm:py-20 py-12 max-w-7xl mx-auto flex flex-col gap-14"
    >
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="text-center sm:text-left"
      >
        <SectionHeader subText="My Skills & Tools" mainText="Technologies" />
      </motion.div>

      <div className="flex flex-col gap-12">
        {TECH_SECTIONS.map((section) => {
          const items = technologies.filter(
            (tech) => tech.category === section.category,
          );

          if (items.length === 0) return null;

          return (
            <div key={section.category} className="flex flex-col gap-6">
              <h3
                className={`text-white font-bold text-[20px] sm:text-[22px] border-l-4 ${section.accentClass} pl-3 tracking-wide`}
              >
                {section.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6 justify-items-center">
                {items.map((techImg, i) => (
                  <TechCard
                    key={techImg.name}
                    techImg={techImg as { icon: string; name: string }}
                    index={i}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Tech;
