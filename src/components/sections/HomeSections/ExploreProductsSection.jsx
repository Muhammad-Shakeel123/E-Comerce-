import React, { useState } from 'react';
import { exploreProductsData } from '../../../data/cartData.js';
import Cart from '../../common/Cart.jsx';
import SectionHeader from '../../common/SectionHeader.jsx';
import Button from '../../common/Button.jsx';

function ExploreProductsSection({ showAll, onToggleShowAll }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [showAllProducts, setShowAllProducts] = useState(false);

  const CARDS_PER_PAGE = 8; // 2 rows × 4 columns
  const totalPages = Math.ceil(exploreProductsData.length / CARDS_PER_PAGE);

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleShowAll = () => {
    setShowAllProducts(prev => !prev);
    setCurrentPage(0); // reset to first page when toggling
  };

  const startIndex = currentPage * CARDS_PER_PAGE;
  const visibleCards = showAllProducts
    ? exploreProductsData
    : exploreProductsData.slice(startIndex, startIndex + CARDS_PER_PAGE);

  return (
    <section className="w-[1170px] flex flex-col gap-[40px] items-center">
      {/* Header */}
      <SectionHeader
        highlight="Our Products"
        title="Explore Our Products"
        highlightColor="text-secondary2"
        layout="home"
        showTimer={false}
        showArrows={!showAllProducts}
        showButton={false}
        containerClass="w-[1170px] h-[103px]"
        innerClass="flex flex-col gap-[24px] w-[398px]"
        onPrev={handlePrev}
        onNext={handleNext}
      />

      {/* Cards Section */}
      {!showAllProducts ? (
        <div className="relative w-[1170px] h-[732px] overflow-hidden transition-all duration-500 ease-in-out">
          <div className="grid grid-cols-4 grid-rows-2 gap-[30px] place-items-center w-full h-full">
            {visibleCards.map(item => (
              <Cart key={item.id} {...item} />
            ))}
          </div>
        </div>
      ) : (
        // ✅ View All Layout
        <div className="grid grid-cols-4 gap-[30px] place-items-center">
          {exploreProductsData.map(item => (
            <Cart key={item.id} {...item} />
          ))}
        </div>
      )}

      {/* ✅ Working Button */}
      <Button
        onClick={handleShowAll}
        className="w-[234px] h-[56px] px-[48px] py-[16px] rounded-[4px] bg-button2 text-text text-[16px] font-medium hover:bg-hover-button cursor-pointer"
      >
        {showAllProducts ? 'Show Less' : 'View All Products'}
      </Button>
    </section>
  );
}

export default ExploreProductsSection;
