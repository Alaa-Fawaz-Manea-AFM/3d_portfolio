"use client";

import { fadeIn, textVariant } from "@/constant/motion";
import { services, skills } from "@/constant";
import SectionHeader from "./SectionHeader";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
  return (
    <section
      id="about"
      aria-label="About"
      className="sm:px-16 px-6 sm:py-24 py-16 max-w-7xl mx-auto flex flex-col justify-center gap-12"
    >
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
      >
        <SectionHeader subText="Behind The Code" mainText="Overview" />
      </motion.div>

      <motion.div
        variants={fadeIn("up", "tween", 0.2, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="flex flex-col gap-6 max-w-4xl"
      >
        <p className="text-secondary text-[17px] sm:text-[19px] leading-8 font-normal">
          I am a{" "}
          <span className="text-white font-extrabold underline decoration-neon-purple decoration-2 underline-offset-4">
            Full-Stack Web &amp; Mobile Developer
          </span>{" "}
          focused on building scalable, maintainable applications across web and
          mobile platforms. Working across the{" "}
          <span className="text-white/90 font-bold">JavaScript</span> and{" "}
          <span className="text-white/90 font-bold">TypeScript</span>{" "}
          ecosystems, I develop structured front-end interfaces and reliable
          back-end services using{" "}
          <span className="text-neon-purple font-bold">Next.js</span>,{" "}
          <span className="text-neon-purple font-bold">React</span>,{" "}
          <span className="text-neon-purple font-bold">Node.js</span>, and{" "}
          <span className="text-neon-purple font-bold">NestJS</span>. My work
          emphasizes relational and NoSQL database design with{" "}
          <span className="text-white/90 font-bold">Prisma ORM</span> and{" "}
          <span className="text-white/90 font-bold">PostgreSQL</span>, clean
          APIs, debugging, and responsive user experiences built with{" "}
          <span className="text-white/90 font-bold">Tailwind CSS</span>.
        </p>

        <div className="flex flex-wrap gap-3 mt-2">
          {skills.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="bg-tertiary/60 border border-white/10 text-white/90 text-xs sm:text-sm font-medium px-4 py-2 rounded-full shadow-inner hover:border-[#f272c8]/40 hover:text-white transition-all duration-300 cursor-default"
            >
              <span aria-hidden="true" className="mr-1.5">
                🚀
              </span>
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 items-stretch">
        {services.map((service, i) => (
          <Tilt
            key={service.title ?? i}
            glareEnable={true}
            glareMaxOpacity={0.08}
            glareColor="#ffffff"
            scale={1.02}
            className="w-full h-64 sm:h-72 lg:h-68"
          >
            <motion.div
              variants={fadeIn("right", "spring", i * 0.2, 0.75)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              className="w-full h-full bg-green-pink-gradient p-px rounded-[20px] shadow-xl transition-all duration-300"
            >
              <div className="bg-tertiary rounded-[20px] p-6 h-full w-full flex flex-col items-center justify-center gap-3 border border-white/5 backdrop-blur-xs text-center overflow-hidden">
                <div className="bg-tertiary/80 p-2 rounded-xl border border-white/5 shadow-md flex justify-center items-center w-14 h-14 shrink-0">
                  <Image
                    src={service.icon?.src || service.icon}
                    alt={service.title}
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-col gap-1.5 w-full min-w-0">
                  <h3 className="text-[16px] sm:text-[17px] lg:text-[18px] text-white font-bold tracking-wide leading-snug line-clamp-2">
                    {service.title}
                  </h3>
                  <p className="text-secondary text-[12px] sm:text-[13px] leading-relaxed font-light px-1 wrap-break-word line-clamp-3">
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default About;
