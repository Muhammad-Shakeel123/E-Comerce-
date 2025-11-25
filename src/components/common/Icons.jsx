import wishlist from '../../assets/icons/wishlist.svg';
import cart from '../../assets/icons/cart.svg';
import user from '../../assets/icons/user.svg';
import search from '../../assets/icons/search.svg';
import qrCode from '../../assets/icons/qrCode.svg';
import appstore from '../../assets/icons/appstore.svg';
import dropDown from '../../assets/icons/dropDown.svg';
import facebook from '../../assets/icons/facebook.svg';
import instagram from '../../assets/icons/instagram.svg';
import twitter from '../../assets/icons/twitter.svg';
import linkedin from '../../assets/icons/linkedin.svg';
import googlePlay from '../../assets/icons/googlePlay.svg';
import logo from '../../assets/icons/logo.svg';
import send from '../../assets/icons/send.svg';
import cart1 from '../../assets/icons/cart1.svg';
import arrowRight from '../../assets/icons/arrowRight.svg';
import quickViwe from '../../assets/icons/quickViwe.svg';
import arrowLeft from '../../assets/icons/arrowLeft.svg';
import arrowDown from '../../assets/icons/arrowDown.svg';
import arrowdownLeft from '../../assets/icons/arrowdownLeft.svg';
import arrowdwonRight from '../../assets/icons/arrowdwonRight.svg';
import arrowUP from '../../assets/icons/arrowUP.svg';
import fireIcom from '../../assets/icons/fireIcom.svg';
import lessRate from '../../assets/icons/lessRate.svg';
import shop from '../../assets/icons/shop.svg';
import group from '../../assets/icons/group.svg';
import google from '../../assets/icons/google.svg';
import copyRight from '../../assets/icons/copyRight.svg';
import discountPercent from '../../assets/icons/discountPercent.svg';
import cancel from '../../assets/icons/cancel.svg';
import mailBag from '../../assets/icons/mailBag.svg';
import deleteIcon from '../../assets/icons/delete.svg';
import secure from '../../assets/icons/secure.svg';
import moneyHnadLine from '../../assets/icons/moneyHnadLine.svg';
import delivery from '../../assets/icons/delivery.svg';
import customerService from '../../assets/icons/customerService.svg';
import sale from '../../assets/icons/sale.svg';
import shoppingBag from '../../assets/icons/shoppingBag.svg';
import moneyBag from '../../assets/icons/moneyBag.svg';
import plus from '../../assets/icons/plus.svg';
import minus from '../../assets/icons/minus.svg';
import returnIcon from '../../assets/icons/return.svg';
import reviews from '../../assets/icons/reviews.svg';
import logOut from '../../assets/icons/logOut.svg';
import monitorCart from '../../assets/icons/monitorCart.svg';
import dropDownSmall from '../../assets/icons/dropDownSmall.svg';
import dropUpSmall from '../../assets/icons/dropUpSmall.svg';
import appleLogo from '../../assets/icons/appleLogo.svg';
import samsungLogo from '../../assets/icons/samsungLogo.svg';
import xiaomiLogo from '../../assets/icons/xiaomiLogo.svg';
import arrowRightWhite from '../../assets/icons/arrowRightWhite.svg';
import rateHigh from '../../assets/icons/rateHigh.svg';
import moneyBack from '../../assets/icons/moneyBack.svg';
import nagad from '../../assets/icons/nagad.svg';
import mastercard from '../../assets/icons/mastercard.svg';
import visa from '../../assets/icons/visa.svg';
import bkash from '../../assets/icons/bkash.svg';

import sallers from '../../assets/features/sallers.svg';
import amount from '../../assets/features/amount.svg';
import customer from '../../assets/features/customer.svg';
import grass from '../../assets/features/grass.svg';

import twitter1 from '../../assets/icons/twitter1.svg';
import instagram1 from '../../assets/icons/instagram1.svg';
import linkedin1 from '../../assets/icons/linkedin1.svg';
import call from '../../assets/icons/call.svg';
import email from '../../assets/icons/email.svg';
import headerdropdown from '../../assets/icons/headerdropdown.svg';

const icons = {
  nagad,
  headerdropdown,
  call,
  email,
  mastercard,
  instagram1,
  linkedin1,
  twitter1,
  amount,
  customer,
  grass,
  sallers,
  visa,
  bkash,
  wishlist,
  rateHigh,
  appleLogo,
  samsungLogo,
  xiaomiLogo,
  arrowRightWhite,
  cart,
  monitorCart,
  dropDownSmall,
  dropUpSmall,
  reviews,
  user,
  search,
  qrCode,
  appstore,
  dropDown,
  facebook,
  instagram,
  twitter,
  googlePlay,
  logo,
  send,
  linkedin,
  cart1,
  arrowRight,
  quickViwe,
  arrowLeft,
  arrowDown,
  arrowdownLeft,
  arrowdwonRight,
  arrowUP,
  fireIcom,
  lessRate,
  shop,
  group,
  google,
  copyRight,
  discountPercent,
  cancel,
  mailBag,
  deleteIcon,
  secure,
  moneyHnadLine,
  delivery,
  customerService,
  sale,
  shoppingBag,
  moneyBag,
  moneyBack,
  plus,
  minus,
  returnIcon,
  logOut,
};

export default function Icons({ name, className = '', alt = name, ...props }) {
  const iconSrc = icons[name];
  if (!iconSrc) return null;

  // pointer-events-none ensures clicks go to parent wrapper
  return (
    <img
      src={iconSrc}
      alt={alt}
      className={`${className}  pointer-events-none select-none`}
      {...props}
    />
  );
}
