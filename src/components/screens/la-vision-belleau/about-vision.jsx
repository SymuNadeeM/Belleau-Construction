"use client"
import Image from "@/components/ui/image";
import Typogragpy from "@/components/ui/typography";

const AboutVision = ({ className, heading, text, label, image }) => {
  return (
    <div
      className={`grid grid-cols-1 xl:grid-cols-5 gap-8 xl:gap-16 items-center text-foreground rounded-[12px] ${className} `}
    >
      <div className="xl:col-span-3 flex flex-col h-full justify-between gap-[clamp(1.25rem,1.36vi+0.91rem,2rem)] px-4 py-8 xl:px-0 xl:pl-16 xl:py-16">
        <div className="space-y-[clamp(1.25rem,1.36vi+0.91rem,2rem)] min-lg:flex flex-col justify-between h-full">
          <Typogragpy
            Variant="h2"
            className="text-[clamp(2rem,1rem+3.26vw,2.813rem)] leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider mb-14 min-md:mb-20"
            text={heading}
          />
          <Typogragpy className="text-[clamp(1rem,1rem+0.543vw,1.25rem)] xl:mb-8">
            <span>{text}</span>
            {label && <span className="italic font-bold ml-2">{label}</span>}
          </Typogragpy>
        </div>
        {/* {buttonText && (
          <Button className="rounded-full">Prendre rendez-vous</Button>
        )} */}
      </div>
      <div className=" rounded-[12px] bg-amber-50  xl:col-span-2 ">
        <Image
          src={image}
          alt="femme-fille-divan"
          width={852}
          height={1076}
          className="w-full object-cover object-top h-full rounded-[12px] aspect-square xl:aspect-auto xl:object-cover max-h-[700px]"
        />
      </div>
    </div>
  );
};

export default AboutVision;
