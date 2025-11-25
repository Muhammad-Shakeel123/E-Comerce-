import React from 'react';
import Logo from './Logo.jsx';
import Icons from './Icons.jsx';

function Footer() {
  return (
    <footer className="bg-button text-text flex flex-col w-full">
      <div className="  flex justify-center gap-24  py-16">
        <div className="flex flex-col gap-4">
          <Logo className="text-[var(--color-text)]" />

          <span className="text-[var(--font-size-title)] font-[var(--font-weight-medium)]">
            Subscrib
          </span>

          <p className="font-[var(--font-weight-regular)]">Get 10% off your first order</p>

          <div className="border-2 border-white flex items-center rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Enter Your Email"
              className="flex-1 p-2 text-text bg-transparent outline-none"
            />
            <Icons name="send" className="block p-2 cursor-pointer " />
          </div>
        </div>

        {/* Support  */}
        <div className="flex flex-col gap-4 w-2xs">
          <span className="text-[var(--font-size-title)] font-[var(--font-weight-medium)]">
            Support
          </span>
          <p className="font-[var(--font-weight-regular)]">
            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
          </p>
          <p className="font-[var(--font-weight-regular)]">exclusive@gmail.com</p>
          <p className="font-[var(--font-weight-regular)]">+88015-88888-9999</p>
        </div>

        {/* Account  */}
        <div className="flex flex-col gap-4">
          <span className="text-[var(--font-size-title)] font-[var(--font-weight-medium)]">
            Account
          </span>
          <ul className="flex flex-col gap-4 font-[var(--font-weight-regular)]">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Quick Links  */}
        <div className="flex flex-col gap-4">
          <span className="text-[var(--font-size-title)] font-[var(--font-weight-medium)]">
            Quick Link
          </span>
          <ul className="flex flex-col gap-4 font-[var(--font-weight-regular)]">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Download App  */}
        <div className="flex flex-col gap-4">
          <span className="text-[var(--font-size-title)] font-[var(--font-weight-medium)]">
            Download App
          </span>
          <p className="font-[var(--font-weight-regular)]">Save $3 with App New User Only</p>
          <div className="flex gap-4">
            <div>
              <Icons name="qrCode" />
            </div>
            <div className="flex flex-col gap-1">
              <Icons name="googlePlay" />
              <Icons name="appstore" />
            </div>
          </div>
          <div className="flex  gap-4">
            <Icons name="facebook" />
            <Icons name="twitter" />
            <Icons name="instagram" />
            <Icons name="linkedin" />
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center opacity-60 p-8">
        Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}

export default Footer;
