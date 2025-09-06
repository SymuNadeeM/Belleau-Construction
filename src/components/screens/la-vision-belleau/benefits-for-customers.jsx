import List from "@/components/ui/list";
import ListItem from "@/components/ui/list-item";
import Typogragpy from "@/components/ui/typography";
import { visionBenifit } from "@/data/vision.benifit";
import CustomersBenefitsCard from "./customers-benefits-card";

const BenefitsForCoustomers = () => {
  return (
    <section className="pt-8 xl:pt-16">
      <div className="container_fluid">
        <Typogragpy
          Variant="h2"
          className="text-[clamp(2rem,1rem+3.26vw,2.813rem)] font-jost font-medium leading-none xl:leading-[1.2] break-words xl:mb-8 xl:tracking-wider mb-14 min-md:mb-20"
          text="5 benefits for our customers"
        />
        <List className="grid grid-cols-3 max-lg:grid-cols-1 gap-9">
          {visionBenifit.map((item, index) => (
            <ListItem
              key={index}
              className="w-full h-full bg-none box-border"
            >
              <CustomersBenefitsCard
                heading={item.heading}
                label={item.label}
                text={item.text}
              />
            </ListItem>
          ))}
        </List>
      </div>
    </section>
  );
};

export default BenefitsForCoustomers;
