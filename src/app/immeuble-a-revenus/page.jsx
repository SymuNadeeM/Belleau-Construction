import VendreProductLocation from "@/components/screens/maisons-a-vendre/vendre-product-location";

const ImmeubleRevenusPage = () => {
  return (
    <>
      <div className="bg-secondary py-8 md:py-16">
        <div className="container_fluid">
          <h3 className="text-[26px] leading-8 md:text-[32px] font-medium font-jost text-black md:leading-12">
            Immeubles à revenus en Estrie
          </h3>
          <VendreProductLocation />
        </div>
      </div>
    </>
  );
};

export default ImmeubleRevenusPage;
