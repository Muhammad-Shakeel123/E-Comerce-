import React from 'react'
import SectionWrapper from '../../components/common/SectionWrapper'
import WishListCountSection from '../../components/sections/wishlistSections/WishListCountSection'

function Wishlist() {
  return (
    <SectionWrapper >
       <div>
         <WishListCountSection />
       </div>
    </SectionWrapper>
  )
}

export default Wishlist