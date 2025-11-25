import React from 'react'
import Button from '../../common/Button.jsx';


function PromoSection() {
 return (
    <div className="w-[1170px] h-[500px] bg-button  flex items-center justify-between">
      {/* Left Content */}
      <div className="flex flex-col gap-[32px] ml-[56px]">
        {/* Category */}
        <p className="text-button1 font-semibold text-[16px]">Categories</p>

        {/* Title */}
        <h1 className="text-text font-semibold text-[48px] leading-[50px]">
          Enhance Your <br /> Music Experience
        </h1>

        {/* Countdown */}
        <div className="flex gap-[24px] w-[320px] h-[62]" >
          <div className="w-[62px] h-[62px] bg-primary rounded-full flex flex-col items-center justify-center -space-y-[4px]">
            <p className="text-[20px] font-semibold">23</p>
            <p className="text-[12px]">Hours</p>
          </div>
          <div className="w-[62px] h-[62px] bg-primary rounded-full flex flex-col items-center justify-center -space-y-[4px]">
            <p className="text-[20px] font-semibold">23</p>
            <p className="text-[12px]">Days</p>
          </div>
          <div className="w-[62px] h-[62px] bg-primary rounded-full flex flex-col items-center justify-center -space-y-[4px]">
            <p className="text-[20px] font-semibold">23</p>
            <p className="text-[12px]">Minuts</p>
          </div>
          <div className="w-[62px] h-[62px] bg-primary rounded-full flex flex-col items-center justify-center -space-y-[4px]">
            <p className="text-[20px] font-semibold">23</p>
            <p className="text-[12px]">Seconds</p>
          </div>
        </div>

        {/* Button */}
       <Button children="Buy Now" className='w-[171px] h-[56px] px-[48px] py-[16px] bg-button1 hover:bg-hover-button text-text font-medium rounded-[4px]' />
      </div>

      {/* Right Image */}
      <div className="w-[600px] h-[420px] flex items-center justify-center mr-[44px]">
        <img src="/promoImages/speaker.png" alt="speaker" className="w-full h-auto" />
      </div>
    </div>
  );
}

export default PromoSection