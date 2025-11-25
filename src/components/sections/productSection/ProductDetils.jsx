import React, { useState } from 'react';
import { FaStar, FaRegHeart, FaShoppingCart, FaSearch, FaTruck, FaUndoAlt } from 'react-icons/fa';

function ProductDetils() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('white');
  const [selectedSize, setSelectedSize] = useState('M');

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => quantity > 1 && setQuantity(quantity - 1);
  return (
    <>
      <div className="flex flex-col">
        {/* Header breadcrumb */}
        <div className="mt-[80px]">
          Account / Gaming / <span className="text-black">Havic HV G-92 Gamepad</span>
        </div>
        {/* main div  */}
        <div className="w-[1170px] h-[600px] flex justify-between mt-[80px] ">
          <div className="flex gap-[30px]">
            {/* vertictal images  */}
            <div className="w-[170px] flex flex-col gap-[16px]">
              <div className="h-[138px] flex items-center justify-center rounded-[4px] bg-secondary">
                <img
                  src="/public/product/image2.svg"
                  alt="product"
                  className="w-[121px] h-[114px] "
                />
              </div>

              <div className="h-[138px] flex items-center justify-center rounded-[4px] bg-secondary">
                <img
                  src="/public/product/image3.svg"
                  alt="product"
                  className="w-[121px] h-[114px]"
                />
              </div>

              <div className="h-[138px] flex items-center justify-center rounded-[4px] bg-secondary">
                <img
                  src="/public/product/image4.svg"
                  alt="product"
                  className="w-[121px] h-[114px] "
                />
              </div>

              <div className="h-[138px] flex items-center justify-center rounded-[4px] bg-secondary">
                <img
                  src="/public/product/image5.svg"
                  alt="product"
                  className="w-[121px] h-[114px] "
                />
              </div>
            </div>

            <div className="w-[500px] flex items-center justify-center rounded-[4px] bg-secondary ">
              {/* main image  */}
              <img
                src="/public/product/image1.svg"
                alt="product"
                className="w-[446px] h-[315px] "
              />
            </div>
          </div>
          <div className="w-[399px]">
            <div className="flex-1 flex flex-col gap-4">
              <h1 className="text-2xl font-bold">Havic HV G-92 Gamepad</h1>

              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(4)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  <FaStar className="text-gray-300" />
                </div>
                <span className="text-gray-500">(150 Reviews)</span>
                <span className="ml-4 text-green-500">In Stock</span>
              </div>

              <p className="text-xl font-semibold">$192.00</p>

              <p className="text-gray-700">
                PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy
                bubble free install & mess free removal. Pressure sensitive.
              </p>

              <hr className="my-2" />

              <div className=" flex gap-[24px]">
                <h2 className="font-semibold mb-1">Colours:</h2>
                <div className="flex gap-2">
                  <button
                    className={`w-[20px] h-[20px] rounded-full border ${selectedColor === 'white' ? 'ring-2 ring-black' : ''}`}
                    style={{ backgroundColor: '#fff' }}
                    onClick={() => setSelectedColor('white')}
                  />
                  <button
                    className={`w-[20px] h-[20px]  rounded-full border ${selectedColor === 'pink' ? 'ring-2 ring-black' : ''}`}
                    style={{ backgroundColor: '#f29292' }}
                    onClick={() => setSelectedColor('pink')}
                  />
                </div>
              </div>

              <div>
                <h2 className="font-semibold mb-1">Size:</h2>
                <div className="flex gap-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1 border ${selectedSize === size ? 'bg-red-500 text-white' : ''}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button onClick={decrement} className="px-3 py-1 border">
                  -
                </button>
                <span>{quantity}</span>
                <button onClick={increment} className="px-3 py-1 border bg-red-500 text-white">
                  +
                </button>
                <button className="ml-4 bg-red-500 text-white px-4 py-2">Buy Now</button>
                <button className="border p-2">
                  <FaRegHeart />
                </button>
              </div>

              <div className="border mt-6">
                <div className="flex items-center gap-2 p-2 border-b">
                  <FaTruck />
                  <div>
                    <p className="font-semibold">Free Delivery</p>
                    <p className="text-sm text-gray-500">
                      Enter your postal code for Delivery Availability
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2">
                  <FaUndoAlt />
                  <div>
                    <p className="font-semibold">Return Delivery</p>
                    <p className="text-sm text-gray-500">
                      Free 30 Days Delivery Returns.{' '}
                      <span className="underline cursor-pointer">Details</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetils;
