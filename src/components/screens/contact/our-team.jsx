import { teamMembers } from "@/data/team-member-data";
import Link from "next/link";

const OurTeam = () => {
  return (
    <div className="xl:px-6">
      <div className="mb-8">
        <p className="text-[22px] leading-[35px] md:text-[45px] font-medium md:leading-[72px] font-jost">
          Notre équipe
        </p>
      </div>
      <div className="pt-6 md:pt-12 pb-12 md:pb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 xl:gap-8">
        {teamMembers.map((member, index) => (
          <div key={index}>
            <img src={member.image} alt={member.name} />
            <div className="mt-4">
              <p className="text-[26px] font-jost font-medium leading-8 text-black">
                {member.name}
              </p>
              <p className="text-xl font-dm-sans text-black mb-2">
                {member.role}
              </p>
              <div className="mt-3 flex flex-col">
                {member.phone && (
                  <Link
                    href={`tel:${member.phone.replace(/ /g, "")}`}
                    className="group text-black font-dm-sans font-medium hover:text-primary"
                  >
                    <span>{member.phone}</span>
                  </Link>
                )}
                {member.email && (
                  <Link
                    href={`mailto:${member.email}`}
                    className="group text-black font-dm-sans font-medium hover:text-primary"
                  >
                    <span>{member.email}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
