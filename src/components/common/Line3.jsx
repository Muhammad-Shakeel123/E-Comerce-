import React from "react";

function Line3({ className = "", children }) {
  return <div className={` h-[0.5px] bg-button/30 ${className}`}>{children}</div>;
}

export default Line3;
