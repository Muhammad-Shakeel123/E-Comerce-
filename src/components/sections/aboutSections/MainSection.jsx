import React from 'react';
function MainSection() {
  return (
    <div className="flex flex-col">
      {/* Header Crumb */}
      <div className="ml-[172px] mt-[80px]">
        <span className="text-[#00000099] text-[14px]">Home / About</span>
      </div>

      <div className="flex justify-between items-center mt-[42px]">
        {/* Left side content */}
        <div className="ml-[172px] w-[525px]">
          <h2 className="text-[54px] font-semibold leading-[64px] mb-[20px]">Our Story</h2>
          <p className="text-[16px] text-text2 leading-[26px]">
            Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an
            active presence in Bangladesh. Supported by a wide range of tailored marketing, data and
            service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 million
            customers across the region.
          </p>

          <p className="mt-[20px] text-[16px] text-text2 leading-[26px]">
            Exclusive has more than 1 million products to offer, growing very fast. Exclusive offers
            a diverse assortment in categories ranging from consumer.
          </p>
        </div>

        {/* Right side image  */}
        <div className="w-[705px] h-[609px]">
          <img
            src="/public/about/rightside.svg"
            alt="Our Story"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default MainSection;
