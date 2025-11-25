import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import TeamCard from "../../common/TeamCard";
import { teamData } from "../../../data/teamData";

function TeamSection() {
  return (
    <div className="w-[1170px] mt-[140px]">
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={3}           // always 3 cards visible
        spaceBetween={30}           // spacing between cards
        pagination={{
          clickable: true,
          el: ".custom-pagination", // point Swiper to our custom container
        }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
      >
        {teamData.map((item) => (
          <SwiperSlide key={item.id}>
            <TeamCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom pagination container with spacing below cards */}
      <div className="custom-pagination mt-[40px] flex justify-center"></div>
    </div>
  );
}

export default TeamSection;
