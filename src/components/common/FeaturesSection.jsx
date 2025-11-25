import React from 'react';
import Icons from './Icons.jsx';

export default function FeaturesSection() {
  const features = [
    {
      icon: 'delivery',
      title: 'FREE AND FAST DELIVERY',
      subtitle: 'Free delivery for all orders over $140',
    },
    {
      icon: 'customerService',
      title: '24/7 CUSTOMER SERVICE',
      subtitle: 'Friendly 24/7 customer support',
    },
    {
      icon: 'moneyBack',
      title: 'MONEY BACK GUARANTEE',
      subtitle: 'We return money within 30 days',
    },
  ];
  return (
    <section className="w-[943px] h-[161px] flex justify-between items-center ">
      {features.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center gap-[24px] text-center"
        >
          {/* Icon */}
          <div className="w-[80px] h-[80px] bg-primary rounded-full flex items-center justify-center">
            <Icons name={item.icon} />
          </div>

          {/* Text */}
          <div>
            <h3 className="text-[20px] font-semibold text-black">{item.title}</h3>
            <p className="text-[14px] font-normal text-black/60">{item.subtitle}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
