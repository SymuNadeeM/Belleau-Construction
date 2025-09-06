import Link from "next/link";
import { Button } from "../ui/button";

const ParlonsNous = () => {
  return (
    <section className="py-10 xl:py-20 bg-accent text-background">
      <div className="container_fluid space-y-4">
        <div className="uppercase text-[clamp(0.875rem,1vw,1rem)] font-jost">
          Parlons-nous
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-8 ">
          <div className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none break-words xl:mb-8 xl:tracking-wider xl:col-span-3">
            Venez visiter nos projets et rencontrer nos conseillers qualifiés en
            habitation.
          </div>
          <div className="flex items-end xl:col-span-2">
            <div className="flex items-center xl:justify-end gap-4 xl:gap-2 flex-wrap">
              <Link
                href="/contact"
                className="inline-block"
              >
                <Button className="bg-foreground text-primary hover:bg-primary hover:text-foreground rounded-full">
                  Prendre rendez-vous
                </Button>
              </Link>
              <Link
                href="/modeles-de-maison-neuve"
                className="inline-block"
              >
                <Button className="rounded-full">Voir tous les modèles</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParlonsNous;
