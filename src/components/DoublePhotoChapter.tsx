"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

type DoublePhotoChapterProps = {
  number: string;
  title: string;
  quote: string;
  image1: string;
  image2: string;
};

export default function DoublePhotoChapter({
  number,
  title,
  quote,
  image1,
  image2,
}: DoublePhotoChapterProps) {
  return (
    <section className="min-h-screen bg-[#f5f5f0] flex flex-col items-center justify-center px-5 md:px-6 py-20 md:py-32">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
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

        {/* Two photos — staggered scale reveals */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-12 mb-12 md:mb-20">
          <ScrollReveal direction="scale" delay={0.15} variant="spring" distance={0}>
            <Image
              src={image1}
              alt={`${title} - Photo 1`}
              width={600}
              height={900}
              className="w-auto h-auto max-h-[40vh] sm:max-h-[55vh] md:max-h-[65vh]"
              sizes="(max-width: 640px) 80vw, (max-width: 768px) 45vw, 35vw"
            />
          </ScrollReveal>

          <ScrollReveal direction="scale" delay={0.3} variant="spring" distance={0}>
            <Image
              src={image2}
              alt={`${title} - Photo 2`}
              width={600}
              height={900}
              className="w-auto h-auto max-h-[40vh] sm:max-h-[55vh] md:max-h-[65vh]"
              sizes="(max-width: 640px) 80vw, (max-width: 768px) 45vw, 35vw"
            />
          </ScrollReveal>
        </div>

        {/* Quote — fade up */}
        <ScrollReveal direction="up" delay={0.4} variant="luxury">
          <div className="max-w-3xl mx-auto text-center px-2">
            <div className="relative">
              <span className="absolute -top-4 left-0 text-4xl md:text-5xl text-neutral-300 font-serif leading-none select-none">
                &ldquo;
              </span>
              <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-neutral-600 leading-relaxed italic px-4 md:px-8">
                {quote}
              </blockquote>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}