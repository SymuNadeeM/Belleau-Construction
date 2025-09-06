import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const VisionOfBelleau = () => {
  return (
    <section className=" pt-8 xl:pt-16 bg-background text-foreground relative -top-16 2xl:-top-20 rounded-t-[clamp(1.25rem,0rem+5.5556vw,5rem)]">
      <div className="container_fluid">
        <div className="mt-[clamp(2.25rem,-0.8611rem+4.8611vw,4rem)] grid grid-cols-1 xl:grid-cols-5 gap-8 xl:gap-16 items-center ">
          <div className="xl:col-span-3 flex flex-col gap-[clamp(1.25rem,1.36vi+0.91rem,2rem)]">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider">
              Le cycle de vie des <br className="hidden 3xl:block" /> maisons
              Belleau, c’est infini et ça n’a pas de prix.
            </h2>
            <p className="text-[clamp(22px,1rem+0.543vw,1.6rem)] xl:mb-8">
              Chez Belleau, nous avons confiance en la qualité de nos maisons.
              Si bien qu’il s’agit de notre garantie!
            </p>
            <Link
              className="inline-block"
              href="/la-vision-belleau"
            >
              <Button className="rounded-full">VOIR La vision Belleau</Button>
            </Link>
          </div>
          <div className=" rounded-[12px] bg-amber-50  xl:col-span-2 ">
            <Image
              src="/femme-fille-divan.webp"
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

export default VisionOfBelleau;
