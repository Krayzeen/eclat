"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const stanzas = [
  "Au départ, je voulais juste reprendre la photo.\nSortir le boîtier, caler mes réglages, et faire une sortie propre au Jardin de Bercy.\nTu me dis souvent que je suis \"smart\", mais en vrai, sur le coup, j'ai surtout galéré.",
  "C'est ton regard dans le viseur qui me fait foirer mes réglages.\nJ'ai fini avec pas mal de clichés flous, mais c'est normal : ton regard m'ensorcelle tellement que j'ai beau essayer de faire le \"Zhomme\" qui maîtrise la situation, tu me fais buguer direct.",
  "Et puis, on ne regarde jamais la même chose.\nMoi je fais le pro, focus sur la lumière, et toi tu bloques sur le moindre petit détail qui va pas sur moi. T'hésites jamais à t'approcher pour me recoiffer ou enlever un truc pas très glamour en plein milieu du shooting.",
  "Le vrai défi, ça a été le tri juste après.\nRéduire toute notre après-midi à seulement 12 photos, c'était mission impossible. J'ai changé d'avis en boucle, parce qu'à chaque fois, je voulais tout garder.",
  "Je pensais juste faire une séance photo.\nAu final, j'ai capturé des moments qui me sauvent quand tu me manques.",
  "Tu es ma muse et ma source d'inspiration, JJ.\nMême si c'est un grand mot pour un \"Zhomme\" qui perd tous ses moyens dès que tu commences à le chatouiller.",
  "On a tout l'été devant nous, d'autres spots à faire,\nmais je crois bien que j'ai trouvé mon sujet favori.\nEt ça n'a rien à voir avec la photogénie.",
];

export default function Poem() {
  return (
    <section className="min-h-screen bg-[#f5f5f0] py-20 md:py-32 px-5 md:px-6 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 md:mb-24">
          <ScrollReveal direction="up" delay={0.1} variant="luxury">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-neutral-400 font-light">
              Chapitre 06
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2} variant="luxury">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mt-4 md:mt-5 leading-tight">
              POÈME
            </h2>
          </ScrollReveal>
        </div>

        {/* Editorial layout */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 lg:gap-20">
          {/* Photo — scale reveal */}
          <ScrollReveal
            direction="scale"
            delay={0.2}
            variant="spring"
            distance={0}
            className="lg:sticky lg:top-32 lg:w-[42%] shrink-0"
          >
            <div className="flex justify-center lg:justify-start">
              <Image
                src="/Photos/Portrait_Jardin_Bercy_JJ-12.webp"
                alt="Portrait - Poème"
                width={650}
                height={975}
                className="w-auto h-auto max-h-[50vh] md:max-h-[75vh]"
                sizes="(max-width: 1024px) 85vw, 42vw"
              />
            </div>
          </ScrollReveal>

          {/* Poem text — staggered luxury appearance */}
          <div className="lg:w-[58%] max-w-2xl">
            <div className="space-y-14 md:space-y-20">
              {stanzas.map((stanza, idx) => (
                <ScrollReveal
                  key={idx}
                  direction="up"
                  delay={0.05}
                  variant="luxury"
                  distance={40}
                  staggerIndex={idx}
                >
                  <div className="space-y-2 md:space-y-4">
                    {stanza.split("\n").map((line, lineIdx) => (
                      <p
                        key={lineIdx}
                        className="text-sm sm:text-[15px] md:text-[17px] leading-[1.8] md:leading-[1.85] text-neutral-700 font-light"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}