import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ui/prduct-card";
import { productData } from "@/data/product-data";
import Link from "next/link";

const FeaturedSection = () => {
  return (
    <section className="pt-8 xl:pt-16">
      <div className="container_fluid">
        <h2 className="text-[clamp(4.375rem,0.489rem+7.065vw,8.75rem)] leading-none mb-8 xl:tracking-widest">
          En vedette
        </h2>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 xl:gap-20 xl:min-h-[calc(100vh-16rem)] relative">
          <div className="space-y-8 xl:space-y-12 xl:sticky top-2 self-start order-2 xl:order-1">
            <p className="text-[clamp(22px,1rem+0.543vw,1.6rem)]">
              Chez Belleau, nous n’avons qu’un seul objectif. Vous offrir des
              modèles de maisons modernes et actuels. Conçus avec expérience,
              expertise et qualité.
            </p>
            <Link
              href="/modeles-de-maison-neuve"
              className="inline-block"
            >
              <Button className="rounded-full">Voir tous les modèles</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 xl:col-span-2 order-1 xl:order-2">
            {productData.slice(0, 3).map((product, index) => (
              <ProductCard
                key={index}
                product={product}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
