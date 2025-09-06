import AboutOurVision from "@/components/screens/la-vision-belleau/about-our-vision";
import AboutVision from "@/components/screens/la-vision-belleau/about-vision";
import BelleauValues from "@/components/screens/la-vision-belleau/belleau-values";
import BenefitsForCoustomers from "@/components/screens/la-vision-belleau/benefits-for-customers";
import Image from "next/image";

const BelleauVisionPage = () => {
  return (
    <>
      <AboutOurVision />
      <BenefitsForCoustomers />
      <section className="pt-8 xl:pt-16">
        <div className="container_fluid">
          <div className="w-full h-auto">
            <Image
              src="/maman-avec-enfants.webp"
              width={2048}
              height={681}
              className="w-full rounded-2xl"
              alt="maman-avec-enfants"
            />
          </div>
        </div>
      </section>
      <section className="pt-8 xl:pt-16">
        <div className="container_fluid">
          <AboutVision
            heading="Build the real estate assets of our clients at all stages of their lives."
            text="Always attentive to current and future trends, we adapt our construction methods and use high-performance and innovative materials to improve the quality of the final product, thus ensuring an achievement that will exceed your expectations."
            image="/benefit-client.webp"
          />
        </div>
      </section>
      <BelleauValues />
    </>
  );
};

export default BelleauVisionPage;
