import React from "react";

const ListItem = ({ className, children, text }) => {
  return <li className={className}>{children || text}</li>;
};

export default ListItem;
