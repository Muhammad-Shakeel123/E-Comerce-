import React, { useRef } from 'react';
import { flashSalesData } from '../../../data/cartData.js';
import Cart from '../../common/Cart.jsx';
import SectionHeader from '../../common/SectionHeader.jsx';

function FlashSalesSection({ showAll, onToggleShowAll }) {
  const scrollRef = useRef(null);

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
    <section className="w-[1308px] flex flex-col gap-[40px]">
      {/* Header */}
      <SectionHeader
        highlight="Today’s"
        title="Flash Sales"
        showTimer={true}
        highlightColor="text-secondary2"
        layout="home"
        showArrows={!showAll}
        showButton={false}
        containerClass="w-[1170px] h-[103px]"
        innerClass="flex flex-col gap-[24px] w-[211px]"
        onPrev={scrollLeft}
        onNext={scrollRight}
      />

      {/* Cards Section */}
      {!showAll ? (
        // ✅ Scrollable section (keep Figma width)
        <div className="relative w-[1308px] overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-[30px] overflow-x-auto scroll-smooth scrollbar-hide flex-nowrap"
            style={{
              scrollBehavior: 'smooth',
              width: '1308px',
              paddingBottom: '10px',
              msOverflowStyle: 'none', // IE/Edge
              scrollbarWidth: 'none', // Firefox
            }}
          >
            {flashSalesData.map(item => (
              <div key={item.id} className="flex-shrink-0">
                <Cart {...item} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        // ✅ Grid layout for "View All"
        <div className="grid grid-cols-4 gap-[30px] place-items-center">
          {flashSalesData.map(item => (
            <Cart key={item.id} {...item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FlashSalesSection;
