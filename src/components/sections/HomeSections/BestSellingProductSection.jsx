import React, { useState } from 'react';
import SectionHeader from '../../common/SectionHeader.jsx';
import { bestSellingData } from '../../../data/cartData.js';
import Cart from '../../common/Cart.jsx';

function BestSellingProducts() {
  const [showAllBestSelling, setShowAllBestSelling] = useState(false);

  const handleShowAll = () => {
    setShowAllBestSelling(prev => !prev);
  };

  // ✅ Conditionally show all cards
  const visibleProducts = showAllBestSelling ? bestSellingData : bestSellingData.slice(0, 4);

  return (
    <section className="flex flex-col gap-[60px]">
      <SectionHeader
        highlight="This Month"
        title="Best Selling Products"
        showTimer={false}
        showArrows={false}
        showButton={true}
        containerClass="w-[1170px] h-[108px]"
        innerClass="w-[379px] h-[108px] flex flex-col gap-[20px]"
        onButtonClick={handleShowAll}
        buttonText={showAllBestSelling ? 'Show Less' : 'View All'}
      />

      {/* ✅ Keep Figma layout same */}
      <div className="w-[1170px] min-h-[350px] flex flex-wrap gap-[30px] justify-start overflow-hidden relative">
        {visibleProducts.map(item => (
          <div key={item.id} className="flex-shrink-0">
            <Cart {...item} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSellingProducts;
