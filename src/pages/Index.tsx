import PageWrapper from "@/components/PageWrapper";
import PhotoMarquee from "@/components/PhotoMarquee";
import SplitText from "@/components/SplitText";

const navy = "text-[hsl(220,60%,20%)]";

const Index = () => (
  <PageWrapper>
    {/* ─── HERO ─── */}
    <section
      id="hero"
      className="h-[calc(100svh-3.5rem)] md:h-[calc(100svh-4rem)] flex flex-col items-center justify-start pt-10 md:justify-center md:pt-0 text-center px-4 relative overflow-hidden bg-white"
    >

      <div className="z-10 flex flex-col items-center text-center mt-6 md:mt-0">
        {/* Logo principal */}
        <img
          src="/logo-noah-transparent.png"
          alt="Logo Bar Mitzvah Noah"
          className="w-[75vmin] md:w-[50vmin] h-auto object-contain mb-10"
        />
        <p className="font-serif text-primary text-base md:text-xl tracking-widest uppercase font-semibold mb-1">
          <SplitText text="Bar Mitsvah de" splitBy="words" delay={120} duration={600} startDelay={2600} />
        </p>
        <h1 className="font-serif text-primary text-5xl md:text-7xl tracking-widest uppercase font-extrabold mb-3">
          <SplitText text="Noah" splitBy="chars" delay={80} duration={700} startDelay={3100} />
        </h1>

      </div>
    </section>

    {/* ─── GALERIE PHOTOS ─── */}
    <PhotoMarquee />

    {/* ─── SYNAGOGUE ─── */}
    <section id="synagogue" className="scroll-mt-14 md:scroll-mt-16 relative overflow-hidden bg-white">
      <img src="/logo-noah-bm.png" alt="" aria-hidden="true" className="absolute top-[35%] md:top-[50%] left-1/2 -translate-x-1/2 -translate-y-[30%] w-[110vmin] md:w-[65vmin] h-auto object-contain opacity-[0.12] pointer-events-none select-none" />
      <div className="max-w-4xl mx-auto py-16 md:py-20 px-6 text-center relative z-10">
        <div className="flex items-center justify-center gap-4 mb-4">
          <svg viewBox="0 0 100 115" className="w-8 h-8 md:w-10 md:h-10 text-[hsl(220,60%,20%)]/70 fill-none stroke-current stroke-[4]">
            <polygon points="50,5 95,82 5,82" />
            <polygon points="50,110 5,33 95,33" />
          </svg>
          <h2 className={`font-serif ${navy} text-4xl md:text-6xl font-bold`}>
            La Synagogue
          </h2>
          <svg viewBox="0 0 100 115" className="w-8 h-8 md:w-10 md:h-10 text-[hsl(220,60%,20%)]/70 fill-none stroke-current stroke-[4]">
            <polygon points="50,5 95,82 5,82" />
            <polygon points="50,110 5,33 95,33" />
          </svg>
        </div>
        <div className="w-24 h-1 bg-red-500 mx-auto mb-4 rounded-full" />

        <div className="mb-14 space-y-6">
          <div className={`font-sans ${navy} text-xl md:text-2xl leading-relaxed`}>
            <div className="flex justify-center gap-10 md:gap-20">
              <span>Jessy Fellous</span>
              <span>Julien Claris</span>
            </div>
            <div className="mt-0">Romy</div>
          </div>
          <p className={`font-sans ${navy} text-lg md:text-xl leading-relaxed`}>
            ont la joie de vous convier à la Bar&nbsp;Mitsvah de leur fils et frère
          </p>
          <p className={`font-serif ${navy} text-3xl md:text-5xl font-bold`}>
            Noah <span className="font-hebrew">נח</span>
          </p>
          <p className={`font-sans ${navy} opacity-70 text-base md:text-lg leading-relaxed max-w-2xl mx-auto`}>
            C'est une étape importante qui marquera son entrée vers la maturité religieuse.
            <br />
            Nous serons honorés de partager ce moment précieux avec vous.
          </p>
          <div className="mt-[62px] space-y-1">
            <p className="font-sans text-red-500 text-xl md:text-2xl font-bold">
              Jeudi 30 Avril 2026
            </p>
            <p className={`font-sans ${navy} text-lg md:text-xl font-bold`}>
              à 8h30 précises
            </p>
          </div>

          <div className="flex flex-col items-center text-center gap-1 pt-4">
            <h3 className={`font-sans ${navy} text-xl font-bold`}>Synagogue des Tournelles</h3>
            <a href="https://maps.google.com/?q=21+bis+rue+des+tournelles+75004+Paris" target="_blank" rel="noopener noreferrer" className={`${navy} opacity-70 hover:opacity-100 font-sans underline underline-offset-2 text-sm`}>
              21 bis rue des Tournelles, 75004 Paris
            </a>
          </div>
        </div>
        </div>
    </section>

    {/* ─── CONTACT ─── */}
    <section id="contact" className="scroll-mt-14 md:scroll-mt-16 relative overflow-hidden bg-white">
      <div className="max-w-2xl mx-auto py-16 md:py-20 px-6 relative z-10">
        <h2 className={`font-serif ${navy} text-4xl md:text-6xl font-bold mb-4 text-center`}>
          Contact
        </h2>
        <div className="w-24 h-1 bg-red-500 mx-auto mb-16 rounded-full" />

        <div className="text-center">
          <p className={`${navy} opacity-70 font-sans`}>Jessy — <a href="tel:0626853529" className="underline underline-offset-2 hover:opacity-100">06 26 85 35 29</a></p>
        </div>

        <footer className="mt-32 text-center pb-10">
          <p className={`${navy} opacity-40 font-sans text-xs uppercase tracking-widest`}>Bar Mitzvah Noah © 2026</p>
        </footer>
      </div>
    </section>
  </PageWrapper>
);

export default Index;
