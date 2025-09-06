"use client";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import AfterSalesService from "./after-sales-service";
import GeneralInformation from "./general-information";
import MakeAnAppointment from "./make-an-appointment";

const ContactForm = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="p-6 md:p-16 lg:p-8 xl:p-16 bg-white rounded-[12px]">
      <h3 className="text-xl md:text-[45px] font-medium font-jost md:leading-[59px] text-black">
        Nous joindre
      </h3>
      <div>
        <form action="#" className="mt-3 space-y-2.5 ">
          <input
            type="text"
            placeholder="Nom complet"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0"
          />
          <input
            type="email"
            placeholder="Adresse courriel"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0"
          />
          <input
            type="text"
            placeholder="Numéro de téléphone"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0"
          />

          {/* Custom Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 flex items-center justify-between cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            >
              {selectedOption || "– Choisir un service –"}
              <FiChevronDown className="text-gray-500" />
            </button>
            {isOpen && (
              <div className="absolute w-full bg-white rounded-[8px] border border-gray-200 shadow-2xl mt-1 z-10 overflow-hidden">
                {[
                  "– Choisir un service –",
                  "Demande d’information général",
                  "Service après-vente",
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
          {selectedOption === "Demande d’information général" && (
            <GeneralInformation />
          )}
          {selectedOption === "Service après-vente" && <AfterSalesService />}
          {selectedOption === "Prise de rendez-vous" && <MakeAnAppointment />}
        </form>
        <div className="w-full">
          <button className="mb-10 md:mb-0 mt-10 px-14 py-5 lg:py-7 max-h-[75px] !w-full rounded-full bg-black hover:bg-primary text-primary hover:text-black h-[63px] xl:h-auto flex items-center justify-center cursor-pointer duration-300 uppercase font-jost">
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
