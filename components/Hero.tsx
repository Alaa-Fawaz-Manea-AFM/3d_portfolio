"use client";

import { A_F_M_1, herobg, call } from "@/public/assets";
import { motion } from "framer-motion";
import Image from "next/image";

const whatsappContacts = [
  {
    number: "+20 10 6041 7763",
    href: "https://wa.me/201060417763",
    label: "Chat on WhatsApp with +20 10 6041 7763",
  },
  {
    number: "+20 11 4978 9559",
    href: "https://wa.me/201149789559",
    label: "Chat on WhatsApp with +20 11 4978 9559",
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden pb-16"
    >
      <Image
        src={herobg}
        alt=""
        aria-hidden="true"
        fill
        priority
        className="absolute object-cover -z-10 opacity-70 pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="top-[15%] left-[10%] w-96 h-96 bg-neon-purple/15 rounded-full blur-[130px] -z-10 pointer-events-none animate-pulse absolute"
      />
      <div
        aria-hidden="true"
        className="bottom-[20%] right-[10%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] -z-10 pointer-events-none animate-pulse duration-[4000ms] absolute"
      />

      <div className="mb-20 sm:px-16 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-5 flex justify-center items-center w-full order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative group w-full max-w-96 aspect-[4/5] bg-gradient-to-br from-neon-purple/30 to-cyan-500/30 p-px rounded-3xl shadow-2xl shadow-black/60"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-neon-purple to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-25 blur-xl transition-all duration-500 pointer-events-none"
            />
            <div className="w-full h-full relative overflow-hidden rounded-3xl bg-tertiary/60 backdrop-blur-sm border border-white/5 group-hover:border-neon-purple/50 transition-all duration-500">
              <Image
                src={A_F_M_1}
                alt="Alaa Fawaz"
                fill
                priority
                className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:rotate-1"
              />
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-7 flex flex-row items-start gap-5 w-full order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="flex flex-col justify-center items-center mt-5"
          >
            <span className="h-5 w-5 rounded-full bg-neon-purple shadow-[0_0_20px_#915eff]" />
            <span className="w-1 sm:h-80 h-40 bg-gradient-to-b from-neon-purple to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start gap-6 w-full"
          >
            <div className="flex flex-col gap-2">
              <h1 className="font-black text-white lg:text-[75px] sm:text-[55px] text-[36px] leading-tight tracking-tight">
                Hi, I&apos;m
                <span className="text-neon-purple drop-shadow-[0_0_15px_rgba(145,94,255,0.4)] ml-2">
                  Alaa
                </span>
              </h1>

              <p className="text-[#dfd9ff] font-medium lg:text-[24px] sm:text-[20px] text-[15px] lg:leading-10 max-w-xl text-balance">
                A{" "}
                <span className="text-white font-semibold border-b-2 border-neon-purple pb-0.5">
                  Full-Stack Web &amp; Mobile Developer
                </span>{" "}
                building scalable architectures, reliable APIs, and responsive
                user experiences.
              </p>
            </div>

            <div className="flex flex-col gap-4 w-full sm:w-fit sm:min-w-80 bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between border-l-4 border-neon-purple pl-3">
                <p className="text-white font-semibold text-[16px]">
                  Direct WhatsApp
                </p>
                <span className="text-[11px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neon-purple/15 text-cyan-300 border border-neon-purple/30">
                  WhatsApp
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {whatsappContacts.map((item) => (
                  <a
                    key={item.number}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-gradient-to-r hover:from-neon-purple/15 hover:to-cyan-500/15 border border-white/10 hover:border-neon-purple/50 text-[#dfd9ff] hover:text-white transition-all duration-300 group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple/25 to-cyan-500/20 border border-neon-purple/40 shadow-[0_0_12px_rgba(145,94,255,0.2)] group-hover:shadow-[0_0_18px_rgba(6,182,212,0.35)] group-hover:scale-110 transition-all duration-300">
                        <Image
                          src={call}
                          alt=""
                          aria-hidden="true"
                          width={16}
                          height={16}
                          className="brightness-0 invert drop-shadow-[0_0_6px_rgba(145,94,255,0.6)]"
                        />
                      </span>
                      <span className="font-mono text-[14px] sm:text-[15px]">
                        {item.number}
                      </span>
                    </span>

                    <span className="text-xs font-medium text-cyan-300 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                      Chat ↗
                    </span>
                  </a>
                ))}
              </div>

              <a
                href="/Alaa_Fawaz_Manea_Full_Stack_Developer_CV.pdf"
                download="Alaa_Fawaz_Full_Stack_CV.pdf"
                className="relative inline-flex items-center justify-center p-[1.5px] w-full text-sm font-bold text-white rounded-xl bg-gradient-to-br from-neon-purple to-cyan-500 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_15px_rgba(145,94,255,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] group/btn"
              >
                <span className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#1d1836] rounded-[11px] transition-all duration-300 group-hover/btn:bg-transparent">
                  <span>Download CV</span>

                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-cyan-400 group-hover/btn:text-white transition-all duration-300 animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 w-full flex justify-center items-center z-20">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple rounded-3xl"
        >
          <div className="w-9 h-16 rounded-3xl border-4 border-secondary flex justify-center items-start p-2 opacity-60 hover:opacity-100 hover:border-neon-purple transition-all duration-300">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-3 h-3 rounded-full bg-secondary group-hover:bg-neon-purple mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
