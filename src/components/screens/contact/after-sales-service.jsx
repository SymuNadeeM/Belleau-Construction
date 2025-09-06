import DateCalendar from "@/components/ui/date-calendar";
import { FaInfoCircle } from "react-icons/fa";
const AfterSalesService = () => {
  return (
    <div className="p-4">
      <div className="border-b">
        <p className="text-[22px] leading-[33px] font-jost text-black">
          Service après-vente
        </p>
      </div>
      <div className="mt-2">
        <div>
          <label htmlFor="Préférence" className="font-medium font-dm-sans">
            Date d’achat de la propriété
          </label>

          <DateCalendar />
        </div>
        <div className="space-y-3 mt-3">
          <p className="font-medium font-dm-sans">Adresse</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="Adresse ligne 1"
                className="font-medium font-dm-sans"
              >
                Adresse ligne 1
              </label>
              <input
                type="text"
                placeholder="Adresse ligne 1"
                className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 mt-1"
              />
            </div>
            <div>
              <label
                htmlFor="Adresse ligne 2"
                className="font-medium font-dm-sans"
              >
                Adresse ligne 2
              </label>
              <input
                type="text"
                placeholder="Adresse ligne 2"
                className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 mt-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="Ville" className="font-medium font-dm-sans">
                Ville
              </label>
              <input
                type="text"
                placeholder="Ville"
                className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 mt-1"
              />
            </div>
            <div>
              <label htmlFor="Code postal" className="font-medium font-dm-sans">
                Code postal
              </label>
              <input
                type="text"
                placeholder="Code postal"
                className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 mt-1"
              />
            </div>
          </div>
          <div>
            <label htmlFor="Description" className="font-medium font-dm-sans">
              Description du / des problèmes
            </label>
            <textarea className="h-[90px] w-full border border-[#dadbdd] rounded-[20px] focus:border-primary px-[15px] py-2 outline-0 mt-1"></textarea>
          </div>
          <div className="flex items-center gap-1  ">
            <p className="font-medium font-dm-sans">Photos</p>
            <div className="relative group w-full">
              <FaInfoCircle className="text-blue cursor-pointer w-5" />
              {/* Tooltip */}
              <div className="absolute hidden group-hover:block bg-black text-white text-xs  py-1 px-2 h-6 top-[-30px] left-[0px] transform -translate-x-1/2 min-[120px] shadow-2xl">
                Tooltip text here
              </div>
            </div>
          </div>
          <button className="h-[45px] bg-[#6f757e] hover:bg-[#91959b] flex items-center justify-center px-5 text-white cursor-pointer">
            Choisir les fichiers
          </button>
        </div>
      </div>
    </div>
  );
};

export default AfterSalesService;
