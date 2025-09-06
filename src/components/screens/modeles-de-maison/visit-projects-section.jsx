import { Button } from "@/components/ui/button";

const VisitProjectsSection = () => {
  return (
    <section className="pt-16">
      <div className="xl:px-[58px] bg-accent">
        <div className="container_fluid">
        <div className="py-12 md:py-20 xl:px-6 grid xl:grid-cols-3 gap-8  items-end">
          <div className="xl:col-span-2 space-y-4">
            <p className="text-sm md:text-base text-white font-semibold font-jost uppercase">
              Parlons-nous
            </p>
            <p className="max-w-[975px] text-[32px] leading-8 md:text-[75px] md:leading-[75px] text-white font-dm-sans">
              Venez visiter nos projets et rencontrer nos conseillers qualifiés
              en habitation.
            </p>
          </div>
          <div className="xl:col-span-1 flex items-center xl:justify-end">
            <div className=" flex-col md:flex-row flex items-center gap-4 md:gap-2">
              <Button className="rounded-full bg-black hover:bg-primary text-primary hover:text-black h-[63px] xl:h-auto">
                Prendre rendez-vous
              </Button>
              <Button className="rounded-full h-[63px] xl:h-auto">Voir tous les modèles</Button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default VisitProjectsSection;
