import { offices } from "@/data/our-office-data";

const OurOffice = () => {
  return (
    <div className="xl:px-6">
      <div className="md:mb-8">
        <p className="text-[22px] leading-[35px] md:text-[45px] font-medium md:leading-[72px] font-jost">
          Nos bureaux et maisons modèles
        </p>
        <p className="text-base md:text-[22px] md:leading-[35px] font-dm-sans">
          Prise de rendez-vous en tout temps sur demande
        </p>
      </div>
      <div className="pt-12 pb-12 sm:pb-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {offices.map((office, index) => (
          <div
            key={index}
            className="p-6 sm:p-8 rounded-[20px] border border-[#718096]"
          >
            <div className="space-y-6">
              <div className="text-[26px] leading-8 font-medium font-jost uppercase">
                {office.name.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <div>
                {office.link ? (
                  <a
                    href={office.link}
                    className="text-[22px] leading-7 font-dm-sans text-black hover:text-primary duration-300"
                  >
                    <p>{office.address}</p>
                  </a>
                ) : (
                  <p className="text-[22px] leading-7 font-dm-sans text-black">
                    {office.address}
                  </p>
                )}
                {office.hours.length > 0 && (
                  <div className="pt-4">
                    {office.hours.map((line, i) => (
                      <p
                        key={i}
                        className="text-[22px] leading-7 font-dm-sans text-black"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {office.buttonText && (
              <div className="space-y-8 mt-8">
                <p>Prise de rendez-vous en tout temps sur demande</p>
                <button
                  className={`h-[46px] ${
                    office.primaryButton
                      ? "bg-primary text-black hover:bg-black hover:text-primary"
                      : "bg-black text-primary hover:bg-primary hover:text-black"
                  } duration-300 cursor-pointer rounded-full flex items-center justify-center px-6 font-jost font-medium text-[15px] uppercase for-shadow-button`}
                >
                  {office.buttonText}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurOffice;
