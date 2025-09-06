import { Button } from "@/components/ui/button";
import Link from "next/link";

const TalkAbout = () => {
  return (
    <div className="">
      <div className="pb-8 border-b">
        <p className="text-[36px] md:text-[45px] leading-12 md:leading-[54px] text-black font-dm-sans">
          Parlons de votre projet
        </p>
        <p className="text-base md:text-[22px] md:leading-[35px] text-black font-dm-sans">
          Notre équipe vous accompagnera tout au long du processus et au delà.
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-4 py-6 border-b">
        <div className="flex flex-col gap-3">
          <Link
            href="tel:8195649999"
            className="text-[32px] leading-[32px] font-medium text-black font-dm-sans hover:text-primary duration-300"
          >
            819-564-9999
          </Link>

          <Link
            href="mailto:info@ccbinc.ca"
            className="text-xl leading-[20px] font-medium text-black font-dm-sans hover:text-primary duration-300"
          >
            info@ccbinc.ca
          </Link>
        </div>
        <Link
          href="tel:8195649999"
          className="text-[20px] leading-[32px] text-black font-dm-sans hover:text-primary duration-300"
        >
          <p>4895 boulevard Industriel,</p>
          <p>Sherbrooke (QC) J1R 0P4</p>
        </Link>
        <div>
          <p className="text-[20px] leading-[32px] text-black font-dm-sans">
            Lun – Ven : 8h30 à 16h30*
          </p>
          <p className="text-[20px] leading-[32px] text-black font-dm-sans">
            Sam – Dim : 12h00 à 15h00
          </p>
        </div>
      </div>
      <div className="my-8 flex-col md:flex-row flex xl:items-center gap-4 md:gap-2">
        <Button className="rounded-full !w-fit h-[63px] xl:h-auto">
          Nos maisons modèles
        </Button>
        <Button className="rounded-full !w-fit bg-black hover:bg-primary text-primary hover:text-black h-[63px] xl:h-auto">
          Voir notre équipe
        </Button>
      </div>
      <div>
        <img src="/construction.webp" alt="construction" />
      </div>
    </div>
  );
};

export default TalkAbout;
