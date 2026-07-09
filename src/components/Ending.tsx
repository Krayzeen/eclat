"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function Ending() {
  return (
    <section className="min-h-screen bg-[#fafaf9] flex flex-col items-center justify-center px-5 md:px-6 py-20 md:py-32">
      <div className="w-full max-w-4xl mx-auto">
        {/* Chapter number */}
        <div className="text-center mb-10 md:mb-16">
          <ScrollReveal direction="up" delay={0.1} variant="luxury">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-neutral-400 font-light">
              Chapitre 07
            </span>
          </ScrollReveal>
        </div>

        {/* Image — dramatic scale reveal */}
        <ScrollReveal direction="scale" delay={0.2} variant="spring" distance={0}>
          <div className="flex justify-center mb-14 md:mb-20">
            <Image
              src="/Photos/Portrait_Jardin_Bercy_JJ-6.webp"
              alt="Fin"
              width={600}
              height={900}
              className="w-auto h-auto max-h-[50vh] md:max-h-[70vh]"
              sizes="(max-width: 768px) 80vw, 35vw"
            />
          </div>
        </ScrollReveal>

        {/* Title — luxury fade */}
        <ScrollReveal direction="up" delay={0.3} variant="luxury">
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900 text-center mb-10 md:mb-16">
            FIN
          </h2>
        </ScrollReveal>

        {/* Text — layered luxury reveals */}
        <ScrollReveal direction="up" delay={0.4} variant="luxury">
          <div className="max-w-xl mx-auto text-center space-y-5 md:space-y-7">
            <p className="text-base sm:text-lg md:text-lg lg:text-xl font-light text-neutral-900 leading-relaxed mt-5">
              MERCI
            </p>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-light leading-relaxed">
              Pour les photos.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-light leading-relaxed">
              Pour les souvenirs.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-light leading-relaxed">
              Et pour tous ceux
              <br />
              qu&rsquo;il nous reste encore à créer.
            </p>
          </div>
        </ScrollReveal>

        {/* Footer — slow fade */}
        <ScrollReveal direction="fade" delay={0.8} variant="luxury">
          <div className="text-center mt-20 md:mt-32">
            <div className="w-px h-10 md:h-14 bg-neutral-200 mx-auto mb-5 md:mb-6" />
            <p className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-neutral-400 font-light">
              ÉCLAT · {new Date().getFullYear()}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}