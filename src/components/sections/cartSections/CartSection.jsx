import React, { useState } from 'react';
import { useCart } from '../../../context/CartContext.jsx';
import { Link } from 'react-router-dom';
import Button from '../../common/Button.jsx';
import Coupon from '../../common/Coupon.jsx';

function CartSection() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const [coupon, setCoupon] = useState('');

  //  Calculate subtotal including quantity
  const subtotal = cartItems.reduce(
    (total, item) => total + parseFloat(item.price.replace('$', '')) * (item.quantity || 1),
    0
  );

  const handleApplyCoupon = () => {
    if (!coupon.trim()) return alert('Please enter a coupon code!');
    alert(`Coupon "${coupon}" applied successfully`);
  };

  return (
    <div className="w-[1170px] flex flex-col gap-10">
      {/* Cart Table */}
      <div className="w-full rounded-lg flex flex-col relative">
        {/* Header Row */}
        <div className="w-full h-[72px] flex gap-[284px] justify-center text-text2 text-[16px] font-regular rounded-[4px] bg-primary items-center shadow-[0_0_24px_rgba(0,0,0,0.05)]">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span className="text-end">Subtotal</span>
        </div>

        {/* Scrollable List Area */}
        <div className="flex flex-col">
          {cartItems.length === 0 ? (
            <div className="w-full h-[72px] flex items-center justify-center rounded-[4px] bg-primary mt-[40px] shadow-[0_0_24px_rgba(0,0,0,0.05)]">
              Your cart is empty !!
            </div>
          ) : (
            cartItems.map(item => (
              <div
                key={item.id}
                className="w-full h-[72px] flex items-center bg-primary rounded-[4px] mt-[40px] text-text2 text-[16px] font-regular pr-[68px] shadow-[0_0_24px_rgba(0,0,0,0.05)]"
              >
                {/* Product image */}
                <div className="w-[54px] h-[54px] ml-[40px] flex-shrink-0 relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <Button
                    onClick={() => removeFromCart(item.id)}
                    className="absolute -top-[6px] -right-[6px] w-[18px] h-[18px] flex items-center justify-center rounded-full bg-[#DB4444] text-white text-[12px] hover:bg-[#e07575] transition-all duration-200"
                  >
                    ×
                  </Button>
                </div>

                {/* Title */}
                <span className="ml-[20px] w-[246px] truncate">{item.title}</span>

                {/* Price */}
                <div className="ml-[177px] w-[177px] text-center">
                  <span>{item.price}</span>
                </div>

                {/* Quantity */}
                <div className="ml-[282px]">
                  <select
                    className="w-[72px] h-[44px] rounded-[4px] border border-gray-300 text-center"
                    value={item.quantity || 1}
                    onChange={e => updateQuantity(item.id, parseInt(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map(qty => (
                      <option key={qty} value={qty}>
                        {qty.toString().padStart(2, '0')}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subtotal (price × quantity) */}
                <span className="ml-[281px] text-[14px] font-medium text-end">
                  ${(parseFloat(item.price.replace('$', '')) * (item.quantity || 1)).toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Fixed Bottom Buttons */}
        <div className="flex items-center justify-between mt-[24px]">
          <Link
            to="/"
            className="w-[218px] h-[56px] border border-black/50 px-[48px] py-[16px] rounded-[4px] text-text2 text-[16px] font-medium"
          >
            Return To Shop
          </Link>

          <button
            onClick={() => alert('Cart updated successfully!')}
            className="w-[195px] h-[56px] border border-black/50 px-[48px] py-[16px] rounded-[4px] text-text2 text-[16px] font-medium hover:text-text1"
          >
            Update Cart
          </button>
        </div>
      </div>

      {/* Coupon + Cart Totals */}
      <div className="flex justify-between w-full h-[324px] mt-[80px]">
        {/* Coupon */}
        <Coupon
          inputValue={coupon}
          onInputChange={e => setCoupon(e.target.value)}
          inputPlaceholder="Coupon Code"
          onButtonClick={handleApplyCoupon}
          buttonText="Apply Coupon"
          containerClassName="w-[527px] h-[56px] flex gap-[16px]"
          inputClassName="w-[300px] h-[56px] rounded-[4px] border-[1px] text-text2 text-[16px] font-regular pl-[24px]"
          buttonClassName="w-[211px] h-[56px] px-[48px] py-[16px] rounded-[4px] text-text text-[16px] font-medium bg-button2 hover:bg-hover-button"
        />

        {/* ✅ Cart Total Box */}
        <div className="w-[470px] h-[324px] border-[1.5px] rounded-[4px] pl-[24px] pr-[24px]">
          <h2 className="text-[20px] font-medium mt-[32px]">Cart Total</h2>
          <div className="flex justify-between text-[16px] font-regular border-b pb-[16px] mt-[24px]">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed()}</span>
          </div>
          <div className="flex justify-between text-[16px] font-regular border-b pb-[16px] mt-[16px]">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-[16px] font-regular mt-[16px]">
            <span>Total:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link to="/checkout">
            <Button
              onClick={() => alert('Proceeding to checkout...')}
              children="Proceed to Checkout"
              className="w-[260px] h-[56px] px-[48px] py-[16px] rounded-[4px] text-text text-[16px] font-medium bg-button2 hover:bg-hover-button ml-[89px] mt-[16px]"
            ></Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartSection;
