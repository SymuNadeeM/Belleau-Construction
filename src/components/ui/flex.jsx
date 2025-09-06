import { cn } from "@/lib/utils";
import React from "react";

const Flex = ({ className = "", children, onClick }) => {
  const flexClass = cn("flex", className && className);
  return (
    <div className={flexClass} onClick={onClick}>
      {children}
    </div>
  );
};

export default Flex;
