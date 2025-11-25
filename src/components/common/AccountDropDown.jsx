import React from 'react';
import Icons from './Icons';
import { Link } from 'react-router-dom';
function AccountDropDown() {
  return (
    <div
      className="
      w-[225px] h-[208px] 
      bg-gradient-to-b from-[#1a1a1a]/80 to-[#000000]/60
      rounded-[4px] p-4 
      flex flex-col justify-between 
      text-white/90 font-medium
      backdrop-blur-[12px] shadow-lg
      border border-white/10
    "
    >
      <Link to="/account">
        <button className="flex items-center gap-2 hover:text-white transition">
          <Icons name="user" className="w-5 h-5" />
          <span>Manage My Account</span>
        </button>
      </Link>

      <button className="flex items-center gap-2 hover:text-white transition">
        <Icons name="mailBag" className="w-5 h-5 text-text" />
        <span>My Order</span>
      </button>

      <button className="flex items-center gap-2 hover:text-white transition">
        <Icons name="cancel" className="w-5 h-5" />
        <span>My Cancellations</span>
      </button>

      <button className="flex items-center gap-2 hover:text-white transition">
        <Icons name="reviews" className="w-5 h-5" />
        <span>My Reviews</span>
      </button>

      <button className="flex items-center gap-2 hover:text-white transition">
        <Icons name="logOut" className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </div>
  );
}

export default AccountDropDown;
