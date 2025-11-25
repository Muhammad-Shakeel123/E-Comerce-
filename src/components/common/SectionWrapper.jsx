import React from "react";

function SectionWrapper({ children, className = "" }) {
  return (
    <div className={`flex justify-center ${className}`}>
      {children}
    </div>
  );
}

export default SectionWrapper;
