import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
const Appointment = () => {
  return (
    <section className="pb-8 xl:pb-16">
      <div className="container_fluid">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 xl:gap-16 items-center bg-secondary text-foreground rounded-[12px] ">
          <div className=" rounded-[12px] bg-amber-50  xl:col-span-2 ">
            <Image
              src="/2-filles-quartier-residentiel.webp"
              alt="femme-fille-divan"
              width={852}
              height={1076}
              className="w-full object-cover object-top h-full rounded-[12px] aspect-square xl:aspect-auto xl:object-cover max-h-[700px]"
            />
          </div>
          <div className="xl:col-span-3 flex flex-col gap-[clamp(1.25rem,1.36vi+0.91rem,2rem)] px-4 pb-8 xl:pb-0 xl:px-0">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider">
              Belleau, c’est s’assurer d’une expérience d’achat simple et
              efficace!
            </h2>
            <p className="text-[clamp(22px,1rem+0.543vw,1.6rem)] xl:mb-8">
              Notre équipe se fait un devoir de vous accompagner à chacune des
              étapes du processus afin d’acquérir la maison de vos rêves.
            </p>
            <Link
              className="inline-block"
              href="/contact"
            >
              {" "}
              <Button className="rounded-full">Prendre rendez-vous</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
