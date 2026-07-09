"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

type ChapterProps = {
  number: string;
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
};

export default function Chapter({
  number,
  title,
  text,
  image,
  reverse = false,
}: ChapterProps) {
  if (reverse) {
    // Chapter 03: TEXT left / PHOTO right
    return (
      <section className="min-h-screen flex flex-col md:flex-row bg-[#fafaf9]">
        {/* Text — left */}
        <div className="w-full md:w-[45%] flex items-center justify-center px-6 md:px-14 lg:px-20 py-16 md:py-0 order-2 md:order-1">
          <div className="max-w-lg w-full">
            <ScrollReveal direction="up" delay={0.1} variant="luxury">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-neutral-400 font-light">
                Chapitre {number}
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2} variant="luxury">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mt-4 mb-6 md:mt-5 md:mb-8 leading-tight">
                {title}
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.3} variant="luxury">
              <p className="text-sm sm:text-base md:text-lg leading-relaxed text-neutral-600 font-light">
                &ldquo;{text}&rdquo;
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Photo — right, scale reveal */}
        <div className="w-full md:w-[55%] flex items-center justify-center px-4 md:px-8 py-12 md:py-0 order-1 md:order-2">
          <ScrollReveal direction="scale" delay={0.15} variant="spring" distance={0}>
            <Image
              src={image}
              alt={title}
              width={700}
              height={1050}
              className="w-auto h-auto max-h-[50vh] md:max-h-[80vh]"
              sizes="(max-width: 768px) 90vw, 55vw"
            />
          </ScrollReveal>
        </div>
      </section>
    );
  }

  // Chapter 02: PHOTO left / TEXT right
  return (
    <section className="min-h-screen flex flex-col md:flex-row bg-[#fafaf9]">
      {/* Photo — left, scale reveal */}
      <div className="w-full md:w-[55%] flex items-center justify-center px-4 md:px-8 py-12 md:py-0 order-1">
        <ScrollReveal direction="scale" delay={0.15} variant="spring" distance={0}>
          <Image
            src={image}
            alt={title}
            width={700}
            height={1050}
            className="w-auto h-auto max-h-[50vh] md:max-h-[80vh]"
            priority
            sizes="(max-width: 768px) 90vw, 55vw"
          />
        </ScrollReveal>
      </div>

      {/* Text — right */}
      <div className="w-full md:w-[45%] flex items-center justify-center px-6 md:px-14 lg:px-20 py-16 md:py-0 order-2">
        <div className="max-w-lg w-full">
          <ScrollReveal direction="up" delay={0.1} variant="luxury">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-neutral-400 font-light">
              Chapitre {number}
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2} variant="luxury">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mt-4 mb-6 md:mt-5 md:mb-8 leading-tight">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3} variant="luxury">
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-neutral-600 font-light">
              &ldquo;{text}&rdquo;
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}