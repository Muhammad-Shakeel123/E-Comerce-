import React, { useState } from 'react';
import { useWishlist } from '../../../context/WishlistContext.jsx';
import Cart from '../../common/Cart.jsx';
import Icons from '../../common/Icons';
import Button from '../../common/Button.jsx';
import SectionHeader from '../../common/SectionHeader.jsx';
import { justForYouData } from '../../../data/cartData.js';
import { useCart } from '../../../context/CartContext.jsx';

function WishListCountSection() {
  const { addToCart } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();

  const [seeAllForYou , setSeeAllForYou] = useState(false)

  const handleSeeAll = () => {
    setSeeAllForYou(prev => !prev)
  }

  const visibleCards = seeAllForYou ? justForYouData : justForYouData.slice(0, 4)

  const handleMoveAllToBag = () => {
  wishlistItems.forEach((item) => addToCart(item)); // ✅ Move each to cart
  alert('All items moved to your cart 🛒');
};

  return (
    <div className="max-w-[1170px] mx-auto py-10 px-4 flex flex-col gap-[60px] ">
      {/* ✅ Wishlist Count Section */}
      <SectionHeader
        highlight={`Wishlist (${wishlistItems.length})`}
        title=""
        showTimer={false}
        showArrows={false}
        showButton={wishlistItems.length > 0}
        onButtonClick={handleMoveAllToBag}
        variant="moveToBag"
        containerClass="w-[1170px] h-[56px]"
        innerClass="text-[20px] font-regular"
        buttonText="Move All To Bag"
        showHighlightBar={false}
        highlightColor="text-black"
        layout="wishlist"
      />

      {/* ✅ Wishlist Items */}
      {wishlistItems.length === 0 ? (
        <p className="text-gray-500 text-lg text-center py-10">Your wishlist is empty ❤️</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {wishlistItems.map(item => (
            <div key={item.id} className="w-[270px] flex flex-col items-center justify-between">
              <div className="relative w-[270px] h-[250px] bg-secondary flex items-center justify-center rounded-[4px] overflow-hidden">
                {/* Discount badge */}
                {item.discount && (
                  <div className="absolute top-[12px] left-[12px] bg-secondary2 text-white text-[12px] px-3 py-1 rounded-[4px]">
                    -{item.discount}%
                  </div>
                )}

                {/* Delete Icon */}
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="absolute top-[12px] right-[12px] bg-white w-[30px] h-[30px] rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition-all"
                >
                  <Icons name="deleteIcon" className="w-[18px] h-[18px]" />
                </button>

                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[190px] h-[180px] object-cover"
                />

                {/* Add to Cart Button */}
                <div className="absolute left-0 right-0 bottom-0">
                  <Button
                    className="w-[270px] h-[41px] bg-black text-white text-[14px] font-medium rounded-none hover:bg-[#DB4444] transition-all"
                    children="Add To Cart"
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="w-full mt-3">
                <h3 className="text-[16px] font-medium text-[#000000]">{item.title}</h3>
                <div className="flex items-center gap-[12px] mt-1">
                  <span className="text-[#DB4444] font-medium text-[16px]">{item.price}</span>
                  {item.oldPrice && (
                    <span className="text-black/50 line-through text-[16px]">{item.oldPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ Just For You Section */}
      <div className="w-[1170px]">
        <SectionHeader
          highlight="Just For You"
          title=""
          showTimer={false}
          showArrows={false}
          showButton={true}
          variant="viewAll"
          containerClass="w-[1170px] h-[56px] "
          innerClass="text-[20px] font-regular "
          buttonText={seeAllForYou? 'Show Less' : 'See All'}
          showHighlightBar={true}
          onButtonClick={handleSeeAll}
          highlightColor="text-secondary2"
          layout="wishlist"
        />

        <div className="grid grid-cols-4 gap-[30px] mt-[60px]">
          {visibleCards.map(item => (
            <Cart key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default WishListCountSection;
