import React from "react";

function Logo({ className = "" }) {
  return (
    <div className={`${className} sm:text-[24px] font-bold`}>
      Exclusive
    </div>
  );
}

export default Logo;
