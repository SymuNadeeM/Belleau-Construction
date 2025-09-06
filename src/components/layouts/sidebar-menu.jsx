import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "../shared/svgs";

const SidebarMenu = () => {
  return (
    <div className="pb-6 px-6 space-y-4 text-secondary mt-2">
      <div>
        <Link
          href="/"
          className="inline-block max-w-[151px]"
        >
          <Image
            src="/logo-wh.webp"
            alt="logo"
            width={302}
            height={46}
            className="cursor-pointer w-full object-contain"
          />
        </Link>
      </div>
      {/* menu */}
      <div className=" lg:pt-4 flex flex-col border-b border-white/[0.23]">
        <Link
          href="/modeles-de-maison-neuve"
          className="text-lg lg:text-2xl py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          Modèles
        </Link>
        <Link
          href="/maisons-a-vendre"
          className="text-lg lg:text-2xl py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          À vendre
        </Link>{" "}
        <Link
          href="/logements-a-louer/"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          À louer
        </Link>{" "}
        <Link
          href="/immeuble-a-revenus/"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          Immeubles à revenus
        </Link>
      </div>
      <div className=" lg:pt-4 flex flex-col border-b border-white/[0.23]">
        <Link
          href="/developpements-residentiels/"
          className="text-base sm:text-lg lg:text-2xl py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out lg:mb-6"
        >
          Développements résidentiels
        </Link>
        <Link
          href="/la-vision-belleau/"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          La vision Belleau
        </Link>{" "}
        <Link
          href="https://carriere.ccbinc.ca/"
          target="_blank"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          Carrières
        </Link>{" "}
        <Link
          href="/outils/"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          Outils
        </Link>{" "}
        <Link
          href="/contact/"
          className="text-base py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          Contact
        </Link>
      </div>
      <div className=" lg:pt-4 flex flex-col gap-4">
        <Link
          href="tel:8195649999"
          target="_blank"
          className="text-lg lg:text-2xl py-0.5 lg:py-1.5 inline-block hover:text-primary transition-all duration-300 ease-in-out"
        >
          819-564-9999
        </Link>
        <address className=" lg:text-lg not-italic py-0.5 lg:py-1.5 cursor-pointer inline-block hover:text-primary transition-all duration-300 ease-in-out">
          4895 boulevard Industriel, <br /> Sherbrooke (QC) J1R 0P4
        </address>
        <div className="inline-flex items-center gap-4">
          <Link
            href="/https://facebook.com/belleau/"
            target="_blank"
            className="inline-block hover:text-primary transition-all duration-300 ease-in-out"
          >
            <FacebookIcon />
          </Link>
          <Link
            href="/https://intagram.com/@belleau/"
            target="_blank"
            className="inline-block hover:text-primary transition-all duration-300 ease-in-out"
          >
            <InstagramIcon />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SidebarMenu;
