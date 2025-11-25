import React from 'react';
import Icons from './Icons.jsx';

function SectionHeader({
  highlight = '',
  title = '',
  showHighlightBar = true,
  layout = 'home', // 'home' or 'wishlist'
  variant = 'default', // 👈 Added for different button types
  highlightColor = '',
  showTimer = true,
  showArrows = true,
  showButton = false,
  buttonText = '',
  containerClass = '',
  innerClass = '',
  onPrev,
  onNext,
  onButtonClick,
}) {
  // Function to determine button style based on layout & variant
  const getButtonClass = () => {
    if (layout === 'wishlist') {
      switch (variant) {
        case 'moveToBag':
          return 'w-[223px] h-[56px] px-[48px] py-[16px] rounded-[4px] border-[1px] hover:text-text1 text-[16px] font-medium ';
        case 'viewAll':
          return 'w-[150px] h-[56px] px-[48px] py-[16px] rounded-[4px] border-[1px] hover:text-text1 text-[16px] font-medium overflow-hidden';
        default:
          return '';
      }
    }
    // Home layout default button
    return 'bg-secondary2 text-white text-[16px] font-medium px-[20px] py-[10px] rounded-[4px] hover:bg-secondary2/90 transition';
  };

  return (
    <div
      className={`${
        layout === 'wishlist'
          ? 'flex items-center justify-between gap-[864px]' // Wishlist layout (horizontal align)
          : 'flex items-center gap-[470px]' // Home layout
      } ${containerClass}`}
    >
      {/* ✅ Left Side */}
      <div
        className={`${
          layout === 'wishlist'
            ? 'flex flex-col gap-2' // Wishlist vertical spacing
            : 'w-[600px] h-[108px] flex items-center overflow-hidden gap-[87px]' // Home layout spacing
        }`}
      >
        {/* Highlight + Title */}
        <div className={`${innerClass}`}>
          <div className="flex items-center gap-[10px]">
            {/* Highlight Bar */}
            {showHighlightBar && (
              <div
                className={`${
                  layout === 'wishlist'
                    ? 'w-[20px] h-[40px] bg-secondary2' // ✅ now visible in wishlist layout
                    : 'w-[20px] h-[40px] bg-secondary2'
                }`}
              ></div>
            )}

            <p
              className={`${
                layout === 'wishlist' ? 'text-black' : highlightColor
              } font-[var(--font-size-regular)]`}
            >
              {highlight}
            </p>
          </div>

          {/* Title (only for home layout) */}
          {title && layout !== 'wishlist' && <h1 className="text-[36px] font-semibold">{title}</h1>}
        </div>

        {/* Timer (only on home layout) */}
        {showTimer && layout !== 'wishlist' && (
          <div className="w-[302px] h-[50px] gap-[17px] flex items-center justify-center mt-[53px]">
            {[
              { label: 'Days', value: '00' },
              { label: 'Hours', value: '00' },
              { label: 'Minutes', value: '00' },
              { label: 'Seconds', value: '00' },
            ].map((item, index, arr) => (
              <React.Fragment key={item.label}>
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[12px] font-medium">{item.label}</span>
                  <span className="text-[32px] font-bold">{item.value}</span>
                </div>
                {index < arr.length - 1 && <div className="text-button2">:</div>}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Right Side (Arrows or Button) */}
      <div
        className={`flex items-center justify-center ${layout === 'wishlist' ? '' : 'mt-[53px]'}`}
      >
        {showArrows && layout !== 'wishlist' ? (
          // Arrows (Home Page)
          <div className="flex items-center justify-center gap-[8px] w-[100px] h-[46px]">
            <div
              role="button"
              tabIndex={0}
              className="bg-black/10 rounded-full cursor-pointer hover:bg-black/20 transition p-[8px]"
              onClick={onPrev}
            >
              <Icons name="arrowLeft" className="w-[24px] h-[24px]" />
            </div>
            <div
              role="button"
              tabIndex={0}
              className="bg-black/10 rounded-full cursor-pointer hover:bg-black/20 transition p-[8px]"
              onClick={onNext}
            >
              <Icons name="arrowRight" className="w-[24px] h-[24px]" />
            </div>
          </div>
        ) : showButton ? (
          // Button (Wishlist / Home)
          <button onClick={onButtonClick} className={`${getButtonClass()} whitespace-nowrap`}>
            {buttonText}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default SectionHeader;
