"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const SingleSelectDropdown = ({ label, options, onSelect, icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
    if (onSelect) onSelect(option);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Button */}
      <button
        onClick={toggleDropdown}
        className="w-full h-[55px] flex justify-between items-center p-3 xl:p-4 rounded-md bg-white text-black categories-box-shadow text-base font-medium font-jost cursor-pointer gap-3"
      >
        <span className="text-lg xl:text-[22px] text-primary">{icon}</span>
        <span>
          {selected
            ? `${selected} ${label !== "Garage" ? label + " (s)" : label}`
            : `${label} ${label !== "Garage" ? "(s)" : ""}`}
        </span>
        {isOpen ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <ul className="absolute mt-2.5 bg-white rounded-lg z-10 flex items-center gap-2 p-2.5 drop-box-shadow min-w-[220px]">
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className={`px-4 my-1 py-2 cursor-pointer flex items-center justify-center rounded-lg text-lg duration-200 h-[55px] 
                ${label === "Garage" ? "min-w-[71px]" : "min-w-[60px]"} 
                ${
                  selected === option
                    ? "bg-black text-white"
                    : "bg-secondary text-[#333] hover:bg-primary hover:text-white"
                }`}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SingleSelectDropdown;
