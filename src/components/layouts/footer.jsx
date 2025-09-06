import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "../shared/svgs";

const FooterSection = () => {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <section className="bg-primary-foreground text-background pt-10 pb-6 xl:pt-20 xl:pb-12">
        <div className="container_fluid">
          <div className="space-y-8 xl:space-y-12">
            <div className="inline-flex lg:items-center flex-col lg:flex-row gap-4 lg:gap-8">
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
              <div className="text-accent text-lg uppercase">
                Bâtisseur de patrimoine
              </div>
            </div>

            {/* links */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12  lg:gap-4">
              <div className="space-y-2 lg:space-y-8">
                <h4 className="text-[clamp(0.8rem,3vw,1rem)] uppercase text-primary font-jost font-semibold">
                  Général
                </h4>
                <div className="flex flex-col">
                  <Link
                    href="tel:8195649999"
                    target="_blank"
                    className="text-[clamp(22px,1rem+0.543vw,1.6rem)] inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    819 564.9999
                  </Link>
                  <Link
                    href="mailto:info@ccbinc.ca"
                    target="_blank"
                    className="text-base lg:text-lg inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    info@ccbinc.ca
                  </Link>
                </div>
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
                  <Link
                    href="/https://linkedin.com/in/belleau/"
                    target="_blank"
                    className="inline-block hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    <LinkedinIcon />
                  </Link>
                </div>
              </div>
              <div className="space-y-2 lg:space-y-8">
                <h4 className="text-[clamp(0.8rem,3vw,1rem)] uppercase text-primary font-jost font-semibold">
                  Équipe des Ventes
                </h4>
                <div className="flex flex-col">
                  <Link
                    href="tel:8195649999"
                    target="_blank"
                    className="text-[clamp(22px,1rem+0.543vw,1.6rem)] inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    819 564.9999 #1
                  </Link>
                  <Link
                    href="mailto:ventes@ccbinc.ca"
                    target="_blank"
                    className="text-base lg:text-lg inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    ventes@ccbinc.ca
                  </Link>
                </div>
              </div>
              <div className="space-y-2 lg:space-y-8">
                <h4 className="text-[clamp(0.8rem,3vw,1rem)] uppercase text-primary font-jost font-semibold">
                  Service après-vente
                </h4>
                <div className="flex flex-col">
                  <Link
                    href="tel:8195649999"
                    target="_blank"
                    className="text-[clamp(22px,1rem+0.543vw,1.6rem)] inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    819 564.9999 #2
                  </Link>
                  <Link
                    href="mailto:sav@ccbinc.ca"
                    target="_blank"
                    className="text-base lg:text-lg inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    sav@ccbinc.ca
                  </Link>
                </div>
              </div>
              <div className="space-y-2 lg:space-y-8">
                <h4 className="text-[clamp(0.8rem,3vw,1rem)] uppercase text-primary font-jost font-semibold">
                  Outils
                </h4>
                <div className="flex flex-col">
                  <Link
                    href="/outils/#guide-du-proprio"
                    className="text-base inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    Guide du proprio
                  </Link>
                  <Link
                    href="/outils/#devis-de-construction"
                    className="text-base inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    Devis de construction
                  </Link>
                  <Link
                    href="/outils/#calculatrice-hypothecaire"
                    className="text-base inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    Calculatrice hypothécaire
                  </Link>{" "}
                  <Link
                    href="/outils/#faq"
                    className="text-base inline-block font-medium hover:text-primary transition-all duration-300 ease-in-out"
                  >
                    FAQ
                  </Link>
                </div>
              </div>
            </div>

            {/* address */}

            <div className="border-t border-white/[0.23]">
              <div className="pt-8 lg:pt-16 inline-flex gap-2 md:gap-16 flex-wrap">
                <div>RBQ #8308-6900-22</div>
                <Link
                  href="/politique-de-confidentialite"
                  className="inline-block hover:text-primary transition-all duration-300 ease-in-out uppercase"
                >
                  POLITIQUE DE CONFIDENTIALITÉ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-9 bg-background text-foreground">
        <div className="container_fluid">
          <div className="flex items-center justify-center flex-col lg:flex-row  lg:justify-between gap-4">
            <div>© {currentYear} Constructions Christian Belleau</div>
            <div className="inline-flex items-center gap-2 ">
              <div>Créé avec passion par</div>
              <Image
                src="/standish.svg"
                width={100}
                height={26}
                alt="logo"
                className="inline-block relative -top-1.5"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FooterSection;
