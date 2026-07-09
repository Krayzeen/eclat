"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const letters = ["É", "C", "L", "A", "T"];

export default function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.5]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-[#f5f5f0] overflow-hidden px-6 md:px-16 lg:px-24"
    >
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen gap-8 md:gap-0">
        {/* LEFT — Vertical ÉCLAT, one letter per line */}
        <motion.div
          initial={{ opacity: 0, x: -20, filter: "blur(3px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:w-[12%] lg:w-[10%] flex justify-center items-center"
        >
          <div className="flex flex-col items-center">
            {letters.map((letter, i) => (
              <motion.span
                key={letter}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-4xl sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1]"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* CENTER — Photo as artwork */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ scale: imageScale, y: imageY, opacity }}
          className="md:w-[55%] lg:w-[58%] flex justify-center"
        >
          <div className="relative">
            <Image
              src="/Photos/Portrait_Jardin_Bercy_JJ-1.webp"
              alt="ÉCLAT"
              width={750}
              height={1100}
              priority
              className="w-auto h-auto max-h-[55vh] sm:max-h-[65vh] md:max-h-[78vh] lg:max-h-[82vh] shadow-lg"
              sizes="(max-width: 768px) 85vw, 50vw"
            />
          </div>
        </motion.div>

        {/* RIGHT — Editorial content */}
        <motion.div
          initial={{ opacity: 0, x: 20, filter: "blur(2px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="md:w-[33%] lg:w-[32%] flex justify-center md:justify-start md:items-center"
        >
          <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xs">
            {/* Main headline — bold */}
            <p className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-neutral-900 leading-[1.2] tracking-tight">
              Ma muse,
              <br />
              mon objectif
            </p>

            {/* Tagline — black, directly below */}
            <p className="text-base sm:text-lg md:text-lg lg:text-xl font-light text-neutral-900 leading-relaxed mt-5">
              Saisir l&rsquo;éphémère.
            </p>

            {/* Separator */}
            <div className="w-8 h-px bg-neutral-300 my-8 md:my-10" />

            <p className="text-sm sm:text-base md:text-sm lg:text-base text-neutral-500 font-light leading-relaxed">
              Le sujet préféré du photographe.
              <br />
              L&rsquo;essence d&rsquo;un regard.
            </p>

            {/* Separator */}
            <div className="w-16 h-px bg-neutral-300 my-8 md:my-10" />

            {/* Year */}
            <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-light">
              ÉTÉ 2026
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-neutral-300"
        />
      </motion.div>
    </section>
  );
}