"use client";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

import Typogragpy from "@/components/ui/typography";
import GeneralInformation from "../contact/general-information";
import MakeAnAppointment from "../contact/make-an-appointment";

const ProprietyForm = ({ className }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  return (
    <div className={`p-6 bg-white rounded-[12px] w-full ${className}`}>
      <Typogragpy
        Variant="h3"
        className="text-[clamp(1.25rem,1.5vw,1.75rem)] font-medium font-jost text-black"
        text="Débutez votre projet avec l’équipe Belleau"
      />
      <div>
        <form
          action="#"
          className="mt-3 space-y-2.5 "
        >
          <input
            type="text"
            required
            placeholder="Nom complet"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 "
          />
          <input
            type="email"
            required
            placeholder="Adresse courriel"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 "
          />
          <input
            type="text"
            required
            placeholder="Numéro de téléphone"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 "
          />

          {/* Custom Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 flex items-center justify-between cursor-pointer "
              onClick={() => setIsOpen(!isOpen)}
            >
              {selectedOption || "– Choisir un service –"}
              <FiChevronDown className="text-gray-500" />
            </button>
            {isOpen && (
              <div className="absolute w-full bg-white rounded-[8px] border border-gray-200 shadow-2xl mt-1 z-10 overflow-hidden">
                {[
                  "– Choisir un service –",
                  "Demande d’information",
                  "Prise de rendez-vous",
                ].map((option, index) => (
                  <div
                    key={index}
                    className="px-[15px] py-2 hover:bg-blue hover:text-white cursor-pointer"
                    onClick={() => handleSelect(option)}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Selected Option Content */}
          {selectedOption === "Demande d’information" && <GeneralInformation />}
          {selectedOption === "Prise de rendez-vous" && <MakeAnAppointment />}
          <div className="w-full">
            <button className="mb-10 md:mb-0 mt-10 px-14 py-5 lg:py-7 max-h-[75px] !w-full rounded-full bg-black hover:bg-primary text-primary hover:text-black h-[63px] xl:h-auto flex items-center justify-center cursor-pointer duration-300 uppercase font-jost">
              Prendre rendez-vous
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProprietyForm;
