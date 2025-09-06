import ProductCard from "@/components/ui/prduct-card";
import { productData } from "@/data/product-data";

const AllModelesProduct = () => {
  return (
    <div className="container_fluid">
      <div className="mt-6">
        <p className="text-accent">{productData.length} résultat(s)</p>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 xl:gap-10 mt-6">
          {productData.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllModelesProduct;
