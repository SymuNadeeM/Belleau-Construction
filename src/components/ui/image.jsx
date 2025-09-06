import { cn } from "@/lib/utils";

const Image = ({
  className = "",
  src,
  alt = "image",
  width,
  height,
  onClick,
}) => {
  return (
    <picture
      onClick={onClick}
      className={cn(className, "block overflow-hidden bg-black")}
    >
      <img
        className="h-auto w-full object-cover"
        src={src || "/fallback-image.jpg"}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        onError={(e) => (e.currentTarget.src = "/fallback-image.jpg")}
      />
    </picture>
  );
};

export default Image;
