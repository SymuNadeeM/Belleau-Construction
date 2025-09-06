import FaqSection from "@/components/screens/outils/faqs";
import UseFulLinks from "@/components/screens/outils/useful-links";

const OutilsPage = () => {
  return (
    <section className="py-8 xl:py-16  bg-background text-foreground">
      <div className="container_fluid">
        <h2 className="text-2xl lg:text-3xl mb-3 xl:mb-12 font-jost font-semibold">
          Outils
        </h2>
        <UseFulLinks />
        <FaqSection />
      </div>
    </section>
  );
};

export default OutilsPage;
