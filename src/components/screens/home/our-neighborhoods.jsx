import { Button } from "@/components/ui/button";
import { neighborhoods } from "@/data/neighborhoods";
import Link from "next/link";

const OurNeighborhoods = () => {
  return (
    <section className="pt-16 xl:pt-32 pb-16 xl:pb-24 ">
      <div className="container_fluid">
        <h2 className="text-[clamp(4.375rem,0.489rem+7.065vw,8.75rem)] leading-none lg:mb-8 xl:tracking-widest">
          Nos quartiers
        </h2>
        <div className="w-10 h-1 bg-[#20202033] mx-auto my-8 md:hidden" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 xl:gap-8 mt-8 xl:mt-16">
          {neighborhoods.map((neighborhood, index) => (
            <article
              key={index}
              className={`pt-8 border-t-[3px] border-foreground space-y-4 first:border-t-0 md:first:border-t-[3px]`}
            >
              <div className="text-[13px] font-jost font-medium uppercase">
                Secteur {neighborhood.sector}
              </div>
              <Link
                href={neighborhood.link}
                className="text-[clamp(2rem,3vw,2.8125rem)] leading-none font-jost font-semibold uppercase block"
              >
                {neighborhood.name}
              </Link>
              <p className="text-xl pb-4 font-medium">
                {neighborhood.description}
              </p>
              <Link
                className="inline-block"
                href={`/developpement-residentiel/${neighborhood.link}`}
              >
                <Button className="rounded-full py-2 lg:py-2 px-4 text-xs">
                  Voir le quartier
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurNeighborhoods;
