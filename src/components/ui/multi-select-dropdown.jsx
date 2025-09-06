"use client";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const MultiSelectDropdown = ({ options, initialText, name, icon }) => {
  const [selected, setSelected] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (label) => {
    setSelected((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const getDisplayText = () => {
    if (selected.length === 0) return initialText;
    if (selected.length === 1) return selected[0];

    if (name === "habitations") {
      return `${selected.length} type(s) d'habitations`;
    } else if (name === "prix") {
      return `${selected.length} prix`;
    }

    return `${selected.length} secteurs`;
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
    <div ref={dropdownRef} className="relative">
      <button
        onClick={toggleDropdown}
        className="w-full h-[55px] flex justify-between items-center p-3 xl:p-4 rounded-md  bg-white text-black categories-box-shadow text-base font-medium font-jost cursor-pointer gap-3"
      >
        <span className="text-lg xl:text-[22px] text-primary">{icon} </span>
        <span>{getDisplayText()}</span>
        {isOpen ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute mt-2.5 min-w-[220px] bg-white rounded-lg  z-10 drop-box-shadow max-h-[285px] overflow-y-auto">
          <ul className="p-2.5 space-y-0.5">
            {options.map((option) => (
              <li
                key={option.id}
                className={`px-4 py-3 flex items-center gap-3 w-full rounded-lg duration-300 
                  ${selected.includes(option.label) ? "bg-gray-100" : "hover:bg-gray-100"}`}
              >
                <input
                  type="checkbox"
                  id={`option-${name}-${option.id}`}
                  checked={selected.includes(option.label)}
                  onChange={() => handleSelect(option.label)}
                  className="w-[20px] h-[18px] appearance-none border rounded border-gray-400 cursor-pointer 
             checked:bg-primary checked:border-primary transition-all 
             checked:before:content-['✔'] checked:before:text-white 
             checked:before:text-xs checked:before:flex checked:before:items-center checked:before:justify-center"
                />
                <label
                  htmlFor={`option-${name}-${option.id}`}
                  className="cursor-pointer w-full text-black whitespace-nowrap text-lg"
                >
                  {option.label}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
