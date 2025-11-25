import React from 'react';
import categories from '../../../data/catagoryData.js';
import SectionHeader from '../../common/SectionHeader.jsx';
import Catagory from '../../common/Catagory.jsx';

function BrowsByCatagory() {
  const scrollRef = React.useRef(null);
  const SCROLL_AMOUNT = 330;
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: Math.max(0, scrollRef.current.scrollLeft - SCROLL_AMOUNT),
        behavior: 'smooth',
      });
    }
  };
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: scrollRef.current.scrollLeft + SCROLL_AMOUNT,
        behavior: 'smooth',
      });
    }
  };
  return (
    <section className="flex flex-col w-[1170px]  gap-[60px]">
      <SectionHeader
        highlight="Categories"
        title="Browse By Category"
        highlightColor="text-secondary2"
        layout="home"
        showTimer={false}
        showArrows={true}
        showButton={false}
        containerClass="w-[1170px] h-[108px]"
        innerClass="w-[379px] h-[108px] flex flex-col  gap-[20px]"
        onPrev={scrollLeft}
        onNext={scrollRight}
      />
      <div className="relative w-[1170px] overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-[30px] overflow-x-auto scroll-smooth scrollbar-hide flex-nowrap"
          style={{
            scrollBehavior: 'smooth',
            msOverflowStyle: 'none', // IE/Edge
            scrollbarWidth: 'none', // Firefox
          }}
        >
          {categories.map(item => (
            <div key={item.id} className="flex-shrink-0">
              <Catagory {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrowsByCatagory;
