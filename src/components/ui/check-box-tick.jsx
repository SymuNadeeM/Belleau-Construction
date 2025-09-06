import { useState } from "react";

const CheckBoxWithTick = ({ label }) => {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => {
    setChecked(!checked);
  };

  return (
    <div className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={`checkbox-${label}`}
        checked={checked}
        onChange={handleToggle}
        className="w-[18px] h-[18px] appearance-none border rounded border-gray-400 cursor-pointer 
          checked:bg-primary checked:border-primary transition-all 
          checked:before:content-['✔'] checked:before:text-white 
          checked:before:text-xs checked:before:flex checked:before:items-center 
          checked:before:justify-center"
      />
      <label
        htmlFor={`checkbox-${label}`}
        className="cursor-pointer text-black whitespace-nowrap text-lg"
      >
        {label}
      </label>
    </div>
  );
};

export default CheckBoxWithTick;
