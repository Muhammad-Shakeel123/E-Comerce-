import React from 'react';
import Button from '../../components/common/Button';
export default function Login() {
  return (
    <div className="w-[1305px] h-[781px] flex items-center justify-center gap-[129px] mt-[60px] overflow-hidden">
      {/* Left Side */}
      <div className="w-[805px] h-[781px] bg-[#CBE4E8] flex justify-center items-center relative">
        <img
          src="/signup/beatsnop.svg"
          alt="beatsnop"
          className="w-[919px] h-[706px] top-[75px] relative"
        />
      </div>

      {/* Right Side */}
      <div className="w-[371px] h-[326px] flex flex-col">
        {/* Title Section */}
        <div className="w-[339px] flex flex-col">
          <h3 className="text-[36px] font-medium text-text2 m-0 p-0 leading-none">
            Log in to Exclusive
          </h3>
          <p className="text-[16px] font-regular text-text2 mt-[24px]">Enter your details below</p>
        </div>

        {/* Form Section */}
        <form action="" className="w-[371px] flex flex-col gap-[40px] h-[404px] mt-[48px]">
          <div className="w-full h-[176px] flex flex-col gap-[40px]">
            <input
              type="text"
              placeholder="Email or Phone Nomber"
              className="text-text2 w-full border-b border-text2 pb-[8px] outline-none placeholder:text-gray-400"
            />
            <input
              type="text"
              placeholder="Password"
              className="text-text2 w-full border-b border-text2 pb-[8px] outline-none placeholder:text-gray-400"
            />
          </div>
          <div className="w-full h-[56px] flex justify-center items-center gap-[87px]">
            <Button
              children="Login"
              className="w-[143px] h-full bg-button2 hover:bg-hover-button text-text text-[16px] font-medium rounded-[4px]"
            ></Button>
            <span className="text-secondary2 text-[16px] font-regular ">Forget Password?</span>
          </div>
        </form>
      </div>
    </div>
  );
}
