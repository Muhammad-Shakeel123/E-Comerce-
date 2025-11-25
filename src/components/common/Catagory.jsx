import React from 'react';
import CatagoryIcons from './CatagoryIcons';
import categories from '../../data/catagoryData.js';
function Catagory({ label, name }) {
  return (
    <div className="flex gap-[30px]">
      <div
        className="w-[170px] h-[145px] rounded-[4px] border border-black/30 flex items-center justify-center flex-col gap-[16px] hover:bg-button2"
      >
        <CatagoryIcons name={name} />
        <p className="text-text2 text-[16px] font-regular">{label}</p>
      </div>
    </div>
  );
}

export default Catagory;
