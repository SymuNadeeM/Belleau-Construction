"use client";
import CheckBoxWithTick from "@/components/ui/check-box-tick";
import CircleCheckbox from "@/components/ui/circle-checkbox";
import { useState } from "react";

const GeneralInformation = () => {
  const [selected, setSelected] = useState("");

  return (
    <div className="p-4">
      <div className="border-b">
        <p className="text-[22px] leading-[33px] font-jost text-black">
          Demande d’information général
        </p>
      </div>
      <div className="mt-2">
        <label htmlFor="Préférence" className="font-medium font-dm-sans">
          Préférence de communication
        </label>
        <div className="flex items-center gap-5 mt-1.5">
          <CircleCheckbox
            label="Courriel"
            checked={selected === "Courriel"}
            onChange={() => setSelected("Courriel")}
          />
          <CircleCheckbox
            label="Téléphone"
            checked={selected === "Téléphone"}
            onChange={() => setSelected("Téléphone")}
          />
        </div>
        {selected === "Téléphone" && (
          <div className="mt-6">
            <label htmlFor="Moment" className="font-medium font-dm-sans">
              Moment à privilégier
            </label>

            <div className="flex flex-wrap items-center gap-5 mt-1.5">
              <CheckBoxWithTick label="Matin" />
              <CheckBoxWithTick label="Après-midi" />
              <CheckBoxWithTick label="Soir" />
            </div>
          </div>
        )}
        <div className="mt-6">
          <textarea
            placeholder="Message"
            className="h-[90px] w-full border border-[#dadbdd] rounded-[20px] focus:border-primary px-[15px] py-2 outline-0 mt-1"
          ></textarea>
        </div>
      </div>
    </div>
  );
};

export default GeneralInformation;
