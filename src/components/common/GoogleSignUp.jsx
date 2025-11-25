import React from 'react';
import Icons from './Icons.jsx';
function GoogleSignUp( {children, className= ""}) {
  return (
    <button className={`flex items-center ${className}`}>
      <Icons name="google" className="w-5 h-5" />
      {children}
    </button>
  );
}

export default GoogleSignUp;
