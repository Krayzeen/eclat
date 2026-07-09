"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

type QuoteChapterProps = {
  number: string;
  title: string;
  text: string;
  image1: string;
  image2: string;
};

export default function QuoteChapter({
  number,
  title,
  text,
  image1,
  image2,
}: QuoteChapterProps) {
  return (
    <section className="min-h-screen bg-[#fafaf9] flex flex-col items-center justify-center px-5 md:px-6 py-20 md:py-32">
      <div className="w-full max-w-6xl mx-auto">
        {/* Chapter header */}
        <div className="text-center mb-12 md:mb-20">
          <ScrollReveal direction="up" delay={0.1} variant="luxury">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-neutral-400 font-light">
              Chapitre {number}
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2} variant="luxury">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mt-4 md:mt-5 leading-tight">
              {title}
            </h2>
          </ScrollReveal>
        </div>

        {/* PHOTO 1 — scale reveal */}
        <ScrollReveal direction="scale" delay={0.2} variant="spring" distance={0}>
          <div className="flex justify-center mb-12 md:mb-20">
            <Image
              src={image1}
              alt={`${title} - Photo 1`}
              width={650}
              height={975}
              className="w-auto h-auto max-h-[45vh] md:max-h-[70vh]"
              sizes="(max-width: 768px) 85vw, 45vw"
            />
          </div>
        </ScrollReveal>

        {/* TEXT — luxury fade up */}
        <ScrollReveal direction="up" delay={0.3} variant="luxury">
          <div className="max-w-2xl mx-auto text-center px-2 md:px-4 mb-12 md:mb-20">
            <div className="border-t border-b border-neutral-200 py-8 md:py-14">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-neutral-600 leading-relaxed italic">
                &ldquo;{text}&rdquo;
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* PHOTO 2 — scale reveal */}
        <ScrollReveal direction="scale" delay={0.35} variant="spring" distance={0}>
          <div className="flex justify-center">
            <Image
              src={image2}
              alt={`${title} - Photo 2`}
              width={650}
              height={975}
              className="w-auto h-auto max-h-[45vh] md:max-h-[70vh]"
              sizes="(max-width: 768px) 85vw, 45vw"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}