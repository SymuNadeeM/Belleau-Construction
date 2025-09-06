import AllVendreCategoriesSelect from "@/components/screens/maisons-a-vendre/all-vendre-categories-select";
import VendreProductLocation from "@/components/screens/maisons-a-vendre/vendre-product-location";

const MaisonsVendrePage = () => {
  return (
    <>
      <div className="bg-secondary">
        <div className="py-8 md:py-16">
          <AllVendreCategoriesSelect />
          <VendreProductLocation />
        </div>
      </div>
    </>
  );
};

export default MaisonsVendrePage;
