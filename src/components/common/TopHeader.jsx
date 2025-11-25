import React from 'react';
import Icons from './Icons.jsx';

function TopHeader() {
  return (
    <header className="w-full bg-button flex justify-center border-2">
      <div className="w-full sm:max-w-[859px] flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0 p-2 ">
        {/* Left Side */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
          <p className="text-[10px] sm:text-[14px] font-regular text-center text-text">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </p>
          <button className="text-[14px] font-semibold text-text">Shop Now</button>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 w-full sm:w-auto">
          <p className="text-[10px] sm:text-[14px] font-regular text-text">English</p>
          <Icons name="headerdropdown" className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}

export default TopHeader;


