import React from 'react';
import camera from '../../assets/catagory/camera.svg';
import cellPhone from '../../assets/catagory/cellPhone.svg';
import computer from '../../assets/catagory/computer.svg';
import gamePad from '../../assets/catagory/gamePad.svg';
import headPhone from '../../assets/catagory/headPhone.svg';
import smartWatch from '../../assets/catagory/smartWatch.svg';

const catagory = {
  camera,
  cellPhone,
  computer,
  gamePad,
  headPhone,
  smartWatch,
};
export default function CatagoryIcons({ name, className = '', alt = name, ...props }) {
  const catagoryIconSrc = catagory[name];
  if (!catagoryIconSrc) return null;
  return <img src={catagoryIconSrc} alt={alt} className={className} {...props} />;
}
