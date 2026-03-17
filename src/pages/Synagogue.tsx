impor≠ { MapPin, Clock, BookOpen } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import StarIcon from "@/components/StarIcon";

const Synagogue = () => (
  <PageWrapper>
    <div className="max-w-4xl mx-auto py-16 md:py-20 px-6 text-center">
      <h1 className="font-serif text-primary text-4xl md:text-6xl font-bold mb-4">
        La Synagogue
      </h1>
      <div className="w-24 h-1 bg-accent mx-auto mb-10 rounded-full" />

      <div className="mb-16 space-y-6">
        <p className="font-serif text-primary text-xl md:text-2xl leading-relaxed">
          Jessy Fellous, Julien Claris, Romy
        </p>
        <p className="font-serif text-primary text-lg md:text-xl leading-relaxed">
          ont la joie de vous convier à la Bar Mitsvah de leur fils et frère
        </p>
        <p className="font-serif text-primary text-3xl md:text-5xl font-bold">
          Noah <span className="font-hebrew">נח</span>
        </p>
        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          C'est une étape importante qui marquera son entrée vers la maturité religieuse.
          <br />
          Nous serons honorés de partager ce moment précieux avec vous.
        </p>
        <p className="font-serif text-accent text-xl md:text-2xl font-bold mt-8">
          Jeudi 30 avril 2026
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center text-left">
        <div className="bg-secondary rounded-lg aspect-[4/5] flex items-center justify-center border border-border">
          <span className="text-muted-foreground font-sans uppercase tracking-widest text-sm">
            [Photo Synagogue]
          </span>
        </div>
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="text-accent mt-1">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-primary text-xl font-bold">
                Synagogue des Tournelles
              </h3>
              <a
                href="https://maps.google.com/?q=21+bis+rue+des+tournelles+75004+Paris"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-sans mt-2 inline-block"
              >
                21 bis rue des Tournelles, 75004 Paris
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-accent mt-1">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-primary text-xl font-bold">
                Horaire
              </h3>
              <p className="text-muted-foreground font-sans mt-2">Jeudi 30 avril à 8h30</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </PageWrapper>
);

export default Synagogue;
