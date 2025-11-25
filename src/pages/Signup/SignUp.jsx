import React from 'react';
import Button from '../../components/common/Button';
import GoogleSignUp from '../../components/common/GoogleSignUp';
import { Link } from 'react-router-dom';

function SignUp() {
  return (
    <div className="w-[1305px] h-[781px] flex gap-[129px] mt-[60px] overflow-hidden">
      {/* Left Side */}
      <div className="w-[805px] h-[781px] bg-[#CBE4E8] flex justify-center items-center relative">
        <img
          src="/signup/beatsnop.svg"
          alt="beatsnop"
          className="w-[919px] h-[706px] top-[75px] relative"
        />
      </div>

      {/* Right Side */}
      <div className="w-[371px] h-[530px] flex flex-col mt-[125.5px]">
        {/* Title Section */}
        <div className="w-[339px] flex flex-col">
          <h3 className="text-[36px] font-medium text-text2 m-0 p-0 leading-none">
            Create an account
          </h3>
          <p className="text-[16px] font-regular text-text2 mt-[24px]">Enter your details below</p>
        </div>

        {/* Form Section */}
        <form action="" className="w-[371px] flex flex-col gap-[40px] h-[404px] mt-[48px]">
          <div className="w-full h-[176px] flex flex-col gap-[40px]">
            <input
              type="text"
              placeholder="Name"
              className="text-text2 w-full border-b border-text2 pb-[8px] outline-none placeholder:text-gray-400"
            />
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
          <div className="w-full  h-[188px] flex flex-col gap-[16px]">
            <Button
              children="Create Account"
              className="w-full h-[56px] px-[122px] py-[16px] bg-button2 text-text rounded-[4px] hover:bg-hover-button text-[16px] font-medium"
            />
          </div>
          <div className="w-full h-[116px] flex flex-col">
            <GoogleSignUp
              children="Sign up with Google"
              className="w-full h-[56px] flex items-center justify-center py-[16px] px-[86px] rounded-[4px]  border border-black/40 gap-[16px] text-text2 text-[16px] font-regular "
            />
            <div className="mt-[32px] flex gap-[16px] items-center justify-center">
              <p className="text-[16px] font-regular text-text2">Already have account?</p>
              <span className="text-[16px] font-medium text-text2"><Link to = "/login">Log in</Link></span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
