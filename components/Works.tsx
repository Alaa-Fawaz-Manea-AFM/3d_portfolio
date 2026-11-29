"use client";

import { fadeIn, textVariant } from "@/constant/motion";
import { github, Link_ico } from "@/public/assets";
import { motion } from "framer-motion";
import { projects } from "@/constant";
import { IProjects } from "@/types";
import Tilt from "react-parallax-tilt";
import Image from "next/image";
import SectionHeader from "./SectionHeader";

type Work = IProjects & {
  index: number;
};

const WorkCard = ({
  name,
  tags,
  image,
  index,
  description,
  source_web_link,
  source_github_link,
}: Work) => {
  const imageSrc = typeof image === "string" ? image : image.src;
  const summary = description[0] ?? "";
  const specs = description.slice(1);

  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.15, 0.9)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      className="group rounded-2xl bg-tertiary w-full flex flex-col h-full min-w-0"
    >
      <Tilt
        scale={1.02}
        transitionSpeed={250}
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        className="w-full h-full flex flex-col flex-1"
      >
        <article className="w-full h-full rounded-2xl border border-white/10 group-hover:border-neon-purple transition-all duration-500 ease-out hover:shadow-[0_0_24px_rgba(145,94,255,0.3)] overflow-hidden pb-5 sm:pb-6 flex flex-col justify-between flex-1 bg-tertiary">
          <div>
            <div className="relative w-full h-48 sm:h-52 md:h-56 overflow-hidden rounded-t-2xl">
              <Image
                fill
                src={imageSrc}
                alt={name}
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute right-3 top-3 flex flex-col gap-2 z-20">
                {source_github_link && (
                  <a
                    href={source_github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} source code on GitHub`}
                    className="w-9 h-9 rounded-full black-gradient p-2 flex items-center justify-center hover:scale-110 transition-transform shadow-lg border border-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <Image
                      src={github}
                      alt=""
                      aria-hidden="true"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </a>
                )}

                {source_web_link && (
                  <a
                    href={source_web_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} live demo`}
                    className="w-9 h-9 rounded-full black-gradient p-2 flex items-center justify-center hover:scale-110 transition-transform shadow-lg border border-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <Image
                      src={Link_ico}
                      alt=""
                      aria-hidden="true"
                      width={18}
                      height={18}
                      className="object-contain"
                    />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-4 sm:mt-5 px-4 sm:px-5">
              <h3 className="font-bold text-[18px] sm:text-[20px] text-white tracking-tight group-hover:text-neon-purple transition-colors duration-300 line-clamp-1">
                {name}
              </h3>

              {summary && (
                <p className="text-[#dfd9ff] mt-2 text-[13px] leading-relaxed line-clamp-2">
                  {summary}
                </p>
              )}

              {specs.length > 0 && (
                <div className="mt-3.5 sm:mt-4 pt-3 border-t border-white/10">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                    Key Specs &amp; Architecture
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {specs.map((spec, i) => (
                      <li
                        key={`${name}-spec-${i}`}
                        className="text-[#cfc8f5] text-[12px] leading-snug flex items-start gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-purple"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-5 px-4 sm:px-5 pt-2">
            {tags.map((tag) => (
              <span
                key={tag.name}
                className={`${tag.color} text-[11px] sm:text-[12px] font-medium font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10`}
              >
                #{tag.name}
              </span>
            ))}
          </div>
        </article>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <section
      id="work"
      aria-label="Projects"
      className="px-5 sm:px-10 lg:px-16 py-10 sm:py-16 max-w-7xl mx-auto"
    >
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="pt-2 sm:pt-4"
      >
        <SectionHeader subText="My Work" mainText="Projects" />
      </motion.div>

      <motion.p
        variants={fadeIn("right", "tween", 0.1, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="text-secondary mt-3 max-w-3xl text-[15px] sm:text-[16px] lg:text-[17px] leading-7 sm:leading-8"
      >
        A selection of full-stack web and mobile projects highlighting system
        structure, API and database modeling, real-time capabilities, and
        responsive interfaces. Each project card outlines its core purpose, key
        technical specifications, and available{" "}
        <span className="text-cyan-400 font-medium">repository</span> and{" "}
        <span className="text-neon-purple font-medium">live demo</span> links.
      </motion.p>

      <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {projects.map((project, i) => (
          <WorkCard key={project.name ?? i} index={i} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Works;
