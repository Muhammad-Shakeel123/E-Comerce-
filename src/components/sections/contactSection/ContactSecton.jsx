import React from 'react';
import Icons from '../../common/Icons';
import Button from '../../common/Button';

function ContactSecton() {
  return (
    <>
      <div className="flex flex-col">

        {/* Header breadcrumb */}
        <div className="mt-[80px]">
          <span className="text-[#00000099] text-[14px]">Home / Contact</span>
        </div>

        <div className="w-[1170px] h-[457px] flex justify-between mt-[80px]">

          {/* Left contact info card */}
          <div className="w-[340px] h-[457px] flex items-center justify-center shadow-[0_0_24px_rgba(0,0,0,0.05)]">
            <div className="w-[270px] h-[366px] flex flex-col gap-[32px]">

              {/* Call To Us section */}
              <div className="h-[122px] flex flex-col gap-[24px]">
                <div className="flex items-center gap-[8px]">
                  <div className="rounded-full hover:bg-secondary2 w-[40px] h-[40px] flex items-center justify-center">
                    <Icons name="call" className="w-[24px] h-[24px]" />
                  </div>
                  <p className="text-text2 text-[16px] font-medium">Call To Us</p>
                </div>

                <div className="flex flex-col gap-[16px]">
                  <p className="text-[16px] font-regular">We are available 24/7, 7 days a week.</p>
                  <p className="text-[16px] font-regular">Phone: +8801611112222</p>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] bg-[#000000]/50"></div>

              {/* Write To Us section */}
              <div className="h-[180px] flex flex-col gap-[24px]">
                <div className="flex items-center gap-[8px]">
                  <div className="rounded-full hover:bg-secondary2 w-[40px] h-[40px] flex items-center justify-center">
                    <Icons name="email" className="w-[24px] h-[24px]" />
                  </div>
                  <p className="text-text2 text-[16px] font-medium">Write To US</p>
                </div>

                <div className="flex flex-col gap-[16px]">
                  <p className="text-[14px] font-regular">
                    Fill out our form and we will contact you within 24 hours.
                  </p>
                  <p className="text-[14px] font-regular">Emails: customer@exclusive.com</p>
                  <p className="text-[14px] font-regular">Emails: support@exclusive.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side form */}
          <div className="w-[800px] h-[457px] flex items-center justify-center shadow-[0_0_24px_rgba(0,0,0,0.05)]">
            <div className="w-[737px] h-[377px] flex flex-col gap-[32px]">

              {/* Top inputs */}
              <div className="grid grid-cols-3 gap-[16px]">
                <input
                  type="text"
                  placeholder="Your Name *"
                  className="w-full h-[50px] bg-secondary rounded-[4px] px-4 text-[16px] font-regular outline-none"
                />

                <input
                  type="text"
                  placeholder="Your Email *"
                  className="w-full h-[50px] bg-secondary rounded-[4px] px-4 text-[16px] font-regular outline-none"
                />

                <input
                  type="text"
                  placeholder="Your Phone *"
                  className="w-full h-[50px] bg-secondary rounded-[4px] px-4 text-[16px] font-regular outline-none"
                />
              </div>

              {/* Message box */}
              <textarea
                className="h-[207px] bg-secondary w-full text-text2 p-4"
                placeholder="Your Message"
              ></textarea>

              {/* Submit button */}
              <div className="flex justify-end">
                <Button
                  className="w-[215px] h-[56px] px-[48px] py-[16px] text-text rounded-[4px] bg-button2 text-[16px] font-medium hover:bg-hover-button"
                >
                  Send Message
                </Button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default ContactSecton;
