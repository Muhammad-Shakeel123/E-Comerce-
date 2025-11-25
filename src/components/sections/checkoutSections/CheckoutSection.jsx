import { useState } from 'react';
import { useCart } from '../../../context/CartContext.jsx';
import Icons from '../../common/Icons';
import Coupon from '../../common/Coupon.jsx';
import Button from '../../common/Button.jsx';

function CheckoutSection() {
  const { cartItems } = useCart();
  const [coupon, setCoupon] = useState('');

  //  Calculate subtotal including quantity
  const subtotal = cartItems.reduce(
    (total, item) => total + parseFloat(item.price.replace('$', '')) * (item.quantity || 1),
    0
  );

  // Handle Coupon
  const handleApplyCoupon = () => {
    if (!coupon.trim()) return alert('Please enter a coupon code!');
    alert(`Coupon "${coupon}" applied successfully`);
  };

  return (
    <div className="w-[1170px] mt-[80px]">
      <span>Account / My Account/ checkout</span>
      <h3 className="text-[36px] font-medium text-text2 mt-[80px]">Billing Details</h3>
      <div className="w-full flex justify-between mt-[48px]">
        {/* Left Side  */}
        <form action="" className="w-[470px] h-[814px] flex flex-col gap-[24px]">
          <div className=" flex flex-col gap-[32px]">
            {/* First Name  */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                First Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Company Name  */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">Company Name</label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Street Address  */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                Street Address<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Apartment, floor, etc. (optional) */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                Apartment, floor, etc. (optional) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Town/City */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                Town/City<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                Phone Number<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[16px] font-regular text-text2/40">
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full h-[50px] bg-secondary focus:outline-none rounded-[4px]"
              />
            </div>
          </div>
          {/* check box */}
          <div className="flex items-center gap-[16px]">
            <input type="checkbox" className="w-[24px] h-[24px] accent-red-500" />
            <span className="text-[16px] font-regular text-text2">
              Save this information for faster check-out next time
            </span>
          </div>
        </form>

        {/* Right Side  */}
        <div className="w-[527px] flex flex-col gap-[32px] mt-[32px]">
          {/* Products Details */}
          <div className="flex flex-col w-[425px]">
            {cartItems.length === 0 ? (
              <div className="w-full h-[54px] flex items-center justify-center">No Order !!</div>
            ) : (
              // 👇 wrapper add kiya for proper gap
              <div className="flex flex-col gap-[32px]">
                {cartItems.map(item => (
                  <div key={item.id} className="w-full h-[54px] flex justify-between items-center">
                    {/* Product image */}
                    <div className="w-[54px] h-[54px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="w-[347px] h-[24px] flex justify-between text-[16px] font-regular items-center">
                      {/* Title */}
                      <span className="block truncate">{item.title}</span>
                      {/* Price */}
                      <span>{item.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Total */}
          <div className="w-[425px] h-[136px]">
            <div className="flex justify-between text-[16px] font-regular border-b pb-[16px]">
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
          </div>

          {/* Bank Details  */}
          <div className="w-[425px] h-[28px] flex items-center justify-between">
            <div className="flex items-center justify-center gap-[16px]">
              <label className="flex items-center gap-[8px]">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  className="w-[24px] h-[24px] align-middle accent-black"
                />
                <span className="text-[16px] leading-[24px] font-regular ">Bank</span>
              </label>
            </div>

            <div className="w-[192px] h-[28px] flex items-center gap-[8px]">
              <Icons name="bkash" className="w-[42px] h-[28px]" />
              <Icons name="visa" className="w-[42px] h-[28px]" />
              <Icons name="mastercard" className="w-[42px] h-[28px]" />
              <Icons name="nagad" className="w-[42px] h-[28px]" />
            </div>
          </div>

          {/* <Delivery  */}
          <div className="w-[174px] h-[24px] flex items-center gap-[16px]">
            <input
              type="radio"
              name="payment"
              value="cash"
              className="w-[24px] h-[24px] accent-black"
            />
            <span className="text-[16px] font-regular">Cash on delivery</span>
          </div>

          {/* Coupon Code  */}
          <div className="w-full h-[56px]">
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
          </div>

          {/* Place Order  */}
          <Button
            children="Place Order"
            className="w-[190px] h-[56px] rounded-[4px] bg-button2 hover:bg-hover-button text-text px-[48px] py-[16px] text-[16px] font-medium"
          ></Button>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSection;
