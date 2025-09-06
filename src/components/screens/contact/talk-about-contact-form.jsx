import ContactForm from "./contact-form";
import TalkAbout from "./talk-about";

const TalkAboutContactForm = () => {
  return (
    <section className="xl:px-6 pt-8 pb-9 md:pb-20">
      <div className="w-full p-4 sm:p-12 lg:p-8 xl:p-12 bg-secondary rounded-[12px] grid lg:grid-cols-5 gap-12 lg:gap-8 xl:gap-[60px]">
        <div className="lg:col-span-3 order-2 sm:order-1 px-2 sm:px-0 py-6 sm:py-0">
          <TalkAbout />
        </div>
        <div className="lg:col-span-2 order-1 sm:order-2 ">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default TalkAboutContactForm;
