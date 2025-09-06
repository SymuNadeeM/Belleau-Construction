import { cn } from "@/lib/utils";
import React from "react";

const Grid = ({ className, children }) => {
  return <div className={cn("grid", className)}>{children}</div>;
};

export default Grid;
