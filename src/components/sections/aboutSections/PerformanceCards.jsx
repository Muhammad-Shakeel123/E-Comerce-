import React from 'react';
import Icons from '../../common/Icons';
export default function PerformanceCards() {
  const features = [
    {
      icon: 'sallers',
      title: '10.5k',
      subtitle: 'Sallers active our site',
    },
    {
      icon: 'amount',
      title: '33k',
      subtitle: 'Mopnthly Produduct Sale',
    },
    {
      icon: 'customer',
      title: '45.5k',
      subtitle: 'Customer active in our site',
    },
    {
      icon: 'grass',
      title: '25k',
      subtitle: 'Anual gross sale in our site',
    },
  ];
  return (
    <section className="w-[1170px] h-[230px] gap-[30px] flex justify-between items-center mt-[140px]">
      {features.map((item, index) => (
        <div
          key={index}
          className="w-[270px] h-[230px] flex flex-col items-center justify-center gap-[24px] text-center rounded-[4px] border border-[#000000]/30 hover:bg-secondary2"
        >
          {/* Icon */}
          <div className="w-[80px] h-[80px] bg-primary rounded-full flex items-center justify-center">
            <Icons name={item.icon} />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-[32px] font-bold text-black">{item.title}</h3>
            <p className="text-[16px] font-regular text-black/60">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
