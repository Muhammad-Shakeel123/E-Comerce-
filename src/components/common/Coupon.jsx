import React from 'react';

const Coupon= ({
  inputValue,
  onInputChange,
  inputPlaceholder,
  inputClassName,
  buttonText,
  onButtonClick,
  buttonClassName,
  containerClassName,
}) => {
  return (
    <div className={containerClassName}>
      <input
        type="text"
        value={inputValue}
        onChange={onInputChange}
        placeholder={inputPlaceholder}
        className={inputClassName}
      />
      <button onClick={onButtonClick} className={buttonClassName}>
        {buttonText}
      </button>
    </div>
  );
};

export default Coupon;
