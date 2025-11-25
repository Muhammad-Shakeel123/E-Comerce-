import React, { useState } from 'react';
import Line3 from '../../components/common/Line3.jsx';
import RightSideSection from '../../components/sections/HomeSections/RightSideSection.jsx';
import LeftSideSection from '../../components/sections/HomeSections/LeftSideSection.jsx';
import FlashSalesSection from '../../components/sections/HomeSections/FlashSalesSection.jsx';
import BrowsByCatagory from '../../components/sections/HomeSections/BrowsByCatagorySection.jsx';
import BestSellingProducts from '../../components/sections/HomeSections/BestSellingProductSection.jsx';
import PromoSection from '../../components/sections/HomeSections/PromoSection.jsx';
import Button from '../../components/common/Button.jsx';
import ExploreProductsSection from '../../components/sections/HomeSections/ExploreProductsSection.jsx';
import NewArrival from '../../components/sections/HomeSections/NewArrivalSection.jsx';
import FeaturesSection from '../../components/common/FeaturesSection.jsx';
import SectionWrapper from '../../components/common/SectionWrapper.jsx';

function HomePage() {
  const [showAllFlashSales, setShowAllFlashSales] = useState(false);

  const handleViewAll = () => {
    setShowAllFlashSales(prev => !prev);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <SectionWrapper>
        <div className="flex w-[1170px] justify-center overflow-hidden">
          <div className="sm:w-[217px] sm:h-[344px] mt-[40px]">
            <LeftSideSection />
          </div>
          <div className="h-[384px] w-0.5 mr-[45px] ml-[16px]">
            <Line3 className="h-[384px]" />
          </div>
          <div className="w-[892px] h-[344px] mt-[40px]">
            <RightSideSection />
          </div>
        </div>
      </SectionWrapper>

      {/* 🟢 Flash Sales Section */}
      <SectionWrapper className="ml-[135px] mt-[140px]">
        <FlashSalesSection showAll={showAllFlashSales} onToggleShowAll={handleViewAll} />
      </SectionWrapper>

      <SectionWrapper className="mt-[60px]">
        <Button
          onClick={handleViewAll}
          children={showAllFlashSales ? 'Show Less' : 'View All Products'}
          className="w-[234px] h-[56px] gap-[10px] px-[48px] py-[16px] bg-button2 hover:bg-hover-button cursor-pointer rounded-[4px] text-[16px] text-text font-medium"
        />
      </SectionWrapper>

      <SectionWrapper className="mt-[60px]">
        <Line3 className="w-[1170px]" />
      </SectionWrapper>

      {/* 🟢 Browse by Category */}
      <SectionWrapper className="mt-[80px]">
        <BrowsByCatagory />
      </SectionWrapper>

      <SectionWrapper className="mt-[60px]">
        <Line3 className="w-[1170px]" />
      </SectionWrapper>

      {/* 🟢 Best Selling */}
      <SectionWrapper className="mt-[70px]">
        <BestSellingProducts />
      </SectionWrapper>

      {/* 🟢 Promo */}
      <SectionWrapper className="mt-[140px]">
        <PromoSection />
      </SectionWrapper>

      {/* 🟢 Explore Products */}
      <SectionWrapper className="mt-[70px]">
        <ExploreProductsSection />
      </SectionWrapper>

      {/* 🟢 New Arrival */}
      <SectionWrapper className="mt-[140px]">
        <NewArrival />
      </SectionWrapper>

      {/* 🟢 Features */}
      <SectionWrapper className="mt-[140px]">
        <FeaturesSection />
      </SectionWrapper>
    </div>
  );
}

export default HomePage;
