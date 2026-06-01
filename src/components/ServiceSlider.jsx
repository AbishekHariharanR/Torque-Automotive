import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function ServiceSlider({ images }) {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 2500 }}
      pagination={{ clickable: true }}
      loop
      className="mb-16"
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          <img
            src={img}
            className="w-full h-[380px] object-cover rounded-lg"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
