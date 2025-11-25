import SectionHeader from '../../common/SectionHeader.jsx';
function NewArrival() {
  return (
    <section className="w-[1170px] h-[768px] flex flex-col gap-[60px] items-center">
      {/* Header */}
      <SectionHeader
        highlight="Featured"
        title="New Arrival"
        highlightColor="text-secondary2"
        layout="home"
        showTimer={false}
        showArrows={false}
        showButton={false}
        containerClass="w-[1170px] h-[103px]"
        innerClass="flex flex-col gap-[24px] w-[398px]"
        onPrev={false}
        onNext={false}
      />
      <div className=" h-[600px] flex gap-[30px]">
        <div className="relative w-[570px] h-[600px] rounded-[4px] bg-button text-text overflow-hidden">
          <img
            src="/public/newArivil/image1.png"
            alt="PlayStation"
            className="w-[511px] h-[511px] object-cover mt-[89px] px-[30px]"
          />

          {/* Text Content */}
          <div className="w-[242px] h-[122px] absolute bottom-[32px] left-[32px] text-text flex flex-col gap-[16px]">
            <h2 className="text-[24px] font-semibold">PlayStation 5</h2>
            <p className="text-[14px] font-regular text-white/80 w-[242px] leading-[22px]">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="text-[16px] font-medium underline hover:text-gray-500 transition-all self-start">
              Shop Now
            </button>
          </div>
        </div>

        <div className="w-[570px] h-[600] flex gap-[32px] flex-col">
          <div className="w-[570px] h-[284px] bg-[#0D0D0D] relative overflow-hidden rounded-[4px]">
            <img
              src="/public/newArivil/image2.png"
              alt="PlayStation"
              className="w-[432px] h-[286px] object-cover absolute right-0 top-0"
            />
            {/* Text Content */}
            <div className="w-[255px] h-[122px] absolute bottom-[42px] left-[24px] text-text flex flex-col gap-[16px]">
              <h2 className="text-[24px] font-semibold">Women’s Collections</h2>
              <p className="text-[14px] font-regular text-white/80 w-[242px] leading-[22px]">
                Featured woman collections that give you another vibe.
              </p>
              <button className="text-[16px] font-medium underline hover:text-gray-500 transition-all self-start">
                Shop Now
              </button>
            </div>
          </div>

          <div className="w-[570px] h-[284px] flex gap-[32px] ">
            <div className="w-[270px] h-[284px] bg-text2 relative overflow-hidden rounded-[4px]">
              <img
                src="/public/newArivil/image3.png"
                alt="PlayStation"
                className="w-[210px] h-[222px] object-cover absolute right-[30px] top-[31px]"
              />
              {/* Text Content */}
              <div className="w-[191px] h-[85px] absolute bottom-[42px] left-[24px] text-text flex flex-col gap-[8px]">
                <h2 className="text-[24px] font-semibold">Speakers</h2>
                <p className="text-[14px] font-regular text-white/80 w-[242px] leading-[22px]">
                  Amazon wireless speakers
                </p>
                <button className="text-[16px] font-medium underline hover:text-gray-500 transition-all self-start">
                  Shop Now
                </button>
              </div>
            </div>
            <div className="w-[270px] h-[284px] rounded-[4px] bg-button relative overflow-hidden">
              <img
                src="/public/newArivil/image4.png"
                alt="PlayStation"
                className="w-[210px] h-[222px] object-cover absolute right-[30px] top-[31px]"
              />
              {/* Text Content */}
              <div className="w-[191px] h-[85px] absolute bottom-[42px] left-[24px] text-text flex flex-col gap-[8px]">
                <h2 className="text-[24px] font-semibold">Perfume</h2>
                <p className="text-[14px] font-regular text-white/80 w-[242px] leading-[22px]">
                  GUCCI INTENSE OUD EDP
                </p>
                <button className="text-[16px] font-medium underline hover:text-gray-500 transition-all self-start">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewArrival;
