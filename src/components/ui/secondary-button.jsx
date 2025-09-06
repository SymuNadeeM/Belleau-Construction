import { cn } from "@/lib/utils";

const SecondaryButton = ({ className, children, text }) => {
  return (
    <div
      className={cn(
        "px-2 lg:px-5 font-dm-sans text-[clamp(0.75rem,1.5vw,0.938rem)] py-1.5 lg:py-2 bg-black rounded-full text-white",
        className,
        children && "flex gap-1.5  lg:gap-3 items-center"
      )}
    >
      {children || text || "SecondaryButton"}
    </div>
  );
};

export default SecondaryButton;
