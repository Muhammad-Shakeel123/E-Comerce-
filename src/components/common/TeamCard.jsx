import React from 'react';
import Icons from './Icons.jsx';
function TeamCard({ image, name, role }) {
  return (
    <div className="w-[370px] flex flex-col gap-[32px]">
      <div className="w-[370px] h-[430px] flex justify-center rounded-[4px] bg-secondary">
        <div className="w-[236px] h-[391px] mt-[39px]">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
      </div>
      <div>
        <h2 className="text-[32px] font-medium text-text2">{name}</h2>
        <p className="text-[16px] font-regular text-text2">{role}</p>
        <div className="flex gap-[16px] mt-[16px]">
          <Icons name="twitter1" className="w-[24px] h-[24px]" />
          <Icons name="instagram1" className="w-[24px] h-[24px]" />
          <Icons name="linkedin1" className="w-[24px] h-[24px]" />
        </div>
      </div>
    </div>
  );
}

export default TeamCard;
