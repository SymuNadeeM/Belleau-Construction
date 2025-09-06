"use client";

const CircleCheckbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center cursor-pointer gap-[6px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="hidden" />
      <div
        className={`w-[20px] h-[20px] rounded-full border-2 flex items-center justify-center 
        transition-all duration-200 ${
          checked ? "bg-[#cfb378] border-[#cfb378]" : "border-gray-400 bg-white"
        }`}
      >
        {checked && <div className="w-[10px] h-[10px] bg-white rounded-full" />}
      </div>
      <span className="text-black">{label}</span>
    </label>
  );
};

export default CircleCheckbox;
