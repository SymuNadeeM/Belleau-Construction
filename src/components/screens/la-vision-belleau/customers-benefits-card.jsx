import Typogragpy from "@/components/ui/typography";

const CustomersBenefitsCard = ({ heading, label, text }) => {
  return (
    <div className="w-full border-solid h-full border border-black rounded-[20px] p-8 xl:p-12 bg-white font-dm-sans">
      <Typogragpy
        Variant="h3"
        className="text-[clamp(2rem,1rem+3.26vw,2.813rem)] text-[#cfb378] leading-none font-normal xl:leading-[1.2] break-words mb-4 xl:mb-8 xl:tracking-wider"
        text={heading || "Customer Benefits Card Heading"}
      />
      {label && (
        <Typogragpy
          Variant="h4"
          className="text-[clamp(1rem,1rem+3.26vw,1.25rem)] leading-none font-bold xl:leading-[1.2] break-words xl:mb-8 mb-4 xl:tracking-wider"
          text={label}
        />
      )}
      <Typogragpy
        className="text-[clamp(1rem,1rem+3.26vw,1.25rem)] leading-none font-normal xl:leading-[1.2] break-words xl:mb-8 mb-4 xl:tracking-wider"
        text={text || "Customer Benefits Card Text"}
      />
    </div>
  );
};

export default CustomersBenefitsCard;
