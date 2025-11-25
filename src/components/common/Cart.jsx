import React from 'react';
import Icons from './Icons.jsx';
import Button from './Button.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { Link } from 'react-router-dom';

function Cart({
  id,
  image = '',
  title = '',
  price = '',
  oldPrice = '',
  discount,
  isNew = false,
  showEye = true,
  showAddToCartButton = true,
  showAddToCartIcon = false,
  rating = 5,
  reviews = 0,
  swiperImages,
}) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleWishlistClick = e => {
    e.stopPropagation(); // Prevent Link click
    if (isInWishlist(id)) removeFromWishlist(id);
    else addToWishlist({ id, title, image, price });
  };

  return (
    <div className="w-[270px] h-[350px] overflow-hidden gap-[16px] flex flex-col relative">
      {/* Image with Link */}
      <Link
        to={`/product/${id}`}
        className="w-[270px] h-[250px] bg-secondary flex items-center justify-center relative rounded-[4px]"
      >
        {(discount || isNew) && (
          <div
            className={`w-[55px] h-[26px] ${discount ? 'bg-secondary2' : 'bg-green-500'} rounded-[4px] flex items-center justify-center text-text text-[12px] font-regular absolute top-[12px] left-[12px]`}
          >
            {discount ? `-${discount}%` : 'NEW'}
          </div>
        )}

        {/* Image / Swiper */}
        {swiperImages && swiperImages.length > 0 ? (
          <img src={swiperImages[0]} alt={title} className="w-[190px] h-[180px] object-cover" />
        ) : image ? (
          <img src={image} alt={title} className="w-[190px] h-[180px] object-cover" />
        ) : (
          <div className="w-[190px] h-[180px] bg-gray-200 flex items-center justify-center text-gray-500 text-sm rounded-[4px]">
            No Image
          </div>
        )}
      </Link>

      {/* Heart & Eye (absolute over image) */}
      <div className="w-[34px] h-[76px] absolute top-[12px] right-[12px] flex flex-col items-center justify-center gap-[8px]">
        <div
          className="w-[24px] h-[24px] bg-primary rounded-full flex items-center justify-center cursor-pointer"
          onClick={handleWishlistClick}
        >
          <Icons name="wishlist" className={isInWishlist(id) ? '' : ''} />
        </div>

        {showEye && (
          <div className="w-[24px] h-[24px] bg-[#FFFFFF] rounded-full flex items-center justify-center">
            <Icons name="quickViwe" />
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="w-[201px] h-[84px] flex flex-col gap-[8px]">
        <h3 className="text-[16px] font-medium text-[#000000]">{title}</h3>
        <div className="flex items-center gap-[12px]">
          <span className="text-secondary2 font-medium text-[16px]">{price}</span>
          {oldPrice && <span className="text-black/50 line-through text-[16px]">{oldPrice}</span>}
        </div>
        <div className="flex items-center w-[140px] h-[20px] gap-[8px]">
          <div className="w-[100px] h-[20px] flex items-center justify-center">
            {[...Array(rating)].map((_, i) => (
              <Icons
                key={i}
                name="rateHigh"
                className="w-[20px] h-[20px] rounded-[1.4px] shadow-none"
              />
            ))}
          </div>
          <span className="text-[14px] font-semibold text-text2/50">({reviews})</span>
        </div>
      </div>

      {/* Add to Cart Button */}
      {showAddToCartButton && (
        <div className="absolute left-0 right-0 bottom-0">
          <Button
            className="w-[270px] h-[41px] bg-button text-text text-[14px] font-medium"
            children="Add to Cart"
          />
        </div>
      )}

      {showAddToCartIcon && !showAddToCartButton && (
        <div className="absolute bottom-[10px] right-[10px] bg-primary p-2 rounded-full">
          <Icons />
        </div>
      )}
    </div>
  );
}

export default Cart;
