import React from 'react';
import Icons from '../../common/Icons';
function LeftSideSection() {
  return (
    <aside className="flex ] text-text2">
      <ul className="flex flex-col gap-[16px] text-[var(--font-size-regular: 16px)] font-[var(--font-weight-regular)] ">
        <li className="flex gap-[51px]  cursor-pointer hover:text-red-500 transition">
          Woman’s Fashion <Icons name="dropUpSmall" className="w-[24px] h-[24px] rotate-90 " />
        </li>
        <li className="flex gap-[71px] cursor-pointer hover:text-red-500 transition">
          Men’s Fashion <Icons name="dropUpSmall" className="w-[24px] h-[24px] rotate-90 " />
        </li>
        <li className="cursor-pointer hover:text-red-500 transition">Electronics</li>
        <li className="cursor-pointer hover:text-red-500 transition">Home & Lifestyle</li>
        <li className="cursor-pointer hover:text-red-500 transition">Medicine</li>
        <li className="cursor-pointer hover:text-red-500 transition">Sports & Outdoor</li>
        <li className="cursor-pointer hover:text-red-500 transition">Baby’s & Toys</li>
        <li className="cursor-pointer hover:text-red-500 transition">Groceries & Pets</li>
        <li className="cursor-pointer hover:text-red-500 transition">Health & Beauty</li>
      </ul>
    </aside>
  );
}

export default LeftSideSection;
