import { cn } from "@/lib/utils";

const PrimaryButton = ({ className, onClick, reverse, text }) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-full py-5 px-7 font-jost font-medium text-[clamp(0.785rem,0.875rem,0.938rem)] cursor-pointer flex justify-center items-center",
        !reverse
          ? "bg-foreground text-primary hover:bg-primary hover:text-foreground "
          : "hover:bg-foreground text-foreground bg-primary hover:text-primary ",
        className
      )}
    >
      {text || "primary-button"}
    </div>
  );
};

export default PrimaryButton;
