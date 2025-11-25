import React from 'react';
import Icons from '../../common/Icons';
import heroSlides from '../../../data/heroSlides.js';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
function RightSideSection() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      className="overflow-hidden bg-text2 text-text flex items-center justify-center"
    >
      {heroSlides.map(slide => (
        <SwiperSlide key={slide.id}>
          <div className="flex items-center justify-center gap-[38px]">
            <div className="flex flex-col ml-[64px] gap-[20px]">
              <div className="flex items-center gap-[20px]">
                <Icons name={slide.logo} className="w-[40px] h-[40px]" />
                <p className="text-[var(--font-size-regular)] font-[var(--font-weight-regular)]">
                  {slide.title}
                </p>
              </div>
              <div className="w-[294px] h-[120px] text-[48px] font-semibold leading-[60px] overflow-hidden">
                {slide.offer}
              </div>
              <button className="font-poppins font-semibold w-[68px] h-6 cursor-pointer flex items-center gap-[8px]">
                ShopNow
                <Icons name="arrowRightWhite" className="w-[24px] h-[24px]" />
              </button>
            </div>
            <div className="w-[496px] h-[352px] pt-[16px]">
              <img src={slide.image} alt={slide.title} className="w-full h-auto object-cover" />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default RightSideSection;
