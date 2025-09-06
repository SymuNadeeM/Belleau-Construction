import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
const UseFulLinks = () => {
  return (
    <section className="pb-8 xl:pb-16 pt-8">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8  items-center bg-secondary text-foreground rounded-[12px] ">
        <div className="xl:col-span-2 flex flex-col h-full justify-between gap-[clamp(1.25rem,1.36vi+0.91rem,2rem)] px-4 py-8 xl:px-0 xl:pl-16 xl:py-16 order-2 xl:order-1">
          <div className="space-y-[clamp(1.25rem,1.36vi+0.91rem,2rem)]">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider">
              Liens utiles
            </h2>
            <p className="text-[clamp(22px,1rem+0.543vw,1.6rem)] xl:mb-8">
              Les guides du proprio et de l’acheteur sont une véritable visite
              guidée que nous vous invitons à faire et qui vous fournira, les
              informations pertinentes et nécessaires pour une utilisation
              responsable, optimale et agréable de votre maison.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link
              className="inline-block"
              href="https://belleau.ca/wp-content/uploads/2024/12/Devis-residentiel-de-base-2025-FR.pdf"
              target="_blank"
            >
              {" "}
              <Button className="bg-foreground px-7  text-primary hover:bg-primary hover:text-foreground rounded-full">
                Devis de construction
              </Button>
            </Link>{" "}
            <Link
              className="inline-block"
              href="https://www.desjardins.com/outils/calcul-versements-hypothecaires/index.jsp?utm_id=e-p-0-118901178410&campagne=e-p-0-118901178410&gad_source=1&gclid=CjwKCAjwufq2BhAmEiwAnZqw8sqSyJugvg-igVUpNGEPXv0cBH7JOd6DJrnfzq6Qz0GEbYLM7jy3WhoClCsQAvD_BwE&gclsrc=aw.ds"
              target="_blank"
            >
              {" "}
              <Button className="bg-foreground px-7  text-primary hover:bg-primary hover:text-foreground rounded-full">
                Calculatrice hypothécaire
              </Button>
            </Link>{" "}
            <Link
              className="inline-block"
              href="https://belleau.ca/wp-content/uploads/2024/12/Devis-residentiel-de-base-2025-FR.pdf"
              target="_blank"
            >
              {" "}
              <Button className="bg-foreground px-7   text-primary hover:bg-primary hover:text-foreground rounded-full">
                guide du proprio et de l’acheteur
              </Button>
            </Link>
          </div>
        </div>
        <div className="rounded-[12px] bg-amber-50 w-full h-full order-1 xl:order-2">
          <Image
            src="/conception-de-maison-sur-mesure.webp"
            alt="femme-fille-divan"
            width={852}
            height={1076}
            className="w-full object-cover object-top h-full rounded-[12px] aspect-square xl:aspect-auto xl:object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default UseFulLinks;
