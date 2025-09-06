import { cn } from "@/lib/utils";

const BlackWhiteButton = ({ className, children, text }) => {
  return (
    <div
      className={cn(
        " py-1.5 px-2 lg:py-3  lg:px-6 inline-block cursor-pointer bg-white font-jost text-[clamp(0.75rem,1.5vw,0.938rem)] hover:bg-black text-black font-medium rounded-full hover:text-white ease-in-out transition-all duration-500",
        className,
        children && "flex gap-3 items-center"
      )}
    >
      {children || text || "SecondaryButton"}
    </div>
  );
};

export default BlackWhiteButton;
