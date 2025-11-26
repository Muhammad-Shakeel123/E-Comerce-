import React from 'react';
import SectionWrapper from '../../components/common/SectionWrapper';
import CartSection from '../../components/sections/cartSections/CartSection';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <SectionWrapper>
      <div className="w-[1170px]  mt-[80px]">
        {/* Header Breadcrumb */}
        <div className="text-sm text-gray-500">
          <Link to="/" className="hover:text-black">
            Home 
          </Link>{' '}
          / <span className="text-black font-medium">Cart</span>
        </div>

        <div className='mt-[80px]'>
          <CartSection />
        </div>
      </div>
    </SectionWrapper>
  );
}

export default CartPage;
