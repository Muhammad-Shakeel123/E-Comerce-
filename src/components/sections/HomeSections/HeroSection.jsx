import React from 'react';
import Icons from '../../common/Icons';
import Line4 from '../../Line4';
/* ✅ Swiper imports */
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
function HeroSection() {
  return (
    <section className=" flex gap-[61px] items-center justify-center">
      {/* Left - Categories */}
      <aside className="w-[217px] h-[344px] flex ] text-text2">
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


       {/* ✅ Right - Banner (with Swiper) */}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="w-[892px] h-[344px] overflow-hidden bg-text2 text-text flex items-center justify-center"
      >
        {/* ✅ Slide 1 */}
        <SwiperSlide>
          <div className="flex items-center justify-center gap-[38px] ">
            <div className='flex flex-col ml-[64px] gap-[20px]'>
              <div className="flex items-center gap-[20px] ">
                <Icons name="appleLogo" className='w-[40px] h-[40px]'/>
                <p className="text-[var(--font-size-regular)] font-[var(--font-weight-regular)]">
                  iPhone 14 Series
                </p>
              </div>
              <div className="w-[294px] h-[120px] text-[48px] font-semibold leading-[60px]">
                Up to 10% off Voucher
              </div>
              <button className="font-poppins font-semibold w-[68px] h-6 cursor-pointer">
                ShopNow
              </button>
            </div>
            <div className='w-[496px] h-[352px] pt-[16px] '>
              <img
                src="/heroimages/banner1.png"
                alt="iPhone 14 Banner"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </SwiperSlide>

        {/* ✅ Slide 2 */}

      </Swiper>
    </section>
  );
}

export default HeroSection;
