"use client";

import "flatpickr/dist/themes/material_green.css";
import { useRef, useState } from "react";
import Flatpickr from "react-flatpickr";
import { MdCalendarMonth } from "react-icons/md";

const DateCalendar = () => {
  const [date, setDate] = useState(new Date());
  const fpRef = useRef(null);

  return (
    <div className="relative w-full">
      <Flatpickr
        options={{ enableTime: true, dateFormat: "Y-m-d H:i" }}
        value={date}
        onChange={([selectedDate]) => setDate(selectedDate)}
        className="mt-1 h-[47px] w-full border border-[#dadbdd] rounded-full px-[15px] py-2 outline-0 focus:border-primary pr-12"
        ref={fpRef} 
      />
      
      <MdCalendarMonth
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer"
        size={20}
        onClick={() => fpRef.current?.flatpickr.open()}
      />
    </div>
  );
};

export default DateCalendar;
