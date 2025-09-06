import OurOffice from "@/components/screens/contact/our-office";
import OurTeam from "@/components/screens/contact/our-team";
import TalkAboutContactForm from "@/components/screens/contact/talk-about-contact-form";

const ContactPage = () => {
  return (
    <>
      <div className="container_fluid">
        <div className="pt-8 md:pt-16">
          <div className="xl:px-6">
            <h4 className="text-[26px] md:text-[32px] font-medium font-jost leading-8 md:leading-12">
              Contact
            </h4>
          </div>
          <div>
            <TalkAboutContactForm />
            <OurOffice />
            <OurTeam />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
