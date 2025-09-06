import AllModelesProduct from "@/components/screens/modeles-de-maison/all-modeles-product";

const LogementsALouerPage = () => {
  return (
    <>
      <div className="bg-secondary py-8 md:py-16">
        <div className="container_fluid">
          <h3 className="text-[26px] leading-8 md:text-[32px] font-medium font-jost text-black md:leading-12">
            Logements à louer en estrie
          </h3>
        </div>
        <AllModelesProduct />
      </div>
    </>
  );
};

export default LogementsALouerPage;
