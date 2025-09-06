"use client";

import { FilterIcon } from "@/components/shared/svgs";
import MultiSelectDropdown from "@/components/ui/multi-select-dropdown";
import SingleSelectDropdown from "@/components/ui/single-select-dropdown";
import { useEffect, useState } from "react";
import { BiDollarCircle } from "react-icons/bi";
import { Gi3dStairs, GiGreenhouse } from "react-icons/gi";
import { IoCar, IoLocationOutline } from "react-icons/io5";
import { LuBedDouble } from "react-icons/lu";
import VendreCategoriesModal from "./vendre-categories-modal";

const AllVendreCategoriesSelect = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);
  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  const sectorsOptions = [
    { id: 1, label: "Brompton" },
    { id: 2, label: "Coaticook" },
    { id: 3, label: "East Angus" },
    { id: 4, label: "Eastman" },
    { id: 5, label: "Fleurimont" },
    { id: 6, label: "Jacques-Cartier" },
    { id: 7, label: "Lennoxville" },
    { id: 8, label: "Magog" },
  ];
  const habitationOptions = [
    { id: 1, label: "Duplex" },
    { id: 2, label: "Immeuble locatif" },
    { id: 3, label: "Jumele" },
    { id: 4, label: "Unifamiliale" },
  ];
  const prixOptions = [
    { id: 1, label: "0 - 350 000$" },
    { id: 2, label: "350 000$ - 400 000$" },
    { id: 3, label: "400 000$ - 450 000$" },
    { id: 4, label: "450 000$ - 500 000$" },
    { id: 5, label: "500 000$ - 550 000$" },
    { id: 6, label: "600 000$ - 650 000$" },
    { id: 7, label: "700 000$ - 750 000$" },
  ];
  const handleChambreSelect = (selected) => {
    console.log(`Chambre selected: ${selected}`);
  };

  const handleEtageSelect = (selected) => {
    console.log(`Etage selected: ${selected}`);
  };
  return (
    <div className="px-6">
      <div className="container_fluid">
        <h3 className="text-[32px] font-medium font-jost text-black leading-12">
          Maisons à vendre en Estrie
        </h3>
      </div>
      <div>
        <div className="hidden  lg:flex items-center gap-5 xl:gap-10 mt-8">
          <MultiSelectDropdown
            options={sectorsOptions}
            initialText="Secteurs"
            name="Secteurs"
            icon={<IoLocationOutline />}
          />
          <MultiSelectDropdown
            options={habitationOptions}
            initialText="Type d'habitations"
            name="habitations"
            icon={<GiGreenhouse />}
          />

          <MultiSelectDropdown
            options={prixOptions}
            initialText="Prix"
            name="prix"
            icon={<BiDollarCircle />}
          />
          <SingleSelectDropdown
            label="Chambre"
            options={[1, 2, 3, 4]}
            onSelect={handleChambreSelect}
            icon={<LuBedDouble />}
          />
          <SingleSelectDropdown
            label="Étage"
            options={[1, 2, 3, 4]}
            onSelect={handleEtageSelect}
            icon={<Gi3dStairs />}
          />
          <SingleSelectDropdown
            label="Garage"
            options={["Sans", "Avec"]}
            onSelect={handleEtageSelect}
            icon={<IoCar />}
          />
        </div>
        <div className="lg:hidden mt-8">
          <button
            onClick={toggleModal}
            className="w-fit h-[55px] flex justify-between items-center p-3 xl:p-4 rounded-md bg-white text-black categories-box-shadow text-base font-medium font-jost cursor-pointer gap-3"
          >
            <span className="text-lg xl:text-[22px] text-primary">
              <FilterIcon />
            </span>
            <span className="pr-1">Filters</span>
          </button>
        </div>
      </div>
      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex justify-center items-end lg:items-center lg:hidden"
          onClick={toggleModal}
        >
          {/* Prevent modal from closing when clicking inside */}
          <div onClick={(e) => e.stopPropagation()} className="w-full">
            <VendreCategoriesModal
              options={habitationOptions}
              prixOptions={prixOptions}
              sectorsOptions={sectorsOptions}
              toggleModal={toggleModal}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AllVendreCategoriesSelect;
