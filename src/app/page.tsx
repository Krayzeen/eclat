import Cover from "@/components/Cover";
import Chapter from "@/components/Chapter";
import Poem from "@/components/Poem";
import Ending from "@/components/Ending";
import DoublePhotoChapter from "@/components/DoublePhotoChapter";
import QuoteChapter from "@/components/QuoteChapter";

export default function Home() {
  return (
    <main className="bg-[#fafaf9] text-neutral-900 antialiased">
      {/* 01 - Cover */}
      <Cover />

      {/* 02 - LES PREMIERS INSTANTS */}
      <Chapter
        number="02"
        title="LES PREMIERS INSTANTS"
        text="Je pensais simplement reprendre la photographie."
        image="/Photos/Portrait_Jardin_Bercy_JJ-2.webp"
      />

      {/* 03 - LE PORTRAIT QUE J'AVAIS IMAGINÉ */}
      <Chapter
        number="03"
        title="LE PORTRAIT QUE J'AVAIS IMAGINÉ"
        text="La lumière était parfaite. Le sujet aussi."
        image="/Photos/Portrait_Jardin_Bercy_JJ-4.webp"
        reverse
      />

      {/* 04 - LES INSTANTS NATURELS */}
      <DoublePhotoChapter
        number="04"
        title="LES INSTANTS NATURELS"
        quote="Les meilleures photos sont rarement celles que l'on prépare."
        image1="/Photos/Portrait_Jardin_Bercy_JJ-10.webp"
        image2="/Photos/Portrait_Jardin_Bercy_JJ-11.webp"
      />

      {/* 05 - CE QUE JE VOIS */}
      <QuoteChapter
        number="05"
        title="CE QUE JE VOIS"
        text="Ce ne sont jamais les réglages dont je me souviens le plus."
        image1="/Photos/Portrait_Jardin_Bercy_JJ-8.webp"
        image2="/Photos/Portrait_Jardin_Bercy_JJ-9.webp"
      />

      {/* 06 - POÈME */}
      <Poem />

      {/* 07 - FIN */}
      <Ending />
    </main>
  );
}