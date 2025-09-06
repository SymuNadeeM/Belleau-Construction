import Flex from "@/components/ui/flex";
import Grid from "@/components/ui/Grid";
import List from "@/components/ui/list";
import ListItem from "@/components/ui/list-item";
import PrimaryButton from "@/components/ui/primary-button";
import Typogragpy from "@/components/ui/typography";
import { basement, basicInclusion, grounds } from "@/data/propriety-info-data";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";
import { FaHouseChimneyUser } from "react-icons/fa6";
import { GrSteps } from "react-icons/gr";
import { IoIosMail } from "react-icons/io";
import {
  MdLink,
  MdOutlineBathroom,
  MdOutlineBedroomParent,
} from "react-icons/md";
import { TbHomeEdit } from "react-icons/tb";
import ProprietyForm from "./propriety-form";

const ProprietyInfoSection = () => {
  return (
    <section className="pb-8 xl:pb-16">
      <div className="container_small">
        <Grid className="grid-cols-10 gap-7 max-xl:block mx-auto relative">
          <div className="col-span-7">
            <Flex className="justify-between max-lg:flex-wrap w-full items-center">
              <div className="">
                <Typogragpy
                  Variant="h6"
                  className="text-[0.875rem] font-jost font-medium"
                  text="Propriété à vendre | Unifamiliale "
                />
                <Typogragpy
                  Variant="h3"
                  className="text-[clamp(1.75rem,2.25rem,2.25rem)] uppercase font-jost font-medium"
                  text="Ethan"
                />
                <Flex className="gap-3 items-center mt-3">
                  <Link
                    href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fbelleau.ca%2Fmodele-de-maison-neuve%2Fpropriete-a-vendre-jumele-vue%2F"
                    target="_blank"
                  >
                    <Flex className="justify-center items-center text-[clamp(0.75rem,1rem,1rem)] w-10 h-10 rounded-full bg-blue text-white hover:bg-blue-400 transition-all duration-300 ease-in-out">
                      <FaFacebookSquare className="text-xl" />
                    </Flex>
                  </Link>
                  <Link
                    href="mailto:?subject=Jetez%20un%20%C5%93il%20%C3%A0%20cette%20propri%C3%A9t%C3%A9&body=https%3A%2F%2Fbelleau.ca%2Fmodele-de-maison-neuve%2Fpropriete-a-vendre-jumele-vue%2F"
                    target="_blank"
                  >
                    <Flex className="justify-center items-center text-[clamp(0.75rem,1rem,1rem)] w-10 h-10 rounded-full bg-red-400 text-white hover:bg-red-300 transition-all duration-300 ease-in-out">
                      <IoIosMail className="text-xl" />
                    </Flex>
                  </Link>
                  <button className="cursor-pointer">
                    <Flex className="justify-center items-center text-[clamp(0.75rem,1rem,1rem)] w-10 h-10 rounded-full bg-[#6c757d] hover:bg-gray-400 text-white transition-all duration-300 ease-in-out">
                      <MdLink className="text-xl" />
                    </Flex>
                  </button>
                </Flex>
              </div>
              <div className="lg:text-end max-lg:w-full max-lg:mt-7">
                <Typogragpy
                  Variant="h6"
                  className="text-[0.875rem] font-dm-sans font-normal mb-2"
                  text="À partir de "
                />
                <Typogragpy
                  Variant="h3"
                  className="text-[1.5rem] font-jost font-medium leading-6"
                  text="293 900 $"
                />
                <Typogragpy
                  Variant="h6"
                  className="text-[0.875rem] font-dm-sans font-normal mb-4"
                  text="taxes and land in addition"
                />
                <Link
                  href="#"
                  className="text-[1rem] underline font-dm-sans font-normal mb-3 hover:text-primary duration-300 ease-in-out"
                >
                  Calculez vos mensualités
                </Link>
              </div>
            </Flex>
            <div className="w-full h-[1px] bg-[rgba(0,0,0,0.1)] my-7"></div>
            <Typogragpy
              Variant="h3"
              className="text-[1.5rem] font-jost font-medium my-5"
              text="Available in development(s)"
            />
            <List className="flex flex-wrap gap-2.5 lg:gap-5 my-5">
              <ListItem>
                <PrimaryButton
                  className="uppercase text-[0.938rem] hover:text-background"
                  reverse={true}
                  text="Havre-du-Versant"
                />
              </ListItem>
              <ListItem>
                <PrimaryButton
                  className="uppercase text-[0.938rem] hover:text-background"
                  reverse={true}
                  text="Havres-Champêtre"
                />
              </ListItem>
              <ListItem>
                <PrimaryButton
                  className="uppercase text-[0.938rem] hover:text-background"
                  reverse={true}
                  text="Quartier Des Érables"
                />
              </ListItem>
              <ListItem>
                <PrimaryButton
                  className="uppercase text-[0.938rem] hover:text-background"
                  reverse={true}
                  text="Massawippi"
                />
              </ListItem>
            </List>
            <div className="w-full h-[1px] bg-[rgba(0,0,0,0.1)] my-7"></div>
            <List className="flex gap-4 items-center flex-wrap py-5">
              <ListItem className="font-dm-sans text-base border border-[#ccc] rounded flex gap-3 items-center h-[46px] px-4 w-fit">
                <span>
                  <FaHouseChimneyUser />
                </span>
                <span>Single family</span>
              </ListItem>
              <ListItem className="font-dm-sans text-base border border-[#ccc] rounded flex gap-3 items-center h-[46px] px-4 w-fit">
                <span>
                  <MdOutlineBathroom />
                </span>
                <span>2 bathrooms</span>
              </ListItem>
              <ListItem className="font-dm-sans text-base border border-[#ccc] rounded flex gap-3 items-center h-[46px] px-4 w-fit">
                <span>
                  <MdOutlineBedroomParent />
                </span>
                <span>4 rooms</span>
              </ListItem>
              <ListItem className="font-dm-sans text-base border border-[#ccc] rounded flex gap-3 items-center h-[46px] px-4 w-fit">
                <span>
                  <GrSteps />
                </span>
                <span>1 floors</span>
              </ListItem>
              <ListItem className="font-dm-sans text-base border border-[#ccc] rounded flex gap-3 items-center h-[46px] px-4 w-fit">
                <span>
                  <TbHomeEdit />
                </span>
                <span>
                  896 ft <sup>2</sup>
                </span>
              </ListItem>
            </List>
            <div className="w-full h-[1px] bg-[rgba(0,0,0,0.1)] my-7"></div>
            <Typogragpy
              Variant="h4"
              className="text-[clamp(1.5rem,1.5vw,1.625rem)] font-medium font-jost mb-4 lg:mb-8"
              text="Basic inclusion"
            />
            <List className="font-dm-sans box-border mx-7">
              {basicInclusion.map((item, index) => (
                <ListItem
                  text={item}
                  className="text-[clamp(1.063rem,1.5vw,1.188rem)] list-disc"
                  key={index}
                />
              ))}
            </List>
            <Typogragpy
              Variant="h4"
              className="text-[clamp(1.5rem,1.5vw,1.625rem)] font-medium font-jost mb-4 lg:mb-8 mt-14"
              text="Dimensions"
            />
            <Typogragpy
              text="Building: 28o x 32o (896 sq. ft.)"
              className="text-[clamp(1.063rem,1.5vw,1.188rem)] font-bold mb-8"
            />
            <Typogragpy
              text="Grounds"
              className="text-[clamp(1.063rem,1.5vw,1.188rem)] font-bold"
            />
            <List className="font-dm-sans box-border mx-7 mb-8">
              {grounds.map((item, index) => (
                <ListItem
                  text={item}
                  className="text-[clamp(1.063rem,1.5vw,1.188rem)] list-disc"
                  key={index}
                />
              ))}
            </List>
            <Typogragpy
              text="Grounds"
              className="text-[clamp(1.063rem,1.5vw,1.188rem)] font-bold"
            />
            <List className="font-dm-sans box-border mx-7">
              {basement.map((item, index) => (
                <ListItem
                  text={item}
                  className="text-[clamp(1.063rem,1.5vw,1.188rem)] list-disc"
                  key={index}
                />
              ))}
            </List>
          </div>
          <div className="relative col-span-3  mt-7 xl:mt-0">
            <div className="xl:sticky top-0 left-0 w-full">
              <ProprietyForm className="max-w-[350px] w-full ml-auto" />
            </div>
          </div>
        </Grid>
      </div>
      ;
    </section>
  );
};

export default ProprietyInfoSection;
