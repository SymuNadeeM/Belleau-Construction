import AllCategoriesSelect from "@/components/screens/modeles-de-maison/all-categories-select";
import AllModelesProduct from "@/components/screens/modeles-de-maison/all-modeles-product";

const ModelesDeMaisonNeuvePage = () => {
  return (
    <>
      <div className="bg-secondary">
        <div className="py-8 md:py-16">
          <AllCategoriesSelect />
          <AllModelesProduct />
        </div>
      </div>
    </>
  );
};

export default ModelesDeMaisonNeuvePage;
