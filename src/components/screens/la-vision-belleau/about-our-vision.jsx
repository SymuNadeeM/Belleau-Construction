import Typogragpy from "@/components/ui/typography";
import AboutVision from "./about-vision";

const AboutOurVision = () => {
  return (
    <section className="pt-8 xl:pt-16">
      <div className="container_fluid">
        <Typogragpy
          Variant="h2"
          className="text-[clamp(1.375rem,1rem+1.63vw,2.8125rem)] font-jost mb-14 min-md:mb-20"
          text="The Belleau Vision"
        />
        <AboutVision
          className="bg-secondary"
          heading="At Belleau Heritage Builder, our vision is to become the inescapable reference in building real estate in Estrie"
          text="With more than 20 years of experience, we aspire to be the trusted
              partner through a variety of offers, expert advice and solid
              expertise at every stage of the real estate journey. Our bold
              ambition: for one in four people in Estrie to choose to live in a
              dwelling signed"
          label="Belleau Heritage Builder."
          image="/la-vision-belleau.webp"
        />
      </div>
    </section>
  );
};

export default AboutOurVision;
