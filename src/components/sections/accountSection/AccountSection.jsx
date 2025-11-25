import React, { useState } from 'react';
import Button from '../../common/Button';
function AccountSection() {
  const [activeTab, setActiveTab] = useState('profile');
  return (
    <div className="w-[1170px] mt-[80px]">
      {/* Header Crumb */}
      <div className="flex items-center justify-between">
        <span className="text-[#00000099] text-[14px]">Home / My Account</span>
        <span className="text-[14px]">
          Welcome! <span className="text-[#DB4444] font-medium">Md Rimel</span>
        </span>
      </div>

      {/* Main Content  */}
      <div className="flex mt-[80px] justify-between">
        {/* Left Side  */}
        <div>
          <h3 className="font-medium text-[16px]">Manage My Account</h3>
          <div className=" h-[88px] mt-[16px]">
            <ul className="flex flex-col gap-[8px] text-[16px] ml-[35px] text-text2/50 font-regular">
              <li
                onClick={() => setActiveTab('profile')}
                className={`cursor-pointer ${activeTab === 'profile' ? 'text-secondary2' : ''}`}
              >
                My Profile
              </li>

              <li
                onClick={() => setActiveTab('address')}
                className={`cursor-pointer ${activeTab === 'address' ? 'text-secondary2' : ''}`}
              >
                Address Book
              </li>

              <li
                onClick={() => setActiveTab('payment')}
                className={`cursor-pointer ${activeTab === 'payment' ? 'text-secondary2' : ''}`}
              >
                My Payment Options
              </li>
            </ul>
          </div>
          <h3 className="font-medium text-[16px] mt-[24px]">My Orders</h3>
          <div className=" h-[56px] mt-[16px]">
            <ul className="flex flex-col gap-[8px] text-[16px] ml-[35px] text-text2/50 font-regular">
              <li
                onClick={() => setActiveTab('return')}
                className={`cursor-pointer ${activeTab === 'return' ? 'text-secondary2' : ''}`}
              >
                My Returns
              </li>

              <li
                onClick={() => setActiveTab('cancellation')}
                className={`cursor-pointer ${activeTab === 'cancellation' ? 'text-secondary2' : ''}`}
              >
                My Cancellations
              </li>
            </ul>
          </div>
          <h3 className="font-medium text-[16px] mt-[16px]">My WishList</h3>
        </div>

        {/* Right Side  */}
        <div className=" w-[870px] h-[630px] rounded-[4px] bg-primary px-[80px] py-[40px]  shadow-[0_0_24px_rgba(0,0,0,0.05)]">
          {activeTab === 'profile' && (
            <div className=" flex flex-col">
              <h2 className="text-secondary2 text-[20px] font-medium">Edit Your Profile</h2>
              <form className=" flex flex-col mt-[16px]">
                <div className="flex justify-between">
                  <div className="flex flex-col gap-[8px]">
                    <label className=" text-[16px] font-regular text-text2">First Name</label>
                    <input
                      type="text"
                      placeholder="Md"
                      className="text-text2 w-[330px] px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-[8px]">
                    <label className=" text-[16px] font-regular text-text2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Rimel"
                      className="text-text2 w-[330px] px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="flex flex-col gap-[8px]">
                    <label className=" text-[16px] font-regular text-text2">Email</label>
                    <input
                      type="text"
                      placeholder="rimel1111@gmail.com"
                      className="text-text2 w-[330px] px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <label className=" text-[16px] font-regular text-text2">Address</label>
                    <input
                      type="text"
                      placeholder="Kingston, 5236, United State"
                      className="text-text2 w-[330px] px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                </div>
              </form>

              {/* Password Changed  */}
              <div className=" flex flex-col mt-[24px] gap-[8px]">
                <h3 className="text-text2 text-[16px] font-regular">Password Changes</h3>
                <div className="flex flex-col gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <input
                      type="text"
                      placeholder="Current Passwod"
                      className="text-text2 px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <input
                      type="text"
                      placeholder="New Passwod"
                      className="text-text2 px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-[8px]">
                    <input
                      type="text"
                      placeholder="Confirm New Passwod"
                      className="text-text2 px-[16px] h-[50px] bg-secondary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Buttons  */}
              <div className="flex justify-end gap-[80px] h-[56px] mt-[24px]">
                <Button children="Cancel" className="text-[16px] font-regular text-text2"></Button>

                <Button
                  children="Save Changes"
                  className="w-[214px] px-[48px] py-[16px] bg-secondary2 hover:bg-hover-button rounded-[4px] text-text text-[16px] font-medium"
                ></Button>
              </div>
            </div>
          )}

          {/* TODO: same for others  ++++++++++++++++>  */}
          {activeTab === 'address' && (
            <div>
              <h2 className="text-[#DB4444] text-[20px] font-semibold mb-[16px]">Address Book</h2>
              <p>Your saved addresses will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AccountSection;
