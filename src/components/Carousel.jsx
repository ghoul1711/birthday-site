import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const images = [
  { src: "/images/memory1.jpg", caption: "Our best memory 💖" },
  { src: "/images/memory2.jpg", caption: "Crazy day 😂" },
  { src: "/images/memory3.jpg", caption: "You mean a lot ❤️" },
];

export default function Carousel() {
  return (
    <div className="w-[320px] mx-auto mt-10">

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
           <div className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl shadow-2xl text-center border border-white/20 hover:scale-105">

              <img
                src={img.src}
                className="w-full h-80 object-cover rounded-xl"
              />

              <p className="mt-3 text-lg">
                {img.caption}
              </p>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}