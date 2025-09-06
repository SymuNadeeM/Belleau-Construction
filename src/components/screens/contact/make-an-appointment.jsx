import DateCalendar from "@/components/ui/date-calendar";

const MakeAnAppointment = () => {
  return (
    <div className="p-4">
      <div className="border-b">
        <p className="text-[22px] leading-[33px] font-jost text-black">
          Prise de rendez-vous
        </p>
      </div>
      <div className="mt-2">
        <div>
          <label htmlFor="Préférence" className="font-medium font-dm-sans">
            Quelles date et heure vous conviennent le mieux ?
          </label>
          <DateCalendar />
        </div>
        <div className="mt-3">
          <label
            htmlFor="Note pour le rendez-vous"
            className="font-medium font-dm-sans"
          >
            Note pour le rendez-vous
          </label>
          <input
            type="text"
            placeholder="Note"
            className="h-[47px] w-full border border-[#dadbdd] rounded-full focus:border-primary px-[15px] py-2 outline-0 mt-1"
          />
        </div>
      </div>
    </div>
  );
};

export default MakeAnAppointment;
