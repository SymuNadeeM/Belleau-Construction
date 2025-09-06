import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
const AppointmentBuilding = () => {
  return (
    <section className="pt-8 xl:pt-16">
      <div className="container_fluid">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 xl:gap-16 items-center bg-secondary text-foreground rounded-[12px] ">
          <div className="xl:col-span-3 flex flex-col h-full justify-between gap-[clamp(1.25rem,1.36vi+0.91rem,2rem)] px-4 py-8 xl:px-0 xl:pl-16 xl:py-16">
            <div className="space-y-[clamp(1.25rem,1.36vi+0.91rem,2rem)]">
              <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider">
                Bâtir une maison 100% personnalisée?
              </h2>
              <p className="text-[clamp(22px,1rem+0.543vw,1.6rem)] xl:mb-8">
                Quel que soit votre projet, nous pouvons le réaliser! Notre
                équipe est outillée à vous accompagner dans la réalisation de
                votre projet personnalisé, et ce, de la conception des plans,
                jusqu’à la livraison du projet.
              </p>
            </div>
            <Link
              className="inline-block"
              href="/contact"
            >
              {" "}
              <Button className="rounded-full">Prendre rendez-vous</Button>
            </Link>
          </div>
          <div className=" rounded-[12px] bg-amber-50  xl:col-span-2 ">
            <Image
              src="/conception-de-maison-sur-mesure.webp"
              alt="femme-fille-divan"
              width={852}
              height={1076}
              className="w-full object-cover object-top h-full rounded-[12px] aspect-square xl:aspect-auto xl:object-cover max-h-[700px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentBuilding;
