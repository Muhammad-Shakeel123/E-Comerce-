import Logo from './Logo.jsx';
import Icons from './Icons.jsx';
import { Link } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import Account from './AccountDropDown';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

function Header({ showSearch = true, showWishlist = true, showCart = true, showUser = true }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const { wishlistItems } = useWishlist();
  const { cartItems } = useCart();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  });

  return (
    <div className="w-full sm:max-w-[1170px] h-[38px] flex items-center gap-4 md:gap-[148px] overflow-hidden">
      {/* Left Side - Logo + Nav */}
      <div className="w-full  sm:w-[645px] h-[24px] flex items-center justify-center gap-2 md:  lg:gap-[160px]">
        <div >
          <Logo className='text-[10px] font-bold'/>
        </div>

        <div className="w-full sm:w-[367px] h-[24px] flex items-center justify-center">
          <ul className="flex items-center justify-center text-[10px] sm:text-[16px] font-regular gap-2 sm:gap-[48px]">
            <li className="cursor-pointer hover:underline underline-offset-[3px]">
              <Link to="/">Home</Link>
            </li>
            <li className="cursor-pointer hover:underline underline-offset-[3px]">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="cursor-pointer hover:underline underline-offset-[3px]">
              <Link to="/about">About</Link>
            </li>
            <li className="cursor-pointer hover:underline underline-offset-[3px]">
              <Link to="/signup">SignUp</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full sm:w-[395px] sm:h-[38px] gap-2 sm:gap-[18px] flex items-center">
        {showSearch && (
          <div className="flex items-center justify-center border-[1px] rounded-[4px] p-1 bg-secondary w-full h-full sm:w-[243px] sm:h-[38px]">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent outline-none px-2 text-[10px] sm:text-[12px] font-normal w-full"
            />
            <Icons name="search" className="w-[12px] h-[12px] sm:w-[18px] sm:h-[18px]" />
          </div>
        )}

        <div className="flex items-center justify-center gap-2 sm:gap-[16px] relative">
          <Link to="/wish-list" className="flex items-center justify-center w-6 h-6 relative">
            {showWishlist && <Icons name="wishlist" />}
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="flex items-center justify-center w-6 h-6 relative">
            {showCart && <Icons name="cart" />}
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </Link>

          {showUser && (
            <div className="flex items-center justify-center w-6 h-6 relative">
              <button
                onClick={() => setShowDropdown(prev => !prev)}
                className="flex items-center hover:bg-secondary2 rounded-full"
              >
                <Icons name="user" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-[35px] z-50">
                  <Account />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
