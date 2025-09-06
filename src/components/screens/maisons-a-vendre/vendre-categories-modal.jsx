import { useState } from "react";
import { BiDollarCircle } from "react-icons/bi";
import { Gi3dStairs, GiGreenhouse } from "react-icons/gi";
import { IoCar, IoClose, IoLocationOutline } from "react-icons/io5";
import { LuBedDouble } from "react-icons/lu";

const VendreCategoriesModal = ({ toggleModal, options, prixOptions,sectorsOptions, name }) => {
  // Separate state for "Chambre" and "Étage"
  const [selectedChambre, setSelectedChambre] = useState([]);
  const [selectedEtage, setSelectedEtage] = useState([]);

  const handleChambreSelect = (label) => {
    setSelectedChambre((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  // Handle selection for "Étage"
  const handleEtageSelect = (label) => {
    setSelectedEtage((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <div className="pr-1.5">
      <div className="max-w-[600px] ml-1.5  w-full h-[338px] bg-white shadow-lg rounded-t-[8px]">
        {/* Modal Header */}
        <div className="h-[62px] p-4 flex justify-between items-center rounded-t-[8px]">
          <h4 className="text-xl font-medium font-jost">
            Chercher parmis les modèles
          </h4>
          <button onClick={toggleModal} className="text-xl">
            <IoClose />
          </button>
        </div>

        {/* List of Selectable Items */}
        <div className="px-8 pb-8 h-[188px] overflow-y-auto">
        <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <IoLocationOutline size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">
              Secteurs
              </p>
            </div>
            <div className="mt-2.5 grid sm:grid-cols-2 gap-1">
              {sectorsOptions.map((option) => (
                <label
                  key={option.id}
                  className={`px-4 py-3 flex items-center gap-3 w-full rounded-lg cursor-pointer text-black text-lg 
                  ${selectedChambre.includes(option.label) ? "bg-gray-100" : "hover:bg-gray-100"}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedChambre.includes(option.label)}
                    onChange={() => handleChambreSelect(option.label)}
                    className="w-[18px] h-[18px] appearance-none border rounded border-gray-400 cursor-pointer 
                    checked:bg-primary checked:border-primary transition-all 
                    checked:before:content-['✔'] checked:before:text-white 
                    checked:before:text-xs checked:before:flex checked:before:items-center checked:before:justify-center"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <GiGreenhouse size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">
                Type d'habitations
              </p>
            </div>
            <div className="mt-2.5 grid sm:grid-cols-2 gap-1">
              {options.map((option) => (
                <label
                  key={option.id}
                  className={`px-4 py-3 flex items-center gap-3 w-full rounded-lg cursor-pointer text-black text-lg 
                  ${selectedChambre.includes(option.label) ? "bg-gray-100" : "hover:bg-gray-100"}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedChambre.includes(option.label)}
                    onChange={() => handleChambreSelect(option.label)}
                    className="w-[18px] h-[18px] appearance-none border rounded border-gray-400 cursor-pointer 
                    checked:bg-primary checked:border-primary transition-all 
                    checked:before:content-['✔'] checked:before:text-white 
                    checked:before:text-xs checked:before:flex checked:before:items-center checked:before:justify-center"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <BiDollarCircle size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">Prix</p>
            </div>
            <div className="mt-2.5 grid sm:grid-cols-2 gap-1">
              {prixOptions.map((option) => (
                <label
                  key={option.id}
                  className={`px-4 py-3 flex items-center gap-3 w-full rounded-lg cursor-pointer text-black text-lg 
                  ${selectedEtage.includes(option.label) ? "bg-gray-100" : "hover:bg-gray-100"}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedEtage.includes(option.label)}
                    onChange={() => handleEtageSelect(option.label)}
                    className="w-[18px] h-[18px] appearance-none border rounded border-gray-400 cursor-pointer 
                    checked:bg-primary checked:border-primary transition-all 
                    checked:before:content-['✔'] checked:before:text-white 
                    checked:before:text-xs checked:before:flex checked:before:items-center checked:before:justify-center"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <LuBedDouble size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">
                Chambre
              </p>
            </div>

            <ul className="mt-2.5 flex items-center gap-2 flex-wrap">
              {["1", "2", "3", "4", "5",].map((option) => (
                <li
                  key={option}
                  onClick={() => handleChambreSelect(option)}
                  className={`px-4 my-1 py-2 cursor-pointer flex items-center justify-center rounded-lg text-lg duration-200 h-[55px] w-[60px] 
        ${
          selectedChambre.includes(option)
            ? "bg-black text-white"
            : "bg-secondary text-[#333] hover:bg-primary hover:text-white"
        }`}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <Gi3dStairs size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">
                Étage
              </p>
            </div>

            <ul className="mt-2.5 flex items-center gap-2 flex-wrap">
              {["0","1", "2", "3"].map((option) => (
                <li
                  key={option}
                  onClick={() => handleEtageSelect(option)}
                  className={`px-4 my-1 py-2 cursor-pointer flex items-center justify-center rounded-lg text-lg duration-200 h-[55px] w-[60px] 
        ${
          selectedEtage.includes(option)
            ? "bg-black text-white"
            : "bg-secondary text-[#333] hover:bg-primary hover:text-white"
        }`}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="py-4 pr-4 flex items-center gap-2.5">
              <IoCar size={20} className="text-primary" />
              <p className="text-base font-medium font-jost text-black">
                Garage
              </p>
            </div>

            <ul className="mt-2.5 flex items-center gap-2 flex-wrap">
              {["Sans", "Avec"].map((option) => (
                <li
                  key={option}
                  onClick={() => handleEtageSelect(option)}
                  className={`px-4 my-1 py-2 cursor-pointer flex items-center justify-center rounded-lg text-lg duration-200 h-[55px] w-[60px] 
                
        ${
          selectedEtage.includes(option)
            ? "bg-black text-white"
            : "bg-secondary text-[#333] hover:bg-primary hover:text-white"
        }`}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        {/* onClick={toggleModal} */}
        <div className="h-[88px] flex justify-center items-center p-3">
          <button className="px-6 py-2 h-[56px] w-full  bg-black hover:bg-primary flex items-center justify-center text-white uppercase rounded-full font-medium">
            Afficher les <span className="mx-1"> 53 </span> résultats
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendreCategoriesModal;
